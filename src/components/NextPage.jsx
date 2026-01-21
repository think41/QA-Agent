import React from 'react'
import { useNavigate } from 'react-router-dom'
import './NextPage.css'

function NextPage() {
  const navigate = useNavigate()

  // No CopilotKit hooks needed here!
  // The global config handles everything automatically

  return (
    <div className="next-page-container">
      <div className="next-page-content">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
        
        <div className="page-header">
          <h1>Welcome to the Next Page!</h1>
          <p className="subtitle">You've successfully navigated here without logging in</p>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <div className="card-icon">📊</div>
            <h3>Dashboard</h3>
            <p>View your analytics and metrics in one place. Track your progress and performance.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">📚</div>
            <h3>Learn More</h3>
            <p>Discover new features and capabilities. Explore our comprehensive documentation.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🚀</div>
            <h3>Get Started</h3>
            <p>Begin your journey with our easy-to-follow guides and tutorials.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">✨</div>
            <h3>Features</h3>
            <p>Explore all the amazing features we have to offer. There's something for everyone.</p>
          </div>
        </div>

        <div className="action-section">
          <h2>Ready to continue?</h2>
          <p>You can navigate freely without authentication. Try exploring more!</p>
          <button className="action-button" onClick={() => navigate('/')}>
            Return to Login Page
          </button>
        </div>
      </div>
    </div>
  )
}

export default NextPage

