// All resume content. Strings are { zh, en }; anything that varies by industry
// is { tech, baseball, ai, media, startup, default }. `tracks` limits where an item shows,
// `rank` orders items per track (lower first, default 50).

const techOrder = {
  main: ['experience', 'education', 'publications', 'projects', 'journalism', 'awards', 'leadership'],
  side: ['skills', 'languages'],
};
const techPdfOrder = ['experience', 'skills', 'education', 'projects', 'publications'];

const cnaMcpTalk = {
  zh: '2026/12/3 受邀至資料科學社群版聚於國泰金融中心分享技術經驗。',
  en: 'Invited to share technical lessons at the Taiwan Data Science Community meetup at Cathay Financial Center on December 3, 2026.',
};

const premier12Analysis = {
  title: { zh: '《棒球 12 強特別報導：火球投手暴增》', en: 'Premier12 special: the rise of the fireball pitcher' },
  meta: { zh: '中央社｜主責「遺珠」章節球速與球種分析', en: 'CNA · led the pitch speed & type analysis chapter' },
  period: '2024',
  href: 'https://www.cna.com.tw/project/20241113-fireball/index.html',
};
const wbcAnalysis = {
  title: { zh: '《數據看棒球經典賽》', en: 'The World Baseball Classic in Data' },
  meta: { zh: 'Baseball Savant、Flourish', en: 'Baseball Savant, Flourish' },
  period: '2023',
  href: 'posts/2023-03-14-wbc-poola/',
};
const analysisPortfolioUrl = 'https://vocus.cc/salon/chiatzu';

const nanshanReporting = {
  title: { zh: '《莫要獨留青塚向黃昏：南山公墓墓葬群保存困境與展望》', en: 'Nanshan Cemetery: preserving a historic burial ground' },
  meta: { zh: '網頁敘事與前端製作｜第七屆全球華文永續報導獎 學生組融媒體類優等獎', en: 'Interactive build · Merit Award, Student Multimedia, 7th Global Chinese Sustainability Journalism Awards' },
  period: '2023',
  href: 'https://alan000322.github.io/cemetery_story/',
};
const privacyReporting = {
  title: { zh: '《為何個資外洩始終不減？》', en: 'Why Personal-Data Leaks Keep Happening' },
  meta: { zh: '報導者｜主責資料處理與視覺化，共同採訪寫作（R、Python）', en: 'The Reporter · led data and visuals, co-reported (R, Python)' },
  period: '2023',
  href: 'https://www.twreporter.org/a/personal-data-leaked-e-commerce',
};
const netflixReporting = {
  title: { zh: '《台灣觀眾 Netflix 觀劇全解析》', en: 'What Taiwan Watches on Netflix' },
  meta: { zh: '爬取排行資料，R 分析與互動網頁', en: 'Scraped rankings, R analysis, interactive page' },
  period: '2022',
  href: 'https://alan000322.github.io/KoreaDrama-TaiwanNetflixAnalysis/',
};
const mediaPremier12 = {
  ...premier12Analysis,
  meta: {
    zh: premier12Analysis.meta.zh + '｜入圍第 24 屆卓越新聞獎不分媒體類新聞敘事創新獎',
    en: premier12Analysis.meta.en + ' · Finalist, 24th Excellent Journalism Award for News Narrative Innovation',
  },
};
const mcpArticle = {
  title: { zh: '以開發者角度看「中央社 MCP」', en: 'CNA’s MCP, from the Developer’s Side' },
  period: '2026.09',
  href: 'https://vocus.cc/article/6aa3af6bfd897800016129a3',
};
const newsroomImagesArticle = {
  title: { zh: '新聞可以不要 AI 做圖、做影片嗎？', en: 'Can Newsrooms Say No to AI Images and Video?' },
  period: '2026.07',
  tracks: ['media', 'startup'],
  href: 'https://vocus.cc/article/6a50a5f0fd8978000147437a',
};
const blogArchive = {
  title: { zh: '資料新聞與科技應用文章精選', en: 'Selected data & tech posts' },
  meta: { zh: '舊部落格 18 篇：資料分析、專題幕後、工具實作', en: '18 posts from my old blog (in Chinese)' },
  period: '2022 — 2024',
  href: 'posts/',
};
const columnArchive = {
  title: { zh: '方格子沙龍「CT｜何家慈」', en: '“CT | Chia Tzu Ho” column on vocus' },
  meta: { zh: '近百篇 AI 開發、資料新聞與數位工具文章', en: 'Nearly 100 articles on AI development, data journalism and tools (in Chinese)' },
  period: { zh: '2022 — 至今', en: '2022 — Present' },
  href: analysisPortfolioUrl,
};

