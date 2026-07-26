import { useEffect, useMemo, useState } from "react"
import { ArrowRight, BriefcaseBusiness, CalendarDays } from "lucide-react"
import { Link } from "react-router-dom"

import { getCaseStudies, type CaseStudy } from "@/api/caseStudiesApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"

type CaseStudyPreviewProps = {
  title: string
  description: string
}

export default function CaseStudyPreview({
  title,
  description,
}: CaseStudyPreviewProps) {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadCaseStudies() {
    try {
      setIsLoading(true)
      setHasError(false)

      const response = await getCaseStudies()

      setCaseStudies(response)
    } catch (error) {
      console.error(error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadCaseStudies()
  }, [])

  const displayedCaseStudies = useMemo(
    () =>
      [...caseStudies]
        .sort(
          (first, second) =>
            new Date(second.publishedAt).getTime() -
            new Date(first.publishedAt).getTime()
        )
        .slice(0, 3),
    [caseStudies]
  )

  if (isLoading) {
    return (
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-6">
          <PageLoader message="Loading case studies..." />
        </div>
      </section>
    )
  }

  if (hasError) {
    return (
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-6">
          <ErrorState
            title="Unable to Load Case Studies"
            message="Our featured case studies could not be loaded."
            onRetry={() => {
              void loadCaseStudies()
            }}
          />
        </div>
      </section>
    )
  }

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-4xl font-bold text-slate-900">{title}</h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
        </div>

        {displayedCaseStudies.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <BriefcaseBusiness className="mx-auto h-12 w-12 text-slate-400" />

            <h3 className="mt-5 text-2xl font-bold text-slate-900">
              Case Studies Coming Soon
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              Customer success stories will appear here when published.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {displayedCaseStudies.map((caseStudy) => (
              <article
                key={caseStudy.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                {caseStudy.imageUrl ? (
                  <Link
                    to={`/case-studies/${caseStudy.slug}`}
                    className="block overflow-hidden"
                  >
                    <img
                      src={caseStudy.imageUrl}
                      alt={caseStudy.title}
                      className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </Link>
                ) : (
                  <div className="flex h-52 items-center justify-center bg-blue-50">
                    <BriefcaseBusiness className="h-14 w-14 text-blue-300" />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {caseStudy.industry}
                    </span>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {caseStudy.service}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl leading-7 font-bold text-slate-900">
                    <Link
                      to={`/case-studies/${caseStudy.slug}`}
                      className="transition hover:text-blue-600"
                    >
                      {caseStudy.title}
                    </Link>
                  </h3>

                  <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
                    {caseStudy.summary}
                  </p>

                  <div className="mt-5 flex items-center text-xs text-slate-500">
                    <CalendarDays className="mr-2 h-4 w-4" />

                    {new Date(caseStudy.publishedAt).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </div>

                  <Link
                    to={`/case-studies/${caseStudy.slug}`}
                    className="mt-6 inline-flex items-center font-semibold text-blue-600"
                  >
                    View Case Study
                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {displayedCaseStudies.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              to="/case-studies"
              className="inline-flex items-center rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore All Case Studies
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
