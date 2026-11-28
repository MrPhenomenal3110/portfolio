import { Link } from '@tanstack/react-router'
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from '@ui-sdk/react/drawer'
import { Menu, X } from 'lucide-react'
import { nav, site } from '#/lib/site'
import { LogoMark } from './LogoMark'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 no-underline"
          aria-label={`${site.name}, home`}
        >
          <LogoMark className="size-9 transition group-hover:rotate-[-8deg]" />
          <span className="font-display text-xl font-bold tracking-tight">
            prem<span className="text-accent">.</span>shah
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="ml-auto hidden items-center gap-1 md:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 font-mono text-[0.8rem] tracking-wide uppercase no-underline transition"
              activeProps={{ className: 'bg-ink text-paper' }}
              inactiveProps={{ className: 'hover:text-accent-ink' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <ThemeToggle />
          <Drawer side="right" preventEdgeSwipe>
            <DrawerTrigger
              aria-label="Open menu"
              className="grid size-10 place-items-center border-2 border-ink bg-transparent text-ink md:hidden"
            >
              <Menu aria-hidden="true" className="size-4" />
            </DrawerTrigger>
            <DrawerBackdrop />
            <DrawerContent className="flex h-full w-[min(22rem,85vw)] flex-col gap-8 p-6">
              <div className="flex items-center justify-between">
                <DrawerTitle className="kicker">Menu</DrawerTitle>
                <DrawerClose
                  aria-label="Close menu"
                  className="grid size-10 place-items-center border-2 border-ink bg-transparent text-ink"
                >
                  <X aria-hidden="true" className="size-4" />
                </DrawerClose>
              </div>
              <nav aria-label="Mobile" className="flex flex-col">
                {[{ to: '/', label: 'Home' } as const, ...nav].map((item) => (
                  <DrawerClose
                    key={item.to}
                    render={<Link to={item.to} />}
                    className="display border-b-2 border-line bg-transparent py-4 text-left text-5xl text-ink no-underline"
                  >
                    {item.label}
                  </DrawerClose>
                ))}
              </nav>
              <a
                href={`mailto:${site.email}`}
                className="mt-auto font-mono text-sm link-underline"
              >
                {site.email}
              </a>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  )
}
