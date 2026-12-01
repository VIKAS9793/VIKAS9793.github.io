/** Category label shown alongside each product index. */
export type ProjectKind = 'Web product' | 'Open source' | 'Android app';

/** External destination linked from a product card. */
export interface ProjectLink {
  label: string;
  href: string;
}

/** Portfolio product entry framed in plain English around problem, market gaps, solution, and decisions. */
export interface Project {
  id: string;
  index: string;
  name: string;
  kind: ProjectKind;
  /** Gets the top accent frame and spans both columns: the anchor card to inspect first. */
  featured?: boolean;
  status: string;
  summary: string;
  problem: string;
  gaps: string;
  solution: string;
  decisions: readonly string[];
  evidence: readonly string[];
  tags: readonly string[];
  links: readonly [ProjectLink, ...ProjectLink[]];
  /** When no public repository exists, say so instead of hiding it. */
  privateNote?: string;
}

/** Ordered by reach and impact. Every claim here is traceable to the project itself. */
export const projects: readonly Project[] = [
  {
    id: 'arthsajag',
    featured: true,
    index: '01',
    name: 'ArthSajag',
    kind: 'Web product',
    status: 'Live, in three languages',
    summary:
      'Helps Indian borrowers see the true yearly cost of a loan, check repayment pressure, and find the right official complaint path without storing personal data.',
    problem:
      'Instant loan apps and credit cards make borrowing effortless, yet borrowers often hear only a small weekly payment or a flat rate before signing, hiding fees, taxes, and the true annual cost until repayments tighten.',
    gaps:
      'Reviewing more than 25 Indian lending apps, marketplaces, and official portals showed two poor choices: commercial sites that collect phone numbers or push new loans, and government rules written in dense English across separate portals. Skipping required bank steps led to 109,946 RBI Ombudsman complaints being closed unread in FY2024-25.',
    solution:
      'A free web tool in English, Hindi, and Marathi built around four real situations: before borrowing, managing active EMIs and cards, handling payment strain, and dealing with recovery calls or complaints, with one-tap spoken audio.',
    decisions: [
      'Rebuilt the opening screen after an earlier draft turned into a long story: put the four borrower situations right at the top so stressed visitors reach the right tool immediately.',
      'Replaced rough flat-rate shortcuts with the RBI Key Facts Statement interest formula, and added a quick check so illegal blackmail apps go straight to 1930 cybercrime reporting instead of bank Ombudsman queues.',
      'Left out logins, Aadhaar or PAN fields, and tracking cookies completely, adding a one-tap clear button and warning for shared family phones while measuring only anonymous session completions.',
    ],
    evidence: [
      'Live at arthsajag.netlify.app across 27 pages in English, Hindi, and Marathi',
      'Backed by full product requirements, a 25-platform market gap review, and 32 automated tests',
      'Stores no personal details, phone numbers, or loan amounts on any server',
    ],
    tags: ['Consumer finance', 'User research', 'RBI rules', 'Privacy-first'],
    links: [{ label: 'Visit the website', href: 'https://arthsajag.netlify.app/' }],
    privateNote: 'Source code is private.',
  },
  {
    id: 'vayuvatavran',
    index: '02',
    name: 'VayuVatavran',
    kind: 'Web product',
    status: 'Live, version 1.0.0',
    summary:
      'Turns live air-quality readings across Indian cities into clear family routines, clean-air room hours, and spoken guidance in English, Hindi, and regional voices.',
    problem:
      'During severe city smog and winter haze, parents, older adults, and commuters see raw AQI numbers that never answer practical questions like when to open windows, when to walk outside, or which low-cost home steps actually help.',
    gaps:
      'Weather apps stop at raw charts without family context, while unguarded AI chat tools can invent inaccurate pollution figures or soften protective health advice for high-risk groups.',
    solution:
      'An English and Hindi web app covering 17 Indian cities with live pollutant data, India’s official CPCB air-quality scale, a 24-hour clean-air window finder, five household profiles, and one-tap voice questions.',
    decisions: [
      'Separated air calculations from the AI model: official Indian CPCB scores and the safest daytime hours run deterministically on the server before the AI drafts plain-language advice.',
      'Added a safety check that rejects AI replies if they weaken protection for infants, seniors, or asthma profiles, falling back to safe pre-written guidance whenever needed.',
      'Built one-tap voice input across 10 Indian languages and accents with spoken read-aloud and WhatsApp sharing so less tech-savvy family members never have to type.',
    ],
    evidence: [
      'Live at vayuvatavran.netlify.app, open source under the MIT License, with a 2 minute 23 second video walkthrough',
      'Checked by 68 automated tests covering air-quality math, safety rules, accessibility, and voice handling',
      'Keeps API keys on the server with caching and multi-model fallback to stay reliable on free quotas',
    ],
    tags: ['AI product', 'Safety checks', 'Voice UX', 'Air quality'],
    links: [
      { label: 'Live app', href: 'https://vayuvatavran.netlify.app' },
      { label: 'GitHub repository', href: 'https://github.com/VIKAS9793/vayuvatavran-air-assistant' },
      { label: 'Watch the demo', href: 'https://youtu.be/Fc_DZVrPsv4' },
    ],
  },
  {
    id: 'agentcosign',
    index: '03',
    name: 'AgentCoSign',
    kind: 'Web product',
    status: 'Live sandbox demo',
    summary:
      'Lets an AI agent propose PayPal refunds while fixed rules decide, and a person co-signs risky payouts on their phone.',
    problem:
      'Handing refunds to an AI agent is all or nothing. Leave it off and nothing is automated; switch it on and a tricked or mistaken request can move money nobody approved.',
    gaps:
      'Existing agent setups either ask people to review every tiny refund by hand or give the model direct payment keys without fixed spend rules, hard blocks, or tamper-evident records.',
    solution:
      'The agent holds no PayPal keys and can only propose. A fixed set of 18 rules, with no AI inside them, decides: small clean refunds go out on their own, larger ones wait for approval with a fingerprint or face on a phone, and unsafe ones are refused.',
    decisions: [
      'Kept the AI strictly in a proposal role so model mistakes or prompt tricks can never bypass fixed payout rules.',
      'Wrote every step into a signed record that reveals if anything was changed afterwards.',
      'Scoped the app strictly to PayPal’s test sandbox and patched a defect uncovered while testing attacks live from a real phone.',
    ],
    evidence: [
      'Runs only on PayPal’s test sandbox with no real money, and is not production software. An independent project, not affiliated with PayPal',
      'Live demo and a 2 minute 28 second video; 15 test refunds sent in the sandbox were all confirmed by PayPal',
      'Attacks typed live from a real phone found one real defect, which was fixed and tested again on self-authored test cases',
    ],
    tags: ['AI agents', 'Risk rules', 'Passkeys', 'Fintech'],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/VIKAS9793/AgentCoSign' },
      { label: 'Live demo', href: 'https://agentcosign-demo.onrender.com' },
      { label: 'Watch the demo', href: 'https://youtu.be/MBnqli0L1aI' },
    ],
  },
  {
    id: 'androjack-mcp',
    index: '04',
    name: 'AndroJack MCP',
    kind: 'Open source',
    status: 'Live, version 2.1.0',
    summary:
      'Lets AI coding assistants check Android code against Google’s official documentation before handing it to you.',
    problem:
      'AI coding assistants often write Android code from outdated knowledge: deprecated APIs, wrong patterns, and apps that Google Play rejects. Developers cannot trust the output without checking every line.',
    gaps:
      'General coding tools rely on old memorized snippets and lack built-in checks against Google’s live Android guidance, leaving developers to catch breaking changes by hand.',
    solution:
      'A plug-in for AI assistants built on the open Model Context Protocol (MCP) standard. It gives the assistant live access to official Android documentation and checks generated code against a fixed rule set before you see it.',
    decisions: [
      'Built on the open MCP standard rather than one editor plug-in so the same checks work across seven major AI coding tools.',
      'Packaged as a one-command install on npm and the VS Code Marketplace to remove setup friction.',
    ],
    evidence: [
      '23 tools and 34 validation rules in version 2.1.0',
      'Published on npm and the VS Code Marketplace, with a one-command install',
      'Works with Claude Desktop, Cursor, Windsurf, VS Code Copilot, AWS Kiro, Google Antigravity and JetBrains AI',
    ],
    tags: ['MCP', 'TypeScript', 'Android', 'npm'],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/VIKAS9793/AndroJack-mcp' },
      { label: 'npm package', href: 'https://www.npmjs.com/package/androjack-mcp' },
      { label: 'VS Code extension', href: 'https://marketplace.visualstudio.com/items?itemName=VIKAS9793.androjack-vscode' },
    ],
  },
  {
    id: 'context-fabric',
    index: '05',
    name: 'Context Fabric',
    kind: 'Open source',
    status: 'Live, version 1.2.2',
    summary: 'Gives AI coding assistants a memory of your project that stays correct as the code changes.',
    problem:
      'AI assistants forget your project between sessions, and the notes you keep for them go stale as the code changes, so they work from outdated context.',
    gaps:
      'Hand-written context notes quickly fall behind recent commits and waste limited prompt space when pasted whole without ranking what matters most.',
    solution:
      'An MCP server with five cooperating engines that save project state on every git commit, spot when saved context no longer matches the code, and hand the assistant a short briefing that fits its token budget.',
    decisions: [
      'Tied project snapshots directly to git commits instead of manual note updates so context stays current automatically.',
      'Split watching, checking, ranking, budgeting, and composing so briefings stay concise within model limits.',
    ],
    evidence: ['Version 1.2.2 on npm', 'MIT licensed, open source', 'Runs on Node.js 22 to 24'],
    tags: ['MCP', 'Node.js', 'Context engineering', 'SQLite'],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/VIKAS9793/context-fabric' },
      { label: 'npm package', href: 'https://www.npmjs.com/package/context-fabric' },
    ],
  },
  {
    id: 'subscribchek',
    index: '06',
    name: 'SubscribCHEK',
    kind: 'Android app',
    status: 'In closed testing on Google Play',
    summary: 'Shows what your subscriptions really cost per year and helps you cancel them, with no bank login and no account.',
    problem:
      'Subscriptions are easy to forget and hard to see. People pay for services they no longer use because small monthly fees hide the real yearly cost.',
    gaps:
      'Existing subscription trackers ask for bank logins, accounts, or cloud syncing, and often push third-party cancellation services instead of keeping users in control.',
    solution:
      'A native Android app that tracks recurring subscriptions locally, shows the cost over a full year, and guides you through cancelling the ones you no longer want.',
    decisions: [
      'Left out bank logins, accounts, and remote servers completely so everything stays on the phone.',
      'Chose guided cancellation steps over automated cancellation so users never lose control of their accounts.',
    ],
    evidence: ['Native Android, built with Kotlin and Jetpack Compose', 'Closed testing is running on Google Play ahead of the public launch'],
    tags: ['Kotlin', 'Jetpack Compose', 'On-device', 'Privacy-first'],
    links: [{ label: 'Visit the website', href: 'https://subscribchek.netlify.app' }],
    privateNote: 'Source code is private.',
  },
  {
    id: 'asanapals',
    index: '07',
    name: 'AsanaPals',
    kind: 'Android app',
    status: 'In testing before its Google Play launch',
    summary: 'A calm, offline wellness app where five animal companions help you move, rest, breathe and restart.',
    problem:
      'Most wellness apps become one more thing you are failing at: scores, streaks and missed days that make you feel guilty instead of better.',
    gaps:
      'Mainstream wellness trackers rely on streak penalties, daily scores, and online tracking that turn light everyday habits into another pass-or-fail obligation.',
    solution:
      'Companionship instead of tracking. Five animal companions guide small moments to move, rest, energise, restart and breathe, working fully offline.',
    decisions: [
      'Intentionally left out scores, streaks, accounts, and internet permissions so the app keeps people calm and never tracks them.',
    ],
    evidence: ['Built with Flutter for Android', 'Collects nothing and asks for no internet permission'],
    tags: ['Flutter', 'Offline-first', 'Wellbeing', 'No tracking'],
    links: [{ label: 'Visit the website', href: 'https://asanapals.space' }],
    privateNote: 'Source code is private.',
  },
];
