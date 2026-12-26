import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

/** Footer for the reading pages. The homepage ends on its own morning scene. */
export default function Footer() {
  return (
    <footer className="foot">
      <p className="foot-motto">Inveniam viam</p>
      <ContactLinks />
    </footer>
  );
}

export function ContactLinks() {
  const c = PROFILE.contact;
  return (
    <p className="links">
      <a href={`mailto:${c.email}`}>{c.email}</a>
      <a href={c.github} target="_blank" rel="noreferrer">GitHub</a>
      <a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={c.afterstrike} target="_blank" rel="noreferrer">AfterStrike</a>
      <Link href="/rss.xml">RSS</Link>
    </p>
  );
}
