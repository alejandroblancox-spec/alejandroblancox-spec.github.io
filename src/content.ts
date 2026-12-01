const base = import.meta.env.BASE_URL

export const site = {
  resume: `${base}resume.pdf`,
  photo: (width: number, ext: string) => `${base}photos/ale-${width}.${ext}`,
  hats: (width: number, ext: string) => `${base}photos/orange-hats-${width}.${ext}`,
  email: 'alejandroblancoxwork@gmail.com',
  instagram: 'https://www.instagram.com/alejandroblanco/',
  linkedin: 'https://www.linkedin.com/in/alejandro-a-blanco-1a8886231/',
}

export const funnel = {
  label: 'How INVEXA Growth works',
  title: 'From content to booked appointment',
  intro:
    'INVEXA Growth helps clinics, spas and other medical businesses bring in patients. I built this system and deployed it for clinics and other businesses.',
  steps: [
    { title: 'Content', text: 'I plan, script and produce original videos.' },
    { title: 'Campaign', text: 'I turn those videos into Meta ad campaigns.' },
    { title: 'Landing page', text: 'Each ad leads to a page about that specific service.' },
    { title: 'AI agents', text: 'I train AI agents on WhatsApp and Instagram to qualify leads.' },
    { title: 'Appointment', text: 'Qualified leads book through Calendly. Follow-up is automated.' },
    { title: 'Reporting', text: 'I find what worked and use it to improve the campaign.' },
  ],
  loop: 'What I learn goes into the next round',
}

export const experience = [
  {
    title: 'Digital Communications & Campaign Lead',
    company: 'INVEXA Growth',
    dates: '2025 to present',
    text: 'INVEXA helps clinics, spas and other medical businesses bring in patients. I build the full system, from video and Meta ads to landing pages, AI lead qualification and appointment routing.',
  },
  {
    title: 'Clinic Operations & Marketing Manager',
    company: 'Peace of Mind Wellness',
    dates: '2024 to present',
    text: 'I manage campaigns, content and video production, and oversee clinic operations and patient experience.',
  },
  {
    title: 'Marketing & Multimedia Strategist',
    company: 'TruFace Studios',
    dates: '2022 to present',
    text: 'I take social and video projects from script to publishing and reporting. Through Alkimiads and TikTok LATAM, I directed visuals for campaigns involving Air Wick, Scotch-Brite, Scotch Tape, SmartBeemo and Royal Prestige.',
  },
  {
    title: 'Marketing Intern',
    company: 'King Goose Hospitality, Julia & Henry’s',
    dates: '2022',
    text: 'I managed creative assets, email campaigns, Instagram grids, content calendars and publishing schedules across the venue’s restaurant brands.',
  },
]

export const skills = [
  { group: 'Content & Video', items: ['Storytelling', 'Short-form video', 'Photography', 'Scripts', 'Content strategy'] },
  { group: 'Brand & Copy', items: ['Brand messaging', 'Social strategy', 'Content calendars', 'Email campaigns'] },
  { group: 'Paid Social', items: ['Meta ads', 'Video creative', 'Landing pages'] },
  { group: 'Automation & CRM', items: ['Lead qualification', 'Workflow automation', 'CRM workflows', 'Appointment routing'] },
  { group: 'Analytics', items: ['Campaign analytics', 'Performance reporting', 'Campaign optimization'] },
]

export const aiSkills = [
  'AI agent design and training',
  'AI lead qualification',
  'Automated follow-up',
  'AI-generated commercials and product videos',
  'AI-assisted creative production',
]

export const software = [
  { group: 'AI', items: ['ChatGPT', 'Claude', 'Claude Code', 'Gemini', 'Perplexity', 'Higgsfield', 'Freepik AI', 'Virtual Scale'] },
  { group: 'Video and design', items: ['CapCut', 'Adobe Premiere', 'Remotion', 'Canva'] },
  {
    group: 'Marketing and leads',
    items: ['Meta Ads Manager', 'Meta Business Suite', 'Meta Pixel', 'GoHighLevel', 'Apollo', 'SEMrush', 'vidIQ', 'Calendly', 'WhatsApp Business'],
  },
  { group: 'Planning and office', items: ['Trello', 'Notion', 'Monday.com', 'Google Workspace', 'Microsoft Office'] },
]
