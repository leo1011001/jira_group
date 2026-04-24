import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import OfferCard from '../components/OfferCard'
import {
  getRequestsFromStorage,
  saveRequestsToStorage,
  getOffersFromStorage,
  saveOffersToStorage
} from '../utils/mockData'
import styles from './RequestDetailPage.module.css'

export default function RequestDetailPage() {
  const [request, setRequest] = useState(null)
  const [offers, setOffers] = useState([])
  const [newOffer, setNewOffer] = useState({ price: '', message: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const { user } = useAuth()
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    loadRequest()
  }, [id])

  const loadRequest = () => {
    const requests = getRequestsFromStorage()
    const foundRequest = requests.find(r => r.id === id)

    if (!foundRequest) {
      navigate('/requests')
      return
    }

    setRequest(foundRequest)

    const allOffers = getOffersFromStorage()
    const requestOffers = allOffers.filter(o => o.requestId === id)
    setOffers(requestOffers)

    setTimeout(() => setLoading(false), 200)
  }

  const isOwner = user && request && request.clientId === user.id
  const isProvider = user && user.role === 'provider'
  const isAdmin = user && user.role === 'admin'
  const canSendOffer = isProvider && request && request.status === 'open'

  const existingOffer = isProvider
    ? offers.find(o => o.providerId === user.id)
    : null

  const handleOfferChange = (e) => {
    setNewOffer({
      ...newOffer,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSendOffer = (e) => {
    e.preventDefault()

    if (!newOffer.price || newOffer.price <= 0) {
      setError('Please enter a valid price')
      return
    }

    if (!newOffer.message.trim()) {
      setError('Please enter a message')
      return
    }

    const offer = {
      id: Date.now().toString(),
      requestId: id,
      providerId: user.id,
      providerName: user.name,
      price: parseFloat(newOffer.price),
      message: newOffer.message,
      status: 'pending'
    }

    const allOffers = getOffersFromStorage()
    allOffers.push(offer)
    saveOffersToStorage(allOffers)

    setNewOffer({ price: '', message: '' })
    loadRequest()
  }

  const handleDelete = () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true)
      return
    }

    const requests = getRequestsFromStorage()
    const filteredRequests = requests.filter(r => r.id !== id)
    saveRequestsToStorage(filteredRequests)

    navigate('/requests')
  }

  const handleCloseRequest = () => {
    const requests = getRequestsFromStorage()
    const requestIndex = requests.findIndex(r => r.id === id)

    if (requestIndex !== -1) {
      requests[requestIndex].status = 'closed'
      saveRequestsToStorage(requests)
      loadRequest()
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading || !request) {
    return (
      <div className={`${styles.page} page`}>
        <div className={styles.container}>
          <div className={`${styles.skeletonCard} glass-card`}>
            <div className="skeleton" style={{ width: '60%', height: '32px', marginBottom: '1rem' }} />
            <div className="skeleton" style={{ width: '100%', height: '20px', marginBottom: '0.5rem' }} />
            <div className="skeleton" style={{ width: '40%', height: '20px', marginBottom: '2rem' }} />
            <div className="skeleton" style={{ width: '100%', height: '120px' }} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.page} page`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <Link to="/requests" className={styles.backLink}>
            ← Back to Requests
          </Link>
          <div className={styles.titleSection}>
            <h1 className={styles.title}>{request.title}</h1>
            <div className={styles.badges}>
              <span className={`badge badge-${request.status}`}>
                {request.status}
              </span>
              <span className={styles.categoryBadge}>
                {request.category}
              </span>
            </div>
          </div>
        </div>

        <div className={`${styles.contentCard} glass-card`}>
          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Budget</span>
              <span className={styles.metaValue}>${request.budget}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Posted</span>
              <span className={styles.metaValue}>{formatDate(request.createdAt)}</span>
            </div>
            {request.deadline && (
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Deadline</span>
                <span className={styles.metaValue}>{formatDate(request.deadline)}</span>
              </div>
            )}
          </div>

          <div className={styles.description}>
            <h3 className={styles.sectionTitle}>Project Description</h3>
            <p className={styles.descriptionText}>{request.description}</p>
          </div>

          {isOwner && request.status === 'open' && (
            <div className={styles.ownerActions}>
              <Link to={`/requests/${request.id}/edit`} className="btn btn-primary">
                Edit Request
              </Link>
              <button onClick={handleCloseRequest} className="btn btn-secondary">
                Close Request
              </button>
              <button onClick={handleDelete} className="btn btn-danger">
                {showDeleteConfirm ? 'Click again to confirm' : 'Delete Request'}
              </button>
            </div>
          )}
        </div>

        <div className={styles.offersSection}>
          <h2 className={styles.offersTitle}>
            {isOwner ? 'Offers Received' : 'Offers'}
            <span className={styles.offersCount}>({offers.length})</span>
          </h2>

          {canSendOffer && !existingOffer && (
            <div className={`${styles.offerFormCard} glass-card`}>
              <h3 className={styles.offerFormTitle}>Submit Your Offer</h3>
              <form onSubmit={handleSendOffer} className={styles.offerForm}>
                <div className="form-group">
                  <label htmlFor="price" className="form-label">
                    Your Price ($)
                  </label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={newOffer.price}
                    onChange={handleOfferChange}
                    className="form-input"
                    placeholder="Enter your price"
                    min="1"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={newOffer.message}
                    onChange={handleOfferChange}
                    className="form-textarea"
                    placeholder="Tell the client why you're the right choice..."
                    required
                  />
                </div>
                {error && <div className="error-message">{error}</div>}
                <button type="submit" className="btn btn-primary">
                  Send Offer
                </button>
              </form>
            </div>
          )}

          {existingOffer && (
            <div className={styles.existingOffer}>
              <h3 className={styles.existingOfferTitle}>Your Offer</h3>
              <OfferCard
                offer={existingOffer}
                request={request}
                onStatusChange={loadRequest}
              />
            </div>
          )}

          {offers.length > 0 ? (
            <div className={styles.offersList}>
              {offers.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  request={request}
                  onStatusChange={loadRequest}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyOffers}>
              <div className={styles.emptyOffersIcon}>💼</div>
              <h3 className={styles.emptyOffersTitle}>No offers yet</h3>
              <p className={styles.emptyOffersMessage}>
                {isOwner
                  ? 'Be patient! Providers will start sending offers soon.'
                  : 'Be the first to send an offer!'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
