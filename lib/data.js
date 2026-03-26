// In-memory mock database for CRUD operations
export const mockDb = {
  events: [
    {
      id: '1',
      title: 'The Masquerade Gala',
      description: 'An evening of mystery and elegance. Black tie strictly enforced. Featuring international guest DJs and bespoke immersive performances throughout the venue.',
      date: '2023-12-31T21:00:00',
      price: 150,
      capacity: 500,
      sold: 480,
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: '2',
      title: 'Velvet Sessions: R&B Night',
      description: 'Smooth sounds and premium bottle service. A curated night of classic and contemporary R&B in our intimate lounge setting.',
      date: '2024-01-15T22:00:00',
      price: 40,
      capacity: 300,
      sold: 120,
      image: 'https://images.unsplash.com/photo-1470229722913-7c090b332f79?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: '3',
      title: 'Noir: All Black Attire',
      description: 'The city\'s most exclusive all-black fashion event. High fashion meets high energy nightlife.',
      date: '2024-02-10T22:00:00',
      price: 60,
      capacity: 400,
      sold: 400,
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop'
    }
  ],
  bookings: [
    {
      id: 'b1',
      name: 'Sarah Jenkins',
      email: 'sarah@example.com',
      phone: '555-0123',
      type: 'VIP Table',
      date: '2023-12-31',
      guests: 8,
      status: 'New',
      notes: 'Celebrating a 30th birthday, requesting Grey Goose and Don Julio 1942.'
    },
    {
      id: 'b2',
      name: 'Michael Chen',
      email: 'mchen@corporate.com',
      phone: '555-0987',
      type: 'Corporate',
      date: '2024-03-15',
      guests: 150,
      status: 'Contacted',
      notes: 'Annual company kickoff party. Need full venue buyout info.'
    }
  ]
}