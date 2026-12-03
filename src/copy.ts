// All the words on the site. The copy comes from Alejandro's portfolio rewrite, checked against his records.

export const hero = {
  eyebrow: 'Marketing · Creative strategy · Brand communication',
  headline: 'Good marketing begins with knowing why people care.',
  intro:
    'I’m a bilingual marketing professional with four years of experience developing campaigns, writing for brands, producing content, and turning audience insights into business opportunities.',
  approach:
    'My work brings together the thinking behind an idea, the creativity needed to communicate it, and the data that tells us whether it works.',
  location: 'Miami, Florida · English & Spanish',
}

export const perspective = {
  eyebrow: 'My perspective',
  title: 'Before marketing a business, I want to understand it.',
  paragraphs: [
    'My introduction to marketing came through hospitality, where understanding the customer is part of everything you do. What makes someone choose one restaurant over another? What brings them through the door? What makes them come back?',
    'Those questions stayed with me as my career expanded into creative production, brand communication, and digital marketing.',
    'Working with businesses across different industries has taught me that the strongest ideas rarely come from following a trend. They come from understanding what a business offers, recognizing what matters to its audience, and finding an interesting way to bring the two together.',
  ],
}

export const expertise = {
  eyebrow: 'What I do',
  title: 'From understanding the opportunity to making it work.',
  intro:
    'My experience spans the different stages of marketing, allowing me to contribute to a project from its initial direction through execution and optimization.',
  stages: [
    {
      name: 'Strategy',
      title: 'Finding the right direction.',
      short: 'Research the audience and the business to give every idea a clear purpose.',
      text: 'Every project begins with questions. Who are we trying to reach? What do they care about? What is the business trying to achieve? I use research, audience insights, and an understanding of the business to give the creative work a clear purpose.',
      items: ['Marketing strategy', 'Audience and competitive research', 'Brand positioning', 'Campaign development', 'Content strategy', 'Account management'],
    },
    {
      name: 'Creative',
      title: 'Giving the idea a voice.',
      short: 'Write the copy and produce the content that brings the idea to life.',
      text: 'Once the direction is clear, the challenge is communicating it in a way that feels relevant to the audience and recognizable to the brand. I develop the messaging, write the copy, and produce the content that turns an idea into something people can experience.',
      items: ['Copywriting', 'Brand messaging', 'Scriptwriting', 'Creative direction', 'Video production and editing', 'Social media', 'Email marketing'],
    },
    {
      name: 'Performance',
      title: 'Learning from the response.',
      short: 'Use the results to see what works and make the next round better.',
      text: 'Publishing a campaign is the beginning of understanding how well it works. I use performance data to see what resonates, where opportunities are being missed, and how the next version can improve.',
      items: ['Paid advertising', 'Lead generation', 'Campaign optimization', 'Performance reporting', 'CRM systems', 'Marketing automation'],
    },
  ],
}

export const proof = [
  { value: '6.9M+', label: 'video views on channels where I lead content' },
  { value: '~60', label: 'qualified leads a month from my campaigns' },
  { value: '67.8K', label: 'views on one Miami food story' },
  { value: '5', label: 'brands in campaigns with TikTok LATAM' },
]

export type Project = {
  slug: string
  name: string
  tags: string
  headline: string
  summary: string
  card: string // one short line for the homepage card
  stat?: { value: string; label?: string; logo?: string } // shown on cards without a video; logo (public/logos) replaces the value
  brand: string // short name for the homepage tile
  did: string[] // three or four words for the project page: what Alejandro did
  note?: string // one line under the big number when the page has no video
  logos?: string[] // brand logos (public/logos) shown on the project page
  body: string[]
  contribution: string[]
  results?: { value: string; label: string }[]
  videos?: string[] // ids from videos.ts, shown on the project page
  cta: string
}

export const work = {
  eyebrow: 'The portfolio',
  title: 'The work behind the thinking.',
  // The one idea that ties the four projects together, shown big above the tiles
  statement:
    'Every business speaks to different people. A clinic, a food hall, global consumer brands, a Wynwood food truck. My work is finding what makes those people care, and turning it into content they want to watch.',
  intro:
    'Every business comes with a different set of challenges. These projects show how I’ve adapted my approach across industries, audiences, and objectives.',
}

export const projects: Project[] = [
  {
    slug: 'peace-of-mind',
    name: 'Peace of Mind Wellness',
    tags: 'Healthcare · Lead generation · Content strategy',
    headline: 'Making healthcare marketing more approachable.',
    summary:
      'Content built around the questions people ask before they book, connected to campaigns that bring in qualified leads every month.',
    card: 'Content and campaigns that bring in qualified leads every month.',
    stat: { value: '~60', label: 'leads a month' },
    brand: 'Peace of Mind Wellness',
    did: ['Content strategy', 'Educational scripts', 'Digital campaigns', 'Lead generation'],
    body: [
      'Healthcare presents a particular communication challenge: people need to understand the services available to them before they feel comfortable taking the next step.',
      'At Peace of Mind Wellness, my work connects educational content, creative production, and marketing performance with the clinic’s patient acquisition objectives.',
      'By developing content around patient questions and concerns, I help communicate services in a way that is easier to understand, while using campaign performance to guide future messaging.',
    ],
    contribution: ['Content strategy and production', 'Educational scripts and messaging', 'Digital marketing campaigns', 'Lead generation', 'Performance analysis'],
    results: [
      { value: '~60', label: 'qualified leads a month from marketing campaigns' },
      { value: '6.9M+', label: 'video views across the clinic’s TikTok and Instagram, where I have led content since 2024' },
    ],
    cta: 'View case study',
  },
  {
    slug: 'truface',
    name: 'TruFace Studios',
    tags: 'Brand communication · Creative strategy · Production',
    headline: 'Different brands. Different voices.',
    summary:
      'Bilingual scripts, captions, and campaign content for brands across hospitality, lifestyle, wellness, and consumer products, including campaigns with TikTok LATAM.',
    card: 'Bilingual scripts, shoots, and campaigns, including work with TikTok LATAM.',
    brand: 'TruFace Studios',
    did: ['Bilingual copywriting', 'Scriptwriting', 'Content production'],
    logos: ['air-wick', 'scotch-brite', 'royal-prestige'],
    body: [
      'Co-founding TruFace Studios gave me the opportunity to work closely with businesses across hospitality, lifestyle, wellness, and consumer products.',
      'Each project required understanding a different audience, adapting to a different brand identity, and finding the right way to communicate its value.',
      'My work included developing scripts, captions, campaign messaging, and visual content in English and Spanish, taking projects from the initial brief through production and final delivery.',
      'Through campaigns with TikTok LATAM and Alkimiads involving Air Wick, Scotch-Brite, and Royal Prestige, I gained experience working within established brand guidelines and client review processes.',
    ],
    contribution: ['Bilingual copywriting', 'Brand communication', 'Creative development', 'Scriptwriting', 'Content production', 'Client communication'],
    videos: ['orange-hats', 'scotch-brite'],
    cta: 'View selected campaigns',
  },
  {
    slug: 'king-goose',
    name: 'King Goose Hospitality, Julia & Henry’s',
    tags: 'Hospitality · Multi-brand marketing · Digital communication',
    headline: 'One destination. Multiple identities.',
    summary:
      'Email campaigns, social content, and content calendars for several restaurant brands under one roof.',
    card: 'Email, social, and calendars for several restaurant brands.',
    stat: { value: 'J&H', logo: 'king-goose' },
    brand: 'Julia & Henry’s',
    did: ['Email marketing', 'Social content', 'Content calendars', 'Multi-brand messaging'],
    note: 'Several restaurant brands under one roof in downtown Miami.',
    body: [
      'A hospitality destination with several restaurant concepts presents an interesting marketing challenge: each brand needs to communicate its own identity while contributing to the experience of the destination as a whole.',
      'At King Goose Hospitality, I worked on digital communications, email campaigns, and content calendars across multiple restaurant brands at Julia & Henry’s.',
      'The experience taught me to adapt messaging to different concepts, coordinate marketing activities, and communicate an experience before a guest ever walks through the door.',
      'It also established a principle that continues to influence my work: effective hospitality marketing begins with understanding the guest.',
    ],
    contribution: ['Email marketing', 'Social media content', 'Content planning', 'Hospitality marketing', 'Multi-brand communication'],
    cta: 'View project',
  },
  {
    slug: 'yauca',
    name: 'Independent content',
    tags: 'Organic marketing · Storytelling · Audience development',
    headline: 'Giving people a reason to keep watching.',
    summary:
      'A food story about a Peruvian food truck in Wynwood, told through the people who cook it. Scripted, filmed, and edited from concept to post.',
    card: 'A Wynwood food story, scripted, filmed, and edited.',
    brand: 'Yauca, Wynwood',
    did: ['Concept and hook', 'Scriptwriting', 'Filming and editing', 'Organic testing'],
    body: [
      'Living in Miami, I noticed a recurring frustration among people who genuinely enjoy food: a restaurant can look incredible online without delivering an equally memorable experience at the table.',
      'I wanted to approach restaurant recommendations differently. Instead of relying on attractive food shots and generic reactions, I focused on the people behind the businesses, the preparation of the dishes, and the details that make each place worth visiting.',
      'My video about Yauca, a Peruvian food truck in Wynwood, put that approach to the test. I developed the concept around a recognizable audience sentiment, wrote the script, produced the video, and tested its organic distribution on Instagram and TikTok.',
    ],
    contribution: ['Audience insight', 'Content concept development', 'Hook development', 'Narrative structure', 'Scriptwriting', 'Video production and editing', 'Organic content testing'],
    results: [{ value: '67.8K', label: 'views across Instagram and TikTok' }],
    videos: ['yauca'],
    cta: 'Watch the video',
  },
]

