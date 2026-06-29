#!/usr/bin/env bash
#
# deploy.sh — 이력서 정적 사이트를 홈서버 nginx로 배포한다.
#   build → tar → scp → /var/www/portfolio 에 풀기 → nginx reload
#
# 사전 준비:
#   - ssh.env 파일 (커밋 금지, .gitignore 처리됨):
#       HOMESERVER=user@your-server
#       PASSWORD=********           # ssh + sudo 공용 비밀번호
#   - sshpass 설치 (brew install hudochenkov/sshpass/sshpass)
#
# 사용: ./deploy.sh
set -euo pipefail

cd "$(dirname "$0")"

# --- 설정 ---
ENV_FILE="ssh.env"
REMOTE_DIR="/var/www/portfolio"
SITE_URL="https://portfolio.jklab.app"

# --- 사전 점검 ---
command -v sshpass >/dev/null || { echo "❌ sshpass 가 필요합니다: brew install hudochenkov/sshpass/sshpass"; exit 1; }
[[ -f "$ENV_FILE" ]] || { echo "❌ $ENV_FILE 가 없습니다 (HOMESERVER, PASSWORD)"; exit 1; }

set -a; source "$ENV_FILE"; set +a
: "${HOMESERVER:?ssh.env 에 HOMESERVER 가 없습니다}"
: "${PASSWORD:?ssh.env 에 PASSWORD 가 없습니다}"

ssh_run() { sshpass -p "$PASSWORD" ssh -o StrictHostKeyChecking=no -o ConnectTimeout=20 "$HOMESERVER" "$1"; }

# --- 1) 빌드 ---
echo "▶ 1/4  빌드 (npm run build)"
npm run build

# --- 2) 압축 & 업로드 ---
echo "▶ 2/4  업로드"
TARBALL="$(mktemp -t portfolio-dist.XXXXXX).tgz"
trap 'rm -f "$TARBALL"' EXIT
# --no-xattrs 로 macOS provenance 경고 제거
tar --no-xattrs -czf "$TARBALL" -C dist . 2>/dev/null || tar -czf "$TARBALL" -C dist .
sshpass -p "$PASSWORD" scp -o StrictHostKeyChecking=no "$TARBALL" "$HOMESERVER:/tmp/portfolio-dist.tgz"

# --- 3) 배포 (원자적 교체) ---
echo "▶ 3/4  배포 → $REMOTE_DIR"
ssh_run "echo '$PASSWORD' | sudo -S bash -c '
  set -e
  rm -rf ${REMOTE_DIR}.new && mkdir -p ${REMOTE_DIR}.new &&
  tar -xzf /tmp/portfolio-dist.tgz -C ${REMOTE_DIR}.new &&
  rm -rf ${REMOTE_DIR} && mv ${REMOTE_DIR}.new ${REMOTE_DIR} &&
  chown -R root:root ${REMOTE_DIR} &&
  rm -f /tmp/portfolio-dist.tgz
' 2>/dev/null"

# --- 4) nginx 리로드 ---
echo "▶ 4/4  nginx 검증 & 리로드"
ssh_run "echo '$PASSWORD' | sudo -S nginx -t 2>/dev/null && echo '$PASSWORD' | sudo -S systemctl reload nginx 2>/dev/null"

echo "✅ 배포 완료 → $SITE_URL"
