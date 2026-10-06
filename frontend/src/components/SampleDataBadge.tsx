import { Info } from 'lucide-react'

// Marks made-up example data (trades, quotes, figures) so nobody reads it as live
const SampleDataBadge = ({ className = '' }: { className?: string }) => (
  <span
    className={`inline-flex items-center gap-1 text-[11px] font-medium text-gray-400 bg-white/5 border border-white/10 rounded-full px-2 py-0.5 whitespace-nowrap ${className}`}
  >
    <Info className="w-3 h-3" aria-hidden="true" />
    Sample data for illustration
  </span>
)

export default SampleDataBadge
