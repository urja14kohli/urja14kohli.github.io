// Everything on the home page except the project cards lives here.
// Facts must match ~/Documents/internship-ops/resumes/facts.md. Do not add a title, number or claim that is not there.

export type Entry = {
  /** Left column, e.g. "2026" or "2022–24". */
  when: string
  title: string
  /** Second line: role, place. */
  sub?: string
  text?: string
  /** Internal project slug, renders as "Project page →". */
  project?: string
  links?: { label: string; href: string }[]
}

export type Paper = {
  venue: string
  title: string
  authors: string[]
  note?: string
  thumb?: string
  links: { label: string; href: string }[]
}

const m = (path: string) => `${import.meta.env.BASE_URL}media/${path}`

export const about = [
  'I’m interested in how people move, and in building machines that can keep up with them. At Stanford I study Management Science and Engineering and spend most of my time in Allison Okamura’s CHARM Lab, where I’ve been working out how to track someone’s arms while they pull on a shirt. It sounds simple until the fabric swallows every marker you put on them.',
  'In January I start on a project with Stanford Neurosurgery that takes the same toolkit into the clinic: reading how patients move, through video and wearable sensors, for clues about their neurological state.',
  'I got into all this through a bionic hand. As an undergrad in Delhi, a small team of us built a 3D-printed hand you control by talking to it, and I’ve been hooked ever since on the gap between a robot that works on the bench and one that’s actually useful to a person. Along the way I co-founded a company building AI agents for businesses, which taught me as much about shipping things as any lab has.',
  'Lately I’ve been playing with robot arms (one of them plays chess) and coding agents. If any of this overlaps with what you’re working on, I’d love to hear from you.',
]

/** The "Now" panel beside the intro. */
export const now: { k: string; v: string }[] = [
  { k: 'Research', v: 'Clinical motion capture with Stanford Neurosurgery × CHARM Lab, from Jan 2027' },
  { k: 'Writing', v: 'IROS 2027 submission on tracking human motion under clothing' },
  { k: 'Interests', v: 'Robot manipulation, wearable sensing, human motion, embodied AI' },
  { k: 'Looking for', v: 'Summer 2027 internships in robotics, hardware and AI' },
]

export const news: { when: string; text: string }[] = [
  { when: 'Jan 2027', text: 'Starting as a Research Assistant on a Stanford Neurosurgery × CHARM Lab project on clinical motion capture.' },
  { when: 'Dec 2026', text: 'Doppelgänger (CS 329M): our agent fixed 12 of 12 planted bugs in a 10,000-line app, vs 7 for Claude Code alone.' },
  { when: 'Oct 2026', text: 'Built Pawnzi Scheme, a two-arm chess-playing robot with a voice mode, at Cal Hacks 13.0.' },
  { when: 'Aug 2026', text: 'Bionic hand preprint posted on arXiv (cs.RO).' },
]

export const research: Entry[] = [
  {
    when: '2027–',
    title: 'Clinical motion capture',
    sub: 'Research Assistant · Stanford Neurosurgery × CHARM Lab',
    text: 'Turning video and wearable-sensor recordings of patients into measures of neurological state, and making the capture setup fast and reliable enough to keep up with a busy clinic.',
  },
  {
    when: '2026',
    title: 'Zipper Robot: human motion under clothing',
    sub: 'ML Research Engineer · CHARM Lab, Stanford Robotics Center',
    text: 'How do you track someone’s arms when their sleeves are hiding them? We tried optical markers, phone video and IMUs, and ended up redesigning the garment itself: a thin tulle top lets the cameras see straight through to the markers. Phone-based tracking came close on shoulder motion (r up to 0.96) but missed elbow and shoulder angles by 23 to 32°. We shared the results with Stanford and the UPenn GRASP Lab, and a paper for IROS 2027 is in the works.',
    project: 'zipper-robot',
  },
  {
    when: '2025–26',
    title: 'Voice-actuated bionic hand',
    sub: 'Undergraduate capstone · Delhi',
    text: 'A 3D-printed, tendon-driven hand you control by voice. You say what you want in plain words and a small text classifier works out which grip you meant; it got 94% of more than a thousand test commands right. Sizing it from real hand measurements turned out to matter as much as the electronics.',
    project: 'bionic-hand',
  },
  {
    when: '2022–24',
    title: 'Sensing for hybrid paddy and fish farms',
    sub: 'Research Lead · Council of Scientific and Industrial Research (CSIR)',
    text: 'Sensors and automated valves out in real fields along the Yamuna, testing whether rice and fish can be farmed in the same plot. Across consecutive growing cycles, the hybrid plots produced four times the fish yield of single-crop ones.',
  },
]

