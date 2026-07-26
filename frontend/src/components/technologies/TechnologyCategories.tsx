import { useEffect, useMemo, useState } from "react"
import { Cpu, ExternalLink, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"

import {
  getTechnologies,
  type TechnologyApiResponse,
} from "@/api/technologiesApi"
import type { TechnologyPageSettings } from "@/api/technologyPageApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"

type TechnologyGroup = {
  category: string
  technologies: TechnologyApiResponse[]
}

type TechnologyCategoriesProps = {
  settings: TechnologyPageSettings
}

export default function TechnologyCategories({
  settings,
}: TechnologyCategoriesProps) {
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

  const featuredTechnologies = useMemo(
    () => technologies.filter((technology) => technology.is_featured),
    [technologies]
  )

  const technologyGroups = useMemo<TechnologyGroup[]>(() => {
    const groups = new Map<string, TechnologyApiResponse[]>()

    technologies.forEach((technology) => {
      const existingGroup = groups.get(technology.category) ?? []

      existingGroup.push(technology)

      groups.set(technology.category, existingGroup)
    })

    return Array.from(groups.entries()).map(
      ([category, groupedTechnologies]) => ({
        category,
        technologies: groupedTechnologies,
      })
    )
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
            message="The technology capabilities could not be loaded."
            onRetry={() => {
              void loadTechnologies()
            }}
          />
        </div>
      </section>
    )
  }

  if (technologies.length === 0) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <Cpu className="mx-auto h-12 w-12 text-slate-400" />

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              {settings.empty_title}
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              {settings.empty_description}
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        {settings.show_featured && featuredTechnologies.length > 0 && (
          <div className="mb-16">
            <div className="mb-8">
              <p className="font-semibold tracking-wider text-blue-600 uppercase">
                {settings.featured_eyebrow}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {settings.featured_title}
              </h2>

              <p className="mt-3 max-w-3xl text-slate-600">
                {settings.featured_description}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredTechnologies.map((technology) => (
                <TechnologyCard
                  key={technology.id}
                  technology={technology}
                  featured
                />
              ))}
            </div>
          </div>
        )}

        {settings.show_categories && (
          <div>
            <div className="mb-10">
              <p className="font-semibold tracking-wider text-blue-600 uppercase">
                {settings.categories_eyebrow}
              </p>

              <h2 className="mt-3 text-4xl font-bold text-slate-900">
                {settings.categories_title}
              </h2>

              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                {settings.categories_description}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {technologyGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-bold text-slate-900">
                      {group.category}
                    </h3>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {group.technologies.length}{" "}
                      {group.technologies.length === 1
                        ? "technology"
                        : "technologies"}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {group.technologies.map((technology) => (
                      <TechnologyCard
                        key={technology.id}
                        technology={technology}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

type TechnologyCardProps = {
  technology: TechnologyApiResponse
  featured?: boolean
}

function TechnologyCard({ technology, featured = false }: TechnologyCardProps) {
  return (
    <Link
      to={`/technologies/${technology.slug}`}
      className={`group rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-md ${
        featured ? "border-purple-200 p-6" : "border-slate-200 p-4"
      }`}
    >
      <div className="flex items-start gap-4">
        <TechnologyVisual technology={technology} />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h4
              className={`font-bold text-slate-900 ${
                featured ? "text-lg" : "text-base"
              }`}
            >
              {technology.name}
            </h4>

            <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
          </div>

          {featured && (
            <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-purple-700">
              <Sparkles className="h-3.5 w-3.5" />
              Featured
            </div>
          )}

          <p
            className={`mt-2 text-slate-600 ${
              featured
                ? "line-clamp-3 text-sm leading-6"
                : "line-clamp-2 text-sm leading-5"
            }`}
          >
            {getPlainText(technology.description)}
          </p>
        </div>
      </div>
    </Link>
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

function TechnologyVisual({
  technology,
}: {
  technology: TechnologyApiResponse
}) {
  if (technology.logo_url) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
        <img
          src={technology.logo_url}
          alt={`${technology.name} logo`}
          className="h-8 w-8 object-contain"
        />
      </div>
    )
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 px-2 text-center font-mono text-[10px] font-bold text-blue-700">
      {technology.icon}
    </div>
  )
}
