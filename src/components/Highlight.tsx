import { Fragment } from 'react'

// 숫자 + 단위(%, s, 초, 개, 여 개, 개국, 개월, ms) 와 "0.6s → 0.3s" 같은 변화 표현을 굵게 강조한다.
// "React 19" 처럼 단위 없는 숫자는 건드리지 않는다.
const NUM = String.raw`\d[\d.,]*(?:~\d[\d.,]*)?\s*(?:ms|s|초|%|개월|개국|여\s?개|개)`
const PATTERN = new RegExp(`(${NUM}(?:\\s*→\\s*${NUM})?)`, 'g')

export default function Highlight({ text }: { text: string }) {
  const parts = text.split(PATTERN)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-[var(--sec-light)]">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
