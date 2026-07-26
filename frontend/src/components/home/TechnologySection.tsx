import { useEffect, useMemo, useState } from "react"
import { ArrowRight, Cpu, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"

import {
  getTechnologies,
  type TechnologyApiResponse,
} from "@/api/technologiesApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"

type TechnologySectionProps = {
  title: string
  description: string
}

export default function TechnologySection({
  title,
  description,
}: TechnologySectionProps) {
  const [technologies, setTechnologies] = useState<TechnologyApiResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadTechnologies() {
    try {
      setIsLoading(true)
      setHasError(false)

      const response = await getTechnologies()

      setTechnologies(response)
    } catch (error) {
      console.error(error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadTechnologies()
  }, [])

  const displayedTechnologies = useMemo(() => {
    return [...technologies]
      .sort((first, second) => {
        if (first.is_featured !== second.is_featured) {
          return first.is_featured ? -1 : 1
        }

        if (first.display_order !== second.display_order) {
          return first.display_order - second.display_order
        }

        return first.name.localeCompare(second.name)
      })
      .slice(0, 8)
  }, [technologies])

  if (isLoading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-6">
          <PageLoader message="Loading technologies..." />
        </div>
      </section>
    )
  }

  if (hasError) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-6">
          <ErrorState
            title="Unable to Load Technologies"
            message="Our technology capabilities could not be loaded."
            onRetry={() => {
              void loadTechnologies()
            }}
          />
        </div>
      </section>
    )
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-4xl font-bold text-slate-900">{title}</h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
        </div>

        {displayedTechnologies.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <Cpu className="mx-auto h-12 w-12 text-slate-400" />

            <h3 className="mt-5 text-2xl font-bold text-slate-900">
              Technologies Coming Soon
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              Our technology capabilities are being updated. Please check back
              soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayedTechnologies.map((technology) => (
              <Link
                key={technology.id}
                to={`/technologies/${technology.slug}`}
                className="group relative flex min-h-52 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                {technology.is_featured && (
                  <span className="absolute top-4 right-4 inline-flex items-center rounded-full bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700">
                    <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                    Featured
                  </span>
                )}

                <TechnologyVisual technology={technology} />

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {technology.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-blue-600">
                  {technology.category}
                </p>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                  {getPlainText(technology.description)}
                </p>

                <span className="mt-auto inline-flex items-center pt-5 text-sm font-semibold text-blue-600">
                  View Technology
                  <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        )}

        {displayedTechnologies.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              to="/technologies"
              className="inline-flex items-center rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore All Technologies
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

function TechnologyVisual({
  technology,
}: {
  technology: TechnologyApiResponse
}) {
  if (technology.logo_url) {
    return (
      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
        <img
          src={technology.logo_url}
          alt={`${technology.name} logo`}
          className="h-full w-full object-contain"
        />
      </div>
    )
  }

  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 px-2 text-center font-mono text-xs font-bold text-blue-700">
      {technology.icon || <Cpu className="h-7 w-7" />}
    </div>
  )
}

function getPlainText(value: string): string {
  const textarea = document.createElement("textarea")

  textarea.innerHTML = value
  const decodedOnce = textarea.value

  textarea.innerHTML = decodedOnce
  const decodedTwice = textarea.value

  return decodedTwice
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}
