import { Mail, Phone } from 'lucide-react'
import { GelButton } from '../components/GelButton'
import { GitHubIcon, LinkedInIcon } from '../components/icons/SocialIcons'
import { Window } from '../components/Window'
import { contact, nav } from '../data/portfolio'
import { ContactForm } from './ContactForm'

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1060px] px-5 pb-10 pt-32">
      <h2 className="sr-only">contact</h2>
      <div className="relative">
        <Window title="contact.sh" variant="dark">
          <div className="flex flex-col gap-8 px-6 py-8 sm:px-9 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[34rem]">
              <p className="font-mono text-[clamp(1.2rem,2.4vw,1.6rem)] text-white">{'< open to research internships >'}</p>
              <p className="mt-4 font-mono text-[14px] leading-[1.7] text-[#a9a9a9]">
                if you work on earth observation, medical imaging or grounded llm agents and could use an extra pair of
                hands, i would love to hear from you.
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[13px] text-[#8e8e8e]">
                <a className="text-[#d8d8d8] hover:text-white" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                <a className="inline-flex items-center gap-1.5 text-[#d8d8d8] hover:text-white" href={contact.phoneHref}>
                  <Phone size={13} strokeWidth={2.2} aria-hidden />
                  {contact.phone}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:flex-col md:items-stretch">
              <GelButton href={`mailto:${contact.email}`} icon={<Mail size={18} strokeWidth={2.2} aria-hidden />}>
                email kasim
              </GelButton>
              <div className="flex gap-2.5">
                <GelButton href={contact.github} size="sm" tone="white" external icon={<GitHubIcon width={13} height={13} />}>
                  github
                </GelButton>
                <GelButton href={contact.linkedin} size="sm" tone="white" external icon={<LinkedInIcon width={13} height={13} />}>
                  linkedin
                </GelButton>
              </div>
            </div>
          </div>
        </Window>
        <span className="sticker-pill absolute -bottom-5 -right-2 rotate-[-6deg] md:-top-5 md:bottom-auto md:-right-3 md:rotate-[7deg]" aria-hidden>
          works on my gpu
        </span>
      </div>
      <ContactForm />
    </section>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto mt-16 max-w-[1180px] border-t-2 border-dotted border-black/20 px-5 pb-12 pt-8 text-[12.5px] text-ink-3">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <p>© 2026 Kasim Ishaque Ghanchi · made in mumbai</p>
        <nav aria-label="footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="hover:text-ink">
              {item.label}
            </a>
          ))}
          <a href="#top" className="hover:text-ink">
            back to top
          </a>
        </nav>
      </div>
      <p className="mt-6 max-w-[62rem] leading-[1.6]">
        Satellite imagery: Sentinel-2 cloudless by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2019,
        2023 and 2025), licensed CC BY-NC-SA 4.0. Type: Mona Sans and Monaspace by GitHub.
      </p>
    </footer>
  )
}
