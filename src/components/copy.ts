export type Lang = 'en' | 'ja'
export const LANGS: Lang[] = ['en', 'ja']

export const BOOT: Record<Lang, string[]> = {
  en: [
    'MAGI SYSTEM // handshake ......... OK',
    'loading personnel record 0x1A7 ... OK',
    'go1.26 runtime ................... OK',
    'node24 / python3.12 sidecars ..... OK',
    'observability bus ................ OK',
    'pattern recognition .............. BLUE',
    'ALL SYSTEMS NOMINAL — WELCOME, OPERATOR',
  ],
  ja: [
    'MAGIシステム // 接続確認 ......... 正常',
    '要員記録 0x1A7 読込中 ........... 正常',
    'go1.26 ランタイム ............... 正常',
    'node24 / python3.12 補助系 ...... 正常',
    '監視バス ........................ 正常',
    'パターン判定 .................... 青',
    '全システム正常 — 操作員、ようこそ',
  ],
}

export interface Stat {
  label: string
  value: string
}

export interface Fact {
  k: string
  v: string
}

export interface Job {
  period: string
  company: string
  place: string
  role: string
  bullets: string[]
  tags: string[]
}

export interface PortStates {
  on: string
  warm: string
  off: string
}

export interface TermHelpCopy {
  header: string
  whoami: string
  sections: string
  status: string
  hire: string
  lang: string
  sudo: string
  clear: string
}

export interface TermCopy {
  toggleCollapse: string
  toggleExpand: string
  whoami: string
  syncStatus: string
  hire: string
  sudo: string
  navigating: string
  notFound: string
  notFoundHint: string
}

export interface Copy {
  kicker: string
  role: string
  intro: string
  ctaContact: string
  ctaTerm: string
  h2about: string
  h2exp: string
  h2stack: string
  h2repos: string
  h2contact: string
  about1: string
  about2: string
  about3: string
  contactLead: string
  footer: string
  magiTitle: string
  syncLabel: string
  harmonics: string
  umbilical: string
  connected: string
  powerNote: string
  rec: string
  armamentFocus: string
  armamentFocusDetail: string[]
  armamentStatus: string
  armamentFocusSecondary: string
  armamentStatusSecondary: string
  sealedLabel: string
  scrollHint: string
  modes: string[]
  portStates: PortStates
  portMetrics: string[]
  termHint: string
  navLabels: string[]
  stats: Stat[]
  facts: Fact[]
  jobs: Job[]
  stackNames: string[]
  practice: string[]
  repoUnit: string
  repoNames: string[]
  repoDescs: string[]
  repoBullets: string[][] 
  repoTags: string[]
  statuses: string[]
  channelLabels: string[]
  resumeValue: string
  alertPatternBlue: string
  alertStandby: string
  repoUnitSuffix: string
  term: TermCopy
}

export function repoUnitLabel(lang: Lang, i: number): string {
  const c = COPY[lang]
  return lang === 'ja' ? `${c.repoUnit}${i + 1}${c.repoUnitSuffix}` : `${c.repoUnit} 0${i + 1}`
}

