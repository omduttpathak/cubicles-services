import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"

type CTASectionProps = {
  title: string
  description: string
  primaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonText?: string
  secondaryButtonLink?: string
}

export default function CTASection({
  title,
  description,
  primaryButtonText = "Contact Us",
  primaryButtonLink = "/contact",
  secondaryButtonText = "Our Services",
  secondaryButtonLink = "/services",
}: CTASectionProps) {
  return (
    <section className="bg-blue-600 py-20">
      <div className="container mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-bold text-white">{title}</h2>

        <p className="mt-6 text-lg leading-8 text-blue-100">{description}</p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to={primaryButtonLink}>
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              {primaryButtonText}
            </Button>
          </Link>

          <Link to={secondaryButtonLink}>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              {secondaryButtonText}

              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
