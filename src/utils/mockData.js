export const MOCK_USERS = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@localfix.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    id: '2',
    name: 'Client User',
    email: 'client@localfix.com',
    password: 'client123',
    role: 'client'
  },
  {
    id: '3',
    name: 'Provider User',
    email: 'provider@localfix.com',
    password: 'provider123',
    role: 'provider'
  }
]

export const MOCK_REQUESTS = [
  {
    id: '1',
    title: 'Need help with React project',
    description: 'Looking for an experienced React developer to help build a dashboard for my startup. The project should include data visualization and real-time updates.',
    category: 'Development',
    budget: 2500,
    status: 'open',
    clientId: '2',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    offers: ['1', '2']
  },
  {
    id: '2',
    title: 'Logo design for coffee shop',
    description: 'Need a modern, minimalist logo for a new coffee shop opening downtown. Prefer someone with experience in branding for food & beverage industry.',
    category: 'Design',
    budget: 500,
    status: 'open',
    clientId: '2',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    offers: ['3']
  },
  {
    id: '3',
    title: 'Social media marketing campaign',
    description: 'Looking for a marketing expert to run a 3-month social media campaign for our e-commerce store. Need strategy, content creation, and ad management.',
    category: 'Marketing',
    budget: 1500,
    status: 'closed',
    clientId: '2',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    offers: []
  },
  {
    id: '4',
    title: 'WordPress website development',
    description: 'Build a professional WordPress website for my consulting business. Should be mobile-responsive and SEO-optimized.',
    category: 'Development',
    budget: 1200,
    status: 'open',
    clientId: '2',
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    offers: []
  },
  {
    id: '5',
    title: 'Product photography for e-commerce',
    description: 'Need high-quality product photos for our online store. Approximately 50 products, white background, professional lighting.',
    category: 'Photography',
    budget: 800,
    status: 'open',
    clientId: '2',
    createdAt: new Date(Date.now() - 432000000).toISOString(),
    offers: []
  }
]

export const MOCK_OFFERS = [
  {
    id: '1',
    requestId: '1',
    providerId: '3',
    providerName: 'Provider User',
    price: 2200,
    message: 'I have 5+ years of React experience and can deliver a high-quality dashboard with all the features you need. I can start immediately and deliver within 3 weeks.',
    status: 'pending'
  },
  {
    id: '2',
    requestId: '1',
    providerId: '999',
    providerName: 'John Developer',
    price: 2000,
    message: 'Hi! I specialize in React dashboards and data visualization. I can build this using modern libraries like Recharts and Socket.io for real-time features.',
    status: 'pending'
  },
  {
    id: '3',
    requestId: '2',
    providerId: '3',
    providerName: 'Provider User',
    price: 450,
    message: 'I love working with coffee shops! I have designed logos for 3 coffee shops in the past year. I can provide a few concepts within a week.',
    status: 'pending'
  }
]

export const CATEGORIES = [
  'All',
  'Design',
  'Development',
  'Marketing',
  'Photography',
  'Writing',
  'Video & Animation',
  'Music & Audio',
  'Business',
  'Consulting'
]

export const getRequestsFromStorage = () => {
  const stored = localStorage.getItem('localfix_requests')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (e) {
      console.error('Failed to parse requests from storage:', e)
    }
  }
  return [...MOCK_REQUESTS]
}

export const saveRequestsToStorage = (requests) => {
  localStorage.setItem('localfix_requests', JSON.stringify(requests))
}

export const getOffersFromStorage = () => {
  const stored = localStorage.getItem('localfix_offers')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (e) {
      console.error('Failed to parse offers from storage:', e)
    }
  }
  return [...MOCK_OFFERS]
}

export const saveOffersToStorage = (offers) => {
  localStorage.setItem('localfix_offers', JSON.stringify(offers))
}