export const COPY: Record<Lang, Copy> = {
  en: {
    kicker: 'CYBERSECURITY / WEB DEVELOPER',
    role: 'Web Developer',
    intro:
      "Hi! Im Leo Arsenio, an aspiring Web Designer and Cybersecurity enthusiast with a basic understanding of website design and cybersecurity. I have experience using Figma and Canva to create website layouts and visual designs. I also have basic knowledge of identifying cybersecurity threats, understanding malware such as XWorm, and learning defensive techniques to counter potential attacks. I am eager to improve my skills, gain practical experience, and continue developing my knowledge in both web design and cybersecurity.",
    ctaContact: 'ESTABLISH CONTACT ▸',
    ctaTerm: 'OPEN TERMINAL',
    h2about: 'OPERATOR PROFILE',
    h2exp: 'PROJECT RECORD',
    h2stack: 'ARMAMENT',
    h2repos: 'DEPLOYED UNITS',
    h2contact: 'OPEN CHANNEL',
    about1:
      'Aspiring Web Designer and Cybersecurity Enthusiast focused on creating modern website interfaces and exploring digital security. Experienced with design tools such as Figma and Canva to develop website layouts, visual concepts, and user-friendly designs.',
    about2:
      'With a basic foundation in cybersecurity, I have knowledge of identifying potential security threats, understanding malware such as XWorm, and exploring defensive techniques to detect and counter cyberattacks. I am continuously developing my understanding of cybersecurity and ethical security practices.',
    about3:
      'Interested in combining creativity and technical knowledge to build visually appealing, functional, and more secure digital experiences.',
    contactLead: "LET'S CONNECT AND BUILD SOMETHING MEANINGFUL.",
    footer: 'END OF FILE // AUTHORIZED PERSONNEL ONLY',
    magiTitle: 'SYNC PORTS',
    syncLabel: 'SYNC RATIO',
    harmonics: 'HARMONICS NOMINAL',
    umbilical: 'UMBILICAL FEED',
    connected: 'CONNECTED',
    powerNote: 'EXT. POWER · 04:52 RESERVE',
    rec: 'ORBITAL FEED / LIVE',
    armamentFocus: 'CURRENT FOCUS: UI/UX DESIGN · MALWARE ANALYSIS · DEFENSIVE SECURITY',
    armamentFocusDetail: [
      'CURRENT FOCUS: UI/UX DESIGN',
      'MALWARE ANALYSIS',
      'DEFENSIVE SECURITY',
    ],
    armamentStatus:
      'STATUS: CONTINUOUS LEARNING · SKILL DEVELOPMENT · TECHNICAL GROWTH',
    armamentFocusSecondary:
      'CURRENT FOCUS: WEBSITE DESIGN · UI/UX DESIGN · AI ASSISTANT DEVELOPMENT · CYBERSECURITY FUNDAMENTALS',
    armamentStatusSecondary:
      'STATUS: HANDS-ON PROJECT EXPERIENCE · CONTINUOUS LEARNING · TECHNICAL SKILL DEVELOPMENT',
    sealedLabel: 'SEALED UNITS / BULKHEAD 05',
    scrollHint: 'SCROLL TO RELEASE BULKHEAD',
    modes: ['STOP', 'SLOW', 'NORMAL', 'RACING'],
    portStates: { on: 'LINKED', warm: 'PARTIAL', off: 'IDLE' },
    portMetrics: ['THROUGHPUT', 'THROUGHPUT', 'THROUGHPUT', 'DEPTH'],
    termHint: '— type `help`',
    navLabels: ['HERO', 'PROFILE', 'RECORD', 'ARMAMENT', 'UNITS', 'CHANNEL'],
    stats: [
      { label: 'YEARS IN SERVICE', value: '1+' },
      { label: 'PRIMARY LANGUAGE', value: 'GO' },
      { label: 'PEAK RPM HANDLED', value: '1.23M' },
      { label: 'ON-CALL ROTATIONS', value: '24/7' },
    ],
    facts: [
      { k: 'STATUS', v: 'Web Design Intern' },
      { k: 'SPECIALIZATION', v: 'Web Design & Cybersecurity' },
      { k: 'DESIGN TOOLS', v: 'Figma / Canva' },
      { k: 'TECHNICAL FOCUS', v: 'UI/UX / Threat Identification' },
      { k: 'OBJECTIVE', v: 'Continuous Learning & Development' },
    ],
    jobs: [
      {
        period: '2026 — PRESENT',
        company: 'HR1 RECRUITMENT',
        place: 'CAPSTONE PROJECT',
        role: 'Recruitment & Onboarding System',
        bullets: [
          'A capstone project focused on Human Resource recruitment and onboarding processes. This project involves working on a solution related to organizing and supporting recruitment and employee onboarding activities.',
          'Participating in the development and planning of the capstone project.',
          'Exploring recruitment and onboarding processes and their requirements.',
          'Contributing to project documentation and overall system planning.',
        ],
        tags: [
          'HR MANAGEMENT',
          'RECRUITMENT',
          'ONBOARDING',
          'CAPSTONE PROJECT',
        ],
      },
      {
        period: '2026 — PRESENT',
        company: 'Technoshine Website',
        place: 'AI ASSISTANT FEATURE / WEB DESIGN',
        role: 'Website Enhancement',
        bullets: [
          'A website enhancement project focused on introducing an AI assistant feature to the Technoshine website to improve customer assistance and visitor interaction.',
          'Planned the integration and placement of an AI assistant widget on the website landing page.',
          'Designed an AI assistant icon that reflects the Technoshine company branding.',
          'Developed design concepts to make the assistant accessible and recognizable to website visitors.',
          'Prepared documentation outlining the proposed website enhancements and implementation plan.',
        ],
        tags: [
          'WEB DESIGN',
          'UI/UX',
          'FIGMA',
          'CANVA',
          'AI ASSISTANT',
        ],
      },
      {
        period: '2024 — 2025',
        company: 'XWorm Malware Analysis',
        place: 'CYBERSECURITY / SELF-DIRECTED LEARNING',
        role: 'Defensive Security',
        bullets: [
          'A cybersecurity learning experience focused on understanding XWorm malware, analyzing its behavior, identifying potential security threats, and exploring defensive techniques to counter malicious activities.',
          'Studied the basic functionality and behavior of XWorm malware.',
          'Explored malware activity in a controlled learning environment.',
          'Learned to identify potential malicious activities and security threats.',
          'Studied defensive techniques, threat detection, and malware response.',
        ],
        tags: [
          'CYBERSECURITY',
          'XWORM',
          'MALWARE ANALYSIS',
          'THREAT IDENTIFICATION',
          'DEFENSIVE SECURITY',
        ],
      },
    ],
    stackNames: [
      'WEB DESIGN & UI/UX',
      'CYBERSECURITY',
      'DESIGN TOOLS',
      'PROJECT & SYSTEM KNOWLEDGE',
    ],
    practice: ['Distributed systems', 'Observability', 'System design', 'Incident response'],
    repoUnit: 'UNIT',
    repoNames: [
      'HR1 Recruitment and Onboarding',
      'Technoshine AI Assistant Integration',
      'Technoshine Landing Page Enhancement',
      'AI Assistant Visual Design',
      'XWorm Malware Analysis',
      'Personal Portfolio Website',
    ],
    repoDescs: [
      'A capstone project focused on developing a Human Resource Recruitment and Onboarding system to support recruitment workflows and employee onboarding processes.',
      'A website enhancement project focused on introducing an AI assistant feature to help website visitors access information and receive customer assistance.',
      'A website redesign concept focused on improving the landing page layout, visual presentation, and accessibility of important website features.',
      'A visual design task focused on creating a recognizable AI assistant identity that matches the Technoshine company logo and branding.',
      'A self-directed cybersecurity learning experience focused on understanding XWorm malware behavior, identifying potential threats, and learning defensive security techniques.',
      'A personal portfolio website project designed to showcase technical skills, project experience, and professional development in web design and cybersecurity.',
    ],
    repoBullets: [
      [
        'Participating in system planning and development.',
        'Exploring recruitment and onboarding requirements.',
        'Contributing to project documentation and system improvements.',
      ],
      [
        'Planned the AI assistant widget for the website.',
        'Designed an assistant concept aligned with Technoshine branding.',
        'Explored ways to improve customer interaction through AI assistance.',
      ],
      [
        'Planned social media icon placement for Facebook, TikTok, and Instagram.',
        'Explored improvements to the View Services and Request Quote sections.',
        'Suggested a more accessible placement for the AI assistant widget.',
      ],
      [
        'Explored AI assistant character and icon concepts.',
        "Incorporated the company's diamond-shaped logo element into the design direction.",
        'Prepared an icon concept suitable for a website assistance widget.',
      ],
      [
        'Studied XWorm malware functionality and behavior.',
        'Explored how malware can affect compromised systems.',
        'Practiced identifying potential malicious activities.',
        'Learned defensive techniques and basic malware response.',
      ],
      [
        'Planned portfolio sections for Home, About, Skills, Projects, and Contacts.',
        'Explored modern and responsive website layouts.',
        'Planned dark mode and an AI assistant widget.',
        'Designed an admin dashboard concept for managing portfolio information.',
      ],
    ],
    repoTags: [
      'HR SYSTEM · RECRUITMENT · ONBOARDING · CAPSTONE',
      'AI ASSISTANT · WEBSITE ENHANCEMENT · CUSTOMER SUPPORT',
      'WEB DESIGN · UI/UX · LANDING PAGE · WEBSITE REDESIGN',
      'FIGMA · CANVA · VISUAL DESIGN · BRANDING',
      'CYBERSECURITY · XWORM · MALWARE ANALYSIS · DEFENSIVE SECURITY',
      'PERSONAL PORTFOLIO · WEB DESIGN · UI/UX · AI ASSISTANT',
    ],
    statuses: [
      'IN PROGRESS',
      'IN PROGRESS',
      'DESIGN PLANNING',
      'DESIGN CONCEPT',
      'COMPLETED',
      'IN PROGRESS',
    ],
    channelLabels: ['EMAIL', 'GITHUB', 'LINKEDIN', 'RESUME'],
    resumeValue: 'download PDF ▸',
    alertPatternBlue: 'PATTERN BLUE',
    alertStandby: 'STANDBY',
    repoUnitSuffix: '',
    term: {
      toggleCollapse: 'COLLAPSE ▾',
      toggleExpand: 'EXPAND ▴',
      whoami:
        'Leo Arsenio — aspiring web developer and cybersecurity enthusiast.',
      syncStatus: 'sync ratio 98.4% — harmonics nominal',
      hire: 'channel open: miguelcolombo3@gmail.com',
      sudo: 'operator is not in the sudoers file. this incident has been reported to Central Dogma.',
      navigating: 'navigating → section 0',
      notFound: 'command not found: ',
      notFoundHint: ' — try `help`',
    },
  },
  ja: {
    kicker: '要員記録 / 技術開発部',
    role: 'ウェブ開発者',
    intro:
      'はじめまして、Leo です。ウェブデザインとサイバーセキュリティを学ぶ志望中のウェブ開発者です。Figma や Canva を使ったウェブサイトレイアウト、ビジュアルデザインを作成する経験があり、サイバー脅威やマルウェア、防御技術についても基礎を学んでいます。',
    ctaContact: '通信を開く ▸',
    ctaTerm: '端末を起動',
    h2about: '要員プロフィール',
    h2exp: 'プロジェクト記録',
    h2stack: '技術装備',
    h2repos: '実戦配備ユニット',
    h2contact: '通信回線',
    about1:
      'モダンなウェブサイトインターフェースの作成とデジタルセキュリティの探索に取り組む、志望中のウェブデザイナー兼サイバーセキュリティ愛好家です。Figma や Canva などのデザインツールを使用し、ウェブサイトレイアウト、ビジュアルコンセプト、使いやすいデザインを作成しています。',
    about2:
      'サイバーセキュリティの基礎を持ち、潜在的な脅威の特定、XWormなどのマルウェアの理解、防御技術によるサイバー攻撃の検知と対策を学んでいます。サイバーセキュリティと倫理的なセキュリティ実践の理解を継続的に深めています。',
    about3:
      '創造性と技術知識を組み合わせ、視覚的に魅力的で機能的かつ安全性の高いデジタル体験の構築に興味があります。',
    contactLead: 'つながって、価値あるものを一緒に作りましょう。',
    footer: '記録終了 // 関係者以外閲覧禁止',
    magiTitle: '接続ポート',
    syncLabel: 'シンクロ率',
    harmonics: 'ハーモニクス正常',
    umbilical: 'アンビリカルケーブル',
    connected: '接続中',
    powerNote: '外部電源 · 予備 04:52',
    rec: '軌道回線 / 実況',
    armamentFocus:
      '現在の重点: UI/UXデザイン · マルウェア解析 · 防御セキュリティ',
    armamentFocusDetail: [
      '現在の重点: UI/UXデザイン',
      'マルウェア解析',
      '防御セキュリティ',
    ],
    armamentStatus: 'ステータス: 継続的な学習と成長',
    armamentFocusSecondary:
      '現在の重点: ウェブサイトデザイン · UI/UXデザイン · AIアシスタント開発 · サイバーセキュリティ基礎',
    armamentStatusSecondary:
      'ステータス: 実践的なプロジェクト経験 · 継続的な学習 · 技術スキルの成長',
    sealedLabel: '封鎖ユニット / 隔壁 05',
    scrollHint: 'スクロールで隔壁解放',
    modes: ['停止', '低速', '通常', '戦闘'],
    portStates: { on: '接続', warm: '部分接続', off: '待機' },
    portMetrics: ['処理量', '処理量', '処理量', '深度'],
    termHint: '— `help` と入力',
    navLabels: ['表紙', '資料', '記録', '装備', '配備', '通信'],
    stats: [
      { label: '実務年数', value: '1+' },
      { label: '主言語', value: 'GO' },
      { label: '最大処理 RPM', value: '1.23M' },
      { label: 'オンコール体制', value: '24/7' },
    ],
    facts: [
      { k: 'ステータス', v: 'ウェブデザインインターン' },
      { k: '専門分野', v: 'ウェブデザイン・サイバーセキュリティ' },
      { k: 'デザインツール', v: 'Figma / Canva' },
      { k: '技術的関心', v: 'UI/UX / 脅威の特定' },
      { k: '目標', v: '継続的な学習と成長' },
    ],
    jobs: [
      {
        period: '2026 — 現在',
        company: 'HR1 採用',
        place: '卒業制作プロジェクト',
        role: '採用・オンボーディングシステム',
        bullets: [
          '人事の採用・オンボーディング業務に焦点を当てた卒業制作です。採用活動と従業員のオンボーディングを整理・支援するソリューションの企画に取り組みました。',
          '卒業制作の開発と計画に参加。',
          '採用・オンボーディングの業務と要件を調査。',
          'プロジェクト文書と全体的なシステム計画の作成に貢献。',
        ],
        tags: [
          '人事管理',
          '採用',
          'オンボーディング',
          '卒業制作',
        ],
      },
      {
        period: '2026 — 現在',
        company: 'Technoshine ウェブサイト',
        place: 'AIアシスタント機能 / ウェブデザイン',
        role: 'ウェブサイト改善',
        bullets: [
          'Technoshine ウェブサイトの顧客支援と訪問者との対話を改善するAIアシスタント機能を提案するウェブサイト改善プロジェクトです。',
          'ランディングページへのAIアシスタントウィジェットの統合と配置を計画。',
          'Technoshine のブランドを反映したAIアシスタントアイコンをデザイン。',
          '訪問者にとってアクセシブルで認識しやすいデザイン案を作成。',
          '提案するウェブサイト改善と実装計画の文書を作成。',
        ],
        tags: [
          'ウェブデザイン',
          'UI/UX',
          'FIGMA',
          'CANVA',
          'AIアシスタント',
        ],
      },
      {
        period: '2024 — 2025',
        company: 'XWorm マルウェア分析',
        place: 'サイバーセキュリティ / 独学',
        role: '防御セキュリティ',
        bullets: [
          'XWorm マルウェアの動作理解、挙動分析、脅威特定、防御手法の学習に焦点を当てたサイバーセキュリティ学習です。',
          'XWorm マルウェアの基本機能と動作を学習。',
          '制御された学習環境でマルウェア活動を調査。',
          '悪意ある活動とセキュリティ脅威の特定を学習。',
          '防御手法、脅威検知、マルウェア対応を学習。',
        ],
        tags: [
          'サイバーセキュリティ',
          'XWORM',
          'マルウェア分析',
          '脅威特定',
          '防御セキュリティ',
        ],
      },
    ],
    stackNames: [
      'ウェブデザイン・UI/UX',
      'サイバーセキュリティ',
      'デザインツール',
      'プロジェクト・システム知識',
    ],
    practice: ['分散システム', '可観測性', 'システム設計', '障害対応'],
    repoUnit: '第',
    repoNames: [
      'HR1 採用・オンボーディング',
      'Technoshine AIアシスタント連携',
      'Technoshine ランディングページ改善',
      'AIアシスタントビジュアルデザイン',
      'XWormマルウェア解析',
      '個人ポートフォリオサイト',
    ],
    repoDescs: [
      '採用ワークフローと従業員のオンボーディングを支援する、人事採用・オンボーディングシステムの開発に取り組む卒業制作です。',
      'ウェブサイト訪問者が情報を取得し、カスタマーサポートを受けられるAIアシスタント機能を導入するウェブ改善プロジェクトです。',
      'ランディングページのレイアウト、視覚表現、主要機能へのアクセス性を改善するウェブデザイン案です。',
      'Technoshineのロゴとブランドに合わせた、認識しやすいAIアシスタントのビジュアルデザインです。',
      'XWormマルウェアの動作、脅威の特定、防御技術を学ぶ自己学習型のサイバーセキュリティ経験です。',
      'ウェブデザインとサイバーセキュリティの技術、プロジェクト経験、成長を紹介する個人ポートフォリオです。',
    ],
    repoBullets: [
      ['システム計画と開発に参加。', '採用・オンボーディング要件を調査。', 'プロジェクト文書と改善案に貢献。'],
      ['AIアシスタントウィジェットを企画。', 'Technoshineのブランドに沿ったデザイン案を作成。', 'AIによる顧客対応の改善を検討。'],
      ['SNSアイコンの配置を企画。', 'サービス案内と見積もり依頼セクションを改善検討。', 'AIウィジェットのアクセス性を改善。'],
      ['AIアシスタントのキャラクターとアイコン案を検討。', 'ロゴのダイヤモンド要素をデザインに反映。', 'ウィジェット向けアイコン案を作成。'],
      ['XWormの機能と挙動を学習。', 'マルウェアによる影響を調査。', '悪意ある活動の識別を実践。', '防御技術と基本的な対応を学習。'],
      ['ポートフォリオの各セクションを企画。', 'レスポンシブなモダンデザインを検討。', 'ダークモードとAIウィジェットを企画。', '管理ダッシュボード案を作成。'],
    ],
    repoTags: [
      '人事システム · 採用 · オンボーディング · 卒業制作',
      'AIアシスタント · ウェブ改善 · カスタマーサポート',
      'ウェブデザイン · UI/UX · ランディングページ · 改善',
      'Figma · Canva · ビジュアルデザイン · ブランディング',
      'サイバーセキュリティ · XWorm · マルウェア解析 · 防御',
      'ポートフォリオ · ウェブデザイン · UI/UX · AIアシスタント',
    ],
    statuses: [
      '進行中',
      '進行中',
      'デザイン企画',
      'デザイン案',
      '完了',
      '進行中',
    ],
    channelLabels: ['メール', 'GITHUB', 'LINKEDIN', '履歴書'],
    resumeValue: 'PDF をダウンロード ▸',
    alertPatternBlue: 'パターン青',
    alertStandby: '待機中',
    repoUnitSuffix: '号機',
    term: {
      toggleCollapse: '閉じる ▾',
      toggleExpand: '開く ▴',
      whoami:
        'ミゲル・コロンボ — iFood のソフトウェアエンジニア。Go / Java。マイクロサービス構成、高スループットサービス。',
      syncStatus: 'シンクロ率 98.4% — ハーモニクス正常',
      hire: '通信回線を開きました：miguelcolombo3@gmail.com',
      sudo: '操作員は sudoers に登録されていません。この件は中央ドグマへ報告されました。',
      navigating: '移動中 → 項目 0',
      notFound: 'コマンドが見つかりません: ',
      notFoundHint: ' — `help` を試してください',
    },
  },
}
