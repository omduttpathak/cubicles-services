import { useEffect, useState } from "react"

import { getHomepageStats, type HomepageStat } from "@/api/homepageStatsApi"
import SectionHeader from "@/components/common/SectionHeader"

const fallbackStats: HomepageStat[] = [
  {
    id: 1,
    value: "150+",
    title: "Projects Delivered",
    display_order: 1,
    is_active: true,
  },
]

type StatsSectionProps = {
  title: string
  description: string
}

export default function StatsSection({
  title,
  description,
}: StatsSectionProps) {
  const [stats, setStats] = useState<HomepageStat[]>(fallbackStats)

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await getHomepageStats()
        if (response.length > 0) {
          setStats(response)
        }
      } catch (error) {
        console.error("Unable to load homepage statistics:", error)
      }
    }

    void loadStats()
  }, [])

  return (
    <section className="bg-blue-600 py-20 text-white">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Our Impact"
          title={title}
          description={description}
          className="text-white"
        />

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-sm"
            >
              <h3 className="text-5xl font-bold">{item.value}</h3>
              <p className="mt-4 text-lg text-blue-100">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
