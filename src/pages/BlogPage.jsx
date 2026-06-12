import { useState, useEffect } from 'react'
import './BlogPage.css'

const API_URL = 'http://localhost:3001/api'

function BlogPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  // Auth modal state
  const [authModal, setAuthModal] = useState(null) // 'login' | 'signup' | null
  const [authEmail, setAuthEmail] = useState('')
  const [authUsername, setAuthUsername] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authConfirmPassword, setAuthConfirmPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  // Post form state
  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostBody, setNewPostBody] = useState('')
  const [showPostForm, setShowPostForm] = useState(false)
  const [commentInputs, setCommentInputs] = useState({})

  useEffect(() => {
    // Restore session from localStorage
    const savedToken = localStorage.getItem('blog_token')
    const savedUser = localStorage.getItem('blog_user')
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_URL}/posts`)
      const data = await res.json()
      setPosts(data)
    } catch (err) {
      console.error('Failed to fetch posts:', err)
    } finally {
      setLoading(false)
    }
  }

  // ============ AUTH ============

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError('')

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: authEmail, password: authPassword }),
      })

      const data = await res.json()
      if (!res.ok) {
        setAuthError(data.error)
        return
      }

      setUser(data.user)
      setToken(data.token)
      localStorage.setItem('blog_token', data.token)
      localStorage.setItem('blog_user', JSON.stringify(data.user))
      closeAuthModal()
    } catch {
      setAuthError('Something went wrong. Try again.')
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setAuthError('')

    if (authPassword !== authConfirmPassword) {
      setAuthError('Passwords do not match')
      return
    }

    if (authPassword.length < 8) {
      setAuthError('Password must be at least 8 characters')
      return
    }

    if (!/\d/.test(authPassword)) {
      setAuthError('Password must contain at least one number')
      return
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(authPassword)) {
      setAuthError('Password must contain at least one special character')
      return
    }

    try {
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: authUsername,
          email: authEmail,
          password: authPassword,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setAuthError(data.error)
        return
      }

      setUser(data.user)
      setToken(data.token)
      localStorage.setItem('blog_token', data.token)
      localStorage.setItem('blog_user', JSON.stringify(data.user))
      closeAuthModal()
    } catch {
      setAuthError('Something went wrong. Try again.')
    }
  }

  const handleLogout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('blog_token')
    localStorage.removeItem('blog_user')
    setShowPostForm(false)
  }

  const closeAuthModal = () => {
    setAuthModal(null)
    setAuthEmail('')
    setAuthUsername('')
    setAuthPassword('')
    setAuthConfirmPassword('')
    setAuthError('')
    setFieldErrors({})
  }

  // ============ FIELD VALIDATION ============

  const validateUsername = async (value) => {
    if (!value.trim()) {
      setFieldErrors((prev) => ({ ...prev, username: 'Username is required' }))
      return
    }
    if (value.trim().length < 3) {
      setFieldErrors((prev) => ({ ...prev, username: 'Username must be at least 3 characters' }))
      return
    }
    try {
      const res = await fetch(`${API_URL}/auth/check-username?username=${encodeURIComponent(value.trim())}`)
      const data = await res.json()
      if (data.taken) {
        setFieldErrors((prev) => ({ ...prev, username: 'Username is already taken' }))
      } else {
        setFieldErrors((prev) => ({ ...prev, username: '' }))
      }
    } catch {
      setFieldErrors((prev) => ({ ...prev, username: '' }))
    }
  }

  const validateEmail = (value) => {
    if (!value.trim()) {
      setFieldErrors((prev) => ({ ...prev, email: 'Email is required' }))
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      setFieldErrors((prev) => ({ ...prev, email: 'Please enter a valid email address' }))
    } else {
      setFieldErrors((prev) => ({ ...prev, email: '' }))
    }
  }

  const validatePassword = (value) => {
    if (!value) {
      setFieldErrors((prev) => ({ ...prev, password: 'Password is required' }))
      return
    }
    if (value.length < 8) {
      setFieldErrors((prev) => ({ ...prev, password: 'Must be at least 8 characters' }))
      return
    }
    if (!/\d/.test(value)) {
      setFieldErrors((prev) => ({ ...prev, password: 'Must contain at least one number' }))
      return
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) {
      setFieldErrors((prev) => ({ ...prev, password: 'Must contain at least one special character' }))
      return
    }
    setFieldErrors((prev) => ({ ...prev, password: '' }))
    // Re-validate confirm if it has a value
    if (authConfirmPassword) {
      validateConfirmPassword(authConfirmPassword, value)
    }
  }

  const validateConfirmPassword = (value, password = authPassword) => {
    if (!value) {
      setFieldErrors((prev) => ({ ...prev, confirmPassword: 'Please confirm your password' }))
      return
    }
    if (value !== password) {
      setFieldErrors((prev) => ({ ...prev, confirmPassword: 'Passwords do not match' }))
    } else {
      setFieldErrors((prev) => ({ ...prev, confirmPassword: '' }))
    }
  }

  // ============ POSTS ============

  const handleCreatePost = async (e) => {
    e.preventDefault()
    if (!newPostTitle.trim() || !newPostBody.trim()) return

    try {
      const res = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: newPostTitle.trim(),
          body: newPostBody.trim(),
        }),
      })

      if (res.ok) {
        const post = await res.json()
        setPosts([post, ...posts])
        setNewPostTitle('')
        setNewPostBody('')
        setShowPostForm(false)
      }
    } catch (err) {
      console.error('Failed to create post:', err)
    }
  }

  // ============ COMMENTS ============

  const handleAddComment = async (postId) => {
    const input = commentInputs[postId]
    if (!input || !input.text?.trim()) return

    try {
      const res = await fetch(`${API_URL}/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: input.text.trim() }),
      })

      if (res.ok) {
        const comment = await res.json()
        setPosts(
          posts.map((post) =>
            post.id === postId
              ? { ...post, comments: [...post.comments, comment] }
              : post
          )
        )
        setCommentInputs({ ...commentInputs, [postId]: { text: '' } })
      }
    } catch (err) {
      console.error('Failed to add comment:', err)
    }
  }

  const updateCommentInput = (postId, value) => {
    setCommentInputs({
      ...commentInputs,
      [postId]: { text: value },
    })
  }

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <h1>Blog</h1>
          <p className="blog-subtitle">
            A place to ask questions about me, work, hobbies, or other interests you have!
          </p>

          <div className="blog-auth-bar">
            {user ? (
              <>
                <span className="auth-greeting">
                  Signed in as <strong>{user.username}</strong>
                </span>
                <button
                  className="btn btn-primary"
                  onClick={() => setShowPostForm(!showPostForm)}
                >
                  {showPostForm ? 'Cancel' : 'Write a Post'}
                </button>
                <button className="btn btn-outline" onClick={handleLogout}>
                  Log Out
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-primary"
                  onClick={() => setAuthModal('login')}
                >
                  Log In
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => setAuthModal('signup')}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      {authModal && (
        <div className="modal-overlay" onClick={closeAuthModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeAuthModal}>
              &times;
            </button>
            <h2>{authModal === 'login' ? 'Log In' : 'Sign Up'}</h2>

            <form onSubmit={authModal === 'login' ? handleLogin : handleSignup}>
              {authModal === 'signup' && (
                <div className={`form-group ${fieldErrors.username ? 'has-error' : ''}`}>
                  <label htmlFor="auth-username">Username</label>
                  <input
                    id="auth-username"
                    type="text"
                    placeholder="Choose a username"
                    value={authUsername}
                    onChange={(e) => setAuthUsername(e.target.value)}
                    onBlur={(e) => validateUsername(e.target.value)}
                    required
                  />
                  {fieldErrors.username && (
                    <span className="field-error">{fieldErrors.username}</span>
                  )}
                </div>
              )}
              <div className={`form-group ${fieldErrors.email ? 'has-error' : ''}`}>
                <label htmlFor="auth-email">Email</label>
                <input
                  id="auth-email"
                  type="email"
                  placeholder="your@email.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  onBlur={(e) => { if (authModal === 'signup') validateEmail(e.target.value) }}
                  required
                />
                {fieldErrors.email && (
                  <span className="field-error">{fieldErrors.email}</span>
                )}
              </div>
              <div className={`form-group ${fieldErrors.password ? 'has-error' : ''}`}>
                <label htmlFor="auth-password">Password</label>
                <input
                  id="auth-password"
                  type="password"
                  placeholder="Min 8 chars, 1 number, 1 special character"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  onBlur={(e) => { if (authModal === 'signup') validatePassword(e.target.value) }}
                  required
                  minLength={8}
                />
                {fieldErrors.password && (
                  <span className="field-error">{fieldErrors.password}</span>
                )}
              </div>

              {authModal === 'signup' && (
                <div className={`form-group ${fieldErrors.confirmPassword ? 'has-error' : ''}`}>
                  <label htmlFor="auth-confirm-password">Confirm Password</label>
                  <input
                    id="auth-confirm-password"
                    type="password"
                    placeholder="Re-enter your password"
                    value={authConfirmPassword}
                    onChange={(e) => setAuthConfirmPassword(e.target.value)}
                    onBlur={(e) => validateConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                  />
                  {fieldErrors.confirmPassword && (
                    <span className="field-error">{fieldErrors.confirmPassword}</span>
                  )}
                </div>
              )}

              {authError && <p className="auth-error">{authError}</p>}

              <button type="submit" className="btn btn-primary btn-full">
                {authModal === 'login' ? 'Log In' : 'Create Account'}
              </button>
            </form>

            <p className="auth-switch">
              {authModal === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button onClick={() => { setAuthModal('signup'); setAuthError('') }}>
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button onClick={() => { setAuthModal('login'); setAuthError('') }}>
                    Log In
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* New Post Form */}
      {showPostForm && user && (
        <section className="blog-new-post">
          <div className="container">
            <form className="post-form" onSubmit={handleCreatePost}>
              <h2>Create a New Post</h2>
              <div className="form-group">
                <label htmlFor="post-title">Title</label>
                <input
                  id="post-title"
                  type="text"
                  placeholder="Post title"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="post-body">Content</label>
                <textarea
                  id="post-body"
                  placeholder="Write your post..."
                  rows="6"
                  value={newPostBody}
                  onChange={(e) => setNewPostBody(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Publish Post
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Posts */}
      <section className="blog-posts">
        <div className="container">
          {loading && <p className="loading-text">Loading posts...</p>}

          {!loading && posts.map((post) => (
            <article key={post.id} className="post-card">
              <div className="post-header">
                <h2 className="post-title">{post.title}</h2>
                <div className="post-meta">
                  <span className="post-author">{post.author}</span>
                  <span className="post-date">
                    {new Date(post.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
              <p className="post-body">{post.body}</p>

              <div className="post-comments">
                <h3 className="comments-heading">
                  Comments ({post.comments.length})
                </h3>

                {post.comments.length > 0 && (
                  <div className="comments-list">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="comment">
                        <div className="comment-meta">
                          <span className="comment-author">{comment.author}</span>
                          <span className="comment-date">
                            {new Date(comment.created_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <p className="comment-text">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {user ? (
                  <div className="comment-form">
                    <div className="comment-input-row">
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentInputs[post.id]?.text || ''}
                        onChange={(e) => updateCommentInput(post.id, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(post.id)
                        }}
                      />
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleAddComment(post.id)}
                      >
                        Post
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="comment-login-prompt">
                    <button onClick={() => setAuthModal('login')}>Log in</button>{' '}
                    to leave a comment.
                  </p>
                )}
              </div>
            </article>
          ))}

          {!loading && posts.length === 0 && (
            <p className="no-posts">No posts yet. Be the first to write one!</p>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Cole Davis. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default BlogPage
