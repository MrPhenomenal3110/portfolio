import { useEffect, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip'
import { Moon, Sun } from 'lucide-react'

type Mode = 'light' | 'dark'

function apply(mode: Mode) {
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(mode)
  root.style.colorScheme = mode
}

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>('light')

  useEffect(() => {
    setMode(
      document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    )
  }, [])

  const next: Mode = mode === 'dark' ? 'light' : 'dark'
  const label = `Switch to ${next} theme`

  return (
    <Tooltip type="label">
      <TooltipTrigger
        render={
          <Button
            className="grid size-10 place-items-center border-2 border-ink bg-transparent text-ink transition hover:bg-ink hover:text-paper"
            onClick={() => {
              apply(next)
              setMode(next)
              try {
                localStorage.setItem('theme', next)
              } catch {}
            }}
          />
        }
      >
        {mode === 'dark' ? (
          <Sun aria-hidden="true" className="size-4" />
        ) : (
          <Moon aria-hidden="true" className="size-4" />
        )}
      </TooltipTrigger>
      <TooltipContent sideOffset={8}>{label}</TooltipContent>
    </Tooltip>
  )
}
