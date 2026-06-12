import './GitHubPage.css'

const GITHUB_URL = 'https://github.com/ncoledavis'

const pinnedRepos = [
  {
    name: 'AI-ML-Assignment-6-Prompt-Engineering',
    description: 'School Project.',
    language: 'Jupyter Notebook',
    url: 'https://github.com/ncoledavis/AI-ML-Assignment-6-Prompt-Engineering',
  },
]

const stats = [
  { label: 'Public Repositories', value: '55' },
  { label: 'Contributions (2025–2026)', value: '224+' },
  { label: 'Pinned Projects', value: '1' },
]

function GitHubPage() {
  return (
    <div className="github-page">
      <section className="github-hero">
        <div className="github-hero-content">
          <img
            src="https://avatars.githubusercontent.com/u/215048408?v=4"
            alt="Cole Davis GitHub avatar"
            className="github-avatar"
          />
          <div className="github-hero-text">
            <h1>Nathaniel Davis</h1>
            <p className="github-username">@ncoledavis</p>
            <p className="github-bio">
              Project Manager & Solutions Architect building and shipping across
              55 repositories.
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View Full Profile on GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="github-stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="github-pinned">
        <div className="container">
          <h2 className="section-title">Pinned Repositories</h2>
          <div className="repos-grid">
            {pinnedRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-card"
              >
                <h3 className="repo-name">{repo.name}</h3>
                <p className="repo-description">{repo.description}</p>
                {repo.language && (
                  <span className="repo-language">
                    <span className="language-dot" />
                    {repo.language}
                  </span>
                )}
              </a>
            ))}
          </div>
          <div className="repos-cta">
            <a
              href={`${GITHUB_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Browse All 55 Repositories
            </a>
          </div>
        </div>
      </section>

      <section className="github-activity">
        <div className="container">
          <h2 className="section-title">Recent Activity</h2>
          <div className="activity-summary">
            <p>
              <strong>224+ contributions</strong> in the last year across
              multiple projects — including 47 commits in June 2026 alone.
            </p>
          </div>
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

export default GitHubPage
