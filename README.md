# MITB jobs in Singapore

**English** · [中文](#中文说明)

A standalone website about one question: what does SMU's Master of IT in Business (MITB) lead to in Singapore? Pick one of its five tracks and enter your situation. The page shows today's internships and jobs for that track at banks and smaller financial firms, which of them you could get (experience, degree, work pass), what the adverts ask for, and a CV that turns black line by line as you learn what is on it. English or Chinese (button at the top right).

- Site: `https://felan858.github.io/sg-job-report/`, published by GitHub Pages
- Job data: a GitHub Actions job re-reads employers' career sites and MyCareersFuture once a day and publishes the site with the new data; it can also be run on demand from the page (see below).
- It does not use Claude and costs no Claude usage. To add features later, ask Claude to change this repository.

Until 28 December 2026 the site compared about 290 master's programmes at six universities. That version is still in the history, at commit [`85cc3b0`](https://github.com/Felan858/sg-job-report/tree/85cc3b048a691e9442aefc6032fefaad642a53c3).

## The main page

1. **Pick a track**: data science, fintech, digital transformation, AI or cybersecurity. SMU's employment rate and pay, the jobs you could apply to at banks and small firms and the realistic openings stand side by side, with a suggestion and the reason for it. The rest of the page follows the track you pick. The choice is remembered, goes into the link you can copy, and is shared with the CV page.
2. **Three figures**: median pay in the track's adverts, adverts that fit you, SMU's employment rate.
3. **Open today**, at banks and smaller financial firms only:
   - internships, those of half a year first, because MITB asks for six months
   - the internships that thirteen banks and the exchange offer every year: when they run, when to apply, whether they help a foreigner with the pass, each with its source
   - jobs you could apply to, with pay, experience asked, languages and where to send the application. Jobs that ask for one to three more years are folded below them. Adverts for citizens/PRs only or without visa sponsorship are left out if you need a pass
   - buttons for one kind of employer: banks, branches of foreign banks, payments and money transfer, securities and funds, corporate services, and other firms (only for work that is plainly customer checks, payments or reconciliation)
   - one-click searches on LinkedIn, JobStreet, Indeed and Glassdoor
   - folded: every such employer that is hiring today, and market figures from the adverts of all employers.

   Left out on purpose: technology and crypto giants, the Big Four, large consultancies, agencies that don't name the employer, and every job paid by sales.
4. **What employers ask for**: skills, certificates and languages in those jobs, marked as yours, taught in the track, or to learn yourself.

Folded away below: the **work pass** (S Pass and EP salaries at your age, COMPASS points, the one-year job-search pass, and the Letter of Consent for LTVP holders married to a citizen or PR), **money** (when your savings are enough), **the programme** (tuition, dates, admission chance) and the **sources**. Your own details are in the box at the top, which folds once they are saved.

By default the site follows the experience of people who have worked in Singapore: a graduate of one of the six public universities who finds a job paying S$4,000 or more within a year of graduating usually gets an EP. MOM's published EP minimum (S$6,000 from January 2027) is shown in the notes.

Everything you type is stored only in your browser (localStorage). "Copy a link with my answers" creates a link that carries your answers to another device.

## The CV page (prep.html)

1. **The CV**: one A4 page for the track you picked, in three versions: for internships (the one it opens with), for full-time jobs, for the application to the programme.
   - **When it is finished** shows the whole CV. Purple is not true yet, and numbers in [brackets] are examples. **What you can send today** leaves the purple parts out.
   - Click any word to change it, press Enter for a new line, press × to remove one. When the page is full, the least important lines give way, so it stays one page.
   - Save it as a PDF or a Word file.
2. **What should change?** Say it in your own words ("more about payments", "shorter", "for full-time jobs", "add a project", "change 150 to 180") or press a button. Every change can be undone. Paste a transcript or an old CV and your name, contact, dates and courses are filled in. Requests are read by fixed rules; when one is not understood, the page says so.
3. **What to prepare, and how**: one item for each purple part, with the steps, where to learn it for free, what you end up with, an interview question, and the month it can be done. Say how much time you have (from two hours a week to three hours a day) and the dates and the plan for the next four weeks follow; tick single tasks as you go. "Ready" turns those lines black.
4. **After you get in**: when to apply for internships and which kinds, the banks' yearly programmes and which round fits your start date, what is open today, how to get from an internship to a job, and which pass to use.
5. **One year or one and a half?** Both study plans side by side, how to intern at two companies, what a Student's Pass allows, and an email to SMU with the open questions.
6. **Application documents**: what to check before an agent (or you) hands anything in, the list SMU admissions sent in December 2026, and drafts of both statements and two reference letters written from the CV.

For the fintech track the CV has three projects, each worked out in depth: monitoring payments for money laundering, a reconciliation tool, and a credit card default model. The files to do them with are in [learn/](#practice-files-learn).

The page invents no experience. Employers' online job simulations are called job simulations, not internships.

What you type stays in your browser. Everything is written by fixed rules in the page itself: nothing calls an AI service and nothing costs money. A link can carry a few settings after the `#`, which browsers do not send to the server: `prep.html#own=site` lists this site as your project, `&log=<link>` adds a link to your work log, `&course=<link>` a link to your own course page (Claude, Google, Microsoft, Notion or iCloud links only), `&pace=17` sets the hours a week (2.5, 7 or 17), and `&done=aml:2027-01-31` marks a part as learnt. The texts are in `src/prep/`: the CV in `cv.js`, the tasks in `plan.js`, the statements and letters in `gen.js`.

**test.html** is a timed practice of the SMU Admissions Test in the format of SMU's official candidate guide: numerical reasoning (6 minutes, 18 statements), verbal reasoning (6 minutes, 18 statements) and inductive-logical reasoning (12 minutes, 12 questions), scored +1 / −0.5 / 0, with an exam mode and a practice mode that shows answers as you go. Numerical and pattern questions are generated fresh each time (a check rejects any pattern question that another rule could also explain); the verbal part has three company cases written for this site. No questions from paid courses or real tests are used.

## Practice files (learn/)

Three projects, each with a starter notebook that opens in Google Colab, in the browser, for free. The notebooks load the data, explain it and check your progress. They do not contain the answers.

| Project | What is in it |
|---|---|
| **1. Money-laundering monitoring**<br>[`aml-monitoring.ipynb`](learn/aml-monitoring.ipynb) · [open in Colab](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/aml-monitoring.ipynb) | 9.5 million synthetic payments (SAML-D, downloaded from Kaggle by the notebook), one in a thousand of them laundering. Write rules in SQL, train a model, compare both at 100 alerts a day, investigate twenty cases |
| **2. Three-way reconciliation**<br>[`three-way-reconciliation.ipynb`](learn/three-way-reconciliation.ipynb) · [open in Colab](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/three-way-reconciliation.ipynb) | 50,000 orders of a shop, 51,051 lines from its payment processor, a bank statement and a one-page contract ([`three-way/`](learn/three-way)): find every difference and its cause. `check()` says how many you have, not which |
| **3. Credit card default model**<br>[`credit-card-default.ipynb`](learn/credit-card-default.ipynb) · [open in Colab](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/credit-card-default.ipynb) | 30,000 real, anonymous credit card customers (UCI): a scorecard, two challengers, validation, the cut-off and the model document |

To warm up: [`practice-bank/`](learn/practice-bank) (387 customers and 11,012 payments of a bank that does not exist, for SQL) and [`reconciliation-practice.xlsx`](learn/reconciliation-practice.xlsx) (240 payments against 241 bank lines with 14 differences, for Excel). An extra on testing a trading idea: [`quant-first-steps.ipynb`](learn/quant-first-steps.ipynb) ([open in Colab](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/quant-first-steps.ipynb)).

The people, companies and payments in `three-way/`, `practice-bank/` and the workbook are made up. SAML-D is by Oztas et al. (2023), *Enhancing Anti-Money Laundering: Development of a Synthetic Transaction Monitoring Dataset*; it is not copied into this repository. The credit card data is from Yeh, I. (2009), *Default of Credit Card Clients*, UCI Machine Learning Repository, CC BY 4.0.

## How the data is updated

| Data | Source | How it updates |
|---|---|---|
| Jobs, skills, "Singaporeans only", languages, certificates, and each employer's industry code, size and website | MyCareersFuture public API (`lib/mcf.mjs`, `scripts/refresh.mjs`) | GitHub Actions once a day, and on demand from the page (`.github/workflows/refresh.yml`) |
| Jobs on the own career sites of 21 payment and trading firms, with years asked for, who may apply and languages | The employers' public job feeds (`lib/boards.mjs`, `lib/adtext.mjs`) → `data/other.json` | Same job, daily; **Refresh data** adds new titles |
| Exchange rates (about 160 currencies) | open.er-api.com | Same job, daily |
| MITB's fees and dates, MOM top-tier list, ICA list, categories | SMU, MOM, ICA (`tools/`) → `data/static.json` | Fixed snapshot (Dec 2026); rebuild with `python3 tools/build_static.py` after editing `tools/programmes.py` or `tools/toptier.py`. The table still holds the other programmes; the pages use only the MITB |
| Work pass salaries | MOM rules from 1 Jan 2027 (in `src/app.js`) | Change when the policy changes |
| Duplicate and long-reposted ads | Worked out from the same MyCareersFuture data (`lib/dedupe.mjs`) | Every scan; the page applies the same rules to postings from **Refresh data** |
| Which skills go with each MITB track, ads recognised by their skills, daily figures per track, what starters' ads ask for (orders the skills on the CV) | Trained from scratch on the day's ads (`lib/learn.mjs`, `lib/skills.mjs`) → `data/learn.json` | Every scan; the shares move slowly, a fifth of each new day |
| Internships at these employers, with length and pay | MyCareersFuture and the career sites above (`scripts/refresh.mjs`, `lib/firms.mjs`) → `data/interns.json` | Every scan |
| The banks' yearly internships: dates, length, work pass | The banks' own pages and guides that quote them (`lib/banks.mjs`, a link to the source in every row) | By hand, last on 29 December 2026 |
| The 12- and 16-month study plans of MITB | SMU's pages (`src/prep/prepare.js`) | By hand, last on 27 December 2026 |
| MITB's application periods and requirements | Its official page (`scripts/watch.mjs`) → `data/watch.json` | Once a week, inside the same daily job |

**Cleaning the job data.** Before anything is counted, the scan leaves out sales jobs (see "Method and limits") and two kinds of noise:

- **Duplicates**: the same job posted more than once. An ad counts as a copy if it has:
  - the same description text and the same job title as another ad; or
  - the same job title at the same named employer, with overlapping pay; or
  - the same text as two or more other ads from the same poster account (agency templates).

  The newest copy is kept.
- **Long-reposted ads**: ads reposted far more often than almost all others (at least 3 times and in the top 5%), or first posted long ago (at least 120 days and in the oldest 5%) and reposted at least twice. These are often ads kept up for show or to collect CVs.

The limits are worked out again from each day's data (the 95th percentile), so they follow the market without anyone retuning them. The rules are fixed code: no AI service is used and nothing costs money. The status line on the page shows how many ads were left out.

**Weekly check of the official page.** Once a week the daily job reads MITB's page at SMU, takes the "How to Apply" part, reads the application periods from it and keeps a fingerprint of the text. Both pages then use those periods instead of the built-in ones. When the text changes, the CV page shows the date and the new official text so you can check the documents too. Run it at once from Actions → `refresh-data` → `Run workflow` with "Check the official programme page now" ticked.

The job data is not committed to the repository: each run reads the previous data from the live site, updates it and publishes the site again, so the repository stays small. Once a week the job commits a one-line `.github/heartbeat` file, because GitHub pauses scheduled workflows in repositories with no commits for 60 days.

**Update now**: press **Refresh data** on the page. It reads the newest MyCareersFuture postings (since the last daily scan) through a small function on Vercel (`api/live.js`, project `sg-job-report.vercel.app`), re-reads the employers' career sites, and redraws the report, usually within half a minute. New postings found this way are kept in that browser until the next daily scan. The daily scan can also be run from Actions → `refresh-data` → `Run workflow` (tick "Force a full scan" for a complete re-read).

Why the function: a static GitHub Pages site cannot read MyCareersFuture from the browser (its API only answers its own website), so the page asks the Vercel function, which fetches and parses the listings with the same code as the daily scan (`lib/mcf.mjs`). Vercel deploys it from this repository on every push.

## Other job sites

**Where to apply and where the numbers come from are kept apart.**

- **MyCareersFuture** (the government portal) is where most of the list comes from. An employer must advertise a job there for at least 14 days before applying for an Employment Pass or S Pass, also for foreign graduates of Singapore universities (exemptions include firms with fewer than 10 employees and pay of S$22,500 a month or more), so banks and small firms that take foreigners show up there. Only citizens and PRs can press Apply on it. For everyone else each row links to the employer's own site and to the same job on LinkedIn and JobStreet, and says when the advert gives an e-mail address.
- **Which employers** (`lib/firms.mjs`): the official industry code (SSIC) that comes with each advert decides: banks (64120, 64130), payments and money transfer (66195, 64993), securities, funds and trusts (the rest of 66, 643), corporate secretarial and accounting firms (692). Names decide where the code is missing or says "holding company". Insurers, money lenders and employment agencies are not listed.
- **Payment and trading firms** with a public job feed are read directly: 21 of them, among them Wise, Nium, YouTrip, StraitsX, Airwallex and Thunes, from the feeds their recruiting systems publish for this use (Greenhouse, Lever, Ashby, SmartRecruiters, Workable; list in `lib/boards.mjs`). `lib/adtext.mjs` reads each advert for the years of experience asked for, citizens/PRs only, no visa sponsorship, sponsorship offered and languages. Adverts that have been up for over a year are listed last and not counted, because they often only collect CVs. Unclear wording can be missed, so read the advert before you apply.
- **Internships at banks** are mostly not on the government portal, because no pass has to be applied for. The page links to all internships in banking and finance on JobStreet and to the matching LinkedIn search.
- **Banks' own career sites** are not read by a program. The page links to them (`lib/banks.mjs`, `lib/employers.mjs`).
- **LinkedIn, JobStreet, Indeed and Glassdoor** offer no public job feed, their terms forbid automatic collection and they block programs, so the site opens their live results instead of copying them. Their jobs are not all on the government portal: of 120 data, risk, business analysis, AI and cybersecurity jobs checked on JobStreet on 26 December 2026, a little over four in ten had the same ad there.
- **Adzuna** (a job search engine with an official API) can be added with a free key: set `ADZUNA_APP_ID` and `ADZUNA_APP_KEY` as GitHub Actions secrets and as Vercel environment variables.

Every employer links to its reviews on Glassdoor, JobStreet and Indeed.

**MITB's five tracks** (`lib/tracks.mjs`): jobs are sorted by title into data science, fintech, digital transformation, AI and cybersecurity, and the daily learning step adds jobs whose title doesn't show the track (below). The suggested order starts from the chance of staying in Singapore: twice as many openings you could really get today are worth a point and a half (averaged over the last week), and each missing level of programming leaves less than half of them; then come your bachelor's field, your work, the goals you picked, the jobs you marked and, as a smaller part, SMU's employment rate and pay. Core courses come from SMU's programme page; employment rates and pay come from SMU's MITB employment report (Class of 2024; the pay page is headed Class of 2023). The skills section shows what each track's ads ask for, split into what you have, what the track's courses teach and what you have to learn yourself.

### What the site learns by itself

Plain code on GitHub Actions and in the browser: no AI service, no cost.

1. **From the day's ads** (`lib/learn.mjs`, run by `scripts/refresh.mjs`). For each MITB track a small logistic-regression model is trained from scratch on all of the day's ads. The titles are hidden: the models see only the employer's skill tags (portal ads) or the skills found in the advert's text (company sites, `lib/skills.mjs`). They learn what the known jobs of a track ask for and then find jobs that ask for the same under a title that doesn't show it. Before a model is used it is tested on ads it has never seen; if fewer than 70% of the ads it points at are known jobs of the track, it is not used that day. The page marks these jobs "recognised by its skills".
2. **From the days before**: the figures of each track (ads, company-site jobs, median pay, openings) are kept every day in `data/learn.json`; the page shows how they moved and averages the last week in the suggested order.
3. **From you** (in the page): mark a job "Suits me" or "Not for me", or open its page, and the words of the title, the employer, the skills and the track get weights (smoothed naive Bayes). The list and the suggested order of the tracks follow. This stays in your browser.

Before an update goes online it checks itself (`scripts/selfcheck.mjs`): the finished site is opened in Chrome with the day's data as six made-up people, on a computer and a phone screen. Every direction and the buttons for the kinds of employers are clicked, the table of the banks' internships has to be there, and the mock test is opened. On the CV page a shorter CV is asked for and undone, each version is printed and has to fit on one page, the version for today must show nothing that is not true yet, and every part below the CV is opened. If a page stays empty, a script fails, a click changes nothing or a figure is missing, the run stops and the version already online stays. Jobs that break the site's own rules (sales, technology giants and the Big Four, locals only, software jobs for someone without a programming background) or a suggested direction with the fewest openings are written to the run's log as warnings.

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

- Jobs kept: Fresh/entry level, Junior Executive, Executive and Professional postings that pay up to at least S$3,600 a month (the lowest S Pass salary from 2027) and ask for at most 3 years' experience. In banking, finance and risk, adverts labelled Senior Executive, Manager or Non-executive are read too when they ask for three years or less and the employer is one the site lists. Very wide pay ranges count as commission and are dropped, except at banks, which print the pay band of the whole grade. Part-time and commission-based agent roles are dropped; internships have their own list.
- Sales jobs left out (`lib/sales.mjs`, used by the scraper, the live relay and the page): jobs selling wealth, investment or insurance products (including banks' wealth managers and personal bankers), mortgage and property sales, and commission or "events marketing" direct-sales recruitment, found by title, by the description (marked when scraped) and by employer: an employer with 4 or more ads counts as a direct-sales outfit when 40% or more are such jobs, 60% or more are such jobs or entry-level "training provided" sales and marketing ads, or (8 or more ads) 75% or more are sales or marketing and 90% or more ask for no experience; its other ads go too, except an agency's non-sales ads. Relationship managers, client advisers, coverage, business development, account managers, brokers, sales traders and jobs whose advert pays by commission or sales target go as well. Insurance operations, claims and underwriting stay in the market figures.
- Who may apply is read from the description: citizens/PRs only (including lists that add LTVP holders), citizens/PRs preferred, LTVP/LOC holders accepted, and "no visa sponsorship". Ministries, statutory boards and town councils count as hiring citizens (A*STAR, public hospitals, universities and polytechnics don't). An agency's ad for a government client (GOV, government agency, ministry or statutory board in the title) counts the same way. A title such as director, vice president, head, group product manager or general manager counts as 7 or more years of experience, and associate director or assistant vice president as 4 or more, whatever minimum the ad gives.
- "Strong match": experience within yours, education met, pay midpoint at least your S Pass minimum at that age (none with an LTVP or as a citizen/PR), and the ad open to you. Jobs that need a particular degree or licence (read from the title) count only for people with it: technical jobs (programmers, engineers, IT operations, security, support, testing, data science) need a computing, engineering, maths or science bachelor's or a technical master's (computing, data science, AI, cyber security, analytics, information systems, engineering); those that are writing software for a living (software, back-end, front-end and mobile developers, DevOps) need such a bachelor's or a master's that trains programmers (computing, software, AI, cyber security), not MITB, business analytics, data science or information systems; quantitative research, trading and modelling jobs need such a bachelor's or a master's in quantitative finance, financial engineering, mathematics, statistics, computing or AI; lab, quality and technician jobs a science, engineering or health background; nurses, pharmacists, therapists and doctors a health degree; preschool teachers an education or early-childhood background; social workers a social work degree; counsellors and psychologists psychology or counselling; lawyers a law degree. Business analyst, data analyst, project, product, sales, admin and tuition jobs are open to any background. "Worth a try": up to a year short of experience, or a language you didn't list. Keyword-based labels can be wrong; open the ad to check.
- A job counts as financial services (higher pass salaries) when its category is Banking and Finance or Insurance, or the employer looks like a financial firm.
- MITB's fee and requirements were copied from SMU's page in December 2026; confirm there before applying.
- "Realistic openings": the jobs of a track among today's MyCareersFuture adverts, step by step: open to you (for a work-pass seeker not citizens/PRs only, not a public body, no "no visa sponsorship"; with an LTVP only public bodies are closed and ads for citizens/PRs only count half; citizens and PRs keep every ad), pay enough for your pass (S$4,000 for an EP after the master's; S Pass-only pay counts half; no minimum with an LTVP or as a citizen/PR), within reach (education, background, experience); then ads that prefer citizens/PRs count half for a work-pass seeker and three quarters with an LTVP, ads asking for a language you don't have count half, technical jobs that only the master's opens count half, and crowded ads count less (about 30 applicants a month counts half). It is an estimate from today's adverts, not a probability of being hired.
- Admission chance: grades are converted to a Chinese 100-point average (e.g. WAM 70 ≈ 82, GPA 3.5/4 ≈ 85, 2:1 ≈ 82), the school tier is added (`tools/tiers.py`), and the result is compared with MITB's bar, calibrated on 13 published admission cases so that about eight in ten admits come out at "Good chance" or better (`tools/bars.py`). It is an estimate: experience, essays, interviews and each year's applicants also matter.
- Money: no scholarships, loans or exchange-rate changes.

---

<a id="中文说明"></a>

# MITB 职位

[English](#mitb-jobs-in-singapore) · **中文**

一个独立的网站，只回答一个问题：读完 SMU 的商业信息技术硕士（MITB），在新加坡能做什么工作？选五个方向里的一个，填上你的情况，网页就告诉你：银行和中小金融公司今天在招哪些实习和正职、哪些你真能拿到（经验、学历、准证）、广告里都要什么，再给你一份简历，你每学会一样，它就变黑一处。中英文可以切换（右上角按钮）。

- 网址：`https://felan858.github.io/sg-job-report/`，GitHub Pages 托管
- 职位数据：GitHub Actions 每天读取一次各公司官网的招聘和 MyCareersFuture，再把带新数据的网站发布出去；也可以从网页上随时启动（见下文）。
- 不依赖 Claude，也不消耗 Claude 的额度。以后想加功能，让 Claude 改这个仓库就行。

2026 年 12 月 28 日以前，网站比较的是六所大学约 290 个硕士项目。那一版还在历史记录里：[`85cc3b0`](https://github.com/Felan858/sg-job-report/tree/85cc3b048a691e9442aefc6032fefaad642a53c3)。

## 主页

1. **选方向**：数据科学、金融科技、数字化转型、人工智能、网络安全。每个方向的 SMU 官方就业率和年薪、银行和中小公司里你能投的职位、真实机会并排放着，标出推荐哪个、为什么。选了以后整页跟着换。选择会记住，也会带进复制的链接，并且和简历页同步。
2. **三个数字**：这个方向广告的中位月薪、对得上你的广告、SMU 官方就业率。
3. **今天在招的**，只列银行和中小金融公司：
   - 实习，半年的排在最前面，因为 MITB 要 6 个月
   - 十三家银行和交易所每年固定招的实习：什么时候做、几月投、帮不帮外国人办准证，每一行都有出处
   - 你能投的正职，写明工资、要几年经验、要什么语言、去哪投；还差 1–3 年经验的收在下面。需要准证的人看不到写明只招本地人或不办准证的
   - 按公司种类看的按钮：银行、外国银行分行、支付和汇款、证券和基金、公司服务，还有其他公司（只收明明白白做客户审查、支付、对账的岗位）
   - LinkedIn、JobStreet、Indeed、Glassdoor 的一键搜索
   - 折叠着的：今天在招人的这类公司全名单，以及所有公司广告算出来的行情。

   特意去掉的：科技和加密货币大厂、四大、大型咨询公司、不写雇主名字的猎头广告，以及所有靠卖东西拿钱的岗位。
4. **要掌握什么**：这些职位要的技能、证书和语言，分成你已经会的、课上会教的、要自己补的。

折叠在下面的：**工作准证**（按你的年龄算的 S Pass、EP 门槛，COMPASS 学历分，毕业后一年的找工作准证，以及配偶是公民或 PR 的 LTVP 怎么用 LOC 上班）、**钱**（什么时候够）、**项目资料**（学费、申请时间、录取把握）和**数据来源**。你自己的情况在最上面的框里，填好以后自动收起来。

网站默认按在新加坡工作过的人的经验：六所公立大学毕业一年内找到月薪 S$4,000 以上的工作，一般能办 EP。MOM 官网写的 EP 最低月薪（2027 年 1 月起 S$6,000）写在说明里。

你填的内容只存在自己的浏览器里（localStorage）。"复制带我信息的链接"会生成一个带着你信息的链接，方便在别的设备打开。

## 简历页（prep.html）

1. **简历**：一页 A4，按你选的方向写，有三个版本：投实习（打开就是这一版）、投正职、申请学校。
   - **写完的样子**是整份简历。紫色是还没做到的，[方括号]里的数字是示例。**今天就能用的**会把紫色的部分拿掉。
   - 点哪里都能直接改，按回车加一条，点 × 删一条。写满一页时，次要的先让位，所以一直是一页。
   - 可以存成 PDF 或 Word。
2. **想改什么？** 用自己的话说（"突出支付""短一点""投正职的版本""加一个项目""把 150 改成 180"），或者点按钮。每一步都能撤销。把成绩单或旧简历整页贴进去，名字、联系方式、时间、课程会自动填好。这些话由固定规则来读，没看懂会直接告诉你。
3. **要准备什么，怎么准备**：每一处紫色对应一件事，写明步骤、去哪免费学、做完手上有什么、面试会问什么，以及几月能做完。点一下有多少时间（从每周两小时到每天三小时），日期和接下来四周做什么就跟着变；做完一件勾一件。点"准备好了"，那几行就变黑。
4. **录取后**：几月投实习、投哪几种，银行每年固定招的实习和哪一批接得上你的入学时间，今天开着的实习，怎么从实习留下来，用哪种准证。
5. **读一年还是一年半**：两种安排并排对比，怎么在两家公司实习，学生准证允许做什么，还有一封写好的、问 SMU 的邮件。
6. **申请材料**：中介（或你自己）交之前要核对什么，SMU 招生处 2026 年 12 月给的清单，以及照简历写好的两篇个人陈述和两封推荐信样稿。

金融科技方向的简历只放三个项目，每个都做深：反洗钱监控、自动对账程序、信用卡逾期模型。练习用的文件在 [learn/](#练习文件learn)。

网页不编经历。公司出的网上模拟就写"模拟"，不写成实习。

你写的内容只存在自己的浏览器里。全部由网页里的固定规则写成，不调用任何 AI 服务，也不花钱。链接的 `#` 后面可以带几个设置，浏览器不会把它们发给服务器：`prep.html#own=site` 把这个网站列为你的项目，`&log=<链接>` 加上你的上班记录表，`&course=<链接>` 加上你自己的上课网页（只收 Claude、Google、微软、Notion、iCloud 的链接），`&pace=17` 是每周几小时（2.5、7 或 17），`&done=aml:2027-01-31` 表示某一样学会了。文字在 `src/prep/` 里：简历在 `cv.js`，要做的事在 `plan.js`，陈述和推荐信在 `gen.js`。

**test.html** 是 SMU 入学考试的限时练习，题型和规则照 SMU 官方考生指南：数字推理（6 分钟 18 句）、文字推理（6 分钟 18 句）、归纳逻辑推理（12 分钟 12 题），答对 +1、答错 −0.5、不答 0，有考试模式和边做边看答案的练习模式。数字题和图形题每次重新生成（有检查：凡是还能用别的规律解释的图形题都不要），文字题是为这个网站写的三个公司案例。没有用任何付费课程或真题。

## 练习文件（learn/）

三个项目，每个有一份起步笔记本，在 Google Colab 里打开，用浏览器就行，免费。笔记本会读进数据、讲清楚每一列、告诉你做到哪了，里面没有答案。

| 项目 | 里面有什么 |
|---|---|
| **1. 反洗钱监控**<br>[`aml-monitoring.ipynb`](learn/aml-monitoring.ipynb) · [在 Colab 里打开](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/aml-monitoring.ipynb) | 950 万笔人造付款（SAML-D，由笔记本从 Kaggle 下载），千分之一是洗钱。用 SQL 写规则、做一个模型、每天同样 100 个警报比谁抓得多、再查二十个个案 |
| **2. 三边对账**<br>[`three-way-reconciliation.ipynb`](learn/three-way-reconciliation.ipynb) · [在 Colab 里打开](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/three-way-reconciliation.ipynb) | 一家店的五万笔订单、支付平台的 51,051 行明细、一份银行流水、一页合同（[`three-way/`](learn/three-way)）：找出每一笔差错和原因。`check()` 只说你找到几个，不说是哪几个 |
| **3. 信用卡逾期模型**<br>[`credit-card-default.ipynb`](learn/credit-card-default.ipynb) · [在 Colab 里打开](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/credit-card-default.ipynb) | 3 万个真实、匿名的信用卡客户（UCI）：打分卡、两个对手模型、检验、选那条线、模型说明书 |

热身用：[`practice-bank/`](learn/practice-bank)（一家不存在的银行，387 个客户、11,012 笔付款，练 SQL）和 [`reconciliation-practice.xlsx`](learn/reconciliation-practice.xlsx)（240 笔付款对 241 行银行流水，14 个差别，练 Excel）。另有一份测试买卖想法的：[`quant-first-steps.ipynb`](learn/quant-first-steps.ipynb)（[在 Colab 里打开](https://colab.research.google.com/github/Felan858/sg-job-report/blob/main/learn/quant-first-steps.ipynb)）。

`three-way/`、`practice-bank/` 和那份 Excel 里的人、公司和付款都是编的。SAML-D 出自 Oztas 等人（2023）的 *Enhancing Anti-Money Laundering: Development of a Synthetic Transaction Monitoring Dataset*，没有放进这个仓库。信用卡数据出自 Yeh, I. (2009), *Default of Credit Card Clients*, UCI Machine Learning Repository, CC BY 4.0。

## 数据怎么更新

| 内容 | 来源 | 更新方式 |
|---|---|---|
| 职位、技能、只招本地人、语言、证书，以及每家公司的行业代码、人数、网址 | MyCareersFuture 公开接口（`lib/mcf.mjs`、`scripts/refresh.mjs`） | GitHub Actions 每天一次，也可以从网页上随时启动（`.github/workflows/refresh.yml`） |
| 21 家支付、交易公司官网的职位，以及要求几年经验、谁能投、语言 | 各公司公开的招聘数据（`lib/boards.mjs`、`lib/adtext.mjs`）→ `data/other.json` | 同一个任务，每天；**刷新数据**会补上新职位 |
| 汇率（约 160 种货币） | open.er-api.com | 同一个任务，每天 |
| MITB 的学费和申请时间、MOM 名校名单、ICA 院校名单、行业分类 | SMU、MOM、ICA（`tools/`）→ `data/static.json` | 2026 年 12 月的快照；改 `tools/programmes.py` 或 `tools/toptier.py` 后运行 `python3 tools/build_static.py`。表里还留着别的项目，网页只用 MITB |
| 签证薪资门槛 | MOM 2027 年 1 月起的规定（写在 `src/app.js`） | 政策变了再改 |
| 重复广告和反复重发的广告 | 用同一份 MyCareersFuture 数据算出（`lib/dedupe.mjs`） | 每次扫描；网页对**刷新数据**拿到的新职位用同样的规则 |
| 每个 MITB 方向的职位常要哪些技能、按技能认出来的广告、每个方向每天的数字、新手职位要什么（决定简历上技能的先后） | 用当天的广告从头训练（`lib/learn.mjs`、`lib/skills.mjs`）→ `data/learn.json` | 每次扫描；比例变得慢，每天只算进五分之一 |
| 这些公司的实习，写明多久、多少钱 | MyCareersFuture 和上面那些公司官网（`scripts/refresh.mjs`、`lib/firms.mjs`）→ `data/interns.json` | 每次扫描 |
| 银行每年固定招的实习：时间、多久、准证 | 银行自己的网页，和引用它们的指南（`lib/banks.mjs`，每一行都有出处链接） | 手动，上次是 2026 年 12 月 29 日 |
| MITB 12 个月和 16 个月的安排 | SMU 的网页（`src/prep/prepare.js`） | 手动，上次是 2026 年 12 月 27 日 |
| MITB 的申请期和材料要求 | 它的官网（`scripts/watch.mjs`）→ `data/watch.json` | 每周一次，在同一个每日任务里 |

**职位数据怎么去噪。** 统计之前，除了去掉销售岗（见"计算方法和局限"），还去掉两类噪音：

- **重复广告**：同一个职位贴了不止一次。符合下面任一条就算重复：
  - 职位描述正文和职位名称都和另一条一样；
  - 同一家具名公司、同一个职位名称，薪资范围有重叠；
  - 同一个发布账号把同样的正文贴了 3 次或以上（中介模板）。

  只保留最新的一条。
- **反复重发的广告**：重发次数远多于几乎所有广告（至少 3 次，并且排在最多的 5%），或者首次发布已经很久（至少 120 天，并且排在最老的 5%）又重发过至少 2 次。这类往往是挂着做样子或收简历的广告。

这些界线每天按当天的数据重新算（第 95 百分位），市场变了界线也跟着变，不用人去调。规则是固定代码，不调用任何 AI 服务，也不花钱。网页的状态栏会显示去掉了多少条。

**每周核对官网。** 每周一次，每日任务会读 SMU 官网的 MITB 页面，取出"How to Apply"部分，读出申请期，并记下这段文字的指纹。两个网页就用这些申请期，代替内置的日期。文字有变化时，简历页会显示变化日期和官网新的原文，方便你一并核对材料。想马上核对，可以在 Actions → `refresh-data` → `Run workflow` 勾选 "Check the official programme page now"。

职位数据不提交到仓库：每次运行先读线上网站的上一批数据，更新后再发布网站，所以仓库不会越来越大。任务每周会提交一个一行的 `.github/heartbeat` 文件，因为 GitHub 会暂停 60 天没有提交的仓库里的定时任务。

**马上更新**：在网页上点**刷新数据**。它会通过 Vercel 上的一个小函数（`api/live.js`，地址 `sg-job-report.vercel.app`）读取上次每日扫描之后 MyCareersFuture 的新职位，再重新读一遍各公司官网，然后重画报告，一般半分钟内完成。这样拿到的新职位会保存在这个浏览器里，直到下一次每日扫描。每日扫描也可以在 Actions → `refresh-data` → `Run workflow` 手动跑（想完整重扫就勾 "Force a full scan"）。

为什么要这个函数：GitHub Pages 是纯静态网站，浏览器不能直接读 MyCareersFuture（它的接口只回应自己的网站），所以网页去问 Vercel 上的函数，由它用和每日扫描相同的代码（`lib/mcf.mjs`）抓取和解析。每次推送代码，Vercel 会自动重新部署。

## 其他招聘平台

**去哪投，和数字从哪来，是分开的。**

- **MyCareersFuture**（政府网站）：名单大部分从这里来。公司给外国人办 EP 或 S Pass 之前，必须先在上面登满 14 天广告，招新加坡大学的外国毕业生也一样（10 人以下公司、月薪 22,500 新元以上等可豁免），所以收外国人的银行和中小公司在上面都看得到。那边的"申请"按钮只有公民和 PR 能用。其他人点每一行的链接，去公司官网、LinkedIn、JobStreet 找同一个岗位；广告里写了邮箱的会标出来。
- **收哪些公司**（`lib/firms.mjs`）：看每条广告附带的官方行业代码（SSIC）：银行（64120、64130），支付和汇款（66195、64993），证券、基金、信托（66 开头的其余、643），公司秘书和会计服务（692）。没有代码、或者代码写的是"控股公司"的，看名字。保险、放贷、职业中介不列。
- **支付和交易公司**：有公开招聘数据的直接读，一共 21 家，例如 Wise、Nium、YouTrip、StraitsX、空中云汇、Thunes，用的是它们招聘系统公开发布的职位数据（Greenhouse、Lever、Ashby、SmartRecruiters、Workable，名单在 `lib/boards.mjs`）。`lib/adtext.mjs` 会读每条广告的正文，认出要求几年经验、是不是只招公民/PR、不办准证、可以办准证、要什么语言。挂了一年多的广告排在最后、不算进数字，因为常常只是长期收简历。写得不清楚的可能认不出来，投之前自己看一眼广告。
- **银行的实习**：多数不登政府网站，因为实习不用先登广告。网页给一个链接，直接打开 JobStreet 上银行、金融业的全部实习，还有 LinkedIn 上对应的搜索。
- **银行自己的招聘网站**：程序不去读，网页给直达链接（`lib/banks.mjs`、`lib/employers.mjs`）。
- **LinkedIn、JobStreet、Indeed、Glassdoor**：没有公开的职位数据接口，条款禁止程序抓取，也会拦截，所以网站直接打开它们的搜索结果，不复制内容。它们的职位不都在政府网站上：2026 年 12 月 26 日在 JobStreet 抽查 120 个数据、风控、商业分析、AI、网络安全职位，约四成多在政府网站上有同一条广告。
- **Adzuna**（有官方接口的招聘搜索网站）：有免费密钥就能加上，把 `ADZUNA_APP_ID` 和 `ADZUNA_APP_KEY` 加到 GitHub Actions 的 secrets 和 Vercel 的环境变量里。

每个雇主下面有 Glassdoor、JobStreet、Indeed 的公司评价链接。

**MITB 五个方向**（`lib/tracks.mjs`）：按职位名称把职位分到数据、金融科技、数字化转型、人工智能、网络安全；名称上看不出方向的，由每天的学习步骤补上（见下）。推荐顺序先看留新加坡的机会：今天你真能拿到的职位多一倍，加一分半（用最近一周的平均），编程差一级，机会只按不到一半算；再看你的本科专业、现在的工作、你选的目标、你标的"合适／不合适"，最后是 SMU 官方的就业率和年薪。核心课来自 SMU 官网，就业率和起薪来自 SMU 的 MITB 就业报告（2024 届；起薪那一页写的是 2023 届）。技能部分列出每个方向的广告要什么，分成你已经会的、课上会教的、要自己补的。

### 网站自己会学什么

都是 GitHub Actions 和浏览器里的普通代码，不用 AI 服务，不花钱。

1. **从当天的广告学**（`lib/learn.mjs`，由 `scripts/refresh.mjs` 运行）：每个 MITB 方向每天用当天全部广告从头训练一个小模型（逻辑回归）。训练时把职位名称藏起来，只看雇主勾的技能标签（政府网站），或从广告正文认出来的技能（公司官网，`lib/skills.mjs`）。模型学会这个方向的职位通常要什么，再去找名称上看不出来、但要求一样的职位。用之前先拿没见过的广告考试：指出来的广告里，已知属于这个方向的不到 70%，当天就不用。这样认出来的职位会标"按技能认出来的"。
2. **从前几天学**：每个方向每天的数字（广告数、官网职位数、中位月薪、机会数）存在 `data/learn.json`，网页显示涨跌，推荐顺序用最近一周的平均。
3. **从你学**（在网页里）：标"合适""不合适"，或者点开过哪些职位，名称里的词、公司、技能、方向都会得到权重（平滑的朴素贝叶斯），清单和方向的推荐顺序跟着变。这部分只存在你的浏览器里。

每次更新上线前先自检（`scripts/selfcheck.mjs`）：用当天的数据在 Chrome 里打开做好的网站，假扮六个不同的人，电脑屏幕和手机屏幕都试；每个方向和公司种类的按钮都点一遍，银行实习那张表必须在，再打开模拟考。简历页会要求改短、再撤销，每个版本都打印一次看是不是一页，检查"今天就能用的"里没有还没做到的事，并把下面每一部分都打开。页面空白、程序出错、点了没变化、数字缺了，就停下来，线上继续用上一版。如果清单里混进了违反网站自己规则的职位（销售、科技大厂和四大、只招本地人、没编程背景却出现写软件的职位），或者推荐的方向机会反而最少，会在运行记录里写成警告。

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

- 保留的职位：Fresh/entry level、Junior Executive、Executive、Professional 级别，月薪上限至少 3,600 新元（2027 年起 S Pass 的最低门槛），经验要求不超过 3 年。银行、金融、风险类的广告，标成 Senior Executive、Manager、Non-executive 的也读，只收要 3 年以内经验、而且雇主是网站收的这几类。工资范围拉得特别宽的，一般是拿提成，去掉；银行除外，它们写的是整个职级的工资带。兼职和佣金制代理岗位去掉；实习另有名单。
- 去掉的销售岗位（`lib/sales.mjs`，抓数据、实时刷新和网页共用）：卖理财、投资、保险产品的岗位（包括银行的理财经理、个人银行客户经理），房贷和房产销售，以及靠佣金或"活动推广"批量招人的直销岗位。按职位名称、职位描述（抓取时标记）和公司判断：一家公司 4 个以上广告，40% 以上是这类岗位，或 60% 以上是这类岗位加上"入门级、包培训"的销售/市场广告，或（8 个以上广告时）75% 以上是销售/市场、90% 以上不要经验，就当作直销公司，它的其他广告也去掉（招聘中介只去掉销售类的）。客户经理、客户顾问、客户覆盖、业务拓展、大客户经理、经纪、销售交易，以及广告里写明按提成或业绩拿钱的，也一并去掉。保险公司的运营、理赔、核保只留在行情里。
- 谁能投从职位描述里读：只招公民/PR（包括加上 LTVP 的名单）、公民/PR 优先、接受 LTVP/LOC、不担保签证。政府部门、法定机构和市镇理事会按只招公民算（A*STAR、公立医院、大学和理工学院不算）。中介替政府部门招的（标题里写 GOV、government agency、ministry、statutory board 等）也这样算。职位名称是总监、副总裁、部门主管、集团产品经理、总经理这类的，按 7 年以上经验算；副总监、助理副总裁按 4 年以上算，不管广告里的最低年限写多少。
- "稳投"：经验要求不超过你的、学历满足、月薪中点不低于你那时年龄的 S Pass 门槛（LTVP 和公民/PR 不看工资）、对你开放。要专门学历或执照的岗位（按职位名称认）只算给有对应背景的人：程序员、工程师、运维、网络安全、技术支持、测试、数据科学这类技术岗，要理工科或计算机本科，或读计算机、数据科学、人工智能、网络安全、分析、信息系统、工程这类技术硕士；其中专门写软件的（软件工程师、前后端、手机开发、DevOps）要理工科或计算机本科，或读会系统教编程的硕士（计算机、软件、AI、网络安全这类），MITB、商业分析、数据科学、信息系统不算；量化研究、量化交易、量化建模这类要理工科或计算机本科，或读量化金融、金融工程、数学、统计、计算机、AI 这类硕士；实验室、质检、技术员要理工医背景；护士、药剂师、治疗师、医生要医科学位；幼儿园老师要教育或幼教背景；社工要社工专业；心理咨询师、心理学家要心理学或咨询类学历；律师要法律学位。商业分析、数据分析、项目、产品、销售、行政、补习老师这类不限背景。"可以试"：经验差一年以内，或要求一门你没填的语言。按关键词识别的标签可能有误，点开职位确认。
- 职位分类是"银行与金融"或"保险"、或雇主像金融机构的，按金融业（更高的签证门槛）算。
- MITB 的学费和要求是 2026 年 12 月从 SMU 官网抄下来的，申请前以官网为准。
- "真实机会"：今天 MyCareersFuture 上一个方向的广告，一步一步筛：对你开放（需要准证的：不是只招公民/PR、不是政府机构、没写不担保签证；LTVP：只去掉政府机构，写"只招公民/PR"的算半个；公民/PR 一条都不去掉）、工资够你的准证（读完硕士按 S$4,000 能办 EP；只够 S Pass 的算半个；LTVP 和公民/PR 不看工资）、学历背景经验够得着；再打折：本科不对口、只靠硕士够得上的技术岗算半个；"公民/PR 优先"的，需要准证的算半个、LTVP 算 3/4 个；要你不会的语言的算半个；投的人多的打折（每月约 30 人投的算半个）。这是按今天的招聘广告估的，不是被录用的概率。
- 录取把握：成绩先换成国内百分制均分（如 WAM 70 ≈ 82、GPA 3.5/4 ≈ 85、二等一 ≈ 82），加上学校档次分（`tools/tiers.py`），再和 MITB 的录取线比。录取线按 13 个公开的录取案例校准，让八成录取者落在"有机会"以上（`tools/bars.py`）。这是估算，经验、文书、面试和当年申请人数都会影响结果。
- 资金计算不含奖学金、贷款和汇率变化。
