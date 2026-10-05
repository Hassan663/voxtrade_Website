import PricingClient, { type PricingPlan } from './PricingClient'

const PLANS_URL = 'https://api.voxtradeapp.com/api/v1/subscription-plans'

type ApiFeature = { title: string; description: string }

type ApiPlan = {
  planKey: string
  name: string
  description: string
  isFree: boolean
  isActive?: boolean
  priceMonthly: string
  priceYearly: string
  yearlyCostByMonthly: string
  yearlySavings: string
  discountPercentage: number
  features: ApiFeature[]
  sortOrder: number
}

const COLORS: Record<string, PricingPlan['color']> = { free: 'gray', standard: 'cyan', pro: 'purple' }
const CTAS: Record<string, string> = { standard: 'Start Standard', pro: 'Go Pro' }

const fetchPlans = async (): Promise<PricingPlan[] | null> => {
  try {
    const res = await fetch(PLANS_URL, { next: { revalidate: 3600 } })
    if (!res.ok) return null
    const json = await res.json()
    if (!json?.success || !Array.isArray(json.data) || json.data.length === 0) return null

    const apiPlans = (json.data as ApiPlan[])
      .filter((p) => p.isActive !== false)
      .sort((a, b) => a.sortOrder - b.sortOrder)
    if (apiPlans.length === 0) return null

    // Master feature list (row order) comes from the plan with the most features
    const master = apiPlans.reduce((a, b) => (b.features.length > a.features.length ? b : a)).features

    return apiPlans.map((p) => {
      // The API has some trailing spaces in titles, e.g. "Stock News "
      const included = new Set(p.features.map((f) => f.title.trim()))
      return {
        key: p.planKey,
        name: p.name,
        description: p.description,
        isFree: p.isFree,
        price: {
          monthly: Number(p.priceMonthly),
          yearly: Number(p.priceYearly),
          original: Number(p.yearlyCostByMonthly),
          savings: Number(p.yearlySavings),
          discount: Number(p.discountPercentage) || 0,
        },
        features: master.map((f) => ({
          name: f.title.trim(),
          description: f.description,
          included: included.has(f.title.trim()),
        })),
        cta: p.isFree ? 'Download Free' : (CTAS[p.planKey] ?? `Get ${p.name}`),
        popular: p.planKey === 'pro',
        color: COLORS[p.planKey] ?? 'gray',
      }
    })
  } catch {
    return null
  }
}

const Pricing = async () => {
  const plans = await fetchPlans()
  if (plans) return <PricingClient plans={plans} />

  // Fallback when the API is unavailable - the page must still render
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 section-gradient" />
      <div className="container-custom relative z-10 text-center">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Pricing</span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
          Simple, Transparent
          <br />
          <span className="gradient-text">Pricing</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {['Free', 'Standard', 'Pro'].map((name) => (
            <span key={name} className="bg-dark-100 border border-dark-400 rounded-xl px-6 py-3 text-lg font-semibold">
              {name}
            </span>
          ))}
        </div>
        <p className="text-gray-400 mb-8">View current pricing in the app.</p>
        <a
          href="/download"
          className="inline-block bg-primary text-black px-8 py-3 rounded-xl font-semibold transition-all hover:bg-primary-600 hover:shadow-lg hover:shadow-primary/40"
        >
          Download VoxTrade
        </a>
      </div>
    </section>
  )
}

export default Pricing
