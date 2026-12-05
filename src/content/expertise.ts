/**
 * Expertise across the site: the CV's list (profile.ts) joined to the case studies that
 * show each one (their `expertise` frontmatter). The home page's chips, the chips on each
 * case study and the Work page's filter all come from here, so the names match everywhere.
 */
import { caseStudies, type CaseStudy } from './case-studies';
import { profile, type ExpertiseItem } from './profile';

/** The Work page, showing only the case studies for this expertise. */
export const workHrefFor = (id: string) => `/work?expertise=${encodeURIComponent(id)}`;

export function expertiseById(id: string | null | undefined): ExpertiseItem | undefined {
  return id ? profile.expertise.find((item) => item.id === id) : undefined;
}

export function studiesFor(id: string): CaseStudy[] {
  return caseStudies.filter((study) => study.expertise.includes(id));
}

/** The CV's expertise that at least one case study shows, in CV order. */
export function expertiseWithStudies(): ExpertiseItem[] {
  return profile.expertise.filter((item) => studiesFor(item.id).length > 0);
}

/** A case study's expertise, in CV order, as chips. */
export function chipsFor(study: CaseStudy) {
  return profile.expertise
    .filter((item) => study.expertise.includes(item.id))
    .map((item) => ({ id: item.id, name: item.name, href: workHrefFor(item.id) }));
}
