import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {BsSearch, BsBriefcaseFill} from 'react-icons/bs'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'

import Header from '../Header'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const locationsList = [
  {
    label: 'Hyderabad',
    locationId: 'HYDERABAD',
  },
  {
    label: 'Bangalore',
    locationId: 'BANGALORE',
  },
  {
    label: 'Chennai',
    locationId: 'CHENNAI',
  },
  {
    label: 'Delhi',
    locationId: 'DELHI',
  },
  {
    label: 'Mumbai',
    locationId: 'MUMBAI',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    searchInput: '',
    profileData: {},
    profileApiStatus: apiStatusConstants.initial,
    jobsListApiStatus: apiStatusConstants.initial,
    activeEmploymentTypes: [],
    activeLocations: [],
    activeSalaryRangeId: '',
    jobsDataList: [],
  }

  componentDidMount() {
    this.getProfile()
    this.getJobsList()
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearchJob = () => {
    this.getJobsList()
  }

  onClickRetryProfile = () => this.getProfile()

  onClickRetryJobsList = () => this.getJobsList()

  onSelectEmploymentType = event => {
    const {activeEmploymentTypes} = this.state
    const {value} = event.target

    if (activeEmploymentTypes.includes(value)) {
      const updatedList = activeEmploymentTypes.filter(each => each !== value)
      this.setState({activeEmploymentTypes: updatedList}, this.getJobsList)
    } else {
      this.setState(
        prev => ({
          activeEmploymentTypes: [...prev.activeEmploymentTypes, value],
        }),
        this.getJobsList,
      )
    }
  }

  onSelectLocation = event => {
    const {activeLocations} = this.state
    const {value} = event.target

    if (activeLocations.includes(value)) {
      const updatedList = activeLocations.filter(each => each !== value)
      this.setState({activeLocations: updatedList})
    } else {
      this.setState(prev => ({
        activeLocations: [...prev.activeLocations, value],
      }))
    }
  }

  onSelectSalaryRange = event => {
    this.setState({activeSalaryRangeId: event.target.id}, this.getJobsList)
  }

  getProfile = async () => {
    this.setState({profileApiStatus: apiStatusConstants.inProgress})
    const profileApiUrl = 'https://apis.ccbp.in/profile'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(profileApiUrl, options)
    if (response.ok === true) {
      const fetchProfileData = await response.json()
      const updatedProfileData = data => ({
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      })
      this.setState({
        profileData: updatedProfileData(fetchProfileData),
        profileApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({profileApiStatus: apiStatusConstants.failure})
    }
  }

  getJobsList = async () => {
    this.setState({jobsListApiStatus: apiStatusConstants.inProgress})
    const {activeEmploymentTypes, activeSalaryRangeId, searchInput} = this.state
    const jobsApiUrl = `https://apis.ccbp.in/jobs?employment_type=${activeEmploymentTypes.join(
      ',',
    )}&minimum_package=${activeSalaryRangeId}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(jobsApiUrl, options)
    if (response.ok === true) {
      const fetchedJobsData = await response.json()
      const formattedJobsData = fetchedJobsData.jobs.map(eachData => ({
        companyLogoUrl: eachData.company_logo_url,
        employmentType: eachData.employment_type,
        id: eachData.id,
        jobDescription: eachData.job_description,
        location: eachData.location,
        packagePerAnnum: eachData.package_per_annum,
        rating: eachData.rating,
        title: eachData.title,
      }))
      this.setState({
        jobsDataList: formattedJobsData,
        jobsListApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        jobsListApiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderEmploymentTypes = () => (
    <ul className="employment-type-list">
      {employmentTypesList.map(eachType => (
        <li className="employment-type-item" key={eachType.employmentTypeId}>
          <input
            type="checkbox"
            id={eachType.employmentTypeId}
            value={eachType.employmentTypeId}
            onChange={this.onSelectEmploymentType}
          />
          <label
            className="employment-type-label"
            htmlFor={eachType.employmentTypeId}
          >
            {eachType.label}
          </label>
        </li>
      ))}
    </ul>
  )

  renderSalaryRanges = () => (
    <ul className="salary-ranges-list">
      {salaryRangesList.map(eachRange => (
        <li
          className="each-salary-range-container"
          key={eachRange.salaryRangeId}
        >
          <input
            type="radio"
            name="salaryRange"
            id={eachRange.salaryRangeId}
            onChange={this.onSelectSalaryRange}
          />
          <label
            className="salary-range-label"
            htmlFor={eachRange.salaryRangeId}
          >
            {eachRange.label}
          </label>
        </li>
      ))}
    </ul>
  )

  renderLocations = () => (
    <ul className="locations-list">
      {locationsList.map(eachLocation => (
        <li className="location-item" key={eachLocation.locationId}>
          <input
            type="checkbox"
            id={eachLocation.locationId}
            value={eachLocation.label}
            onChange={this.onSelectLocation}
          />
          <label className="location-label" htmlFor={eachLocation.locationId}>
            {eachLocation.label}
          </label>
        </li>
      ))}
    </ul>
  )

  renderJobsDataList = filteredJobsList =>
    filteredJobsList.map(eachJobData => {
      const {
        companyLogoUrl,
        employmentType,
        id,
        jobDescription,
        location,
        packagePerAnnum,
        rating,
        title,
      } = eachJobData

      return (
        <Link to={`/jobs/${id}`} key={id} className="job-card-link">
          <div className="job-card">
            <div className="job-card-header">
              <img
                src={companyLogoUrl}
                alt="company logo"
                className="company-logo"
              />
              <div className="job-title-container">
                <h1 className="job-title">{title}</h1>
                <div className="job-card-rating-container">
                  <FaStar className="star-icon" />
                  <p className="rating-number">{rating}</p>
                </div>
              </div>
            </div>
            <div className="job-card-info-row-container">
              <div className="job-card-info-container">
                <div className="job-card-location-container">
                  <MdLocationOn className="location-icon" />
                  <p className="location-text">{location}</p>
                </div>
                <div className="job-card-employment-type-container">
                  <BsBriefcaseFill className="employment-type-icon" />
                  <p className="employment-type-text">{employmentType}</p>
                </div>
                <p className="package-per-annum-text">{packagePerAnnum}</p>
              </div>
            </div>
            <hr className="job-card-seperator" />
            <div>
              <h1 className="job-card-description-heading">Description</h1>
              <p className="job-card-description-text">{jobDescription}</p>
            </div>
          </div>
        </Link>
      )
    })

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderProfileData = () => {
    const {profileData} = this.state

    return (
      <div className="profile-success-container">
        <img
          src={profileData.profileImageUrl}
          alt="profile"
          className="profile-image"
        />
        <h1 className="profile-name">{profileData.name}</h1>
        <p className="profile-short-bio">{profileData.shortBio}</p>
      </div>
    )
  }

  renderProfileFailure = () => (
    <button
      type="button"
      className="failure-button"
      onClick={this.onClickRetryProfile}
    >
      Retry
    </button>
  )

  renderProfileView() {
    const {profileApiStatus} = this.state
    switch (profileApiStatus) {
      case apiStatusConstants.success:
        return this.renderProfileData()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderProfileFailure()
      default:
        return null
    }
  }

  renderNoJobsView = () => (
    <div className="no-jobs-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-jobs-image"
      />
      <h1 className="no-jobs-heading">No Jobs Found</h1>
      <p className="no-jobs-description">
        We could not find any jobs. Try other filters.
      </p>
    </div>
  )

  renderJobsListSuccessView = () => {
    const {jobsDataList, activeLocations} = this.state
    const filteredJobsList =
      activeLocations.length > 0
        ? jobsDataList.filter(eachJob =>
            activeLocations.includes(eachJob.location),
          )
        : jobsDataList
    if (filteredJobsList.length === 0) {
      return this.renderNoJobsView()
    }
    return this.renderJobsDataList(filteredJobsList)
  }

  renderFailureView = () => (
    <div className="job-details-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="job-details-failure-view-image"
      />
      <h1 className="job-details-failure-heading">
        Oops! Something Went Wrong
      </h1>
      <p className="job-details-failure-description">
        We cannot seem to find the page you are looking for
      </p>
      <button
        type="button"
        className="failure-button"
        onClick={this.onClickRetryJobsList}
      >
        Retry
      </button>
    </div>
  )

  renderJobsListView() {
    const {jobsListApiStatus} = this.state
    switch (jobsListApiStatus) {
      case apiStatusConstants.success:
        return this.renderJobsListSuccessView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state
    return (
      <div className="jobs-container">
        <div className="responsive-jobs-container">
          <Header />
          <div className="jobs-content">
            <div className="input-container-mobile">
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={this.onChangeSearchInput}
              />
              <button
                type="button"
                className="search-button"
                data-testid="searchButton"
                onClick={this.onClickSearchJob}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            <div className="jobs-sidebar-container">
              <div className="profile-container">
                {this.renderProfileView()}
              </div>
              <hr className="seperator" />
              <div className="type-of-employment-container">
                <h1 className="sidebar-heading">Type of Employment</h1>
                {this.renderEmploymentTypes()}
              </div>
              <hr className="seperator" />
              <div className="salary-ranges-container">
                <h1 className="sidebar-heading">Salary Range</h1>
                {this.renderSalaryRanges()}
              </div>
              <hr className="seperator" />
              <div className="locations-container">
                <h1 className="sidebar-heading">Locations</h1>
                {this.renderLocations()}
              </div>
            </div>
            <div className="jobs-list-container">
              <div className="input-container-desktop">
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search"
                  value={searchInput}
                  onChange={this.onChangeSearchInput}
                />
                <button
                  type="button"
                  className="search-button"
                  data-testid="searchButton"
                  onClick={this.onClickSearchJob}
                >
                  <BsSearch className="search-icon" />
                </button>
              </div>
              {this.renderJobsListView()}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
