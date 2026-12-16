import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('login')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [newQueue, setNewQueue] = useState('')
  const [queues, setQueues] = useState([])

  const loadQueues = async () => {
    const res = await fetch('http://localhost:5000/queues')
    setQueues(await res.json())
  }
  useEffect(() => { if (page === 'home') loadQueues() }, [page])

  const register = async () => {
    await fetch('http://localhost:5000/register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, password })
    })
    setPage('login')
    alert('Registered! Now Login')
  }

  const login = async () => {
    const res = await fetch('http://localhost:5000/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, password })
    })
    const data = await res.json()
    if (data.ok) { setUser(data.user); setPage('home') }
    else alert(data.message)
  }

  const createQueue = async () => {
    if (!newQueue.trim()) return
    await fetch('http://localhost:5000/queues', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newQueue })
    })
    setNewQueue('')
    loadQueues()
  }

  const joinQueue = async (id) => {
    await fetch(`http://localhost:5000/queues/${id}/join`, { method: 'POST' })
    loadQueues()
  }
  const callNext = async (id) => {
    await fetch(`http://localhost:5000/queues/${id}/next`, { method: 'POST' })
    loadQueues()
  }
  const deleteQueue = async (id) => {
    await fetch(`http://localhost:5000/queues/${id}`, { method: 'DELETE' })
    loadQueues()
  }

  return (
    <div className="page">
      <div className="topbar">
        <span>⚡ SmartQ</span>
        <span>{user ? `Hello, ${user.name}!` : 'Welcome!'}</span>
      </div>

      {page === 'login' && (
        <div className="container">
          <div className="card">
            <h2>Login</h2>
            <input placeholder="Phone Number" value={phone} onChange={(e)=>setPhone(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <div className="row">
              <button className="blue" onClick={login}>Login</button>
              <button className="green" onClick={()=>setPage('register')}>Register</button>
            </div>
          </div>
        </div>
      )}

      {page === 'register' && (
        <div className="container">
          <div className="card">
            <h2>Register</h2>
            <input placeholder="Your Name" value={name} onChange={(e)=>setName(e.target.value)} />
            <input placeholder="Phone Number" value={phone} onChange={(e)=>setPhone(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <div className="row">
              <button className="blue" onClick={register}>Register</button>
              <button className="orange" onClick={()=>setPage('login')}>Back to Login</button>
            </div>
          </div>
        </div>
      )}

      {page === 'home' && (
        <div className="container">
          <p>Made by Anupuru Sumalatha</p>
          <h1>Welcome to SmartQ - Queue Management System</h1>
          <p>Join queues remotely and track your token in real-time.</p>
          <div className="card">
            <h3>Create New Queue</h3>
            <div className="row">
              <input placeholder="e.g. Bank Queue, Hospital Queue" value={newQueue} onChange={(e)=>setNewQueue(e.target.value)} />
              <button className="blue" onClick={createQueue}>Create Queue</button>
            </div>
          </div>
          <h3>Available Queues</h3>
          {queues.map(q => (
            <div key={q.id} className="card">
              <div className="row between">
                <b>{q.name}</b>
                <button className="red" onClick={()=>deleteQueue(q.id)}>Delete</button>
              </div>
              <p>Current Token: <b>{q.current}</b> &nbsp;|&nbsp; Waiting: <b>{q.waiting}</b></p>
              <div className="row">
                <button className="green" onClick={()=>joinQueue(q.id)}>Join Queue</button>
                <button className="orange" onClick={()=>callNext(q.id)}>Call Next</button>
              </div>
            </div>
          ))}
          <button className="red" onClick={()=>{setUser(null); setPage('login')}}>Logout</button>
        </div>
      )}
    </div>
  )
}
export default App