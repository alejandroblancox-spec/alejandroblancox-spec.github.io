const base = import.meta.env.BASE_URL

export const site = {
  photo: (width: number, ext: string) => `${base}photos/ale-${width}.${ext}`,
  hats: (width: number, ext: string) => `${base}photos/orange-hats-${width}.${ext}`,
  email: 'alejandroblancoxwork@gmail.com',
  instagram: 'https://www.instagram.com/alejandroblanco/',
  linkedin: 'https://www.linkedin.com/in/alejandro-a-blanco-1a8886231/',
}

export const funnel = {
  label: 'INVEXA Growth',
  title: 'Make it repeat for any business',
  intro:
    'INVEXA Growth packages the story and the campaigns into one system for any business that needs clients, from the first video to the new client.',
  steps: [
    { title: 'Content', text: 'Plan, script and produce original videos.' },
    { title: 'Campaign', text: 'Turn those videos into Meta ad campaigns.' },
    { title: 'Landing page', text: 'Each ad leads to a page about that specific service.' },
    { title: 'AI agents', text: 'Train AI agents on WhatsApp and Instagram to qualify leads.' },
    { title: 'Booking', text: 'Qualified leads book a call or visit through Calendly. Follow-up is automated.' },
    { title: 'Reporting', text: 'Find what worked and use it to improve the campaign.' },
  ],
  loop: 'Results shape the next round',
  next: 'Every round starts with content. Here is more of it.',
}

export const experience = [
  {
    title: 'Digital Communications & Campaign Lead',
    company: 'INVEXA Growth',
    dates: '2025 to present',
    text: 'Build the system that takes businesses from first video to new client.',
  },
  {
    title: 'Clinic Operations & Marketing Manager',
    company: 'Peace of Mind Wellness',
    dates: '2024 to present',
    text: 'Lead content, video and campaigns, and oversee day-to-day operations and customer experience.',
  },
  {
    title: 'Marketing & Multimedia Strategist',
    company: 'TruFace Studios',
    dates: '2022 to present',
    text: 'Run social and video projects from script to results for hospitality, lifestyle and consumer brands, including campaigns with TikTok LATAM.',
  },
  {
    title: 'Marketing Intern',
    company: 'King Goose Hospitality, Julia & Henry’s',
    dates: '2022',
    text: 'Managed email, Instagram and content calendars across the group’s restaurant brands.',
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
