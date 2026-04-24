import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getRequestsFromStorage, saveRequestsToStorage, CATEGORIES } from '../utils/mockData'
import styles from './CreateRequestPage.module.css'

export default function CreateRequestPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: CATEGORIES[1],
    budget: '',
    deadline: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)

  const { user } = useAuth()
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    if (id && id !== 'new') {
      setIsEditMode(true)
      const requests = getRequestsFromStorage()
      const request = requests.find(r => r.id === id)

      if (request) {
        if (request.clientId !== user.id) {
          navigate('/')
          return
        }

        setFormData({
          title: request.title,
          description: request.description,
          category: request.category,
          budget: request.budget,
          deadline: request.deadline || ''
        })
      }
    }
  }, [id, user, navigate])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      })
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }

    if (!formData.budget || formData.budget <= 0) {
      newErrors.budget = 'Valid budget is required'
    }

    if (formData.deadline) {
      const deadlineDate = new Date(formData.deadline)
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      if (deadlineDate < today) {
        newErrors.deadline = 'Deadline cannot be in the past'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      const requests = getRequestsFromStorage()

      if (isEditMode) {
        const requestIndex = requests.findIndex(r => r.id === id)
        if (requestIndex !== -1) {
          requests[requestIndex] = {
            ...requests[requestIndex],
            ...formData,
            updatedAt: new Date().toISOString()
          }
        }
      } else {
        const newRequest = {
          id: Date.now().toString(),
          ...formData,
          status: 'open',
          clientId: user.id,
          createdAt: new Date().toISOString(),
          offers: []
        }
        requests.push(newRequest)
      }

      saveRequestsToStorage(requests)
      navigate('/requests')
    } catch (error) {
      console.error('Error saving request:', error)
      setErrors({
        submit: 'Failed to save request. Please try again.'
      })
      setIsLoading(false)
    }
  }

  const handleDelete = () => {
    if (!window.confirm('Are you sure you want to delete this request? This action cannot be undone.')) {
      return
    }

    const requests = getRequestsFromStorage()
    const filteredRequests = requests.filter(r => r.id !== id)
    saveRequestsToStorage(filteredRequests)

    navigate('/requests')
  }

  return (
    <div className={`${styles.page} page`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>
            {isEditMode ? 'Edit Request' : 'Post a New Request'}
          </h1>
          <p className={styles.subtitle}>
            {isEditMode
              ? 'Update your service request details'
              : 'Describe what you need and start receiving offers'}
          </p>
        </div>

        <div className={`${styles.formCard} glass-card`}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Request Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`form-input ${errors.title ? 'error' : ''}`}
                placeholder="e.g., Need help with React project"
                required
                disabled={isLoading}
              />
              {errors.title && <div className="error-message">{errors.title}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={`form-textarea ${errors.description ? 'error' : ''}`}
                placeholder="Describe your project in detail..."
                required
                disabled={isLoading}
              />
              {errors.description && <div className="error-message">{errors.description}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="category" className="form-label">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-select"
                required
                disabled={isLoading}
              >
                {CATEGORIES.filter(c => c !== 'All').map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="budget" className="form-label">
                Budget ($)
              </label>
              <input
                type="number"
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className={`form-input ${errors.budget ? 'error' : ''}`}
                placeholder="Enter your budget"
                min="1"
                required
                disabled={isLoading}
              />
              {errors.budget && <div className="error-message">{errors.budget}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="deadline" className="form-label">
                Deadline (optional)
              </label>
              <input
                type="date"
                id="deadline"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className={`form-input ${errors.deadline ? 'error' : ''}`}
                disabled={isLoading}
              />
              {errors.deadline && <div className="error-message">{errors.deadline}</div>}
            </div>

            {errors.submit && (
              <div className="error-message" style={{ textAlign: 'center' }}>
                {errors.submit}
              </div>
            )}

            <div className={styles.actions}>
              <button
                type="button"
                onClick={() => navigate('/requests')}
                className="btn btn-secondary"
                disabled={isLoading}
              >
                Cancel
              </button>
              {isEditMode && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="btn btn-danger"
                  disabled={isLoading}
                >
                  Delete
                </button>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading
                  ? (isEditMode ? 'Updating...' : 'Posting...')
                  : (isEditMode ? 'Update Request' : 'Post Request')
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
