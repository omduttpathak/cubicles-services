import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

type CTASectionProps = {
  title: string
  description: string
  buttonText: string
  buttonUrl: string
}

export default function CTASection({
  title,
  description,
  buttonText,
  buttonUrl,
}: CTASectionProps) {
  return (
    <section className="bg-blue-600 py-20 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold">{title}</h2>

        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
          {description}
        </p>

        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="bg-white text-blue-600 hover:bg-slate-100"
          >
            <Link to={buttonUrl}>
              {buttonText}

              <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
