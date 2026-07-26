import { useEffect, useState } from "react"
import {
  ArrowRight,
  Cloud,
  RefreshCw,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react"
import { Link } from "react-router-dom"

import { getServices, type Service } from "@/api/servicesApi"
import type { ServicesPageSettings } from "@/api/servicesPageApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"
import { Button } from "@/components/ui/button"

const iconMap = {
  cloud: Cloud,
  workflow: Workflow,
  refresh: RefreshCw,
  shield: ShieldCheck,
}

type ServicesSectionProps = {
  settings: ServicesPageSettings
}

export default function ServicesSection({ settings }: ServicesSectionProps) {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadServices() {
    try {
      setIsLoading(true)
      setHasError(false)

      const response = await getServices()

      setServices(response)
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

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold tracking-wider text-blue-600 uppercase">
            {settings.services_eyebrow}
          </span>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            {settings.services_title}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {settings.services_description}
          </p>
        </div>

        {isLoading ? (
          <PageLoader message="Loading services..." />
        ) : hasError ? (
          <ErrorState
            title="Unable to Load Services"
            message="The services could not be loaded. Please try again."
            onRetry={() => {
              void loadServices()
            }}
          />
        ) : services.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">
              {settings.services_empty_title}
            </h3>

            <p className="mt-3 text-slate-600">
              {settings.services_empty_description}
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
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>

                  <h3 className="text-2xl font-semibold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-6 space-y-2">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-slate-700"
                      >
                        <Server className="h-4 w-4 shrink-0 text-blue-600" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="mt-8">
                    <Link to={`/services/${service.slug}`}>
                      {settings.service_button_text}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
