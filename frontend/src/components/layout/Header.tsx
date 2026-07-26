import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"

import { getNavigation, type NavigationItem } from "@/api/navigationApi"
import { useSiteSettings } from "@/context/SiteSettingsContext"

import MobileMenu from "./MobileMenu"

const fallbackNavigation: NavigationItem[] = [
  {
    id: 1,
    title: "Home",
    url: "/",
    open_in_new_tab: false,
    display_order: 1,
  },
  {
    id: 2,
    title: "About",
    url: "/about",
    open_in_new_tab: false,
    display_order: 2,
  },
  {
    id: 3,
    title: "Services",
    url: "/services",
    open_in_new_tab: false,
    display_order: 3,
  },
  {
    id: 4,
    title: "Technologies",
    url: "/technologies",
    open_in_new_tab: false,
    display_order: 4,
  },
  {
    id: 5,
    title: "Case Studies",
    url: "/case-studies",
    open_in_new_tab: false,
    display_order: 5,
  },
  {
    id: 6,
    title: "Blogs",
    url: "/blogs",
    open_in_new_tab: false,
    display_order: 6,
  },
  {
    id: 7,
    title: "Careers",
    url: "/careers",
    open_in_new_tab: false,
    display_order: 7,
  },
  {
    id: 8,
    title: "Contact",
    url: "/contact",
    open_in_new_tab: false,
    display_order: 8,
  },
]

export default function Header() {
  const { settings } = useSiteSettings()

  const [navigationItems, setNavigationItems] =
    useState<NavigationItem[]>(fallbackNavigation)

  useEffect(() => {
    async function loadNavigation() {
      try {
        const response = await getNavigation()

        if (response.length > 0) {
          setNavigationItems(
            [...response].sort(
              (first, second) => first.display_order - second.display_order
            )
          )
        }
      } catch (error) {
        console.error("Unable to load website navigation:", error)
      }
    }

    void loadNavigation()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        <Link
          to="/"
          className="flex min-w-0 shrink-0 items-center gap-3"
          aria-label={`${settings.company_name} homepage`}
        >
          {settings.logo_url ? (
            <>
              <img
                src={settings.logo_url}
                alt={`${settings.company_name} logo`}
                className="h-11 w-auto max-w-48 object-contain"
              />

              <span className="hidden text-xl font-bold text-slate-900 xl:block">
                {settings.company_name}
              </span>
            </>
          ) : (
            <span className="text-2xl font-bold text-blue-600">
              {settings.company_name}
            </span>
          )}
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Primary navigation"
        >
          {navigationItems.map((item) => (
            <DesktopNavigationItem key={item.id} item={item} />
          ))}
        </nav>

        <div className="md:hidden">
          <MobileMenu items={navigationItems} />
        </div>
      </div>
    </header>
  )
}

function DesktopNavigationItem({ item }: { item: NavigationItem }) {
  const isContact = item.url === "/contact"
  const isInternal = item.url.startsWith("/")

  if (!isInternal) {
    return (
      <a
        href={item.url}
        target={item.open_in_new_tab ? "_blank" : undefined}
        rel={item.open_in_new_tab ? "noreferrer noopener" : undefined}
        className={
          isContact
            ? contactClassName
            : "font-medium whitespace-nowrap text-slate-700 transition hover:text-blue-600"
        }
      >
        {item.title}
      </a>
    )
  }

  if (isContact) {
    return (
      <Link
        to={item.url}
        target={item.open_in_new_tab ? "_blank" : undefined}
        rel={item.open_in_new_tab ? "noreferrer noopener" : undefined}
        className={contactClassName}
      >
        {item.title}
      </Link>
    )
  }

  return (
    <NavLink
      to={item.url}
      end={item.url === "/"}
      target={item.open_in_new_tab ? "_blank" : undefined}
      rel={item.open_in_new_tab ? "noreferrer noopener" : undefined}
      className={({ isActive }) =>
        isActive
          ? "font-semibold whitespace-nowrap text-blue-600"
          : "font-medium whitespace-nowrap text-slate-700 transition hover:text-blue-600"
      }
    >
      {item.title}
    </NavLink>
  )
}

const contactClassName =
  "rounded-xl bg-blue-600 px-5 py-3 font-semibold whitespace-nowrap text-white transition hover:bg-blue-700"
