import { StaffPortal } from '@/components/salon-app'
import { requirePortalRole } from '@/lib/portal-access'

export default async function StaffPage() {
  await requirePortalRole('staff')
  return <StaffPortal />
}
