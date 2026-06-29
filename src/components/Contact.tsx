import { useState } from 'react'
import { SectionTitle } from './ui'
import { profile } from '../data/resume'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    // 백엔드 없이 동작: 기본 메일 클라이언트로 작성된 메일을 엽니다.
    const subject = encodeURIComponent(`[Portfolio] ${name}님의 문의`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const field =
    'px-4 py-2 bg-[#1414149c] text-[var(--white)] border border-[var(--white-icon-tr)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--sec)]'

  return (
    <section id="contact" className="w-full border-t border-[#ffffff10] py-12">
      <div className="mx-auto max-w-5xl">
        <SectionTitle kicker="Let's talk" title="Contact" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="text-[var(--white-icon)]">
            <p className="mb-4">
              함께 성장할 팀, 새로운 기회나 협업에 대한 이야기는 언제든 환영합니다.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span>Location:</span>
                <span className="text-[var(--white)]">{profile.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Email:</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[var(--white)] hover:text-[var(--sec)]"
                >
                  {profile.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span>Phone:</span>
                <a
                  href={`tel:${profile.phone.replace(/-/g, '')}`}
                  className="text-[var(--white)] hover:text-[var(--sec)]"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
          </div>

          <div>
            {sent ? (
              <div className="flex h-full items-center justify-center text-lg text-[var(--white)]">
                ✅ 메일 클라이언트가 열렸어요. 감사합니다!
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <input name="name" placeholder="Name" required className={field} />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  className={field}
                />
                <textarea
                  name="message"
                  placeholder="Message"
                  rows={6}
                  required
                  className={`${field} resize-none`}
                />
                <button
                  type="submit"
                  className="rounded-lg border border-[var(--white-icon-tr)] bg-[var(--white-icon-tr)] px-4 py-2 text-[var(--white)] opacity-60 transition-opacity hover:opacity-100"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
