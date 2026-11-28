import { Button } from '@ui-sdk/react/button'
import { toast } from '@ui-sdk/react/toast'
import { Copy } from 'lucide-react'
import { site } from '#/lib/site'

export function CopyEmail({
  className = 'btn btn-ghost',
}: {
  className?: string
}) {
  return (
    <Button
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email)
          toast('Email copied', { description: site.email })
        } catch {
          window.location.href = `mailto:${site.email}`
        }
      }}
    >
      <span className="btn-face">
        <Copy aria-hidden="true" className="size-4" />
        Copy email
      </span>
    </Button>
  )
}
