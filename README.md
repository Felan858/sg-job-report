# Singapore job and master's planner

**English** · [中文](#中文说明)

A standalone website: you enter your background, skills, languages, target roles and money, and the page matches you against live jobs in Singapore, its work pass rules and full-time master's programmes at the six public universities. It shows the page in English or Chinese (button at the top right).

- Site: `https://felan858.github.io/sg-job-report/`, published by GitHub Pages
- Job data: a GitHub Actions job re-reads employers' career sites and MyCareersFuture once a day and publishes the site with the new data; it can also be run on demand from the page (see below).
- It does not use Claude and costs no Claude usage. To add features later, ask Claude to change this repository.

## What the report covers

The page starts from the master's programme and everything below follows the one you choose.

1. **Summary**: the recommended (or chosen) programme, your admission chance, how many jobs you could apply for after it, your chance of staying in Singapore, when your money is enough, and one line comparing with applying now without a master's.
2. **Master's programmes**: about 290 full-time programmes at NUS, NTU, SMU, SUTD, SIT and SUSS, plus five optional ones at ESSEC, INSEAD and SP Jain (off unless ticked). Programmes you can realistically get into (Likely / Good chance) come first, ranked from the best chance of staying in Singapore down, including ones outside your bachelor's field (marked "Field switch"); reaches and programmes blocked by tests, work experience or background are folded at the end, ranked the same way. A programme that usually takes another background is one admission level harder, and a technical one that asks for computing, engineering or science two levels. Press "Choose this programme" to make the rest of the page follow it. SMU's Master of IT in Business (MITB) also shows its five tracks side by side: what each one is about, how much programming it needs, SMU's employment rate and starting pay, today's jobs, and which one is suggested for you.
   - **Pick a direction** at the top: one of MITB's five tracks, or one of another programme's directions. Official employment rate and pay (MITB), jobs you can apply to, median pay, realistic openings, the job list, skills, plan and pass figures all follow it. The choice is remembered, goes into the link you can copy, and is shared with the prep page. A bar with the directions stays on top while you scroll.
3. **Jobs after the chosen programme**, by direction: MITB's five tracks, or the industries of other programmes, plus the job titles you typed. Open a direction and you see:
   - one-click searches on LinkedIn, JobStreet, Indeed and Glassdoor
   - open jobs on employers' own career sites, with the experience each advert asks for, whether it helps with a visa and whether Chinese is needed; adverts for citizens/PRs only or without visa sponsorship are left out if you need a pass
   - large employers that hire on their own sites, such as DBS, Shopee, Singapore Airlines and Changi Airport Group (links to their search)
   - market figures from the government portal MyCareersFuture: how many similar ads there are, what they pay and who is hiring

   Only citizens and PRs can apply on MyCareersFuture. If you choose that status, its ads become the main list. A switch shows the same lists for applying now.
4. **What employers ask for**: skill tags, certificates and languages in those jobs, marked as yours or to learn, and what to learn first.
5. **What to do while studying**: before term, the first month, internships (common job titles with search links), applying for full-time roles and graduating, dated by the programme's intake and length.
6. **Work pass**: S Pass and EP salaries for your age now and at graduation, COMPASS degree points and the one-year job-search pass (LTVP). If you hold an LTVP/LTVP+ as the spouse of a citizen or PR (choose it under "Right to work"), the page uses the Letter of Consent instead: no salary minimum; public bodies stay closed, ads for citizens/PRs only that don't mention LTVP count half (some of those employers take LOC holders, some don't) and ads that prefer citizens/PRs three quarters. By default the site follows the experience of people who have worked in Singapore: a graduate of one of the six public universities who finds a job paying S$4,000 or more within a year of graduating usually gets an EP. MOM's published EP minimum (S$6,000 from January 2027) is shown in the notes.
7. **Money and timeline**: savings over time in your currency, what-ifs, and a timeline from starting work to the start of the programme.

Everything you type is stored only in your browser (localStorage). "Copy a link with my answers" creates a link that carries your answers to another device.

## Application prep (prep.html) and SMU test practice (test.html)

Every programme card has a **How to apply** button (also "Application prep" at the top). It opens a step-by-step guide for that programme, built from your profile.

**Your plan: one thing at a time** comes first. It splits the time until your application and first internship into roughly 50 small tasks and shows only the next one: what to do, where to learn it for free, what you end up with, and a question to test yourself. Press "Done, next one" and the next task appears. Each MITB track (digital transformation, fintech, data science, AI, cybersecurity) has its own tasks; other programmes get a general path plus their own projects.

The order is worked out again every day from that day's adverts: what employers ask starters for most often, per hour of learning, comes first, and nothing comes before what it builds on. The plan shows the figures and says on each task why it comes now. It also asks and adjusts: after a task it asks whether it was too easy or too hard and stretches or shrinks the rest, it counts your real pace of the last four weeks, it brings back once what was hard two weeks ago, and when nothing has been finished for three weeks it asks why and changes something. Tasks that need your job wait until it starts, and the application and internship steps appear when their time comes. Choose how many hours a week you have, and the page works out when you will be done.

**Target CV for internships**: every line is tied to the tasks that make it true. Grey lines are not true yet and name what is missing; they turn black when it is done, and only black lines are copied. The numbers are the ones you measured yourself, and an online job simulation is called a simulation, not an internship.

Progress stays in your browser. "Copy a link with your progress" moves it to another device; the link contains what you typed, so send it only to yourself. If you run your own copy of this site, open `prep.html?own=site` once to list it as your project; `&log=<link to your sheet>` keeps a link to your work log on the plan (Claude, Google, Microsoft, Notion or iCloud links only). The tasks are plain text in `src/prep/plan.js`.

**This week, for twenty minutes** suggests one video, account, podcast, article or first-hand source, a new one every Monday, to go with the task in hand. It learns which kinds and topics you finish and which you turn down. A line you note down is listed again in the interview section. Below it is the whole list; for the fintech track that is 31 YouTube channels in six groups, one of each marked "start here", each with who is behind it and what to see first. Tasks also name the one video that goes with them.

The rest of the page:

