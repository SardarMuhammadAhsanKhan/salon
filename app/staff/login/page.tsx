import { StaffLoginForm } from '@/components/staff-login-form'

type LoginPageProps = {
  searchParams: Promise<{ next?: string; reason?: string }>
}

export default async function StaffLoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const nextPath = params.next === '/admin' ? '/admin' : '/staff'
  const notice =
    params.reason === 'not-authorized'
      ? 'This account is not enabled for a salon portal. Contact the salon administrator.'
      : params.reason === 'callback'
        ? 'That sign-in link could not be completed. Please sign in again.'
        : undefined

  return <StaffLoginForm nextPath={nextPath} notice={notice} />
}
