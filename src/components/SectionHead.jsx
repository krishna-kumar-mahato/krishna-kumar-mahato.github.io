export default function SectionHead({ index, title }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-display text-lg text-gold-500">{index}</span>
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
