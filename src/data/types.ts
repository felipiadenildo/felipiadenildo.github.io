/**
 * Shape of the page content. `en.ts` and `pt.ts` fill it; `Page.astro` renders it.
 *
 * Text fields are plain text unless their name ends in `Html`: those hold trusted HTML written
 * in this repository (internal anchors such as <a href="#tcc">). Organization names in plain
 * text become reference links automatically (see `src/lib/text.ts`).
 */

export type Lang = 'en' | 'pt';

export interface Link {
  label: string;
  href: string;
}

export interface Role {
  title: string;
  where: string;
  when: string;
  points: string[];
  tools: string[];
}

export interface Job {
  id: string;
  /** Single-role jobs: "Role · Company". Multi-role jobs: the company name. */
  title: string;
  where: string;
  when: string;
  points?: string[];
  tools?: string[];
  roles?: Role[];
}

export type CoverKind = 'thesis' | 'gatos' | 'memoria' | 'law';

export interface Project {
  id: string;
  title: string;
  org: string;
  when: string;
  cover: CoverKind;
  /** Full title of a written work, shown as the main link (thesis). */
  work?: Link;
  desc: string;
  result: string;
  facts?: string[];
  links: Link[];
  tools: string[];
  highlight?: boolean;
}

export interface Study {
  title: string;
  org: string;
  when: string;
  noteHtml?: string;
}

export interface Service {
  title: string;
  org: string;
  when: string;
  desc?: string;
  descHtml?: string;
  terms?: string[];
}

export interface Post {
  slug: string;
  title: string;
  when: string;
  alt: string;
}

export interface CoverText {
  kicker: string;
  figure: string;
  caption: [string, string];
  steps: string[];
  label: string;
}

export interface Content {
  lang: Lang;
  htmlLang: string;
  path: string;
  title: string;
  description: string;
  ui: {
    skip: string;
    role: string;
    about: string;
    sections: string;
    profile: string;
    themeToggle: string;
    otherLang: { label: string; href: string; hreflang: string };
    copyEmail: string;
    viewPhoto: string;
    closePhoto: string;
    photoAlt: string;
    photoLargeAlt: string;
    seeTerms: string;
    allPosts: string;
    result: string;
    tools: string;
    updated: string;
  };
  bioHtml: string;
  place: string;
  school: string;
  contacts: { email: string; cv: string; linkedin: string; github: string; blog: string };
  nav: { id: string; label: string }[];
  headings: Record<
    'experience' | 'research' | 'education' | 'service' | 'skills' | 'languages' | 'awards' | 'writing',
    string
  >;
  aboutHtml: string[];
  jobs: Job[];
  projects: Project[];
  covers: Record<CoverKind, CoverText>;
  studies: Study[];
  service: Service[];
  skills: [string, string][];
  languages: [string, string][];
  awards: [string, string][];
  posts: Post[];
  refs: [string, string][];
}
