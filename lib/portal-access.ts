import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type PortalRole = 'staff' | 'admin'

export async function requirePortalRole(requiredRole: PortalRole) {
  const destination = requiredRole === 'admin' ? '/admin' : '/staff'
  const loginUrl = `/staff/login?next=${encodeURIComponent(destination)}`
  const supabase = await createClient()
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect(loginUrl)
  }

  const { data: role, error: roleError } = await supabase.rpc(
    'get_salon_portal_role',
  )

  if (roleError || (role !== 'staff' && role !== 'admin')) {
    redirect(`${loginUrl}&reason=not-authorized`)
  }

  if (requiredRole === 'admin' && role !== 'admin') {
    redirect('/staff?reason=admin-required')
  }
}
