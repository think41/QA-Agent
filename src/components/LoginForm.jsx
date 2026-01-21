import React, { useState } from 'react'
import './LoginForm.css'

function LoginForm() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault()
    }
    if (formData.username && formData.password) {
      setMessage('Login successful! (This is a demo)')
      setTimeout(() => {
        setMessage('')
        setFormData({ username: '', password: '' })
      }, 2000)
    } else {
      setMessage('Please fill in all fields')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  return (
    <div className="login-form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="form-input"
          />
        </div>
        
        {message && (
          <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
        
        <button type="submit" className="login-button">
          Sign In
        </button>
      </form>
    </div>
  )
}

export default LoginForm
