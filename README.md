# Singapore job and master's planner

**English** · [中文](#中文说明)

A standalone website: you enter your background, skills, languages, target roles and money, and the page matches you against live jobs on MyCareersFuture, Singapore's work pass rules and full-time master's programmes at the six public universities. It shows the page in English or Chinese (button at the top right).

- Site: `https://felan858.github.io/sg-job-report/`, published by GitHub Pages
- Job data: a GitHub Actions job re-reads MyCareersFuture once a day and publishes the site with the new data; it can also be run on demand from the page (see below).
- It does not use Claude and costs no Claude usage. To add features later, ask Claude to change this repository.

## What the report covers

1. **Summary**: how many jobs you can apply for now (strong match / worth a try), how many after the master's you plan with, and when your money is enough.
2. **Directions and jobs**: every job title you type or industry you tick becomes a direction, with job counts, median pay, "Singaporeans only" and agency shares, common employers and a job list with links.
3. **What employers ask for**: the skill tags, certificates and languages in those jobs, marked as yours or to learn, and a short list of what to learn first.
4. **Work pass**: S Pass and EP salaries for your age now and at graduation, COMPASS degree points (your school is checked against MOM's 2027 top-tier list), and the one-year job-search pass (LTVP). By default the site follows the experience of people who have worked in Singapore: a graduate of one of the six public universities who finds a job paying S$4,000 or more within a year of graduating usually gets an EP. MOM's published EP minimum (S$6,000 from January 2027) is shown in the notes.
5. **Master's programmes**: about 290 full-time programmes at NUS, NTU, SMU, SUTD, SIT and SUSS, plus five optional ones at ESSEC, INSEAD and SP Jain (off unless ticked). Each gets an admission chance from your grades and school tier (Likely / Good chance / Reach / Very hard). Programmes you can realistically get into come first, ranked by employability in Singapore: how many of today's jobs in the programme's fields you could apply for after it, their median pay and how well it fits your directions. Reaches, and programmes blocked by tests, work experience or background, are folded at the end.
6. **Money and timeline**: savings over time in your currency, what-ifs, and a timeline from starting work to graduating.

Everything you type is stored only in your browser (localStorage). "Copy a link with my answers" creates a link that carries your answers to another device.

## Free-text inputs

- **Field of study**: type it in your own words, no list to pick from (English or Chinese, e.g. "Finance", "Information Technology and Business", "金融 + 计算机"). The page reads every broad field the name mentions (a double or mixed major counts as each), only to check master's programmes' background requirements, and shows how it read it.
- **School**: type any name (English or Chinese, including short names such as 北大 or 西财). It is matched against MOM's list of institutions awarded 20 COMPASS points (Group A all faculties, Group B listed faculties only) and given a tier for admission chances: China's C9, 985, 211 and Double First-Class lists, about 340 universities elsewhere in four bands, and Singapore private institutions. Unlisted mainland universities count as ordinary (双非); a Singapore campus, partner college or overseas branch counts one tier below the university itself. Both results can be overridden.
- **Grades**: type them as you know them: an average mark (85), a GPA (3.6/4, 4.2 on a 5-point scale), WAM/CWA, CGPA out of 10, a UK class (2:1) or a Philippine grade. The scale is worked out from the number and the school's country, and can be changed.
- **Skills, certificates and languages**: type anything and press Enter. Skills are matched against the employers' skill tags; certificates (CFA, ACCA, PMP, AWS…) and languages against what job descriptions ask for.
- **Directions**: type job titles (Chinese is translated for the search, e.g. 护士 → nurse) and/or tick any of MyCareersFuture's 43 industry categories.

## How the data is updated

| Data | Source | How it updates |
|---|---|---|
| Jobs, skills, "Singaporeans only", languages, certificates | MyCareersFuture public API (`lib/mcf.mjs`, `scripts/refresh.mjs`) | GitHub Actions once a day, and on demand from the page (`.github/workflows/refresh.yml`) |
| Exchange rates (about 160 currencies) | open.er-api.com | Same job, daily |
| Master's programmes, MOM top-tier list, ICA list, categories | University sites, MOM, ICA (`tools/`) → `data/static.json` | Fixed snapshot (Dec 2026); rebuild with `python3 tools/build_static.py` after editing `tools/programmes.py` or `tools/toptier.py` |
| Work pass salaries | MOM rules from 1 Jan 2027 (in `index.html`) | Change when the policy changes |

The job data is not committed to the repository: each run reads the previous data from the live site, updates it and publishes the site again, so the repository stays small. Once a week the job commits a one-line `.github/heartbeat` file, because GitHub pauses scheduled workflows in repositories with no commits for 60 days.

**Update now**: press **Refresh data** on the page. It reads the newest MyCareersFuture postings (since the last daily scan) through a small function on Vercel (`api/live.js`, project `sg-job-report.vercel.app`), re-reads the employers' career sites, and redraws the report, usually within half a minute. New postings found this way are kept in that browser until the next daily scan. The daily scan can also be run from Actions → `refresh-data` → `Run workflow` (tick "Force a full scan" for a complete re-read).

Why the function: a static GitHub Pages site cannot read MyCareersFuture from the browser (its API only answers its own website), so the page asks the Vercel function, which fetches and parses the listings with the same code as the daily scan (`lib/mcf.mjs`). Vercel deploys it from this repository on every push.

## Other job sites

Job counts come only from MyCareersFuture. MOM requires employers to advertise a job there for at least 14 days before applying for an Employment Pass or S Pass (exemptions include firms with fewer than 10 employees and pay of S$22,500 a month or more), so it holds almost every job that can hire a foreigner on a pass. LinkedIn, JobStreet, Indeed and Glassdoor offer no public job feed, their terms forbid automatic collection and they block server traffic, so the site does not scrape them. The report adds jobs from about 50 employers' own career sites, read from the public job-board feeds their recruiting systems publish (Greenhouse, Lever, Ashby, SmartRecruiters; list in `lib/boards.mjs`), and, once a free key is set, Adzuna (a job search engine with an official API): add `ADZUNA_APP_ID` and `ADZUNA_APP_KEY` as GitHub Actions secrets and as Vercel environment variables. Every direction in the report also links to the same search on LinkedIn, JobStreet, Indeed, Glassdoor, eFinancialCareers (finance directions), Google's job search (which gathers many sites) and the full MyCareersFuture search, and every employer links to its reviews on Glassdoor, JobStreet and Indeed.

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
- "Strong match": experience within yours, education met, pay midpoint at least your S Pass minimum at that age, and not "Singaporeans/PR only". "Worth a try": up to a year short of experience, or a language you didn't list. Keyword-based labels can be wrong; open the ad to check.
- A job counts as financial services (higher pass salaries) when its category is Banking and Finance or Insurance, or the employer looks like a financial firm.
- Programme fees and requirements were copied from each programme's page in December 2026. Where a page didn't publish something, the site says so; confirm on the programme page before applying. Fees for the optional ESSEC, INSEAD and SP Jain programmes come from third-party listings.
- Admission chances: grades are converted to a Chinese 100-point average (e.g. WAM 70 ≈ 82, GPA 3.5/4 ≈ 85, 2:1 ≈ 82) and the school tier is added (C9 +8, 985 +6, 211 +4, Double First-Class +3, other Chinese universities 0; elsewhere about world top 100 +7, 100–350 +4, 350–800 +1, others −1; Singapore private institutions −2). The result is compared with each programme's bar, the usual average of admitted students from ordinary Chinese universities, estimated from published admission cases and each programme's minimum (`tools/bars.py`, `tools/tiers.py`). It is an estimate: internships, essays, interviews and each year's applicant pool also matter.
- Money: no scholarships, loans or exchange-rate changes.

---

<a id="中文说明"></a>

# 新加坡求职和读研规划

[English](#singapore-job-and-masters-planner) · **中文**

一个独立的网站：填写你的背景、技能、语言、想做的岗位和资金情况，网页会对照 MyCareersFuture 上的在招职位、新加坡工作准证规则，以及六所公立大学的全日制硕士项目，现场算出你的个人报告。页面可以切换英文和中文（右上角按钮）。

- 网址：`https://felan858.github.io/sg-job-report/`，GitHub Pages 托管
- 职位数据：GitHub Actions 每天完整读取一次 MyCareersFuture，再把带新数据的网站发布出去；也可以从网页上随时启动（见下文）。
- 不依赖 Claude，也不消耗 Claude 的额度。以后想加功能，让 Claude 改这个仓库就行。

## 报告里有什么

1. **结论**：现在能投多少职位（稳投／可以试）、读完计划的硕士后能投多少、钱什么时候够。
2. **方向和职位**：你输入的每个岗位、勾选的每个行业都是一个方向，显示职位数、中位月薪、只招本地人和中介代招的比例、常见雇主，以及可以点开投递的职位清单。
3. **要掌握什么**：这些职位要求的技能标签、证书和语言，标出你已具备的和要补的，并列出最该先补的几项。
4. **签证可行性**：你现在和毕业时年龄对应的 S Pass、EP 门槛，COMPASS 学历分（自动对照 MOM 2027 年名校名单），以及毕业后一年的找工作准证（LTVP）。网站默认按在新加坡工作过的人的经验：六所公立大学毕业一年内找到月薪 S$4,000 以上的工作，一般能办 EP。MOM 官网写的 EP 最低月薪（2027 年 1 月起 S$6,000）放在数据来源里。
5. **硕士项目**：NUS、NTU、SMU、SUTD、SIT、SUSS 约 290 个全日制项目，另有 ESSEC、INSEAD、SP Jain 的 5 个项目可选（默认不选）。每个项目按你的成绩和学校档次估录取把握（稳／有机会／冲刺／很难）。现实能录的排在前面，按在新加坡好不好就业排序：读完后这个项目对口的职位里你能投多少个、这些职位的月薪中位数、和你方向的对口程度。冲刺的、以及被考试、工作经验、专业背景卡住的项目折叠在最后。
6. **钱和时间线**：用你的货币算存款曲线、"多赚一点/少花一点会提前多少"，以及从开始工作到毕业的时间线。

你填的内容只存在你自己的浏览器里（localStorage）。"复制带我信息的链接"可以把你的情况带到另一台设备上。

## 可以自由填写的地方

- **专业**：直接用自己的话输入，不用从列表里选（中英文都行，比如 Finance、Information Technology and Business、金融 + 计算机）。网页会识别名称里提到的每个大类（双专业、交叉专业算两类），只用来对照硕士项目的专业背景要求，并会显示识别结果。
- **学校**：中英文校名都可以，也认常见简称（如北大、西财）。自动对照 MOM 的 COMPASS 20 分名单（A 组所有专业，B 组只限列出的专业），并判断学校档次用来估录取：国内按 C9、985、211、双一流名单，海外约 340 所大学分四档，另有新加坡私立院校。名单外的国内大学按双非算；在新加坡校区、合作院校或海外分校读的，比本校低一档。两项结果都可以手动改。
- **成绩**：按你知道的写：均分（85）、GPA（3.6/4，或 5 分制 4.2）、WAM/CWA、10 分制 CGPA、英式等级（二等一）或菲律宾分制都行。计分方式按数字和学校所在国家自动判断，也可以手动改。
- **技能、证书和语言**：随便输入后按回车。技能对照雇主勾选的技能标签；证书（CFA、ACCA、PMP、AWS 等）和语言对照职位描述里的要求。
- **方向**：输入岗位名称（中文会自动翻成英文去搜，比如"护士"→ nurse），也可以勾选 MyCareersFuture 的 43 个行业分类。

## 数据怎么更新

| 内容 | 来源 | 更新方式 |
|---|---|---|
| 职位、技能、只招本地人、语言、证书 | MyCareersFuture 公开接口（`lib/mcf.mjs`、`scripts/refresh.mjs`） | GitHub Actions 每天一次，也可以从网页上随时启动（`.github/workflows/refresh.yml`） |
| 汇率（约 160 种货币） | open.er-api.com | 同一个任务，每天 |
| 硕士项目、MOM 名校名单、ICA 院校名单、行业分类 | 各大学官网、MOM、ICA（`tools/`）→ `data/static.json` | 2026 年 12 月的快照；改 `tools/programmes.py` 或 `tools/toptier.py` 后运行 `python3 tools/build_static.py` |
| 签证薪资门槛 | MOM 2027 年 1 月起的规定（写在 `index.html`） | 政策变了再改 |

职位数据不提交到仓库：每次运行先读线上网站的上一批数据，更新后再发布网站，所以仓库不会越来越大。任务每周会提交一个一行的 `.github/heartbeat` 文件，因为 GitHub 会暂停 60 天没有提交的仓库里的定时任务。

**马上更新**：在网页上点**刷新数据**。它会通过 Vercel 上的一个小函数（`api/live.js`，地址 `sg-job-report.vercel.app`）读取上次每日扫描之后 MyCareersFuture 的新职位，再重新读一遍各公司官网，然后重画报告，一般半分钟内完成。这样拿到的新职位会保存在这个浏览器里，直到下一次每日扫描。每日扫描也可以在 Actions → `refresh-data` → `Run workflow` 手动跑（想完整重扫就勾 "Force a full scan"）。

为什么要这个函数：GitHub Pages 是纯静态网站，浏览器不能直接读 MyCareersFuture（它的接口只回应自己的网站），所以网页去问 Vercel 上的函数，由它用和每日扫描相同的代码（`lib/mcf.mjs`）抓取和解析。每次推送代码，Vercel 会自动重新部署。

## 其他招聘平台

职位数只来自 MyCareersFuture。MOM 规定雇主申请 EP 或 S Pass 前，必须先在上面登广告满 14 天（10 人以下公司、月薪 22,500 新元以上等可豁免），所以能给外国人办准证的职位几乎都在上面。LinkedIn、JobStreet、Indeed、Glassdoor 没有公开的职位数据接口，条款禁止自动抓取，也会拦截服务器访问，所以网站不去抓它们。报告另外收录约 50 家公司官网的职位，读的是它们招聘系统公开发布的职位数据（Greenhouse、Lever、Ashby、SmartRecruiters，名单在 `lib/boards.mjs`）；有了免费密钥后还会加上 Adzuna（有官方接口的招聘搜索网站）：把 `ADZUNA_APP_ID` 和 `ADZUNA_APP_KEY` 加到 GitHub Actions 的 secrets 和 Vercel 的环境变量里。报告里每个方向下面也都有链接，直接打开 LinkedIn、JobStreet、Indeed、Glassdoor、eFinancialCareers（金融方向）、Google 职位搜索（汇总各网站）和 MyCareersFuture 全部级别的同一搜索；每个雇主下面有 Glassdoor、JobStreet、Indeed 的公司评价链接。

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
- "稳投"：经验要求不超过你的、学历满足、月薪中点不低于你那时年龄的 S Pass 门槛、没写只招公民/PR。"可以试"：经验差一年以内，或要求一门你没填的语言。按关键词识别的标签可能有误，点开职位确认。
- 职位分类是"银行与金融"或"保险"、或雇主像金融机构的，按金融业（更高的签证门槛）算。
- 硕士项目的学费和要求是 2026 年 12 月从各项目官网抄下来的。官网没写的会标出来；申请前以项目官网为准。ESSEC、INSEAD、SP Jain 的学费来自第三方网站。
- 录取把握：成绩先换成国内百分制均分（如 WAM 70 ≈ 82、GPA 3.5/4 ≈ 85、二等一 ≈ 82），再加学校档次分（C9 +8、985 +6、211 +4、双一流 +3、双非 0；海外世界前 100 左右 +7、100–350 +4、350–800 +1、其他 −1；新加坡私立院校 −2），和每个项目的录取线比。录取线是双非学生被录取时的一般均分，按公开的录取案例和项目最低要求估（`tools/bars.py`、`tools/tiers.py`）。这是估算，实习、文书、面试和当年申请人数都会影响结果。
- 资金计算不含奖学金、贷款和汇率变化。
