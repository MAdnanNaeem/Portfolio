import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, GitFork, Users, ExternalLink } from 'lucide-react'
import { fadeUp } from '../lib/motionVariants'

const USERNAME = 'MAdnanNaeem'

export default function GithubActivity() {
  const [profile, setProfile] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  useEffect(() => {
    let cancelled = false
    fetch(`https://api.github.com/users/${USERNAME}`)
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API error')
        return res.json()
      })
      .then((data) => {
        if (!cancelled) {
          setProfile(data)
          setStatus('ready')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const stats = [
    { icon: GitFork, label: 'Public Repos', value: profile?.public_repos },
    { icon: Users, label: 'Followers', value: profile?.followers },
  ]

  return (
    <section id="github-activity" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/40 dark:bg-surface-dark/40 section-divider">
      <div className="max-w-4xl mx-auto text-center">
        <p className="eyebrow mb-3">05 / Activity</p>
        <h2 className="section-heading mb-4">Still Shipping Code</h2>
        <p className="text-lg max-w-2xl mx-auto text-muted dark:text-muted-dark mb-10">
          A live look at what I'm building in the open
        </p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="card p-8 sm:p-10 inline-flex flex-col items-center gap-6 w-full max-w-lg mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand-gradient flex items-center justify-center">
              <Github className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-ink dark:text-ink-dark">@{USERNAME}</div>
              <div className="text-xs text-muted dark:text-muted-dark">GitHub Profile</div>
            </div>
          </div>

          {status === 'ready' && (
            <div className="grid grid-cols-2 gap-4 w-full">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl border border-border dark:border-border-dark p-4">
                  <Icon className="h-5 w-5 text-primary mb-2 mx-auto" />
                  <div className="font-heading text-2xl font-bold text-ink dark:text-ink-dark">{value}</div>
                  <div className="text-xs text-muted dark:text-muted-dark">{label}</div>
                </div>
              ))}
            </div>
          )}

          {status === 'loading' && (
            <div className="grid grid-cols-2 gap-4 w-full animate-pulse">
              {[0, 1].map((i) => (
                <div key={i} className="rounded-xl border border-border dark:border-border-dark p-4 h-24 bg-surface-hover dark:bg-surface-hover-dark" />
              ))}
            </div>
          )}

          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-gradient text-white rounded-lg text-sm font-medium transition-transform hover:scale-105"
          >
            View Live Activity <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
