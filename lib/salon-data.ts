export type AppointmentStatus = 'Confirmed' | 'Checked-in' | 'In progress' | 'Completed' | 'Pending'

export const services = [
  { id: 's1', name: 'Signature Glow Facial', category: 'Skin', duration: '60 min', price: 6500, description: 'A restorative facial ritual for luminous, deeply hydrated skin.', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85' },
  { id: 's2', name: 'Silk Press & Blowout', category: 'Hair', duration: '75 min', price: 4800, description: 'Polished movement, soft volume and a beautifully smooth finish.', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85' },
  { id: 's3', name: 'The Classic Mani', category: 'Nails', duration: '45 min', price: 2800, description: 'A precise shape, cuticle care and your choice of seasonal colour.', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85' },
  { id: 's4', name: 'Balayage & Toner', category: 'Colour', duration: '150 min', price: 14500, description: 'Sun-kissed dimension tailored to your natural tone and texture.', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85' },
]

export const appointments = [
  { id: 'BK-2048', time: '09:30', customer: 'Ayesha Khan', service: 'Signature Glow Facial', employee: 'Maya Ali', status: 'Checked-in' as AppointmentStatus, amount: 6500 },
  { id: 'BK-2049', time: '11:00', customer: 'Sana Ahmed', service: 'Silk Press & Blowout', employee: 'Nadia Riaz', status: 'Confirmed' as AppointmentStatus, amount: 4800 },
  { id: 'BK-2050', time: '12:30', customer: 'Hira Malik', service: 'Balayage & Toner', employee: 'Maya Ali', status: 'Confirmed' as AppointmentStatus, amount: 14500 },
  { id: 'BK-2051', time: '14:00', customer: 'Mehak Tariq', service: 'The Classic Mani', employee: 'Iqra Shah', status: 'Pending' as AppointmentStatus, amount: 2800 },
]

export const employees = [
  { name: 'Maya Ali', role: 'Senior Stylist', initials: 'MA', color: 'bg-[#d9b9a7]', appointments: 8, revenue: 'Rs. 42,800', status: 'With client' },
  { name: 'Nadia Riaz', role: 'Hair Specialist', initials: 'NR', color: 'bg-[#b6c0aa]', appointments: 6, revenue: 'Rs. 31,200', status: 'Available' },
  { name: 'Iqra Shah', role: 'Nail Artist', initials: 'IS', color: 'bg-[#cbb7c9]', appointments: 7, revenue: 'Rs. 18,600', status: 'Available' },
]

export const revenueData = [
  { day: 'Mon', value: 42000 }, { day: 'Tue', value: 56000 }, { day: 'Wed', value: 49000 }, { day: 'Thu', value: 68000 }, { day: 'Fri', value: 61500 }, { day: 'Sat', value: 82000 }, { day: 'Sun', value: 74000 },
]
