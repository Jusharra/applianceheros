import type { Faq } from '@/data/cities'

export default function FaqSection({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  if (faqs.length === 0) return null
  return (
    <section className="py-16 md:py-20 bg-white border-t border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">FAQ</span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">{heading}</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
