function toUrl(value) {
  const trimmed = String(value || '').trim()
  if (!trimmed) return '#'
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

export const APPS = [
  { id: 'pip', name: 'PIP', url: toUrl('https://pip-google.vercel.app/'), icon: 'doc' },
  { id: 'blockchain', name: 'Block Chain', url: toUrl('https://ami.voltuscentral.com/'), icon: 'chain' },
  { id: 'alm', name: 'ALM', url: toUrl('https://voltuswave-alm.vercel.app/'), icon: 'layers' },
  { id: 'iit-hyderabad', name: 'IIiT-Hyderabad', url: toUrl('ums.voltuscentral.com'), icon: 'school' },
  { id: 'risk-horizon', name: 'Risk Horizon and Control & Auto-Audit', url: toUrl('https://pi-risk-audit.portint.net/'), icon: 'shield' },
  { id: 'samveda', name: 'Samveda', url: toUrl('https://bookings.voltuscentral.com/'), icon: 'calendar' },
  { id: 'warehouse', name: 'WareHouse Management', url: toUrl('https://wms-three-zeta.vercel.app/inventory'), icon: 'box' },
  { id: 'falcon-crm', name: 'Falcon CRM', url: toUrl('https://crm-one-drab.vercel.app/'), icon: 'users' },
  { id: 'cargo', name: 'Cargo Shipment Tracking', url: toUrl('https://cargoshiptracking.vercel.app/'), icon: 'truck' },
  { id: 'account', name: 'Account Management', url: toUrl('https://voltuswave-account-management.vercel.app/'), icon: 'wallet' },
  { id: 'support', name: 'Support Management', url: toUrl('https://voltuswave-support-management.vercel.app/sign-in'), icon: 'support' },
  { id: 'hrms', name: 'HRMS', url: toUrl('https://voltus-hrms-payroll.vercel.app/'), icon: 'user' },
  { id: 'error-handling', name: 'Error Handling', url: toUrl('https://voltus-error-handling.vercel.app/'), icon: 'alert' },
  { id: 'blue-line', name: 'Blue Line', url: toUrl('https://v0-blueline.vercel.app/'), icon: 'route' },
  { id: 'cct', name: 'Chiranjeevi Blood Bank (CCT)', url: toUrl('https://cct.voltuscentral.com/'), icon: 'plus' },
  { id: 'wehouse', name: 'WeHouse', url: toUrl('https://wehouse20.vercel.app/dashboard/management'), icon: 'home' },
  { id: 'tip', name: 'TIP', url: toUrl('https://tip.voltuscentral.com/'), icon: 'doc' },
  { id: 'gst', name: 'GST Integration', url: toUrl('https://gst-freight.vercel.app/'), icon: 'receipt' },
  { id: 'airest', name: 'Airest', url: toUrl('https://pos.voltuscentral.com/'), icon: 'store' },
]
