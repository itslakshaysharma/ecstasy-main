import type { Metadata } from 'next'
import { AuthScreen } from '@/components/auth-screen'

export const metadata: Metadata = {
  title: 'Log in — Ecstasy',
  description: 'Log back in to keep building your college photobook.',
}

export default function LoginPage() {
  return <AuthScreen mode="login" />
}
