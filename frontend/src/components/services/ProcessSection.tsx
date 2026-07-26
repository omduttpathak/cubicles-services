import type { ServicesPageSettings } from "@/api/servicesPageApi"
import { processSteps } from "@/data/process"

type ProcessSectionProps = {
  settings: ServicesPageSettings
}

export default function ProcessSection({ settings }: ProcessSectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="text-center">
          <span className="font-semibold tracking-wider text-blue-600 uppercase">
            {settings.process_eyebrow}
          </span>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            {settings.process_title}
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
            {settings.process_description}
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                {item.step}
              </div>

              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