export const papers: Paper[] = [
  {
    venue: 'Key Engineering Materials, Vol. 1058 · 2026',
    title: 'Systematic Review of Anthropomorphic 3D Printed Bionic Hands',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'What the field has learned about building cheap, human-like prosthetic hands: most use PLA blended with TPU, and small servos turn out to be strong enough to grip.',
    thumb: m('bionic-hand/prototype.jpg'),
    links: [{ label: 'DOI', href: 'https://doi.org/10.4028/p-Oz1Ok0' }],
  },
  {
    venue: 'arXiv (cs.RO) · 2026',
    title: 'Development of a Voice-Controlled Tendon-Driven Bionic Hand',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'How we built the hand: the mechanism, the firmware and the voice pipeline. Presented at ACME-2026 and ICAMDM-2025.',
    thumb: m('bionic-hand/flexion-sequence.jpg'),
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2608.25222' },
      { label: 'project', href: '/projects/bionic-hand' },
    ],
  },
  {
    venue: 'arXiv · 2025',
    title: 'Critical Insights into Leading Conversational AI Models',
    authors: ['Urja Kohli', 'Aditi Singh', 'Arun Sharma'],
    note: 'Gemini, DeepSeek, Claude, GPT and LLaMA side by side: how well they reason, how they handle bias, and what it takes to deploy them.',
    thumb: m('conversational-ai/fig2-cognitive-capabilities.png'),
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2510.22729' },
      { label: 'project', href: '/projects/conversational-ai' },
    ],
  },
]

/** Projects shown as cards, in this order. Papers above already cover conversational-ai. */
export const featuredProjects = ['zipper-robot', 'pawnzi-scheme', 'bionic-hand', 'doppelganger', 'postweekly', 'olivy']

export const experience: Entry[] = [
  {
    when: '2026',
    title: 'Stanford Electrical Engineering',
    sub: 'Course Assistant, EE 186 / CS 140M: Introduction to Embedded Systems',
    text: 'Helped students bring up STM32 boards in C and assembly, from their first GPIO pin to talking to sensors over I2C, usually with an oscilloscope or logic analyzer close at hand.',
  },
  {
    when: '2024–26',
    title: 'Sonetz',
    sub: 'Co-founder',
    text: 'We built AI agents for businesses: CRM, customer support, marketing and legal. Four of them shipped to enterprise clients, and most of what I learned came from hundreds of customer conversations about what was actually worth building.',
  },
  {
    when: '2025–26',
    title: 'Tmaker',
    sub: 'Product & Growth Associate · Paris',
    text: 'Growth and operations for a small family of B2B SaaS products. I dug into why users were leaving one of them, and built RedditReady, a small RAG tool, in a day.',
  },
  {
    when: '2025–26',
    title: 'Deccan AI',
    sub: 'Applied AI Analyst',
    text: 'Read hundreds of language-model answers closely, looking for where the reasoning fell apart or the safety guardrails slipped, and tried to break models on purpose so those failures could feed back into training.',
  },
]

export const education: Entry[] = [
  {
    when: '2026–28',
    title: 'Stanford University',
    sub: 'MS, Management Science and Engineering',
    text: 'Coursework: Machine Programming (CS 329M), Decision Making under Uncertainty (CS 238), Investment Science (MS&E 245A). Expected June 2028.',
  },
  {
    when: '2022–26',
    title: 'Indira Gandhi Delhi Technical University',
    sub: 'B.Tech, Mechatronics Engineering · Delhi, India',
    text: 'GPA 3.9/4.0, top 1% of cohort. Coursework in robotics, machine learning, programming in C, and product design.',
  },
]

export const awards: Entry[] = [
  { when: '2024, 25', title: 'Nutanix Spark Scholar', text: 'Only two-time recipient worldwide; 0.55% acceptance rate.' },
  { when: '2023', title: 'CSIR Invention Title', text: 'Conferred by the Prime Minister of India. All India Rank 3 of 200K+ proposals.' },
  { when: '2026', title: 'Zafin Aspire & Achieve Global Merit Scholar', text: '1 of 8 globally, for excellence in computer science.' },
  { when: '2026', title: 'K.C. Mahindra Scholar & J.N. Tata Scholar', text: 'Two of India’s most competitive national merit awards.' },
  { when: '2026', title: 'Global Finalist, HSBC India Business Case Programme', text: 'University of Hong Kong. Top 24 of 8,000+ teams.' },
]

export const leadership: Entry[] = [
  { when: '2026–', title: 'Stanford Founders', sub: 'Vice President', text: 'Helping run a community of graduate student founders from across Stanford.' },
  { when: '2025–26', title: '180 Degrees Consulting', sub: 'Client Relations Director', text: 'Brought in the organizations our student consultants worked with.' },
  { when: '2022–25', title: 'Enactus', sub: 'President', text: 'Ran a student chapter building two social ventures that paid their own way.' },
]
