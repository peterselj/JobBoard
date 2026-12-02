# 🎯 JobBoard — a CRM for your job search

A high-volume, referral-first CRM for jobhunters. Where a sales rep works deals to close revenue,
you work opportunities to close **a job offer** — and like any pipeline, most opps won't close, so
the winning strategy is volume + referrals + honest math.

**Live app:** https://peterselj.github.io/JobBoard/

## The core idea: the weighted pipeline

Each stage carries the realistic probability that an opp at that stage becomes an offer:

| Stage | Weight |
|---|---|
| New Opp | 0% |
| Cold Applied (portal drop, no referral) | 0.1% |
| Source Connection (finding who can intro you) | 1% |
| Referral Convo | 2.5% |
| Applied w/ Referral | 5% |
| Recruiter Screen | 7.5% |
| Hiring Manager | 12.5% |
| Final Round | 33% |
| Negotiation | 75% |

Summing the weights of your active opps gives your **expected offers** — the headline KPI. Most
people are shocked how small the number is; that's the point. The dashboard's traffic-light KPIs,
weekly-reps rings, and "Do this today" queue keep the volume honest, and Best Practices includes a
calculator for the pace you need. All stages and weights are editable (Settings).

## New here? Take the tour

On a fresh workspace the welcome screen offers **Take the 2-minute tour**. It loads a sample job
search and walks you through it with spotlights and short steps: adding a job, opening one, connecting
a company's LinkedIn page, finding 1st and 2nd degree connections, and setting up your alumni
schools. At the end you can keep the samples or clear them and start your own.

## Referral-first workflow

Dropping a resume in a portal barely counts (0.1%). The intended loop:

1. Identify a job you want → quick-add it (paste a URL or type a name — it lands as a draft to groom)
2. Open the opportunity and build **inroads** — your routes to a referral
3. Work the inroads to a referral, *then* apply — and interview

### Inroads

Every opportunity has its own mini-board of inroads: **1st degree** (someone you know there),
**2nd degree** (a target reached via a connector you know), **alumni** from your schools, or the
author of a **hiring post** (someone at the company who posted that they're hiring). Drag
cards across *Identified → Contacted → In conversation* and into **Referred!** when someone puts
your name forward. Cards colour by staleness (amber ≥3 days quiet, brick ≥7) so nothing rots.
Double-click a card to edit contact details and log activity.

## LinkedIn integration (no scraping, ToS-safe)

Every opportunity gets one-click launchers into LinkedIn's own people search: 1st/2nd degree at
the company, plus an **alumni search per school** you add in Settings (uses LinkedIn's numeric
school ID in a people-search `schoolFilter`, with in-app instructions for grabbing the ID once).
Paste a profile URL back into an inroad field and the contact is created from it.

**Hiring posts** use LinkedIn's post search instead: *This role* finds posts about the opening
(ideally the hiring manager's own), *Any role* finds anyone at the company saying they're hiring,
so you can ask for an introduction to whoever owns your role. Both show only posts by people who
work there now, newest first. That filter needs the company's numeric LinkedIn ID, which the
company page address doesn't carry, so the first time the section asks you to paste the address
behind the company page's *employees* link.

**Current employees only:** paste the company's LinkedIn page address into an opportunity's
**Company LI** field (the *find ↗* link next to it opens LinkedIn's company search for you). From
then on the Find links open that company's own People tab, filtered to 1st degree, 2nd degree or
your school, so you only see people who work there now. Without it, Find falls back to a keyword
search, which also matches past employees.

## Your data

Everything is stored in your browser (IndexedDB) — nothing is ever uploaded, no accounts. Each
visitor gets their own private workspace, so sharing the URL with a friend gives them a fresh,
separate pipeline. For durability beyond the browser, set up the **autosave backup file**
(Settings → Local backup file, Chromium browsers): the app silently rewrites a JSON file on your
machine after every change and offers one-click restore if the browser is ever wiped. Manual
export/import works everywhere.

## Development

```
npm install
npm run dev     # local dev server
npm run build   # type-check + production build
```

Pushes to `main` auto-deploy to GitHub Pages via Actions. Stack: Vite, React, TypeScript,
Tailwind CSS, Dexie (IndexedDB).

## Versions

Releases are git tags (see the tag list for the changelog); the running version is shown in the
Settings/Best Practices header. Schema changes ship as in-place Dexie migrations so existing
users' data is never dropped.
