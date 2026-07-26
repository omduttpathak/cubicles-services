import { useEffect, useState } from "react"

import {
  getContactPageSettings,
  type ContactPageSettings,
} from "@/api/contactPageApi"
import Breadcrumb from "@/components/common/Breadcrumb"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"
import SEO from "@/components/common/SEO"
import ContactForm from "@/components/contact/ContactForm"

export default function Contact() {
  const [settings, setSettings] = useState<ContactPageSettings | null>(null)

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadContactPage() {
    try {
      setIsLoading(true)
      setHasError(false)

      const response = await getContactPageSettings()

      setSettings(response)
    } catch (error) {
      console.error("Unable to load Contact page:", error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadContactPage()
  }, [])

  if (isLoading) {
    return <PageLoader message="Loading Contact page..." />
  }

  if (hasError || !settings) {
    return (
      <ErrorState
        title="Unable to Load Contact Page"
        message="The Contact page content could not be loaded."
        onRetry={() => {
          void loadContactPage()
        }}
      />
    )
  }

  return (
    <>
      <SEO title={settings.seo_title} description={settings.seo_description} />

      <section className="bg-slate-50 py-20">
        <div className="container mx-auto max-w-5xl px-6">
          {settings.show_breadcrumb && (
            <Breadcrumb
              items={[
                {
                  label: "Home",
                  href: "/",
                },
                {
                  label: "Contact",
                },
              ]}
            />
          )}

          <p className="font-semibold tracking-wider text-blue-600 uppercase">
            {settings.hero_eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            {settings.hero_title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {settings.hero_description}
          </p>

          {settings.show_form && (
            <div className="mt-12">
              <ContactForm settings={settings} />
            </div>
          )}
        </div>
      </section>
    </>
  )
}
