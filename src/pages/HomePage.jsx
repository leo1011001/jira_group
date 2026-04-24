import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './HomePage.module.css'

export default function HomePage() {
  const { user } = useAuth()

  return (
    <div className={`${styles.page} page`}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Connect with local <span className={styles.accent}>service providers</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Post your service requests or offer your skills on Bulgaria's premier local marketplace
        </p>
        <div className={styles.ctaButtons}>
          {user ? (
            <>
              {user.role === 'client' && (
                <Link to="/requests/new" className="btn btn-primary">
                  Post a Request
                </Link>
              )}
              <Link to="/requests" className="btn btn-secondary">
                Browse Requests
              </Link>
            </>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/requests" className="btn btn-secondary">
                Browse Requests
              </Link>
            </>
          )}
        </div>
      </div>

      <div className={styles.features}>
        <div className={`${styles.feature} glass-card`}>
          <div className={styles.featureIcon}>📝</div>
          <h3 className={styles.featureTitle}>Post Requests</h3>
          <p className={styles.featureDescription}>
            Describe what you need and receive offers from qualified providers
          </p>
        </div>

        <div className={`${styles.feature} glass-card`}>
          <div className={styles.featureIcon}>💼</div>
          <h3 className={styles.featureTitle}>Send Offers</h3>
          <p className={styles.featureDescription}>
            Browse open requests and submit competitive offers for projects
          </p>
        </div>

        <div className={`${styles.feature} glass-card`}>
          <div className={styles.featureIcon}>✅</div>
          <h3 className={styles.featureTitle}>Manage Projects</h3>
          <p className={styles.featureDescription}>
            Accept or reject offers and manage your projects in one place
          </p>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statNumber}>1,234</div>
          <div className={styles.statLabel}>Active Requests</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNumber}>567</div>
          <div className={styles.statLabel}>Service Providers</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNumber}>89%</div>
          <div className={styles.statLabel}>Success Rate</div>
        </div>
      </div>
    </div>
  )
}
