import type { AboutStat } from "@/api/aboutApi"

type CompanyOverviewProps = {
  eyebrow: string
  title: string
  descriptionOne: string
  descriptionTwo: string
  stats: AboutStat[]
}

export default function CompanyOverview({
  eyebrow,
  title,
  descriptionOne,
  descriptionTwo,
  stats,
}: CompanyOverviewProps) {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-2">
        <div>
          <span className="font-semibold tracking-wider text-blue-600 uppercase">
            {eyebrow}
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">{title}</h2>

          <p className="mt-6 leading-8 text-slate-600">{descriptionOne}</p>

          <p className="mt-5 leading-8 text-slate-600">{descriptionTwo}</p>
        </div>

        {stats.length > 0 && (
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center"
              >
                <div className="text-4xl font-bold text-blue-600">
                  {stat.value}
                </div>

                <p className="mt-3 text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
