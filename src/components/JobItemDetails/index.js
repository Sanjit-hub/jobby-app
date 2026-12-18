import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {BsBriefcaseFill} from 'react-icons/bs'
import {FaStar, FaExternalLinkAlt} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'

import Header from '../Header'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    skillsList: [],
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  onClickRetryJobDetails = () => this.getJobDetails()

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jobDetailsApi = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(jobDetailsApi, options)
    console.log(response)
    if (response.ok === true) {
      const fetchedJobData = await response.json()
      const fetchedJobDetails = fetchedJobData.job_details
      const fetchedSkillsList = fetchedJobData.job_details.skills
      const fetchedSimilarJobs = fetchedJobData.similar_jobs

      const formattedJobDetails = data => ({
        companyLogoUrl: data.company_logo_url,
        companyWebsiteUrl: data.company_website_url,
        employmentType: data.employment_type,
        id: data.id,
        jobDescription: data.job_description,
        location: data.location,
        packagePerAnnum: data.package_per_annum,
        rating: data.rating,
        title: data.title,
        lifeAtCompany: {
          description: data.life_at_company.description,
          imageUrl: data.life_at_company.image_url,
        },
      })

      const formattedSkillsList = fetchedSkillsList.map(eachSkill => ({
        imageUrl: eachSkill.image_url,
        name: eachSkill.name,
      }))

      const formattedSimilarJobs = fetchedSimilarJobs.map(eachjob => ({
        companyLogoUrl: eachjob.company_logo_url,
        employmentType: eachjob.employment_type,
        id: eachjob.id,
        jobDescription: eachjob.job_description,
        location: eachjob.location,
        packagePerAnnum: eachjob.package_per_annum,
        rating: eachjob.rating,
        title: eachjob.title,
      }))

      this.setState({
        jobDetails: formattedJobDetails(fetchedJobDetails),
        skillsList: formattedSkillsList,
        similarJobs: formattedSimilarJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderSuccessView = () => {
    const {jobDetails, skillsList, similarJobs} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
      lifeAtCompany,
    } = jobDetails

    return (
      <>
        <div className="job-details-card">
          <div className="job-details-card">
            <div className="job-details-card-header">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="job-details-company-logo"
              />
              <div className="job-details-card-title-container">
                <h1 className="job-details-card-title">{title}</h1>
                <div className="job-details-card-rating-container">
                  <FaStar className="star-icon" />
                  <p className="rating-number">{rating}</p>
                </div>
              </div>
            </div>
            <div className="job-details-card-info-row-container">
              <div className="job-details-card-info-container">
                <div className="job-details-card-location-container">
                  <MdLocationOn className="location-icon" />
                  <p className="location-text">{location}</p>
                </div>
                <div className="job-details-card-employment-type-container">
                  <BsBriefcaseFill className="employment-type-icon" />
                  <p className="employment-type-text">{employmentType}</p>
                </div>
                <p className="package-per-annum-text">{packagePerAnnum}</p>
              </div>
            </div>
            <hr className="job-details-card-seperator" />
            <div>
              <div className="job-details-card-company-website-container">
                <h1 className="job-details-card-description-heading">
                  Description
                </h1>
                <a
                  href={companyWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="company-website-url"
                >
                  Visit <FaExternalLinkAlt className="link-icon" />
                </a>
              </div>
              <p className="job-details-card-description-text">
                {jobDescription}
              </p>
              <div className="job-details-card-skills-container">
                <h1 className="skills-heading">Skills</h1>
                <ul className="skills-list">
                  {skillsList.map(eachSkill => (
                    <li className="skill-item" key={eachSkill.name}>
                      <img
                        src={eachSkill.imageUrl}
                        alt={eachSkill.name}
                        className="skill-image"
                      />
                      <p className="skill-name">{eachSkill.name}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="job-details-card-life-at-company-container">
                <h1 className="life-at-company-heading">Life at Company</h1>
                <div className="life-at-company-content">
                  <p className="life-at-company-description">
                    {lifeAtCompany.description}
                  </p>
                  <img
                    src={lifeAtCompany.imageUrl}
                    alt="life at company"
                    className="life-at-company-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="job-item-details-similar-jobs-container">
          <h1 className="similar-jobs-heading">Similar Jobs</h1>
          <ul className="similar-jobs-list">
            {similarJobs.map(similarjob => (
              <li className="similar-job-item" key={similarjob.id}>
                <div className="similar-job-card">
                  <div className="similar-job-card-header">
                    <img
                      src={similarjob.companyLogoUrl}
                      alt="similar job company logo"
                      className="similar-job-company-logo"
                    />
                    <div className="similar-job-title-container">
                      <h1 className="similar-job-title">{similarjob.title}</h1>
                      <div className="similar-job-card-rating-container">
                        <FaStar className="star-icon" />
                        <p className="rating-number">{similarjob.rating}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h1 className="similar-job-card-description-heading">
                      Description
                    </h1>
                    <p className="similar-job-card-description-text">
                      {similarjob.jobDescription}
                    </p>
                  </div>
                  <div className="similar-job-card-info-row-container">
                    <div className="similar-job-card-info-container">
                      <div className="similar-job-card-location-container">
                        <MdLocationOn className="location-icon" />
                        <p className="location-text">{similarjob.location}</p>
                      </div>
                      <div className="similar-job-card-employment-type-container">
                        <BsBriefcaseFill className="employment-type-icon" />
                        <p className="employment-type-text">
                          {similarjob.employmentType}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </>
    )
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
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="failure-button"
        onClick={this.onClickRetryJobDetails}
      >
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div data-testid="loader" className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderJobDetails() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-item-details-container">
        <div className="responsive-job-item-details-container">
          <Header />
          <div className="job-items-content">{this.renderJobDetails()}</div>
        </div>
      </div>
    )
  }
}

export default JobItemDetails
