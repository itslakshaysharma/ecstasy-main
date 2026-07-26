import type { Metadata } from 'next'
import { AuthScreen } from '@/components/auth-screen'

export const metadata: Metadata = {
  title: 'Sign up — Ecstasy',
  description: 'Create an account and turn four years of college into a printed photobook.',
}

export default function SignupPage() {
  return <AuthScreen mode="signup" />
}
