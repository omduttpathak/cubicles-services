import { stats } from "@/data/stats"

export default function StatsSection() {
  return (
    <section className="bg-blue-600 py-20">
      <div className="container mx-auto px-6">
        <div className="grid gap-10 text-center md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.id}>
              <h2 className="text-5xl font-bold text-white">{item.value}</h2>

              <p className="mt-3 text-lg text-blue-100">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