export const writing = {
  eyebrow: 'Words with a purpose',
  title: 'Finding the right way to say it.',
  paragraphs: [
    'Writing is one of my favorite parts of marketing because it forces you to understand what you’re trying to communicate.',
    'A subject line needs to earn an open. A video hook needs to earn another second of attention. A brand message needs to sound like the business it represents.',
    'The formats may change, but the challenge remains the same: understanding what matters to the reader and communicating it without getting in the way. I write in English and Spanish for consumer brands, hospitality businesses, healthcare services, and independent creative projects.',
  ],
  // Only categories with real examples on the site
  categories: [
    {
      name: 'Scripts & storytelling',
      text: 'Narratives that create curiosity, hold attention, and give audiences a reason to stay until the end.',
      link: { label: 'Watch the Yauca video', href: '#/work/yauca' },
    },
    {
      name: 'Brand & campaign copy',
      text: 'Language that reflects a brand’s identity and communicates its offer clearly.',
      link: { label: 'See the TruFace work', href: '#/work/truface' },
    },
  ],
}

export const technology = {
  eyebrow: 'Tools & workflows',
  title: 'Better ways to do the work.',
  paragraphs: [
    'I’m interested in technology because of what it allows us to do differently: improving a production workflow, automating repetitive tasks, analyzing campaign performance, or testing a new creative direction.',
    'I keep learning and experimenting, especially where new tools can improve the way marketing teams research, communicate, produce, and make decisions.',
  ],
  groups: [
    { name: 'Creative production', items: ['CapCut', 'Adobe Premiere', 'Remotion', 'Canva', 'Higgsfield'] },
    { name: 'Digital marketing', items: ['Meta Ads Manager', 'Meta Business Suite', 'Meta Pixel', 'WhatsApp Business', 'Calendly'] },
    { name: 'Analytics & CRM', items: ['GoHighLevel', 'Apollo', 'SEMrush', 'vidIQ'] },
    { name: 'AI & automation', items: ['ChatGPT', 'Claude', 'Claude Code', 'Gemini', 'Perplexity', 'Freepik AI', 'Virtual Scale'] },
    { name: 'Planning', items: ['Trello', 'Notion', 'Monday.com', 'Google Workspace', 'Microsoft Office'] },
  ],
}

