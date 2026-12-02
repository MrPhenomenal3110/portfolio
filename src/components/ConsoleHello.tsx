import { useEffect } from 'react'
import { site } from '#/lib/site'

let greeted = false

const accent = 'color: #ff4d17;'
const mono = 'font: 12px/1.25 ui-monospace, Menlo, monospace;'

// "PREM", ".", "SHAH" in figlet's ANSI Shadow font, kept apart so the dot can be orange like the logo.
const wordmark: Array<[string, string, string]> = [
  [
    '██████╗ ██████╗ ███████╗███╗   ███╗',
    '   ',
    '███████╗██╗  ██╗ █████╗ ██╗  ██╗',
  ],
  [
    '██╔══██╗██╔══██╗██╔════╝████╗ ████║',
    '   ',
    '██╔════╝██║  ██║██╔══██╗██║  ██║',
  ],
  [
    '██████╔╝██████╔╝█████╗  ██╔████╔██║',
    '   ',
    '███████╗███████║███████║███████║',
  ],
  [
    '██╔═══╝ ██╔══██╗██╔══╝  ██║╚██╔╝██║',
    '   ',
    '╚════██║██╔══██║██╔══██║██╔══██║',
  ],
  [
    '██║     ██║  ██║███████╗██║ ╚═╝ ██║',
    '██╗',
    '███████║██║  ██║██║  ██║██║  ██║',
  ],
  [
    '╚═╝     ╚═╝  ╚═╝╚══════╝╚═╝     ╚═╝',
    '╚═╝',
    '╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝',
  ],
]

// The hero's engineering drawing, redrawn in box characters.
const stages: Array<[string, string]> = [
  ['{ ? } ──▶ [■]', 'Discover'],
  ['o──o──o──●', 'Map the states'],
  ['[▪] [▪] [▪]', 'Build into their tools'],
  ['┊ [■■■] ┊', 'Ship on their infra'],
  ['[ ] ──▶ [≡]', 'Carry it forward'],
]

function drawing() {
  const inner = 46
  const row = (text: string) => `│ ${text.padEnd(inner - 1)}│`
  const parts: Array<[string, string]> = [
    [`┌${'─'.repeat(inner)}┐\n`, ''],
    [`${row(`HOW I DEPLOY AI${'DWG. 01'.padStart(inner - 17)}`)}\n`, ''],
    [`├${'─'.repeat(inner)}┤\n`, ''],
  ]
  stages.forEach(([figure, title], i) => {
    const num = String(i + 1).padStart(2, '0')
    const rest = ` ─ ${figure.padEnd(17)}${title}`
    parts.push(['│ ', ''], [num, accent], [`${rest.padEnd(inner - 3)}│\n`, ''])
    if (i < stages.length - 1) parts.push([`${row(' │')}\n`, ''])
  })
  parts.push(
    [`${row(' └──▶ learnings loop back to 01')}\n`, ''],
    [`└${'─'.repeat(inner)}┘`, ''],
  )
  return parts
}

// A note, with a small drawing, for anyone who opens dev tools to see how the site is built.
export function ConsoleHello() {
  useEffect(() => {
    if (greeted) return
    greeted = true

    const parts: Array<[string, string]> = []
    for (const [prem, dot, shah] of wordmark) {
      parts.push([prem, ''], [dot, accent], [`${shah}\n`, ''])
    }
    parts.push(['\n', ''], ...drawing(), ['\n\n', ''])
    parts.push(
      [
        "You're inspecting the source.\n",
        `${accent} font: 700 16px/1.6 system-ui, sans-serif;`,
      ],
      [
        `We should talk: ${site.email}\n`,
        'font: 13px/1.6 system-ui, sans-serif;',
      ],
      [
        `The agent-readable version of this site: ${window.location.origin}/llms.txt`,
        'font: 12px/1.6 system-ui, sans-serif; opacity: 0.7;',
      ],
    )

    // Called through a bound reference: TanStack's dev tools rewrite literal console.log calls
    // to prepend a source link, which would push the %c format string out of first place.
    const log = console.log.bind(console)
    log(
      parts.map(([text]) => `%c${text}`).join(''),
      ...parts.map(([, style]) =>
        style.includes('font:') ? style : mono + style,
      ),
    )
  }, [])
  return null
}
