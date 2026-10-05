'use client'

import { useEffect, useState } from 'react'
import { AppStoreBadge, GooglePlayBadge, APP_STORE_URL, GOOGLE_PLAY_URL } from '@/components/StoreBadges'

type Platform = 'ios' | 'android' | null

const detectPlatform = (): Platform => {
  const ua = navigator.userAgent
  if (/android/i.test(ua)) return 'android'
  // iPadOS 13+ reports as Mac; touch support distinguishes it
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios'
  return null
}

const StoreButtons = () => {
  // Detected after mount so server and client render the same initial markup
  const [platform, setPlatform] = useState<Platform>(null)

  useEffect(() => {
    setPlatform(detectPlatform())
  }, [])

  const appStore = (
    <Slot key="ios" highlighted={platform === 'ios'}>
      <AppStoreBadge className="h-16 w-auto" href={APP_STORE_URL} />
    </Slot>
  )
  const googlePlay = (
    <Slot key="android" highlighted={platform === 'android'}>
      <GooglePlayBadge className="h-16 w-auto" href={GOOGLE_PLAY_URL} />
    </Slot>
  )

  return (
    <div className="flex flex-col items-center gap-6">
      {platform === 'android' ? [googlePlay, appStore] : [appStore, googlePlay]}
    </div>
  )
}

const Slot = ({ highlighted, children }: { highlighted: boolean; children: React.ReactNode }) => (
  <div className="flex flex-col items-center gap-2">
    <div
      className={`rounded-lg p-1 transition-shadow ${
        highlighted ? 'ring-2 ring-primary shadow-lg shadow-primary/30' : ''
      }`}
    >
      {children}
    </div>
    {highlighted && <span className="text-xs text-primary">Recommended for your device</span>}
  </div>
)

export default StoreButtons
