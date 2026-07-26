import { useEffect, useMemo, useState } from "react"
import { Globe } from "lucide-react"
import { Link } from "react-router-dom"

import { getFooterLinks, type FooterLink } from "@/api/footerLinksApi"
import { useSiteSettings } from "@/context/SiteSettingsContext"

const fallbackFooterLinks: FooterLink[] = [
  {
    id: 1,
    group_name: "Services",
    title: "AWS Cloud Migration",
    url: "/services/cloud-migration",
    open_in_new_tab: false,
    display_order: 1,
  },
  {
    id: 2,
    group_name: "Services",
    title: "Azure Cloud Migration",
    url: "/services/cloud-migration",
    open_in_new_tab: false,
    display_order: 2,
  },
  {
    id: 3,
    group_name: "Services",
    title: "DevOps Engineering",
    url: "/services/devops-engineering",
    open_in_new_tab: false,
    display_order: 3,
  },
  {
    id: 4,
    group_name: "Services",
    title: "Application Modernization",
    url: "/services/application-modernization",
    open_in_new_tab: false,
    display_order: 4,
  },
  {
    id: 5,
    group_name: "Company",
    title: "About",
    url: "/about",
    open_in_new_tab: false,
    display_order: 1,
  },
  {
    id: 6,
    group_name: "Company",
    title: "Careers",
    url: "/careers",
    open_in_new_tab: false,
    display_order: 2,
  },
  {
    id: 7,
    group_name: "Company",
    title: "Blogs",
    url: "/blogs",
    open_in_new_tab: false,
    display_order: 3,
  },
  {
    id: 8,
    group_name: "Company",
    title: "Case Studies",
    url: "/case-studies",
    open_in_new_tab: false,
    display_order: 4,
  },
]

type FooterLinkGroup = {
  name: string
  links: FooterLink[]
}

export default function Footer() {
  const { settings } = useSiteSettings()

  const [footerLinks, setFooterLinks] =
    useState<FooterLink[]>(fallbackFooterLinks)

  useEffect(() => {
    async function loadFooterLinks() {
      try {
        const response = await getFooterLinks()

        if (response.length > 0) {
          setFooterLinks(response)
        }
      } catch (error) {
        console.error("Unable to load footer links:", error)
      }
    }

    void loadFooterLinks()
  }, [])

  const footerGroups = useMemo<FooterLinkGroup[]>(() => {
    const groups = new Map<string, FooterLink[]>()

    footerLinks.forEach((item) => {
      const existingLinks = groups.get(item.group_name) ?? []

      existingLinks.push(item)
      groups.set(item.group_name, existingLinks)
    })

    return Array.from(groups.entries()).map(([name, links]) => ({
      name,
      links: [...links].sort(
        (first, second) =>
          first.display_order - second.display_order || first.id - second.id
      ),
    }))
  }, [footerLinks])

  const socialLinks = [
    {
      label: "LinkedIn",
      url: settings.linkedin_url,
      icon: Globe,
    },
    {
      label: "Facebook",
      url: settings.facebook_url,
      icon: Globe,
    },
    {
      label: "X / Twitter",
      url: settings.twitter_url,
      icon: Globe,
    },
    {
      label: "YouTube",
      url: settings.youtube_url,
      icon: Globe,
    },
  ].filter(
    (
      item
    ): item is {
      label: string
      url: string
      icon: typeof Globe
    } => Boolean(item.url)
  )

  return (
    <footer className="mt-20 bg-slate-950 text-white">
      <div className="container mx-auto grid gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          {settings.logo_url ? (
            <img
              src={settings.logo_url}
              alt={`${settings.company_name} logo`}
              className="h-12 w-auto max-w-48 object-contain"
            />
          ) : (
            <h2 className="text-xl font-bold">{settings.company_name}</h2>
          )}

          <p className="mt-4 leading-7 text-slate-400">
            {settings.footer_description}
          </p>

          {socialLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon

                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={item.label}
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          )}
        </div>

        {footerGroups.map((group) => (
          <div key={group.name}>
            <h3 className="mb-4 font-semibold">{group.name}</h3>

            <ul className="space-y-2 text-slate-400">
              {group.links.map((item) => (
                <li key={item.id}>
                  <FooterLinkItem item={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-4 font-semibold">Contact</h3>

          <a
            href={`mailto:${settings.contact_email}`}
            className="break-all text-slate-400 transition hover:text-white"
          >
            {settings.contact_email}
          </a>

          {settings.contact_phone && (
            <a
              href={`tel:${settings.contact_phone}`}
              className="mt-3 block text-slate-400 transition hover:text-white"
            >
              {settings.contact_phone}
            </a>
          )}

          {settings.address && (
            <p className="mt-3 leading-7 whitespace-pre-line text-slate-400">
              {settings.address}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-5 text-center text-slate-500">
        {settings.copyright_text}
      </div>
    </footer>
  )
}

function FooterLinkItem({ item }: { item: FooterLink }) {
  const className = "transition hover:text-white"
  const isInternal = item.url.startsWith("/")

  if (isInternal) {
    return (
      <Link
        to={item.url}
        target={item.open_in_new_tab ? "_blank" : undefined}
        rel={item.open_in_new_tab ? "noreferrer noopener" : undefined}
        className={className}
      >
        {item.title}
      </Link>
    )
  }

  return (
    <a
      href={item.url}
      target={item.open_in_new_tab ? "_blank" : undefined}
      rel={item.open_in_new_tab ? "noreferrer noopener" : undefined}
      className={className}
    >
      {item.title}
    </a>
  )
}
