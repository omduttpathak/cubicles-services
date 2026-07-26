import { useEffect, useState } from "react"
import { Quote } from "lucide-react"

import {
  getHomepageTestimonials,
  type HomepageTestimonial,
} from "@/api/homepageTestimonialsApi"
import SectionHeader from "@/components/common/SectionHeader"

const fallbackTestimonials: HomepageTestimonial[] = [
  {
    id: 1,
    name: "Michael Johnson",
    designation: "CTO, FinTech Solutions",
    content:
      "Cubicles Services successfully migrated our infrastructure to AWS with zero downtime.",
    display_order: 1,
    is_active: true,
  },
]

type TestimonialsSectionProps = {
  title: string
  description: string
}

export default function TestimonialsSection({
  title,
  description,
}: TestimonialsSectionProps) {
  const [testimonials, setTestimonials] =
    useState<HomepageTestimonial[]>(fallbackTestimonials)

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const response = await getHomepageTestimonials()
        if (response.length > 0) {
          setTestimonials(response)
        }
      } catch (error) {
        console.error("Unable to load homepage testimonials:", error)
      }
    }

    void loadTestimonials()
  }, [])

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Testimonials"
          title={title}
          description={description}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Quote className="h-10 w-10 text-blue-600" />
              <p className="mt-6 leading-8 text-slate-600">
                “{testimonial.content}”
              </p>
              <div className="mt-8">
                <h3 className="font-semibold text-slate-900">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {testimonial.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