export const about = {
  eyebrow: 'The person behind the work',
  title: 'I’ve never been interested in just one thing.',
  paragraphs: [
    'I was born in Venezuela and live in Miami. Growing up between two cultures and languages has influenced how I communicate, understand different perspectives, and approach new experiences.',
    'I studied Hospitality Management at Florida International University, but my interests have always extended beyond a single industry. I’ve started businesses, produced music, worked in hospitality, developed marketing campaigns, and spent years learning how to communicate ideas through words, images, and video.',
    'Music taught me how much an experience can communicate without saying a word. Hospitality taught me to pay attention to the person receiving that experience. Marketing gave me a way to bring those interests together.',
    'Outside of work, you’ll probably find me discovering a new restaurant, working on a creative project, producing music, or learning about something I didn’t know much about the day before.',
  ],
}

export const tools = ['CapCut', 'Adobe Premiere', 'Canva', 'Higgsfield', 'Meta Ads Manager', 'GoHighLevel', 'ChatGPT', 'Claude', 'Notion']

export const background = {
  eyebrow: 'Experience & education',
  title: 'Where I’ve put these ideas into practice.',
  jobs: [
    {
      title: 'Digital Communications & Campaign Lead',
      company: 'INVEXA Growth',
      dates: '2025 to present',
      text: 'Building systems that connect content, campaigns, AI lead qualification, and booking for businesses that need clients.',
    },
    {
      title: 'Clinic Operations & Marketing Manager',
      company: 'Peace of Mind Wellness',
      dates: '2024 to present',
      text: 'Connecting marketing with business operations, patient acquisition, content production, and performance analysis.',
    },
    {
      title: 'Marketing & Multimedia Strategist',
      company: 'TruFace Studios',
      dates: '2022 to present',
      text: 'Developing bilingual brand communication, managing creative projects, producing content, and working directly with businesses across multiple industries.',
    },
    {
      title: 'Marketing Intern',
      company: 'King Goose Hospitality, Julia & Henry’s',
      dates: '2022',
      text: 'Supporting restaurant brands through digital communication, email marketing, and content planning.',
    },
  ],
  education: {
    title: 'B.A. in Hospitality Management',
    school: 'Florida International University',
    text: 'Hospitality operations, business management, customer experience, and the commercial principles behind service-based businesses.',
  },
  certificates: [
    // href: where the certificate can be checked (Anthropic's public badge page; a copy of the Higgsfield certificate, which has no public page)
    { title: 'Claude 101', issuer: 'Anthropic', year: '2026', href: 'https://academy.claude.com/verify/f6a2534edf64e91cccdc0ff18c187398' },
    { title: 'AI Fluency for Creative Work', issuer: 'Anthropic', year: '2026', href: 'https://academy.claude.com/verify/02e2c430ff8440739268fed10f48deea' },
    { title: 'AI Creation: First Steps', issuer: 'Higgsfield Academy', year: '2026', href: `${import.meta.env.BASE_URL}certificates/higgsfield-ai-creation-first-steps.pdf` },
  ],
}

export const contact = {
  eyebrow: 'Let’s connect',
  title: 'I’d like to know what you’re working on.',
  paragraphs: [
    'I’m looking for opportunities to contribute to a team that values good ideas, thoughtful communication, and an understanding of the business behind the marketing.',
    'If my experience aligns with what you’re building, I’d love to have a conversation.',
  ],
}