1. **Where you stand**: for MITB, 13 real admissions published by the agency 指南者留学, the ones most like you first; grades (the admission verdict from the main page), background, admission test, English, work experience by the intake and skills, each marked fine / to work on / a real problem. For MITB you first pick a track (one is suggested), and every section below follows it: what to learn, the order of projects, the CV, both statements, what referees should mention, interview questions and jobs.
2. **Timeline**: the application window for your planned intake (the first intake after the work you plan, or one you pick) and dated steps back from it: projects, documents, referees, test practice, applying early, interview, offer, Student's Pass.
3. **Documents**: a checklist with what each item needs. For MITB it follows the list SMU admissions confirmed in December 2026: CV, degree certificate and transcripts, passport, two personal statements, two different referees, proof that your degree was taught in English, and GMAT/GRE or the SMU Admissions Test. Whether the English test is waived is decided by the programme office after you submit.
4. **CV**: written for you from a few questions at the top of the page, mostly one click each:
   - what you do at work and roughly how many people you serve
   - what you have achieved (an improvement, disruptions handled, praise, training others)
   - projects and certificates you have finished, tools and languages
   - the job you want, and why this programme

   Paste your transcript and the two courses that fit the programme best are written into Education. Only what you tick is written in; anything not done yet is left out rather than left as a blank. Grades are written exactly as on the transcript (for example "CWA 70.25/100"). Save it as a PDF or copy the text. A free rule-based checker for a CV you already have is still there.
5. **Personal statements**: both statements written from the same answers, in English and within the word limit (500–600 for SMU):
   - statement 1: an opening from a real moment you pick, the course that turned you towards the field, what you have done and what you still lack, why this programme (for MITB, named courses in the track you choose), and your goals
   - statement 2: two abilities your grades do not show, or a weakness and how you worked on it

   The questions on the application form are the ones to answer.
6. **Referees**: who to ask (your supervisor, and a more senior manager or a lecturer), a sample letter for each referee to adapt, and the emails to ask them.
7. **Projects to build**: two or three projects matched to the programme type and to your industry (typed as your job), with steps, real public data sources, a CV line and how to talk about it.
8. **Admission test**: SMU Admissions Test facts and tips, with links to the practice test.
9. **Interview**: common and programme-specific questions with what they check and how to answer, hints from your profile, and a practice mode (random question, 2-minute timer, optional recording that stays on your device).
10. **After you get in**: which kinds of internship to look for in your track, what their adverts ask for, internships open today on company sites, real adverts read one by one, what earlier students did, when the application windows open for your intake and how to choose between two offers; job titles with one-click searches; and which pass to use for studying, interning and working (Student's Pass, an LTVP through a citizen or PR spouse, or an LTVP or Dependant's Pass through a spouse on a work pass or parents). It also says whether a family pass is still open at your age: through parents it generally stops at 21.

