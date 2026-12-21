export const GYM = {
  name: 'easyFit',
  tagline: 'A unisex fitness club',
  address: 'Engineering College Road, Ghurdauri, Kotnal Gaon, Uttarakhand 246194',
  phoneDisplay: '+91 97593 46454',
  phoneRaw: '91759346454',
  whatsapp: '91759346454',
  rating: '4.8',
  reviews: 31,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=30.1792164,78.6992287',
};

export type OpenStatus = { open: boolean; label: string };

/** Mon–Sat: 6:00–9:30 AM & 4:00–8:00 PM IST; closed Sunday. */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
  const day = ist.getDay(); // 0 = Sunday
  const minutes = ist.getHours() * 60 + ist.getMinutes();
  const fmt = (m: number) => {
    const h = Math.floor(m / 60);
    const mm = m % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${String(mm).padStart(2, '0')} ${ampm}`;
  };
  if (day === 0) return { open: false, label: 'CLOSED SUNDAY' };
  const morning = minutes >= 360 && minutes < 570;
  const evening = minutes >= 960 && minutes < 1200;
  if (morning) return { open: true, label: `OPEN NOW · TILL ${fmt(570)}` };
  if (evening) return { open: true, label: `OPEN NOW · TILL ${fmt(1200)}` };
  if (minutes < 360) return { open: false, label: `OPENS ${fmt(360)}` };
  if (minutes < 960) return { open: false, label: `OPENS ${fmt(960)}` };
  return { open: false, label: `OPENS ${fmt(360)} TOMORROW` };
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${GYM.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const IMG = {
  hero: 'https://images.pexels.com/photos/9545909/pexels-photo-9545909.jpeg?auto=compress&cs=tinysrgb&w=1600',
  ourGym: 'https://images.pexels.com/photos/40371848/pexels-photo-40371848.jpeg?auto=compress&cs=tinysrgb&w=1600',
  cardio: 'https://images.pexels.com/photos/12250460/pexels-photo-12250460.jpeg?auto=compress&cs=tinysrgb&w=900',
  freeWeights: 'https://images.pexels.com/photos/6389886/pexels-photo-6389886.jpeg?auto=compress&cs=tinysrgb&w=900',
  machines: 'https://images.pexels.com/photos/4464780/pexels-photo-4464780.jpeg?auto=compress&cs=tinysrgb&w=900',
  personal: 'https://images.pexels.com/photos/4853280/pexels-photo-4853280.jpeg?auto=compress&cs=tinysrgb&w=900',
  functional: 'https://images.pexels.com/photos/4720792/pexels-photo-4720792.jpeg?auto=compress&cs=tinysrgb&w=900',
  barbell: 'https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&w=900',
  deadlift: 'https://images.pexels.com/photos/15373908/pexels-photo-15373908.jpeg?auto=compress&cs=tinysrgb&w=900',
  gymWide: 'https://images.pexels.com/photos/11593505/pexels-photo-11593505.jpeg?auto=compress&cs=tinysrgb&w=1600',
  treadmill: 'https://images.pexels.com/photos/3888343/pexels-photo-3888343.jpeg?auto=compress&cs=tinysrgb&w=1600',
  lift: 'https://images.pexels.com/photos/19132573/pexels-photo-19132573.jpeg?auto=compress&cs=tinysrgb&w=1600',
  trainers: [
    'https://images.pexels.com/photos/32695885/pexels-photo-32695885.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/6739935/pexels-photo-6739935.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
};
