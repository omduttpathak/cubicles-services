import { useEffect, useState, type ComponentType } from "react"
import {
  CheckCircle2,
  Clock,
  Cloud,
  Rocket,
  Settings,
  ShieldCheck,
  TrendingUp,
} from "lucide-react"

import {
  getHomepageBenefits,
  type HomepageBenefit,
} from "@/api/homepageBenefitsApi"

const fallbackBenefits: HomepageBenefit[] = [
  {
    id: 1,
    title: "Cloud Expertise",
    description:
      "AWS and Azure expertise to design, migrate and optimize enterprise workloads.",
    icon: "cloud",
    display_order: 1,
    is_active: true,
  },
]

const iconMap: Record<
  string,
  ComponentType<{ className?: string; size?: number }>
> = {
  cloud: Cloud,
  settings: Settings,
  "shield-check": ShieldCheck,
  rocket: Rocket,
  "trending-up": TrendingUp,
  clock: Clock,
}

type WhyChooseUsProps = {
  title: string
  description: string
}

export default function WhyChooseUs({ title, description }: WhyChooseUsProps) {
  const [benefits, setBenefits] = useState<HomepageBenefit[]>(fallbackBenefits)

  useEffect(() => {
    async function loadBenefits() {
      try {
        const response = await getHomepageBenefits()
        if (response.length > 0) {
          setBenefits(response)
        }
      } catch (error) {
        console.error("Unable to load homepage benefits:", error)
      }
    }

    void loadBenefits()
  }, [])

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">{title}</h2>
          <p className="mt-4 text-slate-600">{description}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = iconMap[benefit.icon.toLowerCase()] ?? CheckCircle2

            return (
              <div
                key={benefit.id}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 w-fit rounded-lg bg-blue-100 p-3">
                  <Icon className="text-blue-600" size={30} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {benefit.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
