type AboutHeroProps = {
  badge: string
  title: string
  description: string
}

export default function AboutHero({
  badge,
  title,
  description,
}: AboutHeroProps) {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-semibold tracking-wider text-blue-400 uppercase">
            {badge}
          </p>

          <h1 className="mt-5 text-4xl leading-tight font-bold md:text-6xl">
            {title}
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
