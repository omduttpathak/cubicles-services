import SectionHeader from "@/components/common/SectionHeader"

type TechnologiesHeroProps = {
  badge: string
  title: string
  description: string
}

export default function TechnologiesHero({
  badge,
  title,
  description,
}: TechnologiesHeroProps) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow={badge}
          title={title}
          description={description}
        />
      </div>
    </section>
  )
}
