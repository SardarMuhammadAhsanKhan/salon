import { StaffPortal } from '@/components/salon-app'
import { requirePortalRole } from '@/lib/portal-access'

export default async function AdminPage() {
  await requirePortalRole('admin')
  return <StaffPortal mode="admin" />
}