The 15 SMU programmes have the detailed version (application windows, test rules, documents, essays and interview from SMU's official pages, checked December 2026 and then weekly, see below). MITB has the most detail; other programmes get the CV, statements and referee advice by programme type (business IT, technology, management, finance, quantitative, economics, accounting, operations). All other universities get the general version, with dates moved from the programme listing. Your answers, ticks and courses are saved only in your browser. The materials are written by fixed rules in the page itself: nothing calls an AI service and nothing costs money.

**test.html** is a timed practice of the SMU Admissions Test in the format of SMU's official candidate guide: numerical reasoning (6 minutes, 18 statements), verbal reasoning (6 minutes, 18 statements) and inductive-logical reasoning (12 minutes, 12 questions), scored +1 / −0.5 / 0, with an exam mode and a practice mode that shows answers as you go. Numerical and pattern questions are generated fresh each time (a check rejects any pattern question that another rule could also explain); the verbal part has three company cases written for this site. No questions from paid courses or real tests are used.

## Free-text inputs

- **Field of study**: type it in your own words, no list to pick from (English or Chinese, e.g. "Finance", "Information Technology and Business", "金融 + 计算机"). The page reads every broad field the name mentions (a double or mixed major counts as each), only to check master's programmes' background requirements, and shows how it read it.
- **School**: type any name (English or Chinese, including short names such as 北大 or 西财). It is matched against MOM's list of institutions awarded 20 COMPASS points (Group A all faculties, Group B listed faculties only) and given a tier for admission chances: China's C9, 985, 211 and Double First-Class lists, about 340 universities elsewhere in four bands, and Singapore private institutions. Unlisted mainland universities count as ordinary (双非); a partner college in Singapore (SIM, Kaplan, PSB...) or an overseas branch counts one tier below the university itself, while an Australian university's Singapore campus (Curtin, James Cook) awards the same degree and counts the same. Both results can be overridden.
- **Grades**: type them as you know them: an average mark (85), a GPA (3.6/4, 4.2 on a 5-point scale), WAM/CWA, CGPA out of 10, a UK class (2:1) or a Philippine grade. The scale is worked out from the number and the school's country, and can be changed.
- **Skills, certificates and languages**: type anything and press Enter. Skills are matched against the employers' skill tags; certificates (CFA, ACCA, PMP, AWS…) and languages against what job descriptions ask for.
- **Directions (optional)**: leave empty and the page finds the jobs each programme leads to in its industries; or type job titles (Chinese is translated for the search, e.g. 护士 → nurse) and/or tick any of MyCareersFuture's 43 industry categories to see those jobs too. Programmes are ranked by the chance of staying in Singapore either way.

## How the data is updated

| Data | Source | How it updates |
|---|---|---|
| Jobs, skills, "Singaporeans only", languages, certificates | MyCareersFuture public API (`lib/mcf.mjs`, `scripts/refresh.mjs`) | GitHub Actions once a day, and on demand from the page (`.github/workflows/refresh.yml`) |
| Jobs on employers' own career sites, with years asked for, who may apply and languages | The employers' public job feeds (`lib/boards.mjs`, `lib/adtext.mjs`) → `data/other.json` | Same job, daily; **Refresh data** adds new titles |
| Exchange rates (about 160 currencies) | open.er-api.com | Same job, daily |
| Master's programmes, MOM top-tier list, ICA list, categories | University sites, MOM, ICA (`tools/`) → `data/static.json` | Fixed snapshot (Dec 2026); rebuild with `python3 tools/build_static.py` after editing `tools/programmes.py` or `tools/toptier.py` |
| Work pass salaries | MOM rules from 1 Jan 2027 (in `src/app.js`) | Change when the policy changes |
| Duplicate and long-reposted ads | Worked out from the same MyCareersFuture data (`lib/dedupe.mjs`) | Every scan; the page applies the same rules to postings from **Refresh data** |
| Which skills go with each MITB track, ads recognised by their skills, daily figures per track, what starters' ads ask for (orders the plan) | Trained from scratch on the day's ads (`lib/learn.mjs`, `lib/skills.mjs`) → `data/learn.json` | Every scan; the shares move slowly, a fifth of each new day |
| Internships open on company sites (doctorate-only ones left out, quantitative and engineering ones folded away for those who didn't study that), and the months they were posted in | The same public job feeds as above (`lib/boards.mjs`) → `data/interns.json` | Every scan |
| Real MITB admissions, internship adverts read one by one, students' stories | 指南者留学, company and SMU pages (`src/prep/cases.js`) | By hand, last on 27 December 2026 |
| SMU application periods and requirements; whether other programme pages still open | The programmes' official pages (`scripts/watch.mjs`) → `data/watch.json` | Once a week, inside the same daily job |

**Cleaning the job data.** Before anything is counted, the scan leaves out sales jobs (see above) and two kinds of noise:

- **Duplicates**: the same job posted more than once. An ad counts as a copy if it has:
  - the same description text and the same job title as another ad; or
  - the same job title at the same named employer, with overlapping pay; or
  - the same text as two or more other ads from the same poster account (agency templates).

  The newest copy is kept.
- **Long-reposted ads**: ads reposted far more often than almost all others (at least 3 times and in the top 5%), or first posted long ago (at least 120 days and in the oldest 5%) and reposted at least twice. These are often ads kept up for show or to collect CVs.

The limits are worked out again from each day's data (the 95th percentile), so they follow the market without anyone retuning them. The rules are fixed code: no AI service is used and nothing costs money. The status line on the page shows how many ads were left out.

**Weekly check of official pages.** Once a week the daily job reads the 15 SMU programme pages, takes the "How to Apply" part, reads the application periods from it and keeps a fingerprint of the text. The main page and the prep page then use those periods instead of the built-in ones. When the text changes, the prep page shows the date and the new official text so you can check the documents too. For other universities it only checks that each programme page still opens, and flags links that stopped working. Run it at once from Actions → `refresh-data` → `Run workflow` with "Check the official programme pages now" ticked.

The job data is not committed to the repository: each run reads the previous data from the live site, updates it and publishes the site again, so the repository stays small. Once a week the job commits a one-line `.github/heartbeat` file, because GitHub pauses scheduled workflows in repositories with no commits for 60 days.

**Update now**: press **Refresh data** on the page. It reads the newest MyCareersFuture postings (since the last daily scan) through a small function on Vercel (`api/live.js`, project `sg-job-report.vercel.app`), re-reads the employers' career sites, and redraws the report, usually within half a minute. New postings found this way are kept in that browser until the next daily scan. The daily scan can also be run from Actions → `refresh-data` → `Run workflow` (tick "Force a full scan" for a complete re-read).

Why the function: a static GitHub Pages site cannot read MyCareersFuture from the browser (its API only answers its own website), so the page asks the Vercel function, which fetches and parses the listings with the same code as the daily scan (`lib/mcf.mjs`). Vercel deploys it from this repository on every push.

## Other job sites

**Where to apply and where the numbers come from are kept apart.**

- **Employers' own career sites** are the list to apply from for anyone who is not a citizen or PR. About 60 employers are read once a day from the job feeds their recruiting systems publish for this use (Greenhouse, Lever, Ashby, SmartRecruiters, Workable; list in `lib/boards.mjs`). `lib/adtext.mjs` reads each advert for the years of experience asked for, citizens/PRs only, no visa sponsorship, sponsorship offered and languages. Adverts that have been up for over a year are listed last and not counted, because they often only collect CVs. Unclear wording can be missed, so read the advert before you apply.
- **Large employers without a feed** (DBS, Standard Chartered, HSBC, TikTok, ByteDance, Shopee, Grab, the Big Four except KPMG, Accenture, Google, Microsoft, Amazon, Singapore Airlines, Changi Airport Group, SATS, ST Engineering, Singtel) are links to the search on their own sites (`lib/employers.mjs`).
- **LinkedIn, JobStreet, Indeed and Glassdoor** offer no public job feed, their terms forbid automatic collection and they block programs, so the site opens their live results instead of copying them. Their jobs are not all on the government portal: of 120 data, risk, business analysis, AI and cybersecurity jobs checked on JobStreet on 26 December 2026, a little over four in ten had the same ad there.
- **MyCareersFuture** (the government portal) is used for market figures and for ranking programmes. Only citizens and PRs can apply there. It still says a lot to a foreigner: an employer must advertise a job there for at least 14 days before applying for an Employment Pass or S Pass, also for foreign graduates of Singapore universities (exemptions include firms with fewer than 10 employees and pay of S$22,500 a month or more).
- **Adzuna** (a job search engine with an official API) can be added with a free key: set `ADZUNA_APP_ID` and `ADZUNA_APP_KEY` as GitHub Actions secrets and as Vercel environment variables.

Every employer links to its reviews on Glassdoor, JobStreet and Indeed.

**MITB's five tracks** (`lib/tracks.mjs`): jobs are sorted by title into data science, fintech, digital transformation, AI and cybersecurity, and the daily learning step adds jobs whose title doesn't show the track (below). The suggested order starts from the chance of staying in Singapore: twice as many openings you could really get today are worth a point and a half (averaged over the last week), and each missing level of programming leaves less than half of them; then come your bachelor's field, your work, the goals you picked, the jobs you marked and, as a smaller part, SMU's employment rate and pay. Core courses come from SMU's programme page; employment rates and pay come from SMU's MITB employment report (Class of 2024; the pay page is headed Class of 2023). The skills section shows what each track's ads ask for, split into what you have, what the track's courses teach and what you have to learn yourself.

### What the site learns by itself

Plain code on GitHub Actions and in the browser: no AI service, no cost.

1. **From the day's ads** (`lib/learn.mjs`, run by `scripts/refresh.mjs`). For each MITB track a small logistic-regression model is trained from scratch on all of the day's ads. The titles are hidden: the models see only the employer's skill tags (portal ads) or the skills found in the advert's text (company sites, `lib/skills.mjs`). They learn what the known jobs of a track ask for and then find jobs that ask for the same under a title that doesn't show it. Before a model is used it is tested on ads it has never seen; if fewer than 70% of the ads it points at are known jobs of the track, it is not used that day. The page marks these jobs "recognised by its skills".
2. **From the days before**: the figures of each track (ads, company-site jobs, median pay, openings) are kept every day in `data/learn.json`; the page shows how they moved and averages the last week in the suggested order.
3. **From you** (in the page): mark a job "Suits me" or "Not for me", or open its page, and the words of the title, the employer, the skills and the track get weights (smoothed naive Bayes). The list and the suggested order of the tracks follow. This stays in your browser.

Before an update goes online it checks itself (`scripts/selfcheck.mjs`): the finished site is opened in Chrome with the day's data as seven made-up people, on a computer and a phone screen. Every direction is clicked, the prep page and the mock test are opened, and one task of the plan is marked done and undone. If a page stays empty, a script fails, a click changes nothing or a figure is missing, the run stops and the version already online stays. Jobs that break the site's own rules (sales, locals only, software jobs for someone without a programming background) or a suggested direction with the fewest openings are written to the run's log as warnings.

It does not invent new functions by itself: those need a change in the code.


## Changing the pages

`index.html`, `prep.html` and `test.html` are built files. Edit `src/` and `lib/`, then run `python3 src/build.py`; a change made in the built pages is lost at the next build. Every run checks that the pages match their sources and warns in its log if they don't.

## Setup (already done for this repository)

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Actions → `refresh-data` → `Run workflow` once. The first full scan takes about 20–30 minutes.

## Run locally

```bash
node scripts/refresh.mjs          # fetch the job data into data/ (Node 20+; FULL=1 forces a full scan)
python3 -m http.server 8000       # then open http://localhost:8000
```

## Method and limits

- Jobs kept: Fresh/entry level, Junior Executive, Executive and Professional postings that pay up to at least S$3,600 a month (the lowest S Pass salary from 2027) and ask for at most 3 years' experience. Internships, part-time and commission-based agent roles are dropped.
- Sales jobs left out (`lib/sales.mjs`, used by the scraper, the live relay and the page): jobs selling wealth, investment or insurance products (including banks' wealth managers and personal bankers), mortgage and property sales, and commission or "events marketing" direct-sales recruitment, found by title, by the description (marked when scraped) and by employer: an employer with 4 or more ads counts as a direct-sales outfit when 40% or more are such jobs, 60% or more are such jobs or entry-level "training provided" sales and marketing ads, or (8 or more ads) 75% or more are sales or marketing and 90% or more ask for no experience; its other ads go too, except an agency's non-sales ads. Corporate, commercial and private-banking relationship managers, insurance operations, claims and underwriting, and ordinary B2B sales stay.
- Who may apply is read from the description: citizens/PRs only (including lists that add LTVP holders), citizens/PRs preferred, LTVP/LOC holders accepted, and "no visa sponsorship". Ministries, statutory boards and town councils count as hiring citizens (A*STAR, public hospitals, universities and polytechnics don't). An agency's ad for a government client (GOV, government agency, ministry or statutory board in the title) counts the same way. A title such as director, vice president, head, group product manager or general manager counts as 7 or more years of experience, and associate director or assistant vice president as 4 or more, whatever minimum the ad gives.
- "Strong match": experience within yours, education met, pay midpoint at least your S Pass minimum at that age (none with an LTVP or as a citizen/PR), and the ad open to you. Jobs that need a particular degree or licence (read from the title) count only for people with it: technical jobs (programmers, engineers, IT operations, security, support, testing, data science) need a computing, engineering, maths or science bachelor's or a technical master's (computing, data science, AI, cyber security, analytics, information systems, engineering); those that are writing software for a living (software, back-end, front-end and mobile developers, DevOps) need such a bachelor's or a master's that trains programmers (computing, software, AI, cyber security), not MITB, business analytics, data science or information systems; quantitative research, trading and modelling jobs need such a bachelor's or a master's in quantitative finance, financial engineering, mathematics, statistics, computing or AI; lab, quality and technician jobs a science, engineering or health background; nurses, pharmacists, therapists and doctors a health degree; preschool teachers an education or early-childhood background; social workers a social work degree; counsellors and psychologists psychology or counselling; lawyers a law degree. Business analyst, data analyst, project, product, sales, admin and tuition jobs are open to any background. "Worth a try": up to a year short of experience, or a language you didn't list. Keyword-based labels can be wrong; open the ad to check.
- A job counts as financial services (higher pass salaries) when its category is Banking and Finance or Insurance, or the employer looks like a financial firm.
- Programme fees and requirements were copied from each programme's page in December 2026. Where a page didn't publish something, the site says so; confirm on the programme page before applying. Fees for the optional ESSEC, INSEAD and SP Jain programmes come from third-party listings.
- Chance of staying in Singapore: the realistic openings among today's MyCareersFuture jobs in the programme's first three industries (sales, tuition and coaching ads never count, except the last two for education programmes: there are many of them and they need no master's), step by step: open to you (for a work-pass seeker not citizens/PRs only, not a public body, no "no visa sponsorship"; with an LTVP only public bodies are closed and ads for citizens/PRs only count half; citizens and PRs keep every ad), pay enough for your pass (S$4,000 for an EP after a master's at a public university; S Pass-only pay counts half; no minimum with an LTVP or as a citizen/PR), within reach (education, background, experience); then ads that prefer citizens/PRs count half for a work-pass seeker and three quarters with an LTVP, ads asking for a language you don't have count half, technical jobs that only the master's opens (the bachelor's is in another field) count half, and crowded ads count less (about 30 applicants a month counts half). The total is scaled by the university's bachelor's graduates' median starting pay ÷ S$4,600 (government Graduate Employment Survey 2025: NUS S$4,746, NTU S$4,550, SMU S$4,747, SUTD S$4,900, SIT S$4,230, SUSS S$4,224), and halved for a programme outside your bachelor's field ("Field switch"). 600 or more is "High", 250 or more "Medium". Programmes are recommended in this order, highest first; fit, pay and admission chance only break ties. It estimates from today's ads; it is not a probability of being hired.
- Admission chances: grades are converted to a Chinese 100-point average (e.g. WAM 70 ≈ 82, GPA 3.5/4 ≈ 85, 2:1 ≈ 82) and the school tier is added (C9 +8, 985 +6, 211 +4, Double First-Class +3, other Chinese universities 0; elsewhere about world top 100 +7, 100–350 +4, 350–800 +1, others −1; Singapore private institutions −2). The result is compared with each programme's bar, the usual average of admitted students from ordinary Chinese universities, calibrated on real admits where enough are published (SMU MiM, MQF, MITB and NUS Supply Chain Management, from the 指南者留学 case library: about eight in ten admits come out at "Good chance" or better) and otherwise estimated from published admission cases and each programme's minimum (`tools/bars.py`, `tools/tiers.py`). It is an estimate: internships, essays, interviews and each year's applicant pool also matter.
- Money: no scholarships, loans or exchange-rate changes.

---

<a id="中文说明"></a>

# 新加坡求职和读研规划

[English](#singapore-job-and-masters-planner) · **中文**

一个独立的网站：填写你的背景、技能、语言、想做的岗位和资金情况，网页会对照新加坡的在招职位、工作准证规则，以及六所公立大学的全日制硕士项目，现场算出你的个人报告。页面可以切换英文和中文（右上角按钮）。

- 网址：`https://felan858.github.io/sg-job-report/`，GitHub Pages 托管
- 职位数据：GitHub Actions 每天读取一次各公司官网的招聘和 MyCareersFuture，再把带新数据的网站发布出去；也可以从网页上随时启动（见下文）。
- 不依赖 Claude，也不消耗 Claude 的额度。以后想加功能，让 Claude 改这个仓库就行。

## 报告里有什么

页面从硕士项目开始，下面所有内容都跟着你选的项目走。

1. **结论**：推荐（或你选）的项目、录取把握、读完后能投多少职位、留新加坡的机会、钱什么时候够，再加一行和"不读硕士、现在直接找"的对比。
2. **硕士项目**：NUS、NTU、SMU、SUTD、SIT、SUSS 约 290 个全日制项目，另有 ESSEC、INSEAD、SP Jain 的 5 个项目可选（默认不选）。现实能录的（稳／有机会）排前面，按留新加坡的机会从高到低排，跟本科不对口的也一起排（标出"转专业"）；冲刺的、被考试、工作经验或专业背景卡住的折叠在最后，也按留新机会排。项目一般招别的专业背景的，录取把握降一档；要计算机、理工科背景的技术类项目，降两档。点"选这个项目"，下面全部跟着它变。SMU 的商业信息技术硕士（MITB）还会把五个方向并排对比：学什么、编程多不多、SMU 官方就业率和起薪、今天的职位、推荐哪个。
   - 最上面可以**选方向**：MITB 选五个方向之一，其他项目选它对口的方向。选了以后，官方就业率和起薪（MITB）、能投的职位、中位月薪、真实机会、职位清单、技能、在校计划、签证数字都跟着换。选择会记住，也会带进复制的链接，并且和申请准备页同步。往下滚动时，顶上一直有一条可以换方向的栏。
3. **读完这个项目能做的工作**，按方向分：MITB 按它的五个方向，其他项目按对口的行业，再加上你填的岗位。点开一个方向，能看到：
   - LinkedIn、JobStreet、Indeed、Glassdoor 的一键搜索
   - 公司官网正在招的职位，写明要几年经验、办不办准证、要不要会中文；需要准证的人看不到写明只招本地人或不办准证的
   - 在自己官网招人的大公司（星展、Shopee、新加坡航空、樟宜机场集团等），直接链接到它们的搜索结果
   - 行情参考：政府网站 MyCareersFuture 上同类广告有多少、工资多少、哪些公司在招

   MyCareersFuture 只有公民和 PR 能申请。选了公民/PR 身份，它的广告就变成主要清单。可以切换成"不读、现在直接找"看同样的清单。
4. **要掌握什么**：这些职位要求的技能标签、证书和语言，标出已具备和要补的，并列出最该先补的几项。
5. **在校期间怎么做**：开学前、开学第一个月、找实习（常见职位名称和搜索链接）、投全职、毕业，按项目的入学时间和时长排好日期。
6. **签证可行性**：你现在和毕业时年龄对应的 S Pass、EP 门槛，COMPASS 学历分，以及毕业后一年的找工作准证（LTVP）。如果你持 LTVP/LTVP+、配偶是公民或 PR（在"在新加坡的工作身份"里选），网站按 LOC（同意书）算：没有工资门槛；政府机构不算，写"只招公民/PR"、没提 LTVP 的算半个（有的公司收 LOC，有的不收），"公民/PR 优先"的算 3/4 个。网站默认按在新加坡工作过的人的经验：六所公立大学毕业一年内找到月薪 S$4,000 以上的工作，一般能办 EP。MOM 官网写的 EP 最低月薪（2027 年 1 月起 S$6,000）放在数据来源里。
7. **钱和时间线**：用你的货币算存款曲线、"多赚一点/少花一点会提前多少"，以及从开始工作到入学的时间线。

你填的内容只存在你自己的浏览器里（localStorage）。"复制带我信息的链接"可以把你的情况带到另一台设备上。

## 申请准备（prep.html）和 SMU 内测模拟（test.html）

每个项目卡片上都有 **怎么申请** 按钮（页面顶部也有"申请准备"），打开后是这个项目的一步步攻略，按你的资料定制。

最上面是**准备计划：一次只做一件**。它把从现在到申请、到第一份实习的时间拆成大约 50 件小事，每次只显示下一件：做什么、去哪里免费学、做出什么、一道自测题。点"做完了，下一件"就换下一件。MITB 的每个方向（数字化转型、金融科技、数据科学、人工智能、网络安全）各有自己的任务，其他项目用通用版加上那个项目自己的作品。

先后顺序每天按当天的招聘广告重新算：新手职位里要得最多、学起来最快见效的排前面，要用到的基础一定排在前头。网页会列出这些数字，每件事也写明为什么现在做。它还会问、会调整：做完一件问你太简单还是太难，后面的时间跟着拉长或缩短；按你最近四周的真实速度算什么时候做完；两周前觉得难的会再考你一次；三周没动会问原因，然后换个安排。要上班才能做的，等你上班后才出现；申请和实习的步骤到时间自动出现。选一下每周有多少时间，网页会算出什么时候做完。

**目标简历（找实习用）**：每一句都绑着让它成真的那几件事。灰色的还不是真的，后面写着差哪一件；做完就变黑，复制时只复制黑色的。数字是你自己量出来的；线上模拟项目就写"模拟项目"，不写成实习。

进度只存在你的浏览器里。"复制带进度的链接"可以换到另一台设备；链接里有你填的内容，只发给自己。如果你自己搭了一份这个网站，打开一次 `prep.html?own=site`，它就会作为你的项目写进去；加上 `&log=<你的表格链接>`，计划里就会一直有打开上班记录表的链接（只认 Claude、Google、微软、Notion、iCloud 的链接）。所有任务都是 `src/prep/plan.js` 里的文字，可以直接改。

**这周看这个，20 分钟就够**：每周一换一个视频、账号、播客、文章或一手资料，跟着你正在做的那件事走。你常看完哪一类、常拒绝哪一类，它会记住。你记下的那一句，会出现在面试部分。下面是完整清单：金融科技方向有 31 个 YouTube 频道，分六类，每类标出一个先看的，并写明是谁做的、先看哪一条。每件任务旁边也会放一个配套视频。

页面其余部分：

1. **差距检查**：MITB 会列出指南者留学公布的 13 个真实录取，和你最像的排前面；成绩（用主页算出的录取把握）、背景、入学考试、英语、入学时的工作年限和技能，逐项标出没问题、要补、还是真问题。MITB 先选方向（会推荐一个），下面每一部分都跟着方向变：先学什么、做什么项目、简历、两篇个人陈述、请推荐人写什么、面试题、找什么工作。
2. **时间表**：你计划入学那一期的申请期（默认是你工作计划结束后的第一期，也可以自己选），并从它往前排好日期：做项目、准备材料、找推荐人、练内测、尽早递交、面试、录取、学生签证。
3. **材料清单**：每样材料要什么，可以打勾。MITB 按 SMU 招生处 2026 年 12 月确认的清单：简历、学位证和成绩单、护照、两篇个人陈述、两位不同的推荐人、本科全英文授课证明、GMAT/GRE 或 SMU 内测成绩。能不能免英语考试，由项目老师在你提交申请后评估。
4. **简历**：回答页面最上面的几个问题（大多点一下就行），自动写好：
   - 你平时做哪些事、大概服务多少人
   - 做到过什么（改进过流程、处理过大延误、收到表扬、带过新人）
   - 做完的项目和证书、会用的工具和语言
   - 读完想做什么、为什么读这个项目

   贴上成绩单，会把最适合这个项目的 2 门课写进教育经历。只写你勾了的；没做到的不写进去，也不留空格。成绩按成绩单原样写（比如"CWA 70.25/100"）。可以存成 PDF 或复制文字。已有简历也可以用免费的规则检查。
5. **个人陈述**：两篇都按同一套答案自动写好，英文，控制在字数要求内（SMU 是 500–600 词）：
   - 第一篇：用你选的真实经历开头 → 让你转向这个方向的课 → 做过什么、还缺什么 → 为什么选这个项目（MITB 会写出你选的方向里的具体课程）→ 你的目标
   - 第二篇：成绩体现不出来的两种能力，或者最大的弱点和你怎么改

   以申请表上的题目为准。
6. **推荐人**：找谁（你的主管，加一位更高一级的经理或大学老师）、每位推荐人的推荐信样稿（给他们参考，改成自己的话），以及请他们帮忙的邮件。
7. **要打造的项目**：按项目类型和你的行业（填的工作）挑 2–3 个项目，给出步骤、真实的公开数据来源、简历写法和面试讲法。
8. **入学考试**：SMU 内测的官方信息和技巧，链接到模拟考。
9. **面试**：通用题和项目专属题，写明考察什么、怎么答，按你的资料给提示，还有练习模式（随机抽题、2 分钟计时、可选录音，录音只留在你的设备上）。
10. **录取后**：你这个方向该找哪几种实习、广告要什么、今天公司官网上开着哪些实习、逐条看过的真实广告、之前的同学怎么走、按你的入学时间几月份投、两个录用怎么选；岗位名称和一键搜索；以及读书、实习、工作分别用哪种准证（学生准证、配偶是公民或 PR 的 LTVP、配偶拿工作准证或跟着父母的 LTVP 或 DP），并按你的年龄说明家属准证还能不能拿（跟着父母的一般到 21 岁为止）。

SMU 的 15 个项目是详细版（申请期、考试规定、材料、文书和面试都来自 SMU 官网，2026 年 12 月核对，之后每周自动核对，见下文）。MITB 最细；其他项目的简历、个人陈述和推荐人建议按项目类型生成（商业 IT、技术、管理、金融、量化、经济、会计、运营）。其他大学是通用版，日期按项目列表推算。你的答案、打勾和课程只存在你的浏览器里。材料由网页里固定的规则写出来，不调用任何 AI 服务，也不花钱。

**test.html** 是 SMU 内测的计时模拟，格式和 SMU 官方考生指南一样：数字推理（6 分钟 18 题）、文字推理（6 分钟 18 题）、图形规律（12 分钟 12 题），答对 +1、答错 −0.5、不答 0 分，有考试模式和边做边看答案的练习模式。数字和图形题每次重新生成（图形题会检查，换一条规则也能解释的题直接丢掉）；文字部分是本站写的 3 套公司案例。没有用任何付费课程或真实考试的题目。

## 可以自由填写的地方

- **专业**：直接用自己的话输入，不用从列表里选（中英文都行，比如 Finance、Information Technology and Business、金融 + 计算机）。网页会识别名称里提到的每个大类（双专业、交叉专业算两类），只用来对照硕士项目的专业背景要求，并会显示识别结果。
- **学校**：中英文校名都可以，也认常见简称（如北大、西财）。自动对照 MOM 的 COMPASS 20 分名单（A 组所有专业，B 组只限列出的专业），并判断学校档次用来估录取：国内按 C9、985、211、双一流名单，海外约 340 所大学分四档，另有新加坡私立院校。名单外的国内大学按双非算；在新加坡的合作院校（SIM、Kaplan、PSB 等）或海外分校读的，比本校低一档；澳洲大学的新加坡校区（科廷、詹姆斯库克）发和本校一样的学位，按本校算。两项结果都可以手动改。
- **成绩**：按你知道的写：均分（85）、GPA（3.6/4，或 5 分制 4.2）、WAM/CWA、10 分制 CGPA、英式等级（二等一）或菲律宾分制都行。计分方式按数字和学校所在国家自动判断，也可以手动改。
- **技能、证书和语言**：随便输入后按回车。技能对照雇主勾选的技能标签；证书（CFA、ACCA、PMP、AWS 等）和语言对照职位描述里的要求。
- **方向（可以不填）**：留空的话，网站按每个项目对口的行业找读完能做的工作；也可以输入岗位名称（中文会自动翻成英文去搜，比如"护士"→ nurse）或勾选 MyCareersFuture 的 43 个行业分类，一起看这些方向的职位。项目都按留新加坡的机会排。

## 数据怎么更新

| 内容 | 来源 | 更新方式 |
|---|---|---|
| 职位、技能、只招本地人、语言、证书 | MyCareersFuture 公开接口（`lib/mcf.mjs`、`scripts/refresh.mjs`） | GitHub Actions 每天一次，也可以从网页上随时启动（`.github/workflows/refresh.yml`） |
| 公司官网的职位，以及要求几年经验、谁能投、语言 | 各公司公开的招聘数据（`lib/boards.mjs`、`lib/adtext.mjs`）→ `data/other.json` | 同一个任务，每天；**刷新数据**会补上新职位 |
| 汇率（约 160 种货币） | open.er-api.com | 同一个任务，每天 |
| 硕士项目、MOM 名校名单、ICA 院校名单、行业分类 | 各大学官网、MOM、ICA（`tools/`）→ `data/static.json` | 2026 年 12 月的快照；改 `tools/programmes.py` 或 `tools/toptier.py` 后运行 `python3 tools/build_static.py` |
| 签证薪资门槛 | MOM 2027 年 1 月起的规定（写在 `src/app.js`） | 政策变了再改 |
| 重复广告和反复重发的广告 | 用同一份 MyCareersFuture 数据算出（`lib/dedupe.mjs`） | 每次扫描；网页对**刷新数据**拿到的新职位用同样的规则 |
| 每个 MITB 方向的职位常要哪些技能、按技能认出来的广告、每个方向每天的数字、新手职位要什么（决定计划的先后） | 用当天的广告从头训练（`lib/learn.mjs`、`lib/skills.mjs`）→ `data/learn.json` | 每次扫描；比例变得慢，每天只算进五分之一 |
| 公司官网上开着的实习（只收博士的去掉，量化和工程类对没学过的人收起来），以及它们在几月份贴出来 | 和上面同样的公开职位接口（`lib/boards.mjs`）→ `data/interns.json` | 每次扫描 |
| 真实的 MITB 录取、逐条看过的实习广告、同学的经历 | 指南者留学、公司和 SMU 的网页（`src/prep/cases.js`） | 手动，上次是 2026 年 12 月 27 日 |
| SMU 申请期和材料要求；其他项目的官网是否还打得开 | 各项目官网（`scripts/watch.mjs`）→ `data/watch.json` | 每周一次，在同一个每日任务里 |

**职位数据怎么去噪。** 统计之前，除了去掉销售岗（见上文），还去掉两类噪音：

- **重复广告**：同一个职位贴了不止一次。符合下面任一条就算重复：
  - 职位描述正文和职位名称都和另一条一样；
  - 同一家具名公司、同一个职位名称，薪资范围有重叠；
  - 同一个发布账号把同样的正文贴了 3 次或以上（中介模板）。

  只保留最新的一条。
- **反复重发的广告**：重发次数远多于几乎所有广告（至少 3 次，并且排在最多的 5%），或者首次发布已经很久（至少 120 天，并且排在最老的 5%）又重发过至少 2 次。这类往往是挂着做样子或收简历的广告。

这些界线每天按当天的数据重新算（第 95 百分位），市场变了界线也跟着变，不用人去调。规则是固定代码，不调用任何 AI 服务，也不花钱。网页的状态栏会显示去掉了多少条。

**每周核对官网。** 每周一次，每日任务会读 SMU 15 个项目的官网，取出"How to Apply"部分，读出申请期，并记下这段文字的指纹。主页和申请准备页就用这些申请期，代替内置的日期。文字有变化时，申请准备页会显示变化日期和官网新的原文，方便你一并核对材料。其他大学只检查每个项目的官网还打不打得开，打不开会提示链接可能换了。想马上核对，可以在 Actions → `refresh-data` → `Run workflow` 勾选 "Check the official programme pages now"。

职位数据不提交到仓库：每次运行先读线上网站的上一批数据，更新后再发布网站，所以仓库不会越来越大。任务每周会提交一个一行的 `.github/heartbeat` 文件，因为 GitHub 会暂停 60 天没有提交的仓库里的定时任务。

**马上更新**：在网页上点**刷新数据**。它会通过 Vercel 上的一个小函数（`api/live.js`，地址 `sg-job-report.vercel.app`）读取上次每日扫描之后 MyCareersFuture 的新职位，再重新读一遍各公司官网，然后重画报告，一般半分钟内完成。这样拿到的新职位会保存在这个浏览器里，直到下一次每日扫描。每日扫描也可以在 Actions → `refresh-data` → `Run workflow` 手动跑（想完整重扫就勾 "Force a full scan"）。

为什么要这个函数：GitHub Pages 是纯静态网站，浏览器不能直接读 MyCareersFuture（它的接口只回应自己的网站），所以网页去问 Vercel 上的函数，由它用和每日扫描相同的代码（`lib/mcf.mjs`）抓取和解析。每次推送代码，Vercel 会自动重新部署。

## 其他招聘平台

**去哪投，和数字从哪来，是分开的。**

- **公司官网**：不是公民/PR 的人，从这份清单投。约 60 家公司，每天读一次它们招聘系统公开发布的职位数据（Greenhouse、Lever、Ashby、SmartRecruiters、Workable，名单在 `lib/boards.mjs`）。`lib/adtext.mjs` 会读每条广告的正文，认出要求几年经验、是不是只招公民/PR、不办准证、可以办准证、要什么语言。挂了一年多的广告排在最后、不算进数字，因为常常只是长期收简历。写得不清楚的可能认不出来，投之前自己看一眼广告。
- **没有公开数据的大公司**（星展、渣打、汇丰、TikTok、字节跳动、Shopee、Grab、德勤、普华永道、安永、埃森哲、谷歌、微软、亚马逊、新加坡航空、樟宜机场集团、SATS、新科工程、新加坡电信）：给的是它们官网搜索的链接（`lib/employers.mjs`）。
- **LinkedIn、JobStreet、Indeed、Glassdoor**：没有公开的职位数据接口，条款禁止程序抓取，也会拦截，所以网站直接打开它们的搜索结果，不复制内容。它们的职位不都在政府网站上：2026 年 12 月 26 日在 JobStreet 抽查 120 个数据、风控、商业分析、AI、网络安全职位，约四成多在政府网站上有同一条广告。
- **MyCareersFuture**（政府网站）：只用来看行情和给硕士项目排序。只有公民和 PR 能在上面申请。但它对外国人仍有参考价值：公司给外国人办 EP 或 S Pass 之前，必须先在上面登满 14 天广告，招新加坡大学的外国毕业生也一样（10 人以下公司、月薪 22,500 新元以上等可豁免）。
- **Adzuna**（有官方接口的招聘搜索网站）：有免费密钥就能加上，把 `ADZUNA_APP_ID` 和 `ADZUNA_APP_KEY` 加到 GitHub Actions 的 secrets 和 Vercel 的环境变量里。

每个雇主下面有 Glassdoor、JobStreet、Indeed 的公司评价链接。

**MITB 五个方向**（`lib/tracks.mjs`）：按职位名称把职位分到数据、金融科技、数字化转型、人工智能、网络安全；名称上看不出方向的，由每天的学习步骤补上（见下）。推荐顺序先看留新加坡的机会：今天你真能拿到的职位多一倍，加一分半（用最近一周的平均），编程差一级，机会只按不到一半算；再看你的本科专业、现在的工作、你选的目标、你标的"合适／不合适"，最后是 SMU 官方的就业率和年薪。核心课来自 SMU 官网，就业率和起薪来自 SMU 的 MITB 就业报告（2024 届；起薪那一页写的是 2023 届）。技能部分列出每个方向的广告要什么，分成你已经会的、课上会教的、要自己补的。

### 网站自己会学什么

都是 GitHub Actions 和浏览器里的普通代码，不用 AI 服务，不花钱。

1. **从当天的广告学**（`lib/learn.mjs`，由 `scripts/refresh.mjs` 运行）：每个 MITB 方向每天用当天全部广告从头训练一个小模型（逻辑回归）。训练时把职位名称藏起来，只看雇主勾的技能标签（政府网站），或从广告正文认出来的技能（公司官网，`lib/skills.mjs`）。模型学会这个方向的职位通常要什么，再去找名称上看不出来、但要求一样的职位。用之前先拿没见过的广告考试：指出来的广告里，已知属于这个方向的不到 70%，当天就不用。这样认出来的职位会标"按技能认出来的"。
2. **从前几天学**：每个方向每天的数字（广告数、官网职位数、中位月薪、机会数）存在 `data/learn.json`，网页显示涨跌，推荐顺序用最近一周的平均。
3. **从你学**（在网页里）：标"合适""不合适"，或者点开过哪些职位，名称里的词、公司、技能、方向都会得到权重（平滑的朴素贝叶斯），清单和方向的推荐顺序跟着变。这部分只存在你的浏览器里。

每次更新上线前先自检（`scripts/selfcheck.mjs`）：用当天的数据在 Chrome 里打开做好的网站，假扮七个不同的人，电脑屏幕和手机屏幕都试；每个方向都点一遍，再打开申请准备页和模拟考，把准备计划里的一件事标成做完再撤回。页面空白、程序出错、点了没变化、数字缺了，就停下来，线上继续用上一版。如果清单里混进了违反网站自己规则的职位（销售、只招本地人、没编程背景却出现写软件的职位），或者推荐的方向机会反而最少，会在运行记录里写成警告。

新的功能它不会自己发明，要改代码。


## 改网页

`index.html`、`prep.html`、`test.html` 是拼出来的成品。要改就改 `src/` 和 `lib/`，再运行 `python3 src/build.py`；直接改成品，下次一拼就没了。每次运行都会核对成品和源文件是否一致，不一致会在运行记录里提醒。

## 部署（这个仓库已经做好）

1. Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
2. Actions → `refresh-data` → `Run workflow` 运行一次。第一次完整扫描大约 20–30 分钟。

## 本地运行

```bash
node scripts/refresh.mjs          # 把职位数据抓到 data/（需要 Node 20+；FULL=1 强制完整扫描）
python3 -m http.server 8000       # 然后打开 http://localhost:8000
```

## 计算方法和局限

- 保留的职位：Fresh/entry level、Junior Executive、Executive、Professional 级别，月薪上限至少 3,600 新元（2027 年起 S Pass 的最低门槛），经验要求不超过 3 年。去掉实习、兼职和佣金制代理岗位。
- 去掉的销售岗位（`lib/sales.mjs`，抓数据、实时刷新和网页共用）：卖理财、投资、保险产品的岗位（包括银行的理财经理、个人银行客户经理），房贷和房产销售，以及靠佣金或"活动推广"批量招人的直销岗位。按职位名称、职位描述（抓取时标记）和公司判断：一家公司 4 个以上广告，40% 以上是这类岗位，或 60% 以上是这类岗位加上"入门级、包培训"的销售/市场广告，或（8 个以上广告时）75% 以上是销售/市场、90% 以上不要经验，就当作直销公司，它的其他广告也去掉（招聘中介只去掉销售类的）。银行的企业/商业客户经理、私人银行、保险公司的运营、理赔、核保，以及普通的 B2B 销售都保留。
- 谁能投从职位描述里读：只招公民/PR（包括加上 LTVP 的名单）、公民/PR 优先、接受 LTVP/LOC、不担保签证。政府部门、法定机构和市镇理事会按只招公民算（A*STAR、公立医院、大学和理工学院不算）。中介替政府部门招的（标题里写 GOV、government agency、ministry、statutory board 等）也这样算。职位名称是总监、副总裁、部门主管、集团产品经理、总经理这类的，按 7 年以上经验算；副总监、助理副总裁按 4 年以上算，不管广告里的最低年限写多少。
- "稳投"：经验要求不超过你的、学历满足、月薪中点不低于你那时年龄的 S Pass 门槛（LTVP 和公民/PR 不看工资）、对你开放。要专门学历或执照的岗位（按职位名称认）只算给有对应背景的人：程序员、工程师、运维、网络安全、技术支持、测试、数据科学这类技术岗，要理工科或计算机本科，或读计算机、数据科学、人工智能、网络安全、分析、信息系统、工程这类技术硕士；其中专门写软件的（软件工程师、前后端、手机开发、DevOps）要理工科或计算机本科，或读会系统教编程的硕士（计算机、软件、AI、网络安全这类），MITB、商业分析、数据科学、信息系统不算；量化研究、量化交易、量化建模这类要理工科或计算机本科，或读量化金融、金融工程、数学、统计、计算机、AI 这类硕士；实验室、质检、技术员要理工医背景；护士、药剂师、治疗师、医生要医科学位；幼儿园老师要教育或幼教背景；社工要社工专业；心理咨询师、心理学家要心理学或咨询类学历；律师要法律学位。商业分析、数据分析、项目、产品、销售、行政、补习老师这类不限背景。"可以试"：经验差一年以内，或要求一门你没填的语言。按关键词识别的标签可能有误，点开职位确认。
- 职位分类是"银行与金融"或"保险"、或雇主像金融机构的，按金融业（更高的签证门槛）算。
- 硕士项目的学费和要求是 2026 年 12 月从各项目官网抄下来的。官网没写的会标出来；申请前以项目官网为准。ESSEC、INSEAD、SP Jain 的学费来自第三方网站。
- 留新加坡的机会：数今天 MyCareersFuture 上项目前 3 个对口行业（销售/零售、补习和培训老师不算，那种广告多但不需要硕士，教育类项目除外）里的"真实机会"，一步一步筛：对你开放（需要准证的：不是只招公民/PR、不是政府机构、没写不担保签证；LTVP：只去掉政府机构，写"只招公民/PR"的算半个；公民/PR 一条都不去掉）、工资够你的准证（公立大学硕士按 S$4,000 能办 EP；只够 S Pass 的算半个；LTVP 和公民/PR 不看工资）、学历背景经验够得着；再打折：本科不对口、只靠硕士够得上的技术岗算半个；"公民/PR 优先"的，需要准证的算半个、LTVP 算 3/4 个；要你不会的语言的算半个；投的人多的打折（每月约 30 人投的算半个）。总数乘学校系数：本科毕业生起薪中位数 ÷ S$4,600（政府 2025 年毕业生就业调查：NUS S$4,746、NTU S$4,550、SMU S$4,747、SUTD S$4,900、SIT S$4,230、SUSS S$4,224）；和本科不对口的项目（转专业）总数再打五折。600 个以上为"高"，250 个以上为"中"。推荐的项目就按这个数从高到低排，对口程度、月薪和录取把握只在数字一样时用来分先后。这是按今天的招聘广告估的，不是被录用的概率。
- 录取把握：成绩先换成国内百分制均分（如 WAM 70 ≈ 82、GPA 3.5/4 ≈ 85、二等一 ≈ 82），再加学校档次分（C9 +8、985 +6、211 +4、双一流 +3、双非 0；海外世界前 100 左右 +7、100–350 +4、350–800 +1、其他 −1；新加坡私立院校 −2），和每个项目的录取线比。录取线是双非学生被录取时的一般均分；有足够真实录取案例的项目按案例校准（SMU 管理学 MiM、数量金融、商业信息技术，NUS 供应链管理，来自指南者留学案例库：让八成录取者落在"有机会"以上），其他按公开的录取案例和项目最低要求估（`tools/bars.py`、`tools/tiers.py`）。这是估算，实习、文书、面试和当年申请人数都会影响结果。
- 资金计算不含奖学金、贷款和汇率变化。
