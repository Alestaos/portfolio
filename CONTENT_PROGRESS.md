# Content build progress

Working notes for the real-content build-out, so a new session (or a future me) can pick up
without re-deriving context. Safe to keep editing/trimming this as work progresses — it's a
scratch status file, not project documentation (see AGENTS.md for that).

## Status as of 2026-10-03

**All placeholder entries are now hidden (`draft: true`). Everything live is Stuart's real
work:** 15 Marketing entries, 25 Design, and 1 Games (Blender WIP). The site also has a
**Results** page, a **contact form** and a full **SEO/AEO** setup (see sections below). The
build passes `npm run build && npm run check` with 0 errors and 0 warnings. The live site is
https://alestaos.com (Azure SWA Free, auto-deploys from `main`).

### Open items / likely next steps
- **Discipline landing pages + /marketing URLs** (2026-12-21): /games, /marketing and /design are
  indexable landing pages built on `src/components/DisciplinePage.astro` (CollectionPage + ItemList,
  grouped sections, the first entry as share image). The nav and breadcrumbs point to them, and /work links
  each section to its page. **Marketing case studies moved from /writing/<slug> to /marketing/<slug>**
  (Stuart's call). The content collection is still `writing` (src/content/writing), but its href is
  `/marketing` and pages live in src/pages/marketing. Every old /writing URL has a 301 in
  staticwebapp.config.json; new posts don't need one. /design groups: client & in-house (default),
  coursework (UCD / degree project), personal & concepts. /marketing groups by employer, in the same order as marketingEras.
- **Games-first positioning + /games** (2026-12-21): Stuart is leaving marketing for game design / XR.
  Site title, hero, About ("Where I'm heading" paragraph, kept soft because SQT can see it), Now card
  and llms.txt lead with games. New indexable `/games` page ("Game Design & XR Portfolio", CollectionPage +
  ItemList) groups the games collection by rules in `src/pages/games/index.astro` (playable / XR &
  narrative / 3D & animation / interactive learning / music; first match wins). Nav, hero button,
  breadcrumbs and llms.txt point to /games. Playable games (itchUrl, or an engine matching
  Unreal/Unity/C#) are `VideoGame` in JSON-LD; Person knowsAbout leads with game skills.
- **SEO/AEO refresh** (2026-12-21): identity now matches the SQT role everywhere (site title and
  description, Person JSON-LD jobTitle + worksFor SQT Training, llms.txt intro, About meta). The MSc is
  "MSc in Computing (Games & XR)" everywhere (it was "MSc Game Development & XR" on About and the Now card).
  itch.io added to socials, so sameAs, llms.txt and the footer include it. og:image:alt / twitter:image:alt
  on every page (coverAlt for case studies). CaseStudy trims meta descriptions over 160 chars to whole
  sentences, or cuts at a word, without touching the summary on the page. Archive titles carry "The
  DeviantArt Era", and the archive page shares its first highlight. **Still to do (needs Stuart):** confirm
  Google Search Console and Bing Webmaster Tools are set up for alestaos.com and the sitemap is submitted;
  a web search found no pages from the domain.
- **CA3 Contraption previz** (2026-12-21): `games/blender-overengineered-cup-of-tea`, Blender CA3(a)
  for 3D Animation Pipeline, submitted 19 Dec (grade unknown). Source: OneDrive `Masters/CA3 Blender`
  (Previz.mp4 + CA3 Journal Stuart.pdf). Video on Blob at `videos/blender-overengineered-cup-of-tea/01.mp4`,
  stills are previz frames. **The journal names what the cartons held (personal health): never
  mention it; the site says "empty cartons".** The reference footage, storyboard, animatic and
  storyboard illustrations are not used (the footage shows the cartons; who drew the storyboard
  panels is unconfirmed). Credits: partner (concept, filming), ChatGPT (footage review, Blender
  troubleshooting, process notes), from the journal. Update for CA3B (textures, bottle label,
  setting) in January.
- **SQT emails, Lunch & Learn and Results** (2026-12-21): from `Downloads\Untitled_Message.zip`.
  Added `writing/sqt-life-sciences-2027-emails` (MedTech + Pharma 2027 emails in one post,
  rendered from Stuart's HTML in Edge; merge tags filled as "Hi there" + SQT's address; the intro
  "Course Management Team" link is `#FFFFFF` in his source, so the screenshots show it in teal
  #176B79; ask Stuart if the sent version was white) and `writing/sqt-process-validation-lunch-and-learn`
  (made 100% by Stuart in Photoshop; channels Social + Email assumed). /results now leads with an
  SQT Training group built from the "SQT Email Campaign Results, December 2026 V6" deck. The deck itself is
  internal and never goes on the site. Rates use emails sent, so MedTech is 29.90% / 7.51% (the
  deck's MedTech slide uses delivered: 30.59% / 7.68%). Left out: the GA4 slides (5.91% email
  engagement is diagnostic, and the deck warns about automated link scans), the ICH Q9 click count
  (same warning), Bernie and the internal measurement plan. Pharma figures are preliminary (16–17 Dec).
  **Hidden for now (Stuart, 2026-12-21):** the MedTech/Pharma figures and the three-campaign totals
  have `hidden: true` in results.ts (filtered by `visibleResultGroups`, also used by llms.txt), and the
  emails post has `hideResults: true` with its Results section kept as frontmatter comments. Only the
  ISO tile shows. Un-hide when he says SQT is happy.
- **Now card + Latest carousel** (2026-12-13): /work has a "Now" card beside the intro (role,
  MSc, Get in touch), set in the `now` object at the top of `src/pages/work/index.astro`. Its picture
  is a CSS-only carousel of Stuart's hand-picked five (`now.latest`): Beta, SQT ISO email, SQT slide
  covers, Bouncing Balls, Still Life. Rule from Stuart: in Marketing and Design the newest work is
  always the current employer's unless he says otherwise (SuperValu, Flemings, Mersus etc. were
  uploaded later but are older). It pauses only for keyboard
  focus; hover and mouse-click focus used to freeze it. `imageOverrides` swaps a slide's picture where
  its cover already leads a grid (Potion Panic Beta uses the portal shot).
- **Marketing order** (2026-12-06, Stuart): grouped by employer, most recent role first: SQT Training,
  Beara Beara, then Flemings / SuperValu / Toymaster / Expert (one role, one overall brand), then Mersus,
  then M&S Athlone; newest first within a group. Set by marketingEras in src/lib/collections.ts, matched
  on each entry's client name, so new clients need adding there.
- **Video batch on Azure Blob** (2026-12-06): 8 new Marketing posts with 57 videos:
  `supervalu-social-videos` (12), `toymaster-kimmon-takeover` (4), `toymaster-social-videos` (4),
  `toymaster-santa-day` (5), `marks-and-spencer-athlone` (7 + the school uniform flyer),
  `mersus-video-content` (2), `flemings-product-videos` (13) and `flemings-evening-of-christmas` (10).
  Sources: Stuart's Downloads folders plus his old Wix pages (supervalu, project-title-4,
  flemings-department-store-product-videos, an-evening-for-christmas). Duplicates across sources
  were dropped by matching durations: all 8 local Toymaster clips were also on the Wix product page,
  Rolly and Descendants already had posts, and SuperValu had 2 exact repeats plus a near-repeat.
  **Videos now live in Azure Blob Storage**, not the repo: account `alestaosmedia` (rg-portfolio,
  North Europe), public-read container `videos`, at `videos/<slug>/<nn>.mp4`, with a 1-year immutable
  cache. The SWA Free plan caps the site at 250 MB and `dist` is ~210 MB, so **all new video goes to
  Blob** (same web encode as the video policy; posters stay in `src/assets/projects/<slug>/posters/`).
  CSP `media-src` allows the Blob host. Upload with `az storage blob upload-batch`; on Windows, strip
  the carriage return from `az ... -o tsv` output before using a key. The Azure CLI connection to
  management.azure.com is flaky from this machine, so retry. Optional: move the older `public/videos`
  (44 MB) to Blob for headroom.
  The Christmas event is "An Evening **of** Christmas" (on-screen hashtag and the Results tile; Wix said "for").
  Some footage shows the store's own town branding on screen (logo, web address); copy never names the town.
  Confirmed by Stuart: he shot and edited the SuperValu videos; Santa Day ran on Instagram; the
  44,854-view SuperValu video is Sean's brown bread (now first in its post). The town name in on-screen
  branding is fine (the stores used several trading names); only Stuart's own copy leaves it out.
- **SQT prototypes, playable** (2026-12-06): the combined e-learning entry is now three Games
  posts: `sqt-interview-practice`, `sqt-clause-detective` and `sqt-lesson-6-clause-6` (newest
  first, orders -3 to -1), each with screenshots captured in Edge via puppeteer-core.
  `/games/sqt-elearning-prototypes` 301s to Clause Detective. Playable builds live at
  `/play/<slug>/`, encrypted with StatiCrypt 3.5 (AES-256) so the public repo only holds
  ciphertext. Stuart chose this so he can share them with SQT colleagues. **The password is
  Stuart's and is never written in the repo**; ask him for it. To rebuild after a new version:
  `npx staticrypt index.html -p <password> --short -c false -d out --remember 30` plus the
  `--template-*` options (title "SQT prototype preview", SQT green #4F9477 on #1f2427), then copy
  to `public/play/<slug>/index.html`. Sources: SCORM zips in Downloads
  (`SQT-ISO9001-2026-Lesson06-Clause6-v1.2-DRAFT-SCORM12.zip`, `ClauseDetective-v14-SCORM12.zip`)
  and `interview-skills-prototype.zip` (index.html only, never its .git). `/play/` is disallowed
  in robots.txt, sends X-Robots-Tag noindex, and is skipped by the CSP check. Interview
  portraits are AI placeholders (Stuart will model Fleurette in Blender if SQT goes ahead).
  Minerva's intro animation is ElevenLabs. Open: who made the Minerva illustration?
- **SQT showcase deck** (2026-12-06): from `DownloadsSQT_Digital_Experience_Showcase_v6.pptx` (2 Dec
  2026). Added `writing/sqt-iso-transition-email` (the sent ISO 9001/14001 email, in 3 sections),
  `games/sqt-elearning-prototypes` (Lesson 6 and Clause Detective, prototypes for review) and
  `design/sqt-slide-cover-concepts` (options B–E only: A and F carry a client logo, so they're
  never shown; course details on the covers are illustrative). The deck says the website pages
  are development previews, not live changes, and `sqt-website-pages` now says so. Title stays
  "Multimedia Content Developer" (the deck has it flipped). Assumed, so check with Stuart: he
  designed all six covers and the email; the e-learning is HTML/CSS/JS; who made the Detective
  Minerva illustration (AI or not?).
- **SQT website pages** (2026-12-06): `design/sqt-website-pages` embeds Stuart's four Vimeo
  screencasts (Accreditations, Why SQT, About Us, Our Tutors) through a new `vimeo` field
  (player.vimeo.com added to the CSP frame-src, Do Not Track on). The cover is the Why SQT video
  thumbnail. The Insights screencast sits in a Vimeo review folder and can't be embedded, but
  Insights already has its own concept entry. Copy describes only what's visible in the
  thumbnails. Open: are these pages live on sqt-training.com yet or still in review, and is SQT
  happy for them to be public? (The About Us frame shows "0+ Learners trained" mid-count.)
- **Potion Panic live** (2026-12-13): `games/potion-panic-alpha` and `games/potion-panic-beta`,
  set live at Stuart's request after the Beta was submitted (12 Dec). Grading not confirmed. Each
  links to its itch.io page (`itchUrl`) and has a muted gameplay clip on Blob
  (`videos/potion-panic-{alpha,beta}/01.mp4`). Copy comes from the Alpha and Beta Readmes,
  playtest brief and AI log in `course-work-assistant/modules/SWREC9005`, so it isn't in
  Stuart's own words yet. Covers and in-play stills were captured by Claude by running the shipped
  builds (`OneDrive/Masters/SE1/Alpha/Windows` and `Beta/Beta 5th Dec Shipping/Windows`) windowed
  at 1600×900 and grabbing the client area with a DPI-aware PowerShell script. Walking around blind
  was impractical, so the in-play shots are camera turns from the spawn point. The Alpha's
  wrong-ingredient and win frames and the Beta's potion popup still come from Stuart's recordings
  (webcam cropped out). Menu image is `Downloads/Potion Panic 2.png` (the version that says "Lose 5
  points", matching the game). The Alpha clip is muted because the recording may carry Stuart's narration. The Beta clip (`potion-panic-beta/02.mp4`, replacing the muted `01.mp4`) is Stuart's own capture of a full round (`Downloads/Opus.mp4`, 13 Dec), with the game's sound; its popup still and poster come from it too.
- **Animatics live** (2026-12-06): Project Veilwake and Feeding the Lions merged from
  `post/project-veilwake` and set live at Stuart's request, before marking. Their copy is still
  Claude's draft from the storyboards (not yet rewritten in Stuart's voice), and the "What I
  learned" sections were left out until Stuart writes them.
- **Bouncing Balls** (2026-12-06): `games/blender-bouncing-balls`, Blender CA2 (COMPC9065), live like
  the still life (grading status not confirmed). Copy is from Stuart's Development Diary in the
  CA2 OneDrive folder. Cover is the render still, the movie is the final EEVEE render
  (re-encoded), plus four journal screenshots (13, 35, 54, 59). The reference footage itself
  isn't shown. `videos` moved into the shared schema so Games can use it.
- **Beara end date** (2026-12-06): About now says Apr – Nov 2026. Stuart resigned on 8 Oct and
  his four-week notice ended on 4 Nov.
- **Suno songs** (2026-12-06): four new entries with a self-hosted `audio` list (new field on
  every collection, rendered as a "Tracks" section in `CaseStudy.astro`; MP3s in `public/audio/`).
  Marketing: `flemings-pocket-money-paradise` (links the Flemings TikTok) and
  `supervalu-valentines-day-all-the-way` (played in-store; never name the town). Games:
  `born-to-fly` and `wisdom-of-the-ancients`, with a new `concept` status and `engine` now
  optional. Covers were redone on 2026-12-06 at Stuart's request: vector title cards drawn in code by
  Claude (fonts as paths: Segoe UI, Georgia, Bahnschrift), credited on each entry. The art that
  came embedded in the MP3s is no longer used. Lyrics credit, as Stuart gave it: lyrics and story by Stuart, restructured for Suno
  by ChatGPT, music by Suno. Open: whether the BGM tracks have lyrics or are instrumental, and whether Stuart
  wants a line on each game's premise. Nothing here was listened to; copy describes only what
  Stuart stated.
- **Beara Beara print batch** (2026-10-28): four entries from `D:\Final Brochures\`, all
  printed professionally for outreach and brand collaborations. Design:
  `beara-beara-brand-brochure` (12-page A5, Photoshop, from `Images\A5 BB\1–12.png`, order -1).
  Marketing: `beara-beara-cafe-partnerships` and `beara-beara-hotel-partnerships` (the "Crafted
  Connections" A4-folded-to-A5 series, from `PDF\Final\Cafe` and `Hotel`, orders 1–2) and
  `beara-beara-a5-flyer` (from `PDF\Final\A5 Flyer`, order 3). The 3mm/1.5mm bleed is trimmed,
  and each folded spread is split into A5 panels so they read at gallery size. The hotel
  brochure shows both front-cover options. Stuart confirmed on 2026-10-28 that he made all the
  visuals, mainly from Beara Beara's own photography with some AI imagery (no AI tool is
  named), that both hotel covers were printed, and that he wrote all the copy. Typos flagged in the artwork: "LETS STAY CONNECTED", "Jakes design
  process", "Opportunites", "At Beara Beara were always open". The contact panels show Stuart's
  old stuart@bearabeara.co.uk address. No print PDFs are linked.
- **The DeviantArt Era archive** (2026-10-18): 37 entries / 38 original files (2003–2011, made as "Neo Android") in `src/content/design/deviantart-era/`, generated from one data table, with original filenames kept in `src/assets/projects/deviantart-era/`. Archive page at `/design/deviantart-era`, linked from the Design banner on /work and from About. Entries have an `archive` object (category, highlight, period, files), are kept out of `getWork()` (so they stay off the main Design grid, homepage and llms Design list), and show "2003–2011" in place of `year`, which is a placeholder of 2011 used only for sorting. Pushed 2026-10-18 after the copyright concerns were flagged to Stuart (celebrity photos in Beauty Divine, A Star Was Born and Hidden Depth; DC's Supergirl; anime, manga and game art throughout). Tools on every entry: Photoshop, Illustrator (Stuart confirmed). Nine pieces chosen by Stuart show under the Design banner on /work, ordered by `archive.showcase` (1–9); `archive.highlight` only affects the archive page. "Archive" is in the nav: a pill before About on desktop, and beside About in the top row on phones, because five pills overflow a 320–390px screen. About has a 2003–2011 timeline card and a creative-history paragraph. Answered 2026-10-18: Fruuba.gif is titled "Love First Kiss" (the artwork reads "Loves First Kiss"), the emblem is "Angelus Viscus", Maxie and Jessica are Stuart's own photos of his childhood dogs, and Hello, Mummy and Redsetter are not. Entry copy and category blurbs were rewritten in Stuart's voice on 2026-10-18, modelled on his archive intro; the jokes about the era are inferred from the work, not his memories, so he should read them over. JSON-LD now gives Person an alternateName of Neo Android, and archive pieces carry temporalCoverage 2003/2011 and sit in the archive CollectionPage. Still unknown: which A Star Was Born version came first (Stuart is unsure, so they're labelled by type style), and the year of each piece.
- **Mobile nav fix** (2026-10-12): the nav was 438px wide, so on every phone the page scrolled sideways and About sat off-screen. Below `sm`, About now sits beside the name and the four pills get their own row (checked at 320–1280px, no overflow). Also removed the contact form honeypot's inline `style`, which the CSP was blocking.
- **SEO/AEO check** (2026-10-12): on-page is solid (unique titles and descriptions, one h1 each, valid JSON-LD on all 45 pages, all images have alt text, llms.txt live). Sitemap submitted to Google Search Console on 2026-11-22. GSC showed "Couldn't fetch" with no "Last read" date, which is normal before the first crawl; recheck it, and set up Bing by importing from GSC. **Done 2026-11-22:** the apex is now the default domain in Azure, so www and the azurestaticapps.net host both 301 to https://alestaos.com (path kept).
- **Awards banner** (2026-10-05): full-width banner at the end of the Marketing section on /work (`banner` object on `disciplines.writing` in `src/lib/collections.ts`): Finalist, Best Student, Digital Media Awards Ireland 2025, for Stuart's final-year TUS Athlone digital marketing project built around Mersus Technologies. It links to his LinkedIn announcement. Stuart confirmed all three Mersus Marketing entries came from that project, so each now ends with a "Recognition" section linking the announcement.
- **Mersus role wording** (open): the three Mersus Marketing entries say "Digital Marketing Executive & Designer", but they were also Stuart's TUS final-year project. Asked Stuart whether to change the role or mention both; no answer yet.
- Stuart may add 2–3 more self-hosted videos (re-encode them first; see the video policy) and
  YouTube embeds later. A possible new Marketing entry is the **SuperValu bakery video**: it's
  on the Results page but has no case study yet.
- **About page** still has placeholder copy (a `TODO(stuart)` comment), an outdated line about
  games and itch.io builds, and a Mersus title ("Digital Marketing & Strategy Consultant") that
  doesn't match the case studies ("Digital Marketing Executive & Designer"). Offered to rework
  it with Stuart.
- **Homepage line-up** (2026-12-06, chosen by Stuart, games-led): 1 Interview Practice (hero),
  2 Clause Detective, 3 Still Life, 4 SQT Website Pages, 5 Bouncing Balls (swapped in for the Beara LinkedIn piece the same day). Set
  with `featured` + `featuredOrder`; the homepage shows 5. The Mersus wireframe, Beara gift card,
  Old Man WIP and Meet the Grace were unfeatured.
- Unconfirmed details flagged earlier: tools for the UCD covers, Nightwalker, BitBoi, the other
  XNDK pieces and the cats; which AI tool made the Rolly video; whether BitBoi was UCD work;
  which degree XNDK was for; tools for the Meet Tommy, Grace and LinkedIn Beara pieces.
- Stuart to do: Bing Webmaster Tools (import from GSC; Google done 2026-11-22), and send a
  test message through the contact form (check Outlook's Junk folder).
- A **full grid ordering pass** happens once all content is up.

## Done

- `ProjectCard.astro` now shows the client name next to discipline/year on grid cards, so
  Marketing pieces aren't anonymous until clicked into.
- Added native self-hosted video support: a `videos` field on the `writing` collection schema
  (`content.config.ts`) and a plain `<video controls>` gallery in `CaseStudy.astro`. No JS
  framework, same-origin files under `public/videos/`, so the existing CSP needed no changes.
- All four `example-*.md` placeholders are `draft: true`: hidden in production, and kept as
  local frontmatter templates. `writing/notes.md` is also a draft-only internal note.
- Real Marketing entries published:
  1. **Flemings Department Store — Spring Fashion Campaign**
     (`src/content/writing/flemings-spring-fashion.md`) — social/email fashion ad series, 9-image
     gallery. Correctly attributes Red Button / Fransa / White Stuff as third-party brands
     Flemings stocks, not Flemings house brands (this was a correction mid-build — got it wrong
     first pass).
  2. **Elf on the Shelf — Flemings** (`src/content/writing/flemings-elf-on-the-shelf.md`) —
     "Freddy's Adventures", a 12-episode mystery video series. The real videos and posters were
     pulled directly from the live storefront page (see below), not from raw OneDrive exports —
     the first pass using local files only found 4 of the 12 real clips.
  3. **Expert Electrical — Outdoor Living Paid Social**
     (`src/content/writing/expert-outdoor-living.md`) — client is "Expert Electrical" (Monaghan qualifier dropped 2026-10-12)
     (Stuart's chosen wording), made as part of Stuart's Flemings role. Three Eden (Hartman) garden
     furniture sale ads. Stuart explicitly wanted **only the three Eden ads** — the same source
     folder (`Downloads\Social Media\`) also has Amalfi ads and price-free variants; don't add
     them.
  4. **Toymaster — RSA Check It Fits Event** (`src/content/writing/toymaster-check-it-fits.md`)
     — one key visual in 3 formats (1:1, 9:16, A4 poster) for the RSA's free car seat checking
     day at Flemings on 28 Oct 2025. Facts are taken from the live events blog post (linked as
     `externalUrl`). The A4 source `OneDrive\Work\Flemings\A42.pdf` is 100MB, too big for Read; it was
     rendered with the `mupdf` npm package in the scratchpad (sharp can't read PDFs, and
     Python isn't installed).
- Marketing entry **Beara Beara — Trustpilot Review Card**
  (`src/content/writing/beara-beara-trustpilot.md`, 2026). An in-store QR review card in a
  vintage engraved style. It started in Design and Stuart asked to move it to Marketing,
  because Design is for Stuart's non-marketing pieces. Source is in `Downloads\Beara\`. Stuart said
  **not** to link the print PDF. Stuart made it in Stuart's in-house **Marketing Executive** role at
  Beara Beara (one of the 4 businesses). Tools: Photoshop, plus LTX Studio AI detailing over
  Stuart's own base illustrations. Keep that split stated honestly in any Beara entry, and don't
  claim base art is Stuart's own unless Stuart says so for that piece.
- First real **Design** entry: **Beara Beara — Gift Card**
  (`src/content/design/beara-beara-gift-card.md`, 2026). Front and back, kept as transparent
  PNGs so the rounded corners survive. Tools: Photoshop, Illustrator, LTX Studio.
  `example-brand-system.md` is now `draft: true`.
- Marketing entry **Beara Beara — Customer Review Showcase**
  (`src/content/writing/beara-beara-customer-reviews.md`, 2026). Organic social posts plus a
  website "Customer Notes" card built from a real 5-star review (Rebecca bag, Emily R.).
  Sources are loose in `Downloads\`. The review block wasn't visible on the bearabeara.co.uk
  homepage when fetched, so the website version wasn't checked live.
- Marketing entry **Beara Beara — LinkedIn Brand Introduction**
  (`src/content/writing/beara-beara-linkedin-newspaper.md`, 2026). A single 16:9
  newspaper-front-page post. Its artwork says "Est. 2012" but the dateline reads "MMXIII"
  (2013). Stuart confirmed MMXIII is decorative, so leave it.
- Marketing entry **Beara Beara — Meet the Grace**
  (`src/content/writing/beara-beara-meet-the-grace.md`, 2026). A social post that was **never
  published**; the entry says so in its channel and its "Status" section.
- Design entry **AIPF — Social Media Best-Practice Infographics**
  (`src/content/design/aipf-social-infographics.md`, 2025). **Volunteer** work for the
  Association of Irish Powerchair Football: two 9:16 infographics for young club members.
  Source PSDs are in `OneDrive\Design & Creative\AIPF\`. The artwork has the typos "unrecongisable" and
  "Coherencey"; these were flagged to Stuart, and the site copy uses the correct spellings.
- First real **Games** entry: **Old Man — Blender Character (WIP)**
  (`src/content/games/blender-old-man.md`, 2026). A pre-materials clay render from Stuart
  learning Blender, rendered in Eevee, with status `in-development`. Stuart will send updated
  renders as it progresses, so add them to the gallery and keep the WIP framing until Stuart says
  it's finished. `example-xr-prototype.md` is now `draft: true`, so **all placeholders are now
  hidden**.
- **Mersus Technologies**: 8 Design entries (`src/content/design/mersus-0[1-8]-*.md`), one per
  post in the series order Stuart set, pinned with `order: 1`–`8`. Role "Digital Marketing
  Executive & Designer". The work spans 2024–2025 and the year field is 2025 (files dated April
  2025). Source: `OneDrive\Study\University Documents\Digital Content\Final Projects\Final Versions\`
  (Stuart's file-to-post mapping is in the git log for this commit). Tools Photoshop and
  Illustrator were inferred from the PSD and AI source files, not confirmed by Stuart. There's
  more unused Mersus material in OneDrive: brand guidelines V6, a documentary video, and the
  "Other Alts" and "Post 3/6 Alts" folders.
- Marketing entry **Mersus Technologies — Organic Social Posts**
  (`src/content/writing/mersus-organic-social.md`, 2025; the body says 2024–2025). Five blog
  promotion posts. Three are from `Posts Published\` and two (Education, Success Stories) were
  rendered from the PSDs in `Template Options\` with the `psd` npm package in the scratchpad
  (sharp can't read PSD). Mersus's blog has moved to mersus.ie, and its older posts weren't
  visible to check. Stuart confirmed all 5 were posted as part of the same run.
- Marketing entry **Mersus Technologies — Employee Spotlight: Jordan Murphy**
  (`src/content/writing/mersus-jordan-murphy-spotlight.md`, 2025). A blog post Stuart wrote
  (live at mersus.ie, published 11 Apr 2025, byline "mersusglobal"; linked via `externalUrl`)
  plus Stuart's promo banner. Facts in the entry are taken from the live article.
- Marketing entry **Mersus Technologies — 4 Benefits of VR Training**
  (`src/content/writing/mersus-vr-benefits-infographic.md`, 2025). A tall LinkedIn infographic
  from `OneDrive\Design & Creative\Portfolio\Infographic-01.png`. Its artwork has the typo "enganging"; this was
  flagged to Stuart.
- **Big design batch (2026-10-03)**: 14 Design entries plus 1 Marketing entry. Sources are
  mostly in `OneDrive\Design & Creative\Portfolio\`.
  - UCD Professional Diploma in Graphic Design coursework (2022): `ucd-all-the-way-home`
    (normal edition), `ucd-all-the-way-home-special`, and `nightwalker-poster`.
  - `bitboi-games` (2021): a logo concept. Uses the "White" artboards from
    `Portfolio Work\UCD\UCD Images\Bitboi\White\1x\`. The business card is a CMYK JPEG and was
    converted to sRGB.
  - **XNDK** (a fictional co-ed K-pop band for Stuart's degree; Stuart sometimes types "XNDX", but
    the artwork says XNDK): `xndk-demi`, `xndk-nari` (2024), `xndk-xaveri`, `xndk-kai` (2023),
    `xndk-album-promo` (2024, Photoshop double exposure; uses the widescreen version), and
    `xndk-social-media` (2024, 5 square posts). The member is spelled "Xaveri" (the source file
    says "Xavier").
  - `double-exposure-cats` (2023): personal experiments.
  - Three 2021 Illustrator vectors: `vector-different-shades-of-music`,
    `vector-drip-fed-color`, and `vector-valentines-day-romance`.
  - Marketing `toymaster-rolly-toys` (2025): a Photoshop poster plus an AI-animated video,
    self-hosted at `public/videos/toymaster-rolly-toys/` (H.264/AAC, 15MB).
  - Tools were only filled in where Stuart named them (Photoshop for the album promo,
    Illustrator for the vectors). The rest are blank pending Stuart's answer.
- Marketing entry **Break Your Barriers — Nike Promo Concept**
  (`src/content/writing/flemings-nike-break-your-barriers.md`, 2025). A **candidate task** for
  Flemings' hiring process, not a real Nike campaign; keep it framed as an unpublished concept.
- Marketing entry **Beara Beara — Meet Tommy: Meta Paid Campaign**
  (`src/content/writing/beara-beara-tommy-meta.md`, 2026). Six square ads from
  `Downloads\With Text-20261002T191709Z-1-001\With Text\`. Stuart called it "the Tom and
  Tommy bag" but the artwork only says "Tommy"; this was flagged.
- Design entry **Mersus Technologies — Website Homepage Mockup**
  (`src/content/design/mersus-website-mockup.md`, 2025, `order: 9` so it follows the Mersus
  series). The 1440×6790 mockup is cut into 5 section crops plus the full page. Stuart says
  Mersus adapted it into the live mersus.ie; this was checked on 2026-10-03 and the live site
  shares the structure (results row, 8-feature "Why Avatar Academy", case studies, contact,
  partner footer).
- Marketing entry **Toymaster — Disney Descendants: Step Into Your Story**
  (`src/content/writing/toymaster-disney-descendants.md`, 2025). A 15s 9:16 reel, self-hosted
  at `public/videos/toymaster-disney-descendants/`, plus 2 frames as stills. Stuart asked for
  the client as "Toymaster (Flemings Department Store)"; the older Toymaster entries say
  plain "Toymaster" (Stuart asked on 2026-10-12 to drop "Monaghan" from anything about him). It ran on Instagram + TikTok. Video frames were extracted with
  `ffmpeg-static` installed in the scratchpad (no system ffmpeg).
- **Homepage featuring:** see "Homepage, contact form and SEO/AEO" below (hand-picked using
  `featuredOrder`).

## Not started yet

- Covered so far: Flemings (incl. Expert, Toymaster), Beara Beara, Mersus Technologies, AIPF
  (volunteer), UCD and degree coursework, and personal pieces. The About page also lists
  SuperValu and Marks & Spencer Athlone roles, which have no entries yet. Ask before
  adding any.
- Unused Flemings material in OneDrive: a Black Friday electronics push, toy reels
  (Gabby/Pokémon), a "Flemings Grand Prix" video. More Mersus material: brand guidelines V6, a
  documentary video, and alternates folders. Ask before picking any.
- `games` collection: Blender Old Man WIP only. Stuart will send updated renders.

## Useful context for next session

- Stuart's source assets live in Stuart's local OneDrive (Files On-Demand — not everything is synced
  locally until touched, so a first `find` can under-report what's actually there; re-run it
  after accessing the folder once):
  - `C:\Users\stuar\OneDrive\Work\Flemings\` — raw working files for the Flemings role. Contains a
    `Passwords - Flemings.xlsx` — never read or touch that file.
  - `C:\Users\stuar\OneDrive\Design & Creative\Portfolio\` — exports Stuart already curated specifically for
    portfolio use. Check here first.
- **When a campaign is already live somewhere public (e.g. flemingsofmonaghan.com, a Shopify
  store), pull the real published asset from there instead of trusting raw local exports.** The
  live page is often the complete, correctly-encoded, authoritative version — raw OneDrive
  folders can be partial, duplicated, or ambiguously named. (Shopify video CDN URLs can be read
  straight out of the page's `<video><source>` elements once each tile's player is clicked /
  mounted — see git history on the Elf entry for the extraction approach.)
- Stuart's old portfolio (being replaced by this site) is at
  https://stuartgrahammay.wixsite.com/corevisual/portfolio-collections/my-portfolio/ — useful as
  a checklist of prior pieces to recreate here.
- Workflow: Stuart wants commits made **and pushed** each time Stuart asks to see a result — don't
  leave work uncommitted between sessions. Run `npm run build && npm run check` before every
  commit (see AGENTS.md).

## Grid ordering

Entries sort by year (newest first), then by `order` (lowest first), then alphabetically by
title. Current pins: Marketing has Grace -5, Tommy -4, LinkedIn -3, Customer Reviews -2,
Trustpilot -1. Design has the Mersus series 1–8 and the website mockup 9, AIPF 10, XNDK 1–6
(within their years), UCD covers 1–2, Nightwalker 4, and the vectors 1–3. Everything else is 0.
Stuart plans to do a **full grid ordering pass once all content is up**, so don't fine-tune
order values before then unless Stuart asks.

## Video hosting policy (2026-10-03)

- The Azure SWA **Free tier caps the deployed site at 250MB**. `dist/` reached 219MB with 1080p
  video, so all videos were re-encoded to web quality: short side ≤720px, H.264 CRF 24 capped at
  2.5 Mbps, AAC 128k, `+faststart`. Video went from 162MB to 30MB and `dist/` from 219MB to 88MB.
  **Re-encode every new video the same way before committing** (use `ffmpeg-static` from
  npm in the scratchpad; there's no system ffmpeg):
  `ffmpeg -i in.mp4 -vf "scale='if(gt(iw,ih),-2,min(720,iw))':'if(gt(iw,ih),min(720,ih),-2)'" -c:v libx264 -preset slow -crf 24 -maxrate 2500k -bufsize 5000k -profile:v high -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart out.mp4`
- Case-study pages with videos show a line saying higher-fidelity versions are available on
  request (`CaseStudy.astro`). The Marketing section on `/work` has a callout (the
  `disciplines.writing.note` field in `collections.ts`) saying Stuart has more brand video
  content and can send links to it live on TikTok and Instagram.
- Stuart only plans **2–3 more self-hosted videos**. Stuart'll also upload videos to **YouTube**
  over time. `youtube-nocookie.com` is already allowed in the CSP `frame-src`, so YouTube embeds
  can be added later without a CSP change. For any TikTok or Instagram embeds, use a
  click-to-load facade.
- The git history still contains the original large videos (`.git` is about 300MB). That's
  harmless for GitHub, and rewriting history isn't worth it.

## Results page (2026-10-03)

- `/results` (`src/pages/results.astro`) is driven by `src/data/results.ts` and grouped by
  employer, newest first: Beara Beara (Apr–Oct 2026), Flemings (2025), then Mersus (Jan–Apr
  2025). "Results" is in the nav (`src/config.ts`). Sections with 4 tiles use a 4-column row;
  everything else uses 3 columns.
- Sources: Beara's "Actions and Results 29 Sep 2026" and "Master Work & Evidence Record"
  docx; Flemings' "Q4 2025 Final.pdf" and Marketing Performance Overview; Stuart's LinkedIn
  posts (SEO results, Q4 Toys/Giftware results, SuperValu video); and the Mersus capstone
  "Final Document With Clickable Links.pdf" (results chapter).
- Stuart's rules:
  - **Revenue is shown as percentage change only, never absolute amounts.**
  - **When a LinkedIn post and a report disagree, the LinkedIn post wins** because it was
    written later and is more up to date (SuperValu 44,854 views; Christmas ad CPM €0.86).
  - **No Meet Tommy / Travel & Exploring figures.** The campaign was cancelled after about 2
    days, so the data is skewed.
  - Leave out figures the source docs mark as not attributable, and leave out negative or
    diagnostic figures.
- From the Beara docx files, use **only** the marketing results sections.
- **Updated 2026-12-06** from `OneDriveWorkBeara BearaStuart_Beara_Beara_April_October_2026.pptx` (dated 8 Oct,
  newer than the 29 Sep docx): added organic search clicks (+18%), Crossbody category clicks (+48%),
  GBP views YoY (+44%), and a Paid media section (Google Search 1,175 clicks replacing the older
  534-click tile; Iris Meta 5,964 link clicks, with the creative credited to the wider team; Pinterest
  cost per Pin click −70%). Left out: all spend, CPC and revenue amounts, the falling CTR and position,
  GA4 Jul–Sep purchases/revenue (negative), the LinkedIn and AI-assistant figures (caveated windows),
  and small-base Merchant Center/TikTok snapshots. Meta totals were avoided because they include Meet Tommy.
- Case-study `results` frontmatter has been added to Elf on the Shelf, Check It Fits, Mersus
  Organic Social and Jordan Murphy. Writing pages with results get an "All results →" button.
  Keep each entry's `results` in sync with the tiles in `results.ts` that link to it.
- Possible future entry: the SuperValu bakery video (Flemings' strongest organic post). It's
  on the Results page but has no case study yet.

## Homepage, contact form and SEO/AEO (2026-10-03)

- **Homepage picks** are hand-set using `featured: true` plus `featuredOrder` (1 = the wide
  first card): 1 Old Man, 2 Mersus Wireframe to Colour, 3 Beara gift card, 4 Beara LinkedIn
  newspaper, 5 Meet the Grace. Entries without `featuredOrder` sort after these by recency.
- **Marketing grid order** (Stuart's choice): Grace -5, Tommy -4, LinkedIn -3, Customer
  Reviews -2, Trustpilot -1. Design: AIPF is `order: 10`, so it sits after the Mersus series
  and directly before XNDK Demi.
- **Contact form** (`src/components/ContactForm.astro`, on About#contact) posts to Web3Forms
  and redirects to `/thanks` (noindex, not in the sitemap). **It needs `site.contactFormKey`
  in `src/config.ts`** (key added 2026-10-03, created for
  stuartgrahammay@outlook.com). If the key is ever removed, the form falls back to a LinkedIn note. The
  public email address was removed from the site.
- **SEO/AEO**:
  - `src/lib/schema.ts` builds the JSON-LD. Every page has a WebSite + Person graph; case
    studies add CreativeWork + BreadcrumbList; About, Work and Results add
    ProfilePage/CollectionPage/WebPage.
  - `/llms.txt` is generated from content and `results.ts`.
  - The html lang is `en-GB`.
  - The site title and description focus on digital marketing and design.
- Still to do for SEO (Stuart's side): submit `https://alestaos.com/sitemap-index.xml` in
  Google Search Console and Bing Webmaster Tools. The About page still has placeholder copy
  (a `TODO(stuart)` comment) and an outdated line about games and itch.io.
