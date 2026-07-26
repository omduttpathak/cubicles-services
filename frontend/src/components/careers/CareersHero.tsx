import SectionHeader from "@/components/common/SectionHeader"

type CareersHeroProps = {
  eyebrow: string
  title: string
  description: string
}

export default function CareersHero({
  eyebrow,
  title,
  description,
}: CareersHeroProps) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      </div>
    </section>
  )
}
