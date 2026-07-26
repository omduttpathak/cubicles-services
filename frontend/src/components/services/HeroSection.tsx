import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import type { ServicesPageSettings } from "@/api/servicesPageApi"
import { Button } from "@/components/ui/button"

type HeroSectionProps = {
  settings: ServicesPageSettings
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const features = [
    {
      icon: "🌐",
      title: settings.hero_feature_one,
    },
    {
      icon: "☁",
      title: settings.hero_feature_two,
    },
    {
      icon: "📱",
      title: settings.hero_feature_three,
    },
    {
      icon: "🤖",
      title: settings.hero_feature_four,
    },
  ]

  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6 py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-6 inline-block rounded-full bg-blue-600/20 px-4 py-2 text-sm font-medium text-blue-400">
              {settings.hero_badge}
            </span>

            <h1 className="text-4xl leading-tight font-bold md:text-5xl lg:text-6xl">
              {settings.hero_title}{" "}
              <span className="text-blue-500">{settings.hero_highlight}</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              {settings.hero_description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link to={settings.primary_button_url}>
                  {settings.primary_button_text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-slate-500 bg-transparent text-white hover:bg-white hover:text-slate-900"
              >
                <Link to={settings.secondary_button_url}>
                  {settings.secondary_button_text}
                </Link>
              </Button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-800 p-8 shadow-2xl sm:p-10">
              <div className="space-y-4">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="flex items-center gap-3 rounded-xl border border-slate-600 bg-slate-700 p-4"
                  >
                    <span aria-hidden="true" className="text-xl">
                      {feature.icon}
                    </span>

                    <span className="font-medium text-slate-100">
                      {feature.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
