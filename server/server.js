import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from './db.js'

const app = express()
const PORT = 3001
const JWT_SECRET = 'cole-davis-blog-secret-key-change-in-production'

app.use(cors())
app.use(express.json())

// Auth middleware
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  try {
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}

// ============ AUTH ROUTES ============

// Check username availability
app.get('/api/auth/check-username', (req, res) => {
  const { username } = req.query
  if (!username?.trim()) {
    return res.json({ taken: false })
  }
  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username.trim())
  res.json({ taken: !!existing })
})

// Sign up
app.post('/api/auth/signup', (req, res) => {
  const { username, email, password } = req.body

  if (!username?.trim() || !email?.trim() || !password?.trim()) {
    return res.status(400).json({ error: 'Username, email, and password are required' })
  }

  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' })
  }

  if (!/\d/.test(password)) {
    return res.status(400).json({ error: 'Password must contain at least one number' })
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    return res.status(400).json({ error: 'Password must contain at least one special character' })
  }

  const existingUser = db.prepare('SELECT id FROM users WHERE email = ? OR username = ?').get(email.trim(), username.trim())
  if (existingUser) {
    return res.status(409).json({ error: 'Username or email already taken' })
  }

  const passwordHash = bcrypt.hashSync(password, 10)

  const result = db
    .prepare('INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)')
    .run(username.trim(), email.trim(), passwordHash)

  const user = db.prepare('SELECT id, username, email, created_at FROM users WHERE id = ?').get(result.lastInsertRowid)

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' })

  res.status(201).json({ user, token })
})

// Log in
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body

  if (!email?.trim() || !password?.trim()) {
    return res.status(400).json({ error: 'Email and password are required' })
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.trim())
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' })

  res.json({
    user: { id: user.id, username: user.username, email: user.email, created_at: user.created_at },
    token,
  })
})

// Get current user
app.get('/api/auth/me', authenticate, (req, res) => {
  const user = db.prepare('SELECT id, username, email, created_at FROM users WHERE id = ?').get(req.user.id)
  if (!user) return res.status(404).json({ error: 'User not found' })
  res.json(user)
})

// ============ POST ROUTES ============

// GET all posts with their comments
app.get('/api/posts', (req, res) => {
  const posts = db.prepare('SELECT * FROM posts ORDER BY created_at DESC').all()
  const comments = db.prepare('SELECT * FROM comments ORDER BY created_at ASC').all()

  const postsWithComments = posts.map((post) => ({
    ...post,
    comments: comments.filter((c) => c.post_id === post.id),
  }))

  res.json(postsWithComments)
})

// GET single post with comments
app.get('/api/posts/:id', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id)
  if (!post) return res.status(404).json({ error: 'Post not found' })

  const comments = db
    .prepare('SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC')
    .all(req.params.id)

  res.json({ ...post, comments })
})

// CREATE a new post (requires auth)
app.post('/api/posts', authenticate, (req, res) => {
  const { title, body } = req.body

  if (!title?.trim() || !body?.trim()) {
    return res.status(400).json({ error: 'Title and body are required' })
  }

  const result = db
    .prepare('INSERT INTO posts (title, author, user_id, body) VALUES (?, ?, ?, ?)')
    .run(title.trim(), req.user.username, req.user.id, body.trim())

  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json({ ...post, comments: [] })
})

// DELETE a post (requires auth, must be owner)
app.delete('/api/posts/:id', authenticate, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id)
  if (!post) return res.status(404).json({ error: 'Post not found' })
  if (post.user_id !== req.user.id) return res.status(403).json({ error: 'Not authorized' })

  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id)
  res.json({ message: 'Post deleted' })
})

// CREATE a comment on a post (requires auth)
app.post('/api/posts/:id/comments', authenticate, (req, res) => {
  const { text } = req.body
  const postId = req.params.id

  const post = db.prepare('SELECT id FROM posts WHERE id = ?').get(postId)
  if (!post) return res.status(404).json({ error: 'Post not found' })

  if (!text?.trim()) {
    return res.status(400).json({ error: 'Comment text is required' })
  }

  const result = db
    .prepare('INSERT INTO comments (post_id, author, user_id, text) VALUES (?, ?, ?, ?)')
    .run(postId, req.user.username, req.user.id, text.trim())

  const comment = db.prepare('SELECT * FROM comments WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json(comment)
})

// DELETE a comment (requires auth, must be owner)
app.delete('/api/comments/:id', authenticate, (req, res) => {
  const comment = db.prepare('SELECT * FROM comments WHERE id = ?').get(req.params.id)
  if (!comment) return res.status(404).json({ error: 'Comment not found' })
  if (comment.user_id !== req.user.id) return res.status(403).json({ error: 'Not authorized' })

  db.prepare('DELETE FROM comments WHERE id = ?').run(req.params.id)
  res.json({ message: 'Comment deleted' })
})

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`)
})
