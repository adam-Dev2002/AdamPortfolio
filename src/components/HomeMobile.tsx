import { Link } from 'react-router-dom'
import { CaretRight, Play, Stack } from '@/components/slab'
import { profile } from '@/data/profile'
import { projectDemos } from '@/data/projectDemos'
import QuickMenu from './QuickMenu'

/**
 * Home on a phone, the parts the rail and the bento used to carry:
 *
 *   HomeProfile  avatar, name, verified mark, handle and the QuickMenu
 *                (theme + accessibility) - the rail's identity block, laid flat
 *   HomeStats    three proof facts (profile.stats), each named by a glyph so
 *                it reads at a glance
 *   HomeExplore  one shelf card per rail view in a snap row, then a project
 *                video preview
 */

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">
          {profile.name}
        </span>
        <span className="hprofile__handle">
          {profile.handle}
        </span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const TILES = [
  { n: '01', label: 'Showcase', to: '/showcase', title: 'Selected work', desc: 'Mobile, web, AI, and design projects.', img: '/images/closeby/closeby-overview.png' },
  { n: '02', label: 'Skills', to: '/services', title: 'Web & IT', desc: 'Development, computer vision, and support.', Icon: Stack },
  { n: '03', label: 'Experience', to: '/testimonials', title: 'TTEC & Inspiro', desc: 'Customer service and IT support.', img: profile.avatarSrc },
  { n: '04', label: 'About', to: '/about', title: `Hi, I'm ${profile.firstName}.`, desc: 'BSIT graduate from Foundation University.', img: profile.avatarSrc },
] as const

export function HomeExplore() {
  return (
    <>
      <div className="hsec">
        <h2 className="hsec__title">Explore</h2>
      </div>
      <ul className="htiles" role="list">
        {TILES.map((t) => (
          <li key={t.to}>
            <Link to={t.to} className="htile">
              {'img' in t ? (
                <span className="htile__media"><img className="htile__img" src={t.img} alt="" loading="lazy" /></span>
              ) : (
                <span className="htile__media htile__glyph"><t.Icon size={52} weight="duotone" aria-hidden="true" /></span>
              )}
              <span className="htile__body">
                <span className="htile__n">{t.n} {t.label}</span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* A header that links carries its chevron on the title itself. */}
      <div className="hsec">
        <h2 className="hsec__title">
          <Link to="/showcase" className="hsec__link">
            Project demos
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </h2>
      </div>
      <Link to="/showcase" className="hproof" aria-label="Watch AI customer support, Joblink, and appointment automation demos">
        <span className="hproof__stage">
          <img src={projectDemos.customerSupport.thumbnail} alt="" loading="lazy" />
          <span className="hproof__play" aria-hidden="true"><Play size={20} weight="fill" /></span>
        </span>
        <span className="hproof__copy">
          <span className="hproof__title">See my projects in action</span>
          <span className="hproof__meta">AI support · Joblink · Appointment automation</span>
        </span>
      </Link>
    </>
  )
}
