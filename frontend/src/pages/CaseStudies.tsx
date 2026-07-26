import { useEffect, useMemo, useState } from "react"
import { ArrowRight, CheckCircle2, Search } from "lucide-react"
import { Link } from "react-router-dom"

import { getCaseStudies, type CaseStudy } from "@/api/caseStudiesApi"
import {
  getCaseStudiesPageSettings,
  type CaseStudiesPageSettings,
} from "@/api/caseStudiesPageApi"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"
import SEO from "@/components/seo/SEO"

export default function CaseStudies() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([])
  const [settings, setSettings] = useState<CaseStudiesPageSettings | null>(null)

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState("all")

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadPage() {
    try {
      setIsLoading(true)
      setHasError(false)

      const [caseStudiesResponse, settingsResponse] = await Promise.all([
        getCaseStudies(),
        getCaseStudiesPageSettings(),
      ])

      setCaseStudies(caseStudiesResponse)
      setSettings(settingsResponse)
    } catch (error) {
      console.error("Unable to load Case Studies page:", error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadPage()
  }, [])

  const industries = useMemo(() => {
    return Array.from(
      new Set(caseStudies.map((caseStudy) => caseStudy.industry))
    ).sort()
  }, [caseStudies])

  const filteredCaseStudies = useMemo(() => {
    const keyword = searchTerm.toLowerCase().trim()

    return caseStudies.filter((caseStudy) => {
      const matchesSearch =
        !keyword ||
        caseStudy.title.toLowerCase().includes(keyword) ||
        caseStudy.summary.toLowerCase().includes(keyword) ||
        caseStudy.industry.toLowerCase().includes(keyword) ||
        caseStudy.service.toLowerCase().includes(keyword) ||
        caseStudy.technologies.some((technology) =>
          technology.toLowerCase().includes(keyword)
        )

      const matchesIndustry =
        selectedIndustry === "all" || caseStudy.industry === selectedIndustry

      return matchesSearch && matchesIndustry
    })
  }, [caseStudies, searchTerm, selectedIndustry])

  if (isLoading) {
    return <PageLoader message="Loading case studies..." />
  }

  if (hasError || !settings) {
    return (
      <ErrorState
        title="Unable to Load Case Studies"
        message="The case studies could not be loaded."
        onRetry={() => {
          void loadPage()
        }}
      />
    )
  }

  const hasFilters = Boolean(searchTerm.trim() || selectedIndustry !== "all")

  return (
    <>
      <SEO title={settings.seo_title} description={settings.seo_description} />

      {settings.show_hero && (
        <section className="bg-slate-950 py-20 text-white">
          <div className="container mx-auto px-6 text-center">
            <p className="font-semibold tracking-wider text-blue-400 uppercase">
              {settings.hero_eyebrow}
            </p>

            <h1 className="mt-4 text-4xl font-bold md:text-5xl">
              {settings.hero_title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {settings.hero_description}
            </p>
          </div>
        </section>
      )}

      {settings.show_case_studies && (
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto px-6">
            {settings.show_filters && (
              <div className="mb-10 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm lg:flex-row lg:items-center">
                <div className="relative w-full max-w-xl">
                  <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder={settings.search_placeholder}
                    className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-12 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <select
                  value={selectedIndustry}
                  onChange={(event) => setSelectedIndustry(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:max-w-xs"
                >
                  <option value="all">{settings.all_industries_label}</option>

                  {industries.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedIndustry("all")
                    }}
                    className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {settings.clear_filters_text}
                  </button>
                )}
              </div>
            )}

            {filteredCaseStudies.length === 0 ? (
              <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900">
                  {settings.empty_title}
                </h2>

                <p className="mt-3 text-slate-600">
                  {hasFilters
                    ? settings.filtered_empty_description
                    : settings.empty_description}
                </p>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-2">
                {filteredCaseStudies.map((caseStudy) => (
                  <article
                    key={caseStudy.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {caseStudy.imageUrl ? (
                      <img
                        src={caseStudy.imageUrl}
                        alt={caseStudy.title}
                        className="h-56 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-56 items-center justify-center bg-gradient-to-br from-slate-950 to-blue-700 px-8 text-center">
                        <div>
                          <p className="text-sm font-semibold tracking-wider text-blue-300 uppercase">
                            {caseStudy.industry}
                          </p>

                          <p className="mt-3 text-2xl font-bold text-white">
                            {caseStudy.service}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-7">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                          {caseStudy.industry}
                        </span>

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                          {caseStudy.service}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl leading-8 font-bold text-slate-900">
                        {caseStudy.title}
                      </h2>

                      <p className="mt-4 leading-7 text-slate-600">
                        {caseStudy.summary}
                      </p>

                      {settings.show_results &&
                        caseStudy.results.length > 0 && (
                          <div className="mt-6">
                            <h3 className="font-semibold text-slate-900">
                              {settings.results_heading}
                            </h3>

                            <ul className="mt-3 space-y-2">
                              {caseStudy.results.slice(0, 3).map((result) => (
                                <li
                                  key={result}
                                  className="flex items-start gap-2 text-sm text-slate-600"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />

                                  <span>{result}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      {settings.show_technologies &&
                        caseStudy.technologies.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {caseStudy.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        )}

                      <Link
                        to={`/case-studies/${caseStudy.slug}`}
                        className="mt-8 inline-flex items-center font-semibold text-blue-600 transition group-hover:text-blue-700"
                      >
                        {settings.view_button_text}

                        <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
