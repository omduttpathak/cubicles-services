import { useEffect, useState } from "react"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { Link, useParams } from "react-router-dom"

import { getServiceBySlug, type Service } from "@/api/servicesApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"
import RichTextContent from "@/components/common/RichTextContent"
import SEO from "@/components/seo/SEO"

export default function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>()

  const [service, setService] = useState<Service | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [notFound, setNotFound] = useState(false)

  async function loadService() {
    if (!slug) {
      setNotFound(true)
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setHasError(false)
      setNotFound(false)

      const response = await getServiceBySlug(slug)

      setService(response)
    } catch (error: unknown) {
      console.error(error)

      const status =
        typeof error === "object" && error !== null && "response" in error
          ? (
              error as {
                response?: {
                  status?: number
                }
              }
            ).response?.status
          : undefined

      if (status === 404) {
        setNotFound(true)
      } else {
        setHasError(true)
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadService()
  }, [slug])

  if (isLoading) {
    return <PageLoader message="Loading service..." />
  }

  if (notFound) {
    return (
      <ErrorState
        title="Service Not Found"
        message="The requested service does not exist or is no longer available."
      />
    )
  }

  if (hasError || !service) {
    return (
      <ErrorState
        title="Unable to Load Service"
        message="The service details could not be loaded."
        onRetry={() => {
          void loadService()
        }}
      />
    )
  }

  return (
    <>
      <SEO title={service.seoTitle} description={service.seoDescription} />

      <section className="bg-slate-950 py-20 text-white">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/services"
              className="inline-flex items-center text-sm font-semibold text-blue-300 transition hover:text-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Services
            </Link>

            <p className="mt-10 font-semibold tracking-wider text-blue-400 uppercase">
              Service
            </p>

            <h1 className="mt-4 text-4xl font-bold md:text-5xl">
              {service.heroTitle}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {service.heroDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="font-semibold tracking-wider text-blue-600 uppercase">
                Overview
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {service.title}
              </h2>

              <RichTextContent content={service.description} className="mt-6" />
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <h2 className="text-xl font-bold text-slate-900">
                Key Capabilities
              </h2>

              <ul className="mt-6 space-y-4">
                {service.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-blue-600 py-16 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Speak with our technology experts about your requirements and
            transformation goals.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-lg bg-white px-7 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Contact Our Experts
          </Link>
        </div>
      </section>
    </>
  )
}
