import { Link } from 'react-router-dom'

/** Renders "[text](href)" markup inside a plain string as inline links. Internal hrefs start with "/". */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!m) return part
        const [, label, href] = m
        return href.startsWith('/')
          ? <Link key={i} className="inline-link" to={href}>{label}</Link>
          : <a key={i} className="inline-link" href={href} target="_blank" rel="noreferrer">{label}</a>
      })}
    </>
  )
}
