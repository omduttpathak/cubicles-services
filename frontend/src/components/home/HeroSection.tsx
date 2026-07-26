import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Cloud, ServerCog, ShieldCheck } from "lucide-react"
import { Link } from "react-router-dom"

type HeroSectionProps = {
  badge: string
  title: string
  description: string
  primaryButtonText: string
  primaryButtonUrl: string
  secondaryButtonText: string
  secondaryButtonUrl: string
}

export default function HeroSection({
  badge,
  title,
  description,
  primaryButtonText,
  primaryButtonUrl,
  secondaryButtonText,
  secondaryButtonUrl,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <div className="container mx-auto px-6 py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-4 py-2 text-sm text-blue-200">
              <Cloud size={18} />
              {badge}
            </div>

            <h1 className="text-4xl leading-tight font-bold md:text-6xl">
              {title}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Link to={primaryButtonUrl}>
                  {primaryButtonText}

                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white bg-transparent text-white hover:bg-white hover:text-black"
              >
                <Link to={secondaryButtonUrl}>{secondaryButtonText}</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="grid gap-5"
          >
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <Cloud className="mb-4 text-blue-400" />

              <h3 className="text-xl font-semibold">Cloud Migration</h3>

              <p className="mt-2 text-slate-300">
                AWS and Azure migration strategies designed for reliability and
                performance.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <ServerCog className="mb-4 text-green-400" />

              <h3 className="text-xl font-semibold">DevOps Automation</h3>

              <p className="mt-2 text-slate-300">
                CI/CD pipelines, Kubernetes and infrastructure automation.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <ShieldCheck className="mb-4 text-purple-400" />

              <h3 className="text-xl font-semibold">Secure Modernization</h3>

              <p className="mt-2 text-slate-300">
                Transform legacy applications into modern cloud-native
                platforms.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
