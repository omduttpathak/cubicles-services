import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

import { getHomepageFaqs, type HomepageFaq } from "@/api/homepageFaqsApi"
import SectionHeader from "@/components/common/SectionHeader"

const fallbackFaqs: HomepageFaq[] = [
  {
    id: 1,
    question: "Which cloud platforms do you support?",
    answer: "We specialize in AWS and Microsoft Azure cloud platforms.",
    display_order: 1,
    is_active: true,
  },
]

type FAQSectionProps = {
  title: string
  description: string
}

export default function FAQSection({ title, description }: FAQSectionProps) {
  const [faqs, setFaqs] = useState<HomepageFaq[]>(fallbackFaqs)
  const [openId, setOpenId] = useState<number | null>(
    fallbackFaqs[0]?.id ?? null
  )

  useEffect(() => {
    async function loadFaqs() {
      try {
        const response = await getHomepageFaqs()
        if (response.length > 0) {
          setFaqs(response)
          setOpenId(response[0].id)
        }
      } catch (error) {
        console.error("Unable to load homepage FAQs:", error)
      }
    }

    void loadFaqs()
  }, [])

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto max-w-4xl px-6">
        <SectionHeader eyebrow="FAQ" title={title} description={description} />

        <div className="mt-14 space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id

            return (
              <div key={faq.id} className="rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-semibold">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 px-6 py-5 leading-7 text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
