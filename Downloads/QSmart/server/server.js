const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())

let queues = [
  { id: 1, name: 'Library Queue', current: 9, waiting: 8 },
  { id: 2, name: 'Office Queue', current: 2, waiting: 4 },
]
let users = []

app.get('/', (req, res) => res.send('SmartQ Server Working!'))
app.get('/queues', (req, res) => res.json(queues))

app.post('/register', (req, res) => {
  const user = { name: req.body.name, phone: req.body.phone, password: req.body.password }
  users.push(user)
  res.json({ ok: true, user })
})

app.post('/login', (req, res) => {
  const user = users.find(u => u.phone === req.body.phone && u.password === req.body.password)
  if (user) res.json({ ok: true, user })
  else res.json({ ok: false, message: 'Wrong phone or password' })
})

app.post('/queues', (req, res) => {
  const newQ = { id: Date.now(), name: req.body.name, current: 0, waiting: 0 }
  queues.push(newQ)
  res.json(newQ)
})

app.post('/queues/:id/join', (req, res) => {
  const q = queues.find(x => x.id == req.params.id)
  q.waiting++
  res.json(q)
})

app.post('/queues/:id/next', (req, res) => {
  const q = queues.find(x => x.id == req.params.id)
  q.current++
  q.waiting = Math.max(0, q.waiting - 1)
  res.json(q)
})

app.delete('/queues/:id', (req, res) => {
  queues = queues.filter(x => x.id != req.params.id)
  res.json({ ok: true })
})

app.listen(5000, () => console.log('Server started on port 5000'))