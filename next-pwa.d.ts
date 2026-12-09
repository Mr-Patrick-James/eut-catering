declare module 'next-pwa' {
  import type { NextConfig } from 'next'

  interface PWAConfig {
    dest?: string
    register?: boolean
    skipWaiting?: boolean
    disable?: boolean
    buildExcludes?: RegExp[]
    publicExcludes?: string[]
    scope?: string
    sw?: string
    cacheOnFrontEndNav?: boolean
    reloadOnOnline?: boolean
    fallbacks?: Record<string, string>
  }

  function withPWAInit(config: PWAConfig): (nextConfig: NextConfig) => NextConfig
  export default withPWAInit
}
