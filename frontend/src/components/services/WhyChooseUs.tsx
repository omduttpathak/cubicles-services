import {
  Cloud,
  Layers,
  LifeBuoy,
  ShieldCheck,
  TrendingUp,
  Workflow,
} from "lucide-react"

import type { ServicesPageSettings } from "@/api/servicesPageApi"
import SectionHeader from "@/components/common/SectionHeader"
import { whyChooseUs } from "@/data/whyChooseUs"

const icons = [Cloud, Workflow, ShieldCheck, TrendingUp, Layers, LifeBuoy]

type WhyChooseUsProps = {
  settings: ServicesPageSettings
}

export default function WhyChooseUs({ settings }: WhyChooseUsProps) {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge={settings.benefits_badge}
          title={settings.benefits_title}
          description={settings.benefits_description}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[index] ?? ShieldCheck

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>

                <h3 className="text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
