import { useEffect, useState, type ComponentType } from "react"
import {
  Building2,
  Factory,
  HeartPulse,
  Landmark,
  Radio,
  ShoppingCart,
} from "lucide-react"

import {
  getHomepageIndustries,
  type HomepageIndustry,
} from "@/api/homepageIndustriesApi"

const fallbackIndustries: HomepageIndustry[] = [
  {
    id: 1,
    title: "Healthcare",
    description:
      "Secure healthcare platforms with cloud solutions designed for reliability and compliance.",
    icon: "heart-pulse",
    display_order: 1,
    is_active: true,
  },
]

const iconMap: Record<
  string,
  ComponentType<{ className?: string; size?: number }>
> = {
  "heart-pulse": HeartPulse,
  landmark: Landmark,
  "shopping-cart": ShoppingCart,
  factory: Factory,
  radio: Radio,
  "building-2": Building2,
}

type IndustriesSectionProps = {
  title: string
  description: string
}

export default function IndustriesSection({
  title,
  description,
}: IndustriesSectionProps) {
  const [industries, setIndustries] =
    useState<HomepageIndustry[]>(fallbackIndustries)

  useEffect(() => {
    async function loadIndustries() {
      try {
        const response = await getHomepageIndustries()
        if (response.length > 0) {
          setIndustries(response)
        }
      } catch (error) {
        console.error("Unable to load homepage industries:", error)
      }
    }

    void loadIndustries()
  }, [])

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">{title}</h2>
          <p className="mt-4 text-slate-600">{description}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = iconMap[industry.icon.toLowerCase()] ?? Building2

            return (
              <div
                key={industry.id}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 w-fit rounded-lg bg-blue-100 p-3">
                  <Icon className="text-blue-600" size={30} />
                </div>
                <h3 className="text-xl font-semibold">{industry.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {industry.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
