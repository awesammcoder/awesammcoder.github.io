// Public facts about Samm for the "Ask about my work" chat (worker/). Built from the
// same data the site renders, so it can never say more than the site does.
// Deliberately excludes dates/years, LinkedIn and anything not shown on the site.
import { CASE_STUDIES, ARCHIVE, CLIENTS } from "./data/work";
import { PERSONAL_INFO, WORK_EXPERIENCE, PACKAGES } from "./constants/config";
import { en } from "./i18n/en";

const SITE = "https://devstudiolabs.com/";

export function buildFacts() {
  return {
    name: PERSONAL_INFO.name,
    title: PERSONAL_INFO.title,
    location: PERSONAL_INFO.location,
    email: PERSONAL_INFO.email,
    yearsOfExperience: `${PERSONAL_INFO.yearsOfExperience}+`,
    availability: `${en.hero.status}. ${en.business.trust}`,
    booking: "Book a free call from the website (Book a free call button).",
    languagesOfSite: ["English", "French", "Chinese"],
    workedWith: CLIENTS,
    services: en.services.items.map(s => ({ title: s.title, text: s.text, includes: s.items })),
    smallBusinessOffers: en.business.offers.map(o => ({ title: o.title, text: o.text })),
    howItWorks: en.business.steps,
    packages: PACKAGES.map(p => ({
      name: en.business.packages[p.id].name,
      from: `$${p.price} USD`,
      terms: en.business.terms,
      includes: en.business.packages[p.id].includes,
    })),
    caseStudies: CASE_STUDIES.map(c => ({
      title: c.title,
      url: `${SITE}#/work/${c.slug}`,
      client: c.client,
      industry: c.industry,
      role: c.role,
      summary: c.summary,
      problem: c.problem,
      built: c.built,
      highlights: c.highlights,
      stack: c.stack,
    })),
    otherProjects: ARCHIVE.map(a => ({ name: a.name, what: a.what, stack: a.stack })),
    experience: WORK_EXPERIENCE.map(j => ({
      title: j.title,
      company: j.company,
      location: j.location,
      focus: j.description,
      highlights: j.highlights,
    })),
    industryPages: Object.entries(en.industries.items).map(([id, i]) => ({ name: i.name, url: `${SITE}#/for/${id}` })),
  };
}
