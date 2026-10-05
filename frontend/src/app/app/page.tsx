import type { Metadata } from 'next'
import StoreButtons from './StoreButtons'

export const metadata: Metadata = {
  title: 'Download VoxTrade',
  description: 'Get VoxTrade on the App Store or Google Play.',
}

export default function AppDownloadPage() {
  return (
    <main className="min-h-[100dvh] bg-black flex flex-col items-center justify-center px-6 py-12 text-center">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <svg width="56" height="56" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="appLogoGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g filter="url(#appLogoGlow)">
            <rect x="17.2" y="30" width="1.6" height="44" rx="0.8" fill="#00C896" />
            <rect x="33.2" y="18" width="1.6" height="64" rx="0.8" fill="#1CE7C9" />
            <rect x="49.2" y="10" width="1.6" height="80" rx="0.8" fill="#3DF0DA" />
            <rect x="65.2" y="18" width="1.6" height="64" rx="0.8" fill="#1CE7C9" />
            <rect x="81.2" y="30" width="1.6" height="44" rx="0.8" fill="#00C896" />
            <rect x="12" y="40" width="12" height="24" rx="3" fill="#00C896" />
            <rect x="28" y="28" width="12" height="44" rx="3" fill="#1CE7C9" />
            <rect x="44" y="20" width="12" height="56" rx="3" fill="#3DF0DA" />
            <rect x="60" y="28" width="12" height="44" rx="3" fill="#1CE7C9" />
            <rect x="76" y="40" width="12" height="24" rx="3" fill="#00C896" />
          </g>
        </svg>
        <span className="text-3xl font-bold tracking-tight">
          Vox<span className="text-primary">Trade</span>
        </span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold mb-3">Download VoxTrade</h1>
      <p className="text-gray-400 text-lg mb-12">Trade Smarter. Together.</p>

      <StoreButtons />
    </main>
  )
}
