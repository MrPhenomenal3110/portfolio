import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useRouter } from '@tanstack/react-router'

// Internal links in MDX navigate in place like the rest of the site; external links open in a new tab.
export function MdxLink({
  href = '',
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const router = useRouter()
  if (!href.startsWith('/')) {
    return <a href={href} target="_blank" rel="noreferrer" {...props} />
  }
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return
    e.preventDefault()
    void router.navigate({ href })
  }
  return <a href={href} onClick={onClick} {...props} />
}
