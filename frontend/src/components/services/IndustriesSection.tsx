import {
  Building2,
  Factory,
  Hospital,
  Landmark,
  RadioTower,
  ShoppingCart,
} from "lucide-react"

import type { ServicesPageSettings } from "@/api/servicesPageApi"
import { industries } from "@/data/industries"

const iconMap = {
  hospital: Hospital,
  landmark: Landmark,
  "shopping-cart": ShoppingCart,
  factory: Factory,
  tower: RadioTower,
  building: Building2,
}

type IndustriesSectionProps = {
  settings: ServicesPageSettings
}

export default function IndustriesSection({
  settings,
}: IndustriesSectionProps) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-semibold tracking-widest text-blue-600 uppercase">
            {settings.industries_eyebrow}
          </span>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            {settings.industries_title}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {settings.industries_description}
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon =
              iconMap[industry.icon as keyof typeof iconMap] ?? Building2

            return (
              <div
                key={industry.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-slate-900">
                  {industry.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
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
