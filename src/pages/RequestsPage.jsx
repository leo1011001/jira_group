import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import RequestCard from '../components/RequestCard'
import { getRequestsFromStorage, CATEGORIES } from '../utils/mockData'
import styles from './RequestsPage.module.css'

export default function RequestsPage() {
  const [requests, setRequests] = useState([])
  const [filteredRequests, setFilteredRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchParams] = useSearchParams()
  const { user: currentUser } = useAuth()

  useEffect(() => {
    const loadRequests = async () => {
      setLoading(true)
      const storedRequests = getRequestsFromStorage()

      const myRequests = searchParams.get('my')
      const myOffers = searchParams.get('offers')

      let filtered = storedRequests

      if (myRequests === 'true') {
        if (currentUser && currentUser.id) {
          filtered = storedRequests.filter(r => r.clientId === currentUser.id)
        } else {
          console.warn('My Requests: No current user found')
          filtered = []
        }
      } else if (myOffers === 'true') {
        if (currentUser && currentUser.id) {
          try {
            const offers = JSON.parse(localStorage.getItem('localfix_offers') || '[]')
            const myOfferIds = offers.filter(o => o.providerId === currentUser.id).map(o => o.requestId)
            filtered = storedRequests.filter(r => myOfferIds.includes(r.id))
            console.log('My Offers - User ID:', currentUser.id)
            console.log('My Offers - Found offers:', myOfferIds.length)
            console.log('My Offers - Filtered requests:', filtered.length)
          } catch (error) {
            console.error('Error loading offers:', error)
            filtered = []
          }
        } else {
          console.warn('My Offers: No current user found')
          filtered = []
        }
      }

      setRequests(filtered)
      setFilteredRequests(filtered)

      setTimeout(() => setLoading(false), 300)
    }

    loadRequests()
  }, [searchParams])

  useEffect(() => {
    let filtered = requests

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(request =>
        request.title.toLowerCase().includes(term) ||
        request.description.toLowerCase().includes(term)
      )
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(request => request.category === selectedCategory)
    }

    setFilteredRequests(filtered)
  }, [searchTerm, selectedCategory, requests])

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleCategoryClick = (category) => {
    setSelectedCategory(category)
  }

  if (loading) {
    return (
      <div className={`${styles.page} page`}>
        <div className={styles.container}>
          <div className={styles.skeletonGrid}>
            {[...Array(6)].map((_, index) => (
              <div key={index} className={`${styles.skeletonCard} glass-card`}>
                <div className="skeleton" style={{ width: '100%', height: '24px', marginBottom: '1rem' }} />
                <div className="skeleton" style={{ width: '60%', height: '16px', marginBottom: '0.5rem' }} />
                <div className="skeleton" style={{ width: '100%', height: '48px', marginBottom: '1rem' }} />
                <div className="skeleton" style={{ width: '40%', height: '20px' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Check if user is trying to access protected views without being logged in
  const myRequests = searchParams.get('my')
  const myOffers = searchParams.get('offers')

  if ((myRequests === 'true' || myOffers === 'true') && !currentUser) {
    return (
      <div className={`${styles.page} page`}>
        <div className={styles.container}>
          <div className={styles.emptyState}>
            <div className={styles.emptyStateIcon}>🔒</div>
            <h3 className={styles.emptyStateTitle}>Authentication Required</h3>
            <p className={styles.emptyStateMessage}>
              Please login to view {myRequests === 'true' ? 'your requests' : 'your offers'}
            </p>
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.page} page`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Service Requests</h1>
          <p className={styles.subtitle}>
            Browse and find the perfect service for your needs
          </p>
        </div>

        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search requests..."
            value={searchTerm}
            onChange={handleSearchChange}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.categories}>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`${styles.category} ${
                selectedCategory === category ? styles.active : ''
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredRequests.length > 0 ? (
          <div className={styles.requestsGrid}>
            {filteredRequests.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyStateIcon}>🔍</div>
            <h3 className={styles.emptyStateTitle}>No requests found</h3>
            <p className={styles.emptyStateMessage}>
              {searchTerm || selectedCategory !== 'All'
                ? 'Try adjusting your search or filters'
                : 'Be the first to post a request!'}
            </p>
            {!searchTerm && selectedCategory === 'All' && (
              <Link to="/requests/new" className="btn btn-primary">
                Post a Request
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
