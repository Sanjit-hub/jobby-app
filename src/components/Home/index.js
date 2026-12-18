import {Link} from 'react-router-dom'

import Header from '../Header'
import './index.css'

const Home = () => (
  <div className="home-container">
    <div className="responsive-home-container">
      <Header />
      <div className="home-content">
        <h1 className="home-title">Find the job that fits your life</h1>
        <p className="home-subtitle">
          Millions of people are searching for jobs, salary information, company
          reviews. Find the job that fits your abilities and potential.
        </p>
        <Link to="/jobs" className="find-out-link">
          <button type="button" className="find-jobs-button">
            Find Jobs
          </button>
        </Link>
      </div>
    </div>
  </div>
)

export default Home
