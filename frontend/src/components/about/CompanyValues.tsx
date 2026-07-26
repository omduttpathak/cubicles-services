import type { AboutValue } from "@/api/aboutApi"
import SectionHeader from "@/components/common/SectionHeader"

type CompanyValuesProps = {
  eyebrow: string
  title: string
  description: string
  values: AboutValue[]
}

export default function CompanyValues({
  eyebrow,
  title,
  description,
  values,
}: CompanyValuesProps) {
  if (values.length === 0) {
    return null
  }

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.id}
              className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-lg"
            >
              <h3 className="text-2xl font-bold text-slate-900">
                {value.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
