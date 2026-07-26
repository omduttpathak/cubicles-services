import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  Cloud,
  RefreshCw,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react"

import { getServices, type Service } from "@/api/servicesApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"

const iconMap = {
  cloud: Cloud,
  workflow: Workflow,
  refresh: RefreshCw,
  shield: ShieldCheck,
}

type ServicesSectionProps = {
  title: string
  description: string
}

export default function ServicesSection({
  title,
  description,
}: ServicesSectionProps) {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadServices() {
    try {
      setIsLoading(true)
      setHasError(false)
      setServices(await getServices())
    } catch (error) {
      console.error(error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadServices()
  }, [])

  if (isLoading) {
    return <PageLoader message="Loading services..." />
  }

  if (hasError) {
    return (
      <ErrorState
        title="Unable to Load Services"
        message="Our services could not be loaded."
        onRetry={() => {
          void loadServices()
        }}
      />
    )
  }

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-semibold tracking-wider text-blue-600 uppercase">
            Our Services
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">{title}</h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">
              No Services Available
            </h3>

            <p className="mt-3 text-slate-600">
              Service information will appear here when available.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => {
              const Icon =
                iconMap[service.icon as keyof typeof iconMap] ?? Server

              return (
                <article
                  key={service.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <Server className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/services/${service.slug}`}
                    className="mt-8 inline-flex items-center font-semibold text-blue-600 transition group-hover:text-blue-700"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </article>
              )
            })}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore All Services
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
