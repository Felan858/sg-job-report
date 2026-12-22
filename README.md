# 新加坡求职和读研匹配报告

一个独立的静态网站：填写你的学历、雅思、工作经验、存款和收入，网页按新加坡在招职位、签证门槛和 SMU 硕士就业数据，现场算出你的个人报告。

- 网页：GitHub Pages 托管，地址 `https://felan858.github.io/sg-job-report/`
- 数据：GitHub Actions 每 6 小时运行一次抓取程序，从 MyCareersFuture（新加坡政府招聘网）拉最新职位，写进 `data/`，网页自动读最新一批。
- 不依赖 Claude，也不消耗 Claude 的额度。以后想加功能，再让 Claude 改这个仓库就行。

## 报告里有什么

1. **结论**：现在能稳投／可以试的职位数，读完推荐的 SMU 项目后能投多少，钱什么时候够。
2. **适合你的方向和可投职位**：8 个方向的市场规模、你能投的数量、中位月薪、只招本地人和中介代招的比例、常见雇主，以及可点开投递的职位清单。
3. **要掌握什么**：从职位描述里提取的工具、证书、专业知识、软技能出现比例，标出你已具备和要补的，排出最该补的几项。
4. **签证可行性**：你现在和毕业时的 S Pass、EP 门槛（按年龄），COMPASS 学历分，能投职位里薪资够 EP 的比例，能不能拿 LTVP。
5. **SMU 硕士项目推荐**：学费、总花费、就业率、估算留新比例、对口职位数、雅思/入学考试/工作经验/资金是否满足。
6. **钱和时间线**：存钱曲线、钱够的最早入学时间、"多赚一点/少花一点会提前多少"，以及从去香港到毕业找工作的时间线。

你填的内容只存在你自己浏览器里（localStorage），不会上传。

## 数据怎么更新

| 内容 | 来源 | 更新方式 |
|---|---|---|
| MyCareersFuture 职位、市场规模、职位描述里的技能 | `scripts/refresh.mjs` 调用 MyCareersFuture 公开接口 | GitHub Actions 每 6 小时自动运行（`.github/workflows/refresh.yml`） |
| JobStreet、LinkedIn 职位 | 2026-12-21 快照（`data/static.json`） | 固定；60 天前发布的自动不显示 |
| SMU 项目、学费、就业数据 | SMU 官网和就业统计（`data/static.json`） | 固定，需要时手动改 |
| 签证门槛 | MOM 2027 年起的标准（写在 `index.html`） | 固定，政策变了再改 |

**想马上更新**：打开仓库的 Actions → `refresh-data` → `Run workflow`，约 3–5 分钟后网页点"刷新数据"就是最新的。

网页上的"刷新数据"按钮会重新读取最新的数据文件。如果想点按钮就现场抓取，见下面"可选：实时刷新"。

## 第一次部署

1. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，Branch 选 `main`、目录 `/ (root)`，保存。
2. 仓库 Settings → Actions → General → Workflow permissions 选 `Read and write permissions`（让抓取程序能提交数据）。
3. Actions 页面手动运行一次 `refresh-data`，确认是绿色的。

注意：公开仓库 60 天没有任何提交，GitHub 会暂停定时任务；抓取程序每次有新数据都会提交，正常不会触发。如果被暂停，在 Actions 页面点一下启用即可。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
node scripts/refresh.mjs   # 本地手动抓一次（需要 Node 20）
```

## 可选：实时刷新

浏览器不能直接调用 MyCareersFuture 的接口（它只允许自己的网站调用），所以要一个转发服务。`worker/proxy.js` 是一个 Cloudflare Worker（免费套餐够用）：

1. Cloudflare 后台 → Workers & Pages → Create → Hello World → 把 `worker/proxy.js` 的内容粘进去 → Deploy。
2. 把 `index.html` 里 `CONFIG.liveApi` 改成 `https://你的worker地址/v2`。

之后网页的"刷新数据"会现场抓一遍（约 2–3 分钟，页面显示进度），结果存在你浏览器里。

## 改默认值

`index.html` 里的 `DEF` 是表单默认值（出生年月、雅思、收入、开销等），`GR` 是 8 个方向，`KWL`/`TIP` 是技能名称和学习建议。抓取规则（搜哪些关键词、去掉哪些职位、从职位描述里识别哪些技能）在 `lib/mcf.mjs`，网页的实时刷新和 GitHub Actions 共用这一份。

## 计算方法和局限

- "稳投"＝经验要求不超过你的相关经验，月薪区间中点不低于你那时年龄的 S Pass 门槛；"可以试"＝经验差 1 年以内，或要 SQL/Python 而你还不会；"待确认"＝没写经验或薪资的。写明只招公民/PR 的对外国人不计入。
- 银行、合规、风险方向按金融业 S Pass/EP 门槛算，其他按一般行业，具体看雇主登记的行业。
- 关键词搜索会漏掉标题特殊的职位，职位数是下限；招聘广告看不出公司是否真的愿意办签证。
- 资金计算不含奖学金、贷款和汇率变化。
