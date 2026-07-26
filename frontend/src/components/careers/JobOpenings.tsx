import { useEffect, useState } from "react"
import { Briefcase, Clock, MapPin, Send } from "lucide-react"

import type { CareerPageSettings } from "@/api/careerPageApi"
import { getJobOpenings, type PublicJobOpening } from "@/api/jobOpeningsApi"
import CareerApplicationForm from "@/components/careers/CareerApplicationForm"
import ErrorState from "@/components/common/ErrorState"
import PageLoader from "@/components/common/PageLoader"

type SelectedJob = {
  title: string
  experience: string
}

type JobOpeningsProps = {
  settings: CareerPageSettings
}

export default function JobOpenings({ settings }: JobOpeningsProps) {
  const [jobs, setJobs] = useState<PublicJobOpening[]>([])
  const [selectedJob, setSelectedJob] = useState<SelectedJob | null>(null)

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  async function loadJobOpenings() {
    try {
      setIsLoading(true)
      setHasError(false)

      const response = await getJobOpenings()

      setJobs(response)
    } catch (error) {
      console.error("Unable to load job openings:", error)
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadJobOpenings()
  }, [])

  return (
    <>
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <p className="font-semibold tracking-wider text-blue-600 uppercase">
              {settings.openings_eyebrow}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              {settings.openings_title}
            </h2>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              {settings.openings_description}
            </p>
          </div>

          {isLoading ? (
            <PageLoader message="Loading job openings..." />
          ) : hasError ? (
            <ErrorState
              title="Unable to Load Job Openings"
              message="The current job openings could not be loaded."
              onRetry={() => {
                void loadJobOpenings()
              }}
            />
          ) : jobs.length === 0 ? (
            <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
              <Briefcase className="mx-auto h-12 w-12 text-slate-400" />

              <h3 className="mt-5 text-2xl font-bold text-slate-900">
                {settings.empty_title}
              </h3>

              <p className="mt-3 text-slate-600">
                {settings.empty_description}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job) => (
                <article
                  key={job.id}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-2xl font-semibold text-slate-900">
                        {job.title}
                      </h3>

                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-slate-600">
                        <span className="flex items-center gap-2">
                          <MapPin className="h-[18px] w-[18px] text-blue-600" />
                          {job.location}
                        </span>

                        <span className="flex items-center gap-2">
                          <Briefcase className="h-[18px] w-[18px] text-blue-600" />
                          {job.employment_type}
                        </span>

                        <span className="flex items-center gap-2">
                          <Clock className="h-[18px] w-[18px] text-blue-600" />
                          {job.experience}
                        </span>
                      </div>

                      <p className="mt-6 max-w-4xl leading-7 text-slate-600">
                        {job.short_description}
                      </p>

                      {job.skills.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {job.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedJob({
                          title: job.title,
                          experience: job.experience,
                        })
                      }
                      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      {settings.apply_button_text}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CareerApplicationForm
        position={selectedJob?.title ?? ""}
        defaultExperience={selectedJob?.experience}
        settings={settings}
        isOpen={selectedJob !== null}
        onClose={() => setSelectedJob(null)}
      />
    </>
  )
}
