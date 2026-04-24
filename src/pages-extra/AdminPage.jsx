import { useState, useEffect } from 'react'
import { getRequestsFromStorage, saveRequestsToStorage, getOffersFromStorage, MOCK_USERS } from '../utils/mockData'
import styles from './AdminPage.module.css'

export default function AdminPage() {
  const [users, setUsers] = useState([])
  const [requests, setRequests] = useState([])
  const [offers, setOffers] = useState([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRequests: 0,
    openRequests: 0,
    totalOffers: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setLoading(true)

    const storedUsers = JSON.parse(localStorage.getItem('localfix_users') || '[]')
    const allUsers = [...MOCK_USERS, ...storedUsers]
    setUsers(allUsers)

    const storedRequests = getRequestsFromStorage()
    setRequests(storedRequests)

    const storedOffers = getOffersFromStorage()
    setOffers(storedOffers)

    const calculatedStats = {
      totalUsers: allUsers.length,
      totalRequests: storedRequests.length,
      openRequests: storedRequests.filter(r => r.status === 'open').length,
      totalOffers: storedOffers.length
    }
    setStats(calculatedStats)

    setTimeout(() => setLoading(false), 200)
  }

  const handleCloseRequest = (requestId) => {
    const requests = getRequestsFromStorage()
    const requestIndex = requests.findIndex(r => r.id === requestId)

    if (requestIndex !== -1) {
      requests[requestIndex].status = 'closed'
      saveRequestsToStorage(requests)
      loadData()
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className={`${styles.page} page`}>
        <div className={styles.container}>
          <h1 className={styles.title}>Admin Panel</h1>
          <div className={styles.skeletonStats}>
            {[...Array(4)].map((_, index) => (
              <div key={index} className={`${styles.skeletonCard} glass-card`}>
                <div className="skeleton" style={{ width: '100%', height: '24px', marginBottom: '0.5rem' }} />
                <div className="skeleton" style={{ width: '60%', height: '16px' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.page} page`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Admin Panel</h1>
          <p className={styles.subtitle}>Manage users, requests, and system statistics</p>
        </div>

        <div className={styles.statsGrid}>
          <div className={`${styles.statCard} glass-card`}>
            <div className={styles.statValue}>{stats.totalUsers}</div>
            <div className={styles.statLabel}>Total Users</div>
          </div>
          <div className={`${styles.statCard} glass-card`}>
            <div className={styles.statValue}>{stats.totalRequests}</div>
            <div className={styles.statLabel}>Total Requests</div>
          </div>
          <div className={`${styles.statCard} glass-card`}>
            <div className={styles.statValue}>{stats.openRequests}</div>
            <div className={styles.statLabel}>Open Requests</div>
          </div>
          <div className={`${styles.statCard} glass-card`}>
            <div className={styles.statValue}>{stats.totalOffers}</div>
            <div className={styles.statLabel}>Total Offers</div>
          </div>
        </div>

        <div className={styles.sections}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Users</h2>
            <div className={`${styles.tableContainer} glass-card`}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`badge badge-${user.role}`}>
                          {user.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>All Requests</h2>
            <div className={`${styles.tableContainer} glass-card`}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Budget</th>
                    <th>Status</th>
                    <th>Posted</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td>{request.title}</td>
                      <td>{request.category}</td>
                      <td>${request.budget}</td>
                      <td>
                        <span className={`badge badge-${request.status}`}>
                          {request.status}
                        </span>
                      </td>
                      <td>{formatDate(request.createdAt)}</td>
                      <td>
                        {request.status === 'open' && (
                          <button
                            onClick={() => handleCloseRequest(request.id)}
                            className="btn btn-secondary"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                          >
                            Close
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
