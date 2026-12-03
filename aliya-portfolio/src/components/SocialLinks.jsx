import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio.js'

export default function SocialLinks() {
  const links = [
    { href: profile.github, label: 'GitHub', Icon: Github },
    { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ]
  return (
    <div className="socials">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
        >
          <Icon size={19} />
        </a>
      ))}
    </div>
  )
}
