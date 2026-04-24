import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getOffersFromStorage, saveOffersToStorage, getRequestsFromStorage, saveRequestsToStorage } from '../utils/mockData'
import styles from './OfferCard.module.css'

export default function OfferCard({ offer, request, onStatusChange }) {
  const { user } = useAuth()
  const [isUpdating, setIsUpdating] = useState(false)

  const handleAccept = async () => {
    setIsUpdating(true)
    try {
      const offers = getOffersFromStorage()
      const requests = getRequestsFromStorage()

      const offerIndex = offers.findIndex(o => o.id === offer.id)
      if (offerIndex !== -1) {
        offers[offerIndex].status = 'accepted'
        saveOffersToStorage(offers)
      }

      const requestIndex = requests.findIndex(r => r.id === request.id)
      if (requestIndex !== -1) {
        requests[requestIndex].status = 'closed'
        saveRequestsToStorage(requests)
      }

      if (onStatusChange) {
        onStatusChange()
      }
    } catch (error) {
      console.error('Error accepting offer:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleReject = async () => {
    setIsUpdating(true)
    try {
      const offers = getOffersFromStorage()
      const offerIndex = offers.findIndex(o => o.id === offer.id)

      if (offerIndex !== -1) {
        offers[offerIndex].status = 'rejected'
        saveOffersToStorage(offers)
      }

      if (onStatusChange) {
        onStatusChange()
      }
    } catch (error) {
      console.error('Error rejecting offer:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const isClientOwner = user && user.role === 'client' && request.clientId === user.id
  const canAcceptReject = isClientOwner && offer.status === 'pending'

  return (
    <div className={`${styles.offerCard} glass-card`}>
      <div className={styles.offerHeader}>
        <div className={styles.providerInfo}>
          <div className={styles.providerName}>{offer.providerName}</div>
          <div className={styles.price}>${offer.price}</div>
        </div>
        <span className={`badge badge-${offer.status}`}>
          {offer.status}
        </span>
      </div>

      <p className={styles.message}>{offer.message}</p>

      {canAcceptReject && (
        <div className={styles.actions}>
          <button
            onClick={handleAccept}
            disabled={isUpdating}
            className="btn btn-primary"
          >
            {isUpdating ? 'Processing...' : 'Accept'}
          </button>
          <button
            onClick={handleReject}
            disabled={isUpdating}
            className="btn btn-secondary"
          >
            {isUpdating ? 'Processing...' : 'Reject'}
          </button>
        </div>
      )}
    </div>
  )
}
