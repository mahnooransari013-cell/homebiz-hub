export default function PageHead({ title, sub }: { title: string; sub?: string }) {
  return <div className="bg-forest py-14 text-cream"><div className="mx-auto max-w-6xl px-4">
    <h1 className="text-3xl md:text-4xl">{title}</h1>{sub && <p className="mt-2 max-w-xl text-cream/80">{sub}</p>}</div></div>
}