export const data = {
  photos: {
    formal: { src: 'assets/img/portrait-formal.jpg', h: 900, pos: '50% 30%' },
    talk: { src: 'assets/img/portrait-talk.jpg', h: 870, pos: '50% 20%' },
  },

  order: {
    ai: {
      main: ['experience', 'projects', 'education', 'publications', 'awards', 'leadership'],
      side: ['skills', 'languages'],
    },
    tech: techOrder,
    baseball: {
      ...techOrder,
      main: techOrder.main.map((key) => key === 'journalism' ? 'analysis' : key),
    },
    media: {
      main: ['experience', 'mediaWriting', 'awards', 'projects', 'education', 'publications', 'leadership'],
      side: ['languages'],
    },
    startup: {
      main: ['experience', 'projects', 'leadership', 'awards', 'education', 'publications'],
      side: ['skills', 'languages'],
    },
  },

  // One-page PDF editions deliberately keep fewer sections than the web resume.
  pdfOrder: {
    ai: ['experience', 'education', 'projects', 'leadership', 'publications', 'skills'],
    tech: techPdfOrder,
    baseball: [...techPdfOrder, 'analysis', 'awards'],
    media: ['experience', 'education', 'projects', 'publications', 'mediaWriting'],
    startup: ['experience', 'projects', 'leadership', 'education'],
  },

  labels: {
    experience: { zh: '工作經歷', en: 'Experience' },
    projects: { zh: '專案與社群', en: 'Projects' },
    journalism: { zh: '資料新聞', en: 'Data Journalism' },
    analysis: { zh: '資料分析', en: 'Data Analysis' },
    publications: { zh: '學術發表', en: 'Publications' },
    talks: { zh: '演講', en: 'Talks' },
    writing: { zh: '專欄寫作', en: 'Writing' },
    mediaWriting: { zh: '圖文寫作', en: 'Selected Writing & Visual Stories' },
    education: { zh: '學歷', en: 'Education' },
    leadership: { zh: '領導經驗', en: 'Leadership' },
    awards: { baseball: { zh: '獲獎經歷', en: 'Awards' }, default: { zh: '獲獎', en: 'Awards' } },
    skills: { zh: '技能', en: 'Skills' },
    languages: { zh: '語言', en: 'Languages' },
    highlights: { zh: '重點數據', en: 'Highlights' },
    more: { zh: '詳細內容', en: 'Details' },
  },

  profile: {
    name: { zh: '何家慈', en: 'Chia Tzu Ho' },
    role: {
      tech: { zh: '', en: 'Software Engineer — Backend & Data' },
      ai: { zh: '生成式 AI 工程師', en: 'Generative AI Engineer' },
      media: {
        zh: '媒體科技工程師・資料新聞',
        en: 'Newsroom Technologist & Data Journalist',
        pdf: { zh: '', en: '' },
      },
      startup: { zh: '產品導向工程師', en: 'Product-minded Engineer' },
    },
    contact: [
      { icon: 'email', label: 'Email', text: 'alan000322@gmail.com', href: 'mailto:alan000322@gmail.com' },
      { icon: 'linkedin', label: 'LinkedIn', text: 'in/chia-tzu-ho', href: 'https://www.linkedin.com/in/chia-tzu-ho-25198a181/' },
      { icon: 'writing', label: { zh: '專欄', en: 'Writing' }, text: 'vocus.cc/salon/chiatzu', href: 'https://vocus.cc/salon/chiatzu' },
      { icon: 'scholar', label: 'Scholar', text: 'Google Scholar', href: 'https://scholar.google.com.tw/citations?user=suylzjkAAAAJ' },
    ],
  },

  summary: {
    ai: {
      zh: '中央社媒體實驗室工程師，為中央社從零打造**台灣媒體第一個 MCP Server**。善於溝通、釐清需求，將 AI 工具融入團隊工作流程，讓 **AI 協作成為編輯室的工作習慣**。具生物資訊、新聞傳播雙碩士學位，透過跨領域溝通、研究驗證與嚴謹的開發流程，將實際需求轉化為可上線的 AI 產品。',
      en: 'Engineer at the Central News Agency (CNA) Media Lab. I built **CNA’s MCP Server**, first MCP server for Taiwan media. I clarify needs and integrate AI tools into team workflows, making **AI native culture into daily office practice**. With master’s degrees in Bioinformatics and Journalism, I turn real needs into production‑ready products through cross‑disciplinary communication, research, validation and a rigorous development process.',
      pdf: {
        zh: '中央社媒體實驗室工程師，打造**台灣媒體第一個 MCP Server**，並將 AI 工具導入編輯流程。具生物資訊、新聞傳播雙碩士學位，擅長將跨領域需求轉化為可上線的 AI 產品。',
        en: 'Engineer at CNA Media Lab. Built **Taiwan’s first media MCP server** and integrated AI tools into newsroom workflows. With master’s degrees in Bioinformatics and Journalism, I turn cross-disciplinary needs into production-ready AI products.',
      },
    },
    tech: {
      zh: '中央社媒體實驗室工程師，為**中央社從零打造台灣媒體第一個 MCP Server** 並上架 Claude 官方 Connector Directory 與 OpenAI Plugins。具**資訊、傳播雙碩士**，曾發表第一作者期刊論文。熟悉 AI 工具、自然語言處理與資料科學技術，並理解使用者需求，運用 TypeScript、Python 搭配 SQLite、Cloud SQL 與 Elasticsearch 建置後端及搜尋服務，並部署於 GCP。',
      en: 'Engineer at the Taiwan Central News Agency (CNA) Media Lab. I built Taiwan’s first MCP server for CNA and got it listed in Claude’s official Connector Directory. I hold master’s degrees in Bioinformatics and Journalism and have published **a journal paper as first author**. I work with AI tools, natural language processing (NLP) and data science techniques and deploying them on GCP.',
    },
    media: {
      zh: '在新聞編輯室寫程式的人。台大新聞所、陽明交大生物資訊碩士，在中央社媒體實驗室**打造編輯每天使用的 AI 工具**。此外，也著手寫過多篇資料圖文敘事，對於科學與科技產業傳播、政治傳播等領域有興趣。',
      en: 'A developer working in the newsroom. I hold master’s degrees in Journalism from NTU and Bioinformatics from NYCU. At the CNA Media Lab, I **build AI tools that editors use every day**. I have also produced several data-driven stories that combine writing and visuals. My interests include science and technology industry communication and political communication.',
    },
    startup: {
      zh: '喜歡把模糊的問題做成大家每天在用的產品。在中央社**從原型一路做到上線**：志明編輯助手、中央社 MCP，再到訂閱與計費；在校友總會**用自動化補上人力缺口**；也當過學生議會議長和社團社長。',
      en: 'I like turning fuzzy problems into products people use every day. At CNA I took ideas **from prototype to production** — the Jiming editor assistant, CNA’s MCP Server, then subscriptions and billing. I **automated away staffing gaps** for an alumni association, and led a student parliament and a social-enterprise club.',
    },
  },

  marquee: {
    default: ['MCP', 'AI Agents', 'RAG', 'Newsroom AI', '0 → 1', 'Data Journalism', 'Podcast', 'Bioinformatics', 'Tech Law'],
  },

  experience: [
    {
      title: {
        tech: { zh: '工程師（生成式 AI）', en: 'Engineer, Generative AI' },
        ai: { zh: '工程師（生成式 AI）', en: 'Engineer, Generative AI' },
        media: { zh: '工程師（媒體實驗室）', en: 'Engineer, Media Lab' },
        startup: { zh: '工程師（生成式 AI）', en: 'Engineer, Generative AI' },
      },
      org: { zh: '中央通訊社　資訊暨創新中心・媒體實驗室', en: 'Taiwan Central News Agency (CNA) — Media Lab' },
      period: { zh: '2024.07 — 至今', en: '2024.07 — Present' },
      note: {
        tech: { zh: '', en: 'Appointed to a permanent engineering position in 2026.01; contract engineer 2024.07–2025.12' },
        default: { zh: '2026.01 起為編制內工程師（2024.07–2025.12 為特約工程師）', en: 'Appointed to a permanent engineering position in 2026.01; contract engineer 2024.07–2025.12' },
      },
      rank: { default: 0 },
      bullets: [
        {
          zh: '主導 **中央社 MCP Server** 從零開發，建置新聞搜尋工具；著手設計結合 Elasticsearch BM25 和 rerank 的檢索系統，並運用 GCP 部署服務及資料庫；依據 MCP Apps 規格設計互動介面，讓 AI 回答以更直觀的視覺化方式呈現，並規劃中央社 MCP 的商業化模式。',
          ai: {
            zh: `**主導 中央社 MCP Server 從零開發，建置 AI 新聞檢索工具**。著手設計結合 Elasticsearch BM25 和 rerank 的檢索系統，並運用 GCP 部署服務及資料庫。依據 MCP Apps 規格設計互動介面，讓 AI 回答以更直觀的視覺化方式呈現，並規劃中央社 MCP 的商業化模式。${cnaMcpTalk.zh}`,
            en: `**Led the development of CNA’s MCP Server from scratch and built AI-powered news search tools.** Began designing a retrieval system combining Elasticsearch BM25 with reranking and deployed its services and databases on GCP. Designed MCP Apps interfaces to visualize AI answers and planned commercialization for the service. ${cnaMcpTalk.en}`,
            pdf: {
              zh: `**主導 中央社 MCP Server 從零開發，建置 AI 新聞檢索工具**。建置 BM25 + rerank 檢索及 MCP Apps 互動介面，部署於 GCP，並規劃商業化模式。${cnaMcpTalk.zh}`,
              en: `**Led development of CNA’s MCP Server from scratch and built AI-powered news search tools.** Built BM25 retrieval with reranking and MCP Apps interfaces, deployed on GCP, and planned commercialization. ${cnaMcpTalk.en}`,
            },
          },
          tech: { zh: '主導**中央社 MCP Server 從零開發**，建置新聞搜尋工具；著手設計結合 Elasticsearch BM25 和 rerank 的檢索系統，運用 **GCP 部署**，並建置產品頁面與使用者 Dashboard；著手規劃中央社 MCP 的商業化模式。' },
          href: 'work/cna-mcp/',
          hrefs: [
            { href: 'https://alan000322.github.io/mcp-slides/#1', label: { zh: '中央社 MCP 開發紀實簡報', en: 'CNA MCP development slides' } },
          ],
          en: 'Led the development of **CNA’s MCP Server** from scratch and built tools for news search. Began designing a retrieval system combining Elasticsearch BM25 with reranking, and deployed its services and databases on GCP. Designed interactive interfaces based on the MCP Apps specification to present AI responses through clearer, more intuitive visualizations, and planned a commercialization model for CNA’s MCP service.',
          pdf: {
            zh: '主導 **中央社 MCP Server** 從零開發：建置新聞搜尋、BM25 + rerank 檢索與 MCP Apps 互動介面，部署於 GCP，並規劃商業化模式。',
            en: 'Led **CNA’s MCP Server** from scratch: built news search, BM25 + rerank retrieval and MCP Apps interfaces, deployed on GCP, and planned its commercialization model.',
          },
        },
        {
          zh: '開發「**志明編輯助手**」Chrome 擴充功能，提供錯字檢查、標題建議、翻譯、配圖等 8 項功能，成為中央社目前使用最廣泛的 AI 工具，逾 90% 同事認為有助提升工作效率。',
          tech: { zh: '開發「志明編輯助手」Chrome 擴充功能，提供錯字檢查、標題建議、翻譯、配圖等 8 項後端服務，建置於 **Cloud Function** 並搭配 Proxy Routing，成為**中央社目前使用最廣泛的 AI 工具**，逾 90% 同事認為有助提升工作效率。' },
          href: 'work/jiming-editor/',
          en: 'Developed **Jiming**, a Chrome extension with 8 features including typo checking, headline suggestions, translation and photo matching. It is now CNA’s most widely used AI tool, with over 90% of colleagues reporting improved efficiency.',
          pdf: {
            zh: '開發 **志明編輯助手** Chrome 擴充功能，整合錯字、標題、翻譯與配圖等 8 項功能；逾 90% 同事認為能提升效率。',
            en: 'Developed **Jiming**, a Chrome extension with 8 newsroom AI features; over 90% of colleagues reported improved efficiency.',
          },
        },
        {
          tracks: ['media', 'ai', 'startup'],
          zh: '開發「**志明 SOT 寫稿**」，運用 Gemini 分析影片並產生可回溯時間碼的電視新聞稿，協助新進編輯快速上手，也提供資深編輯寫稿靈感。',
          href: 'work/jiming-sot/',
          en: 'Developed **Jiming SOT Writer**, using Gemini to analyse footage and draft TV news scripts with traceable timecodes, helping new editors get started while giving experienced editors a useful first draft.',
          pdfTracks: ['ai', 'media', 'startup'],
          pdf: {
            zh: '開發影片轉 SOT 稿系統，以 Gemini 分析影片並產生可回溯時間碼的新聞稿。',
            en: 'Developed a video-to-SOT system that uses Gemini to analyse footage and produce scripts with traceable timecodes.',
          },
        },
        {
          zh: '開發中央社**短影音工作流**，提供短影音編輯以 Discord 作為使用入口、Claude Code Plugin 執行製作；提供外文社群編輯以網站為使用入口，串接 Hyperframe 後端渲染，快速製作模板化每週新聞回顧。',
          href: 'work/jiming-shorts/',
          en: 'Developed two short-form video tools for CNA: a Discord workflow powered by a Claude Code plugin for video editors, and a web tool with Hyperframe backend rendering for foreign-language social media editors to quickly produce templated weekly news recaps.',
          pdfTracks: ['media'],
          pdf: {
            zh: '製作新聞短影音，開發 Discord／Claude Code 流程及 Hyperframe 外文社群每週新聞回顧工具。',
            en: 'Produced news shorts and built a Discord/Claude Code workflow and a Hyperframe tool for weekly foreign-language news recaps.',
          },
        },
        {
          tracks: ['tech', 'ai', 'media'],
          zh: '建置中央社中文斷詞、關鍵字與 NER 服務，以及配圖、影片推薦系統（GPT-4o Vision + Elasticsearch）。',
          tech: { zh: '建置**中央社中文斷詞後端服務**、關鍵字與 NER 服務，以及配圖、影片推薦系統 API（GPT-4o Vision + Elasticsearch）。' },
          href: 'work/nlp-media/',
          en: 'Built Chinese word segmentation, keyword extraction and named entity recognition (NER) services for CNA, along with photo and video recommendation systems using GPT-4o Vision and Elasticsearch.',
          pdf: {
            zh: '建置中文斷詞、關鍵字、NER 與影音推薦服務（GPT-4o Vision + Elasticsearch）。',
            en: 'Built Chinese segmentation, keyword, NER and media recommendation services with GPT-4o Vision and Elasticsearch.',
          },
        },
        {
          tracks: ['media', 'tech'],
          zh: '參與數位專題：12 強棒球數據分析；選舉即時開票與中選會 API 串接。',
          tech: { zh: '' },
          href: 'work/data-journalism/',
          en: 'Contributed to digital news features, including Premier12 baseball data analysis and live election results through integration with the Central Election Commission API.',
          pdfTracks: ['media'],
          pdf: {
            zh: '參與 12 強棒球數據分析及選舉即時開票專題，串接中選會 API。',
            en: 'Contributed to Premier12 data coverage and live election results using the Central Election Commission API.',
          },
        }
      ],
    },
    {
      title: { zh: '兼任研究助理', en: 'Research Assistant' },
      org: { zh: '國立陽明交通大學　賴至慧老師', en: 'National Yang Ming Chiao Tung University — Prof. Chih-Hui Lai' },
      period: '2022.05 — 2024.09',
      periodNote: { zh: '2023.12–2024.05 服替代役暫停', en: 'Paused 2023.12–2024.05 for alternative service' },
      rank: { default: 10, media: 20 },
      tracks: ['tech', 'ai', 'media'],
      pdfTracks: ['tech', 'ai', 'media'],
      bullets: [
        { zh: '以爬蟲蒐集社群平台資料，用 Python 清理大型資料集。', en: 'Collected social media data with crawlers and cleaned large datasets in Python.' },
        { zh: '以 BERT 模型自動分類臉書貼文，供網絡分析使用。', en: 'Classified Facebook posts with BERT for network analysis.' },
      ],
    },
    {
      title: { zh: '兼任研究助理', en: 'Research Assistant' },
      org: { zh: '國立臺灣大學　劉好迪老師（Dr. Adrian Rauchfleisch）', en: 'National Taiwan University — Prof. Adrian Rauchfleisch' },
      period: '2022.05 — 2023.12',
      rank: { default: 20, media: 10 },
      tracks: ['tech', 'ai', 'media'],
      pdfTracks: ['ai', 'media'],
      bullets: [
        { zh: '臺灣臉書科學傳播文本分析，成果發表於 Media and Communication（2023）。', en: 'Text analysis of science communication on Facebook in Taiwan, published in Media and Communication (2023).' },
      ],
    },
    {
      title: { zh: '研究助理・教學助教', en: 'Research & Teaching Assistant' },
      org: { zh: '國立陽明交通大學、國立臺灣大學', en: 'NYCU & NTU' },
      period: '2018 — 2024',
      rank: { default: 20 },
      tracks: ['startup'],
      bullets: [
        { zh: '以 BERT 分類臉書貼文、分析臺灣科學傳播；帶領助教團隊教授 Python、PHP、Golang。', en: 'Classified Facebook posts with BERT and studied science communication; led a TA team teaching Python, PHP and Go.' },
      ],
    },
    {
      title: { zh: '教學助教', en: 'Teaching Assistant' },
      pdfTracks: ['media'],
      org: { zh: '國立陽明交通大學　生物科技學系、外國語文學系', en: 'National Yang Ming Chiao Tung University — Biological Science & Technology; Foreign Languages' },
      period: '2018 — 2021',
      rank: { default: 30 },
      tracks: ['tech', 'ai', 'media'],
      bullets: [
        { zh: '「程式設計」「生物資訊程式設計」「計算機概論」助教，帶領助教團隊協助 Python、PHP、Golang 教學。', en: 'TA for Programming, Bioinformatics Programming and Intro to Computer Science; led the TA team for Python, PHP and Go.' },
      ],
    },
    {
      title: { zh: '行政助理', en: 'Administrative Assistant' },
      pdfTracks: ['media'],
      org: { zh: '國立交通大學　科技法律學院', en: 'NCTU — School of Law' },
      period: '2020 — 2021',
      rank: { default: 40 },
      tracks: ['media', 'startup'],
      bullets: [
        { zh: '協辦《陽明交大 × 理律學堂》講座與科技法律跨領域寒假營隊。', en: 'Co-organised the NYCU × Lee and Li lecture series and an interdisciplinary tech-law winter camp.' },
      ],
    },
  ],

  projects: [
    {
      title: { zh: '國立陽明交通大學校友總會 副秘書長', en: 'Deputy Secretary-General, National Yang Ming Chiao Tung University Alumni Association' },
      period: { zh: '2024 — 至今', en: '2024 — Present' },
      rank: { default: 0 },
      bullets: [
        {
          zh: '開發收據寄送、活動對帳、金流通知與 AI 行事曆等自動化工具，整合 LINE、GPT 和 Google Sheets，減少重複行政作業。',
          en: 'Developed automated tools for receipt delivery, event payment reconciliation, payment notifications and AI-assisted scheduling, integrating LINE, GPT and Google Sheets to reduce repetitive administrative work.',
          hrefs: [
            { href: 'https://vocus.cc/article/6831c58efd8978000116e690' },
            { href: 'https://vocus.cc/article/66fe5dfbfd89780001feb92b' },
          ],
          pdf: {
            zh: '整合 LINE、GPT 與 Google Sheets，開發收據、對帳、金流通知及 AI 行事曆工具，減少重複行政作業。',
            en: 'Integrated LINE, GPT and Google Sheets to automate receipts, reconciliation, payment notifications and scheduling.',
          },
        },
        {
          zh: '參與建置電子會員證與會員管理系統，整合會員資料、繳費狀態、活動簽到與紀錄查詢，支援校友服務及會務運作。',
          en: 'Contributed to digital membership cards and a member management system integrating member records, payment status, event check-in and attendance history to support alumni services and association operations.',
          pdf: false,
        },
        {
          zh: '主持校友總會職涯訪談 Podcast《難得狐途》（2024–2025），負責節目主持、平台上架與部分剪輯。',
          en: 'Hosted “Nan De Hu Tu,” the association’s career-interview podcast (2024–2025), and handled publishing and some audio editing.',
          href: 'https://player.soundon.fm/p/e60d7221-d752-495e-b388-98d13842498f',
          pdfTracks: ['media', 'startup'],
        },
      ],
    },
    {
      title: { zh: 'LINE 防疫照護聊天機器人', en: 'LINE COVID-Care Chatbot' },
      pdfTracks: ['media'],
      href: 'https://www.cna.com.tw/news/ahel/202205100290.aspx',
      org: { zh: '陽明交大防疫志工團隊', en: 'NYCU COVID volunteer team' },
      period: '2022',
      rank: { default: 10 },
      bullets: [
        { zh: '與學校衛保組合作，建置疫調關懷系統、LINE 照護聊天機器人與一對一關懷流程。', en: 'Worked with the campus health office to build a case-care system, a LINE chatbot and one-to-one follow-up.' },
      ],
    },
  ],

  journalism: [
    premier12Analysis,
    nanshanReporting,
    privacyReporting,
    { ...wbcAnalysis, pdf: false },
    { ...netflixReporting, pdf: false },
    { title: { zh: '**全部作品與資料分析文章**', en: '**All work and data posts**' }, href: analysisPortfolioUrl, pdf: false },
  ],

  analysis: [
    premier12Analysis,
    wbcAnalysis,
    { title: { zh: '**其他作品**', en: '**Other work**' }, href: analysisPortfolioUrl },
  ],

  publications: [
    {
      title: {
        zh: '**何家慈**。醫師亦是網紅？以大型語言模型輔助之台灣醫師 Facebook 貼文內容分析。',
        en: '**Ho, C.-T.** Between healer and influencer: An LLM-assisted content analysis of Taiwanese doctors’ Facebook posts.',
      },
      meta: { zh: '國立臺灣大學碩士論文', en: 'Master’s thesis, National Taiwan University' },
      period: '2026',
      href: 'https://tdr.lib.ntu.edu.tw/jspui/handle/123456789/103484',
    },
    {
      title: { zh: 'Rauchfleisch, A., Kao, J. J., Tseng, T. H., **Ho, C. T.**, & Li, L. Y. Maximizing Science Outreach on Facebook. Media and Communication, 11(1).', en: 'Rauchfleisch, A., Kao, J. J., Tseng, T. H., **Ho, C. T.**, & Li, L. Y. Maximizing Science Outreach on Facebook. Media and Communication, 11(1).' },
      period: '2023',
      href: 'https://www.ssoar.info/ssoar/handle/document/88156',
    },
    {
      title: { zh: '**Ho, C. T.**, et al. Discovering the Ultimate Limits of Protein Secondary Structure Prediction. Biomolecules, 11(11), 1627.', en: '**Ho, C. T.**, et al. Discovering the Ultimate Limits of Protein Secondary Structure Prediction. Biomolecules, 11(11), 1627.' },
      meta: { zh: '第一作者', en: 'First author', pdf: { zh: '', en: '' } },
      period: '2021',
      href: 'https://doi.org/10.3390/biom11111627',
    },
  ],

  talks: [
    {
      title: { zh: '走進中央社 MCP 開發歷程', en: 'Inside the Making of CNA’s MCP Server' },
      meta: { zh: 'A Newsroom 演講', en: 'A Newsroom talk' },
      period: '2026.09',
      href: 'https://h-chiatzu.github.io/presentations/0923-cna-mcp/',
    },
  ],

  writing: [
    { ...blogArchive, pdf: false, rank: { default: 60, media: 5 } },
    columnArchive,
    { ...mcpArticle, pdf: false },
    { ...newsroomImagesArticle, pdf: false },
    {
      title: { zh: 'Claude Code 開發團隊 Boris Cherny 親授：十大 AI 寫程式心法', en: 'Ten AI Coding Lessons from Claude Code’s Boris Cherny' },
      pdf: false,
      period: '2026.02',
      tracks: ['ai', 'tech', 'startup'],
      href: 'https://vocus.cc/salon/chiatzu',
    },
  ],

  mediaWriting: {
    web: [
      mediaPremier12,
      nanshanReporting,
      wbcAnalysis,
      privacyReporting,
      netflixReporting,
      mcpArticle,
      blogArchive,
      {
        ...columnArchive,
        title: blogArchive.title,
        meta: {
          zh: `${columnArchive.title.zh}｜${columnArchive.meta.zh}`,
          en: `${columnArchive.title.en} · ${columnArchive.meta.en}`,
        },
      },
    ],
    pdf: [
      mediaPremier12,
      nanshanReporting,
      privacyReporting,
      { ...wbcAnalysis, href: new URL(wbcAnalysis.href, 'https://alan000322.github.io/').href },
      mcpArticle,
    ],
  },

  education: [
    {
      title: { zh: '新聞研究所　**碩士**', en: '**M.A.** in Journalism' },
      org: { zh: '國立臺灣大學', en: 'National Taiwan University' },
      period: '2021.09 — 2026.08',
      rank: { default: 0 },
      note: { zh: '論文：醫師亦是網紅？以大型語言模型輔助之台灣醫師 Facebook 貼文內容分析', en: 'Thesis: Doctors as influencers? An LLM-assisted content analysis of Taiwanese physicians’ Facebook posts' },
    },
    {
      title: { zh: '生物資訊及系統生物研究所　**碩士**', en: '**M.S.** in Bioinformatics and Systems Biology' },
      org: { zh: '國立陽明交通大學', en: 'National Yang Ming Chiao Tung University' },
      period: '2021.09 — 2022.10',
      rank: { default: 10 },
      note: { zh: '論文：蛋白質二級結構預測準確度極限探討', en: 'Thesis: Estimating the Limits of Protein Secondary Structure Prediction by Big Data Analysis' },
    },
    {
      title: { zh: '生物科技學系　學士', en: 'B.S. in Biological Science and Technology' },
      org: { zh: '國立陽明交通大學', en: 'National Yang Ming Chiao Tung University' },
      period: '2017.09 — 2021.08',
      rank: { default: 20 },
      note: { zh: '跨域學程：科技法律（智慧財產權法）', en: 'Cross-disciplinary program: Intellectual Property Law' },
    },
  ],

  awards: [
    {
      title: { zh: '第七屆全球華文永續報導獎　學生組融媒體類優等獎', en: 'Merit Award, Student Multimedia — 7th Global Chinese Sustainability Journalism Awards' },
      tracks: ['media', 'baseball'],
      meta: { zh: 'TVBS 信望愛永續基金會｜《莫要獨留青塚向黃昏》', en: 'TVBS Foundation · “Nanshan Cemetery” interactive story' },
      period: '2023',
      href: 'https://news.tvbs.com.tw/life/2273681',
    },
    {
      title: { zh: '國立陽明交通大學　傑出貢獻獎', en: 'NYCU Outstanding Contribution Award' },
      meta: { zh: '生物資訊及系統生物研究所', en: 'Institute of Bioinformatics and Systems Biology' },
    },
  ],

  leadership: [
    { title: { zh: '議長', en: 'Speaker' }, meta: { zh: '國立陽明交通大學學生會　交通分會學生議會', en: 'NYCU Student Parliament (Chiao Tung campus)' } },
    { title: { zh: '社長', en: 'President' }, meta: { zh: '國立陽明交通大學　社會企業創思社', en: 'NYCU Social Enterprise Club' }, pdfTracks: ['ai', 'startup'] },
    { title: { zh: '副社長', en: 'Vice President' }, meta: { zh: '臺北市立成功高級中學　青年社', en: 'Youth Club, Taipei Municipal Chenggong High School' }, pdfTracks: ['startup'] },
  ],

  skills: [
    {
      group: { zh: 'AI 與 LLM', en: 'AI & LLM' },
      tracks: ['tech', 'ai'],
      items: { default: ['MCP', 'RAG', 'AI Agents', 'OpenAI Agents SDK', 'Prompt Engineering', 'Multimodal'] },
    },
    {
      group: { zh: '前後端與資料庫', en: 'Frontend, Backend & Databases' },
      tracks: ['tech', 'ai'],
      items: { default: ['Python', 'HTML / CSS', 'Vue 3', 'JavaScript', 'Chrome Extension', 'Elasticsearch', 'Firebase'] },
    },
    {
      group: { zh: '雲端部署', en: 'Cloud Deployment' },
      tracks: ['tech', 'ai'],
      items: { default: ['GCP', 'AWS', 'Docker', 'Linux'] },
    },
    {
      group: { zh: '資料新聞與製作', en: 'Journalism & Production' },
      tracks: ['media', 'startup'],
      items: { default: ['R', 'Flourish', { zh: '採訪寫作', en: 'Reporting' }, { zh: 'Podcast 主持', en: 'Podcast hosting' }, 'InDesign'] },
    },
  ],

  languages: [
    { title: { zh: '中文', en: 'Mandarin Chinese' }, meta: { zh: '母語', en: 'Native' } },
    { title: { zh: '英文', en: 'English' }, meta: 'TOEIC 835' },
  ],
};
