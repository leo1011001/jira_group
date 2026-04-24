import { Link } from 'react-router-dom'
import styles from './RequestCard.module.css'

export default function RequestCard({ request }) {
  // Add safety check for request object
  if (!request) {
    console.error('RequestCard: request prop is null or undefined')
    return null
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'No date'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    } catch (error) {
      console.error('Error formatting date:', error)
      return 'Invalid date'
    }
  }

  const truncateDescription = (text, maxLength = 120) => {
    if (!text) return 'No description'
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
  }

  return (
    <div className={`${styles.card} glass-card`}>
      <Link to={`/requests/${request.id}`} className={styles.cardLink}>
        <div className={styles.cardHeader}>
          <h3 className={styles.title}>{request.title || 'Untitled Request'}</h3>
          <div className={styles.badges}>
            <span className={`badge badge-${request.status || 'open'}`}>
              {request.status || 'open'}
            </span>
            <span className={styles.categoryBadge}>
              {request.category || 'Uncategorized'}
            </span>
          </div>
        </div>

        <p className={styles.description}>
          {truncateDescription(request.description)}
        </p>

        <div className={styles.cardFooter}>
          <div className={styles.budget}>
            <span className={styles.budgetLabel}>Budget</span>
            <span className={styles.budgetValue}>${request.budget || '0'}</span>
          </div>
          <div className={styles.date}>
            {formatDate(request.createdAt)}
          </div>
        </div>
      </Link>

      <div className={styles.cardActions}>
        <Link to={`/requests/${request.id}`} className="btn btn-primary btn-sm">
          View Details & Post Offer
        </Link>
      </div>
    </div>
  )
}
