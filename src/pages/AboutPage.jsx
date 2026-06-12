import { useState } from 'react'
import './AboutPage.css'

const experience = [
  {
    title: 'System Support Specialist',
    company: 'U.S. Army',
    location: 'Multiple Locations',
    dates: 'Jun 2017 – Jun 2021',
    bullets: [
      'Maintained 90% combat readiness across systems while supporting multinational training programs.',
      'Supervised IT shops serving up to 400 soldiers across 4 companies — planning and executing projects around training, deployment, and maintenance schedules.',
      'Created SOPs to standardize training, improve efficiency, and ensure all projects were completed on time or ahead of schedule.',
    ],
  },
  {
    title: 'Project Manager / WMS Technician',
    company: 'Atlantic Food Distribution',
    location: 'Canton, OH',
    dates: 'May 2021 – Jul 2024',
    bullets: [
      'Conducted all purchasing, setup, training, and onboarding for the company alongside running 90% of all help desk tickets.',
      'Created test plans, budgets, timelines, and drove every new project from department heads.',
      'Implemented new work layouts and standardization for workstations across the organization for easier troubleshooting.',
      'Troubleshot a variety of PC, mobile, and 3rd-party devices for smooth transitions between departments.',
    ],
  },
  {
    title: 'Help Desk Assistant',
    company: 'University of Akron Law School',
    location: 'Akron, OH',
    dates: 'Jul 2024 – May 2025',
    bullets: [
      'Created and resolved tickets for staff and students covering Linux, Windows, and macOS devices.',
      'Maintained the MFA system for the entire law school.',
      'Worked with multiple external SaaS products on macOS and Windows devices for law students and administrators.',
    ],
  },
  {
    title: 'IT Helpdesk Contractor',
    company: 'OfferUp',
    location: 'Bellevue, WA',
    dates: 'Dec 2025 – Mar 2026',
    bullets: [
      'Primary operator and solutions expert on ticket processing for SaaS, hardware, and other software issues.',
      'Clearing up technical debt within the IT workflow and assisting in project management.',
      'Okta admin and project owner for implementation with JAMF and other SaaS products on macOS.',
      'Documentation and hot seating project planning and execution.',
    ],
  },
]

const competencies = [
  'AI/ML Solutions',
  'IT Project Management',
  'Process Optimization',
  'UNIX/Linux',
  'Customer Facing Support',
  'Budgeting & Procurement',
  'Team Leadership',
  'SaaS Administration',
]

const technicalSkills = [
  'SQL',
  'Python',
  'Java',
  'JavaScript',
  '.NET',
  'UNIX/Linux',
]

function AboutPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAll, setShowAll] = useState(false)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? experience.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === experience.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>About Me</h1>
          <p className="about-summary">
            Innovative technology leader with 9 years of experience designing and
            delivering fast, reliable solutions. I drive measurable results through
            customer-focused innovation, process optimization, and cross-functional
            collaboration — aligning technology initiatives with organizational goals
            while mentoring teams and improving operational performance.
          </p>
        </div>
      </section>

      <section className="about-competencies">
        <div className="container">
          <h2 className="section-title">Core Competencies</h2>
          <div className="competencies-grid">
            {competencies.map((item) => (
              <span key={item} className="competency-tag">{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="about-skills">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {technicalSkills.map((skill) => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="about-experience">
        <div className="container">
          <h2 className="section-title">Professional Experience</h2>

          {!showAll && (
            <div className="carousel">
              <button
                className="carousel-btn carousel-btn-prev"
                onClick={handlePrev}
                aria-label="Previous job"
              >
                &#8249;
              </button>

              <div className="carousel-card">
                <div className="job-header">
                  <h3>{experience[currentIndex].title}</h3>
                  <span className="job-dates">{experience[currentIndex].dates}</span>
                </div>
                <p className="job-company">
                  {experience[currentIndex].company} — {experience[currentIndex].location}
                </p>
                <ul className="job-bullets">
                  {experience[currentIndex].bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <button
                className="carousel-btn carousel-btn-next"
                onClick={handleNext}
                aria-label="Next job"
              >
                &#8250;
              </button>
            </div>
          )}

          {!showAll && (
            <div className="carousel-indicators">
              {experience.map((_, i) => (
                <button
                  key={i}
                  className={`indicator-dot ${i === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to job ${i + 1}`}
                />
              ))}
            </div>
          )}

          {showAll && (
            <div className="experience-list">
              {experience.map((job) => (
                <div key={job.title + job.company} className="experience-list-card">
                  <div className="job-header">
                    <h3>{job.title}</h3>
                    <span className="job-dates">{job.dates}</span>
                  </div>
                  <p className="job-company">{job.company} — {job.location}</p>
                  <ul className="job-bullets">
                    {job.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <div className="experience-toggle">
            <button
              className="btn btn-outline"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Carousel View' : 'View All Experience'}
            </button>
          </div>
        </div>
      </section>

      <section className="about-socials">
        <div className="container">
          <h2 className="section-title">Connect With Me</h2>
          <div className="socials-grid">
            <a
              href="https://github.com/ncoledavis"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span className="social-label">GitHub</span>
              <span className="social-handle">@ncoledavis</span>
            </a>
            <a
              href="https://www.linkedin.com/in/nathanielcoledavis/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span className="social-label">LinkedIn</span>
              <span className="social-handle">Nathaniel Cole Davis</span>
            </a>
          </div>
        </div>
      </section>

      <section className="about-education">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="education-card">
            <h3>B.S. Application Development</h3>
            <p className="education-school">North Seattle College</p>
          </div>
        </div>
      </section>

      <section className="about-resume">
        <div className="container">
          <h2 className="section-title">Resume</h2>
          <p className="resume-description">
            Want a copy of my full resume? Download it below.
          </p>
          <a
            href="/Nathaniel-Cole-Davis-Resume.docx"
            download
            className="btn btn-primary resume-btn"
          >
            <svg className="download-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Resume
          </a>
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

export default AboutPage
