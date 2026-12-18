import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import {AiFillHome} from 'react-icons/ai'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <nav className="nav-header">
      <div className="nav-menu-mobile-container">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo-mobile"
          />
        </Link>
        <ul className="nav-menu-mobile">
          <Link to="/" className="nav-link">
            <li>
              <AiFillHome className="nav-icon" />
            </li>
          </Link>
          <Link to="/jobs" className="nav-link">
            <li>
              <BsBriefcaseFill className="nav-icon" />
            </li>
          </Link>
        </ul>
        <button
          type="button"
          className="logout-button-mobile"
          onClick={onClickLogout}
        >
          <FiLogOut className="nav-icon" />
        </button>
      </div>
      <div className="nav-menu-desktop-container">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo-desktop"
          />
        </Link>
        <ul className="nav-menu-desktop">
          <Link to="/" className="nav-link">
            <li>
              <p className="menu-text">Home</p>
            </li>
          </Link>
          <Link to="/jobs" className="nav-link">
            <li>
              <p className="menu-text">Jobs</p>
            </li>
          </Link>
        </ul>
        <button
          type="button"
          className="logout-button-desktop"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
