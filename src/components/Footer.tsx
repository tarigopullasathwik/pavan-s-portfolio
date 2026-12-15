import { ArrowUp, Link2, Mail } from 'lucide-react'
import { imageCredits } from '../data/assets'
import { siteConfig } from '../data/site'

export default function Footer() {
  const c = siteConfig.contact
  return (
    <footer className="bg-navy text-paper/70">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <p className="font-display text-2xl font-bold text-paper">{siteConfig.fullName}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed">{siteConfig.footer.note}. {siteConfig.contact.statement}</p>
          <div className="mt-5 flex gap-3">
            <a className="grid h-10 w-10 place-items-center border border-line-dark transition hover:border-steel-2 hover:text-steel-2" href={`mailto:${c.email}`} aria-label="Email Pavan"><Mail size={17}/></a>
            <a className="grid h-10 w-10 place-items-center border border-line-dark transition hover:border-steel-2 hover:text-steel-2" href={c.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Link2 size={17}/></a>
          </div>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel-2">Photography credits</p>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed">{imageCredits.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="md:text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel-2">{siteConfig.footer.builtWith}</p>
          <p className="mt-3 text-xs">© {new Date().getFullYear()} {siteConfig.name}. Hyderabad, Telangana, India.</p>
          <a href="#home" className="mt-5 inline-flex items-center gap-2 border border-line-dark px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest transition hover:border-steel-2 hover:text-steel-2"><ArrowUp size={14}/>Back to top</a>
        </div>
      </div>
    </footer>
  )
}
