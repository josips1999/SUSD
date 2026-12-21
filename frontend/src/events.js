// Demonstracijski podaci; kasnije zamijeniti pozivima na Django REST API.
export const events = [
  { id: 1, title: 'Malonogometni turnir', sport: 'Nogomet', date: '2027-01-16', location: 'Split, SC Gripe', capacity: 32, registered: 14, art: 'football', description: 'Pridruži se malonogometnom turniru i pokaži svoje vještine na terenu.' },
  { id: 2, title: 'Košarkaški turnir 3×3', sport: 'Košarka', date: '2027-01-23', location: 'Split, Žnjan', capacity: 24, registered: 12, art: 'basketball', description: 'Turnir u košarci 3×3 za sve ljubitelje sporta i timske igre.' },
  { id: 3, title: 'Vaterpolski turnir', sport: 'Vaterpolo', date: '2027-01-30', location: 'Split, Bazeni Poljud', capacity: 100, registered: 100, art: 'waterpolo', description: 'U skupinama se igra po sustavu svatko sa svakim. Pobjeda donosi 3 boda, remi 1 bod, a poraz 0 bodova.' },
];
export const sports = ['Svi sportovi', 'Nogomet', 'Košarka', 'Vaterpolo', 'Ostalo'];
export const formatDate = (date) => new Intl.DateTimeFormat('hr-HR', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'}).format(new Date(date + 'T12:00:00Z'));
