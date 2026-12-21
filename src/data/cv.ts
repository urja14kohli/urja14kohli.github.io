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
  'I’m a master’s student in Management Science and Engineering at Stanford. I work in Prof. Allison Okamura’s CHARM Lab at the Stanford Robotics Center on human motion capture: measuring how people move when clothing hides the joints we want to track. From January 2027 I’m building motion capture and data pipelines with Stanford Neurosurgery to assess neurological state from patient kinematics and video.',
  'Before Stanford I studied Mechatronics Engineering in Delhi, where I led a six-person team that built a voice-controlled, tendon-driven bionic hand. I also co-founded Sonetz, a B2B LLM platform that shipped four agentic products to 15 enterprise clients. I like problems where sensors, mechanisms and learned models have to work together on real people.',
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
    text: 'Building full-stack motion capture and data pipelines to assess neurological state from kinematics and video of patients, and improving BLE interfaces and multi-sensor synchronization to scale capture throughput in active clinical settings.',
  },
  {
    when: '2026',
    title: 'Zipper Robot: human motion under clothing',
    sub: 'ML Research Engineer · CHARM Lab, Stanford Robotics Center',
    text: 'Built a 13-camera OptiTrack pipeline with a custom 25-marker upper-body skeleton, synced it with IMUs, and validated markerless OpenCap against it (r up to 0.96 for shoulder elevation, 23 to 32° off on elbow and shoulder angles). Presented to Stanford and the UPenn GRASP Lab; an IROS 2027 submission is in preparation.',
    project: 'zipper-robot',
  },
  {
    when: '2025–26',
    title: 'Voice-actuated bionic hand',
    sub: 'Project Lead, undergraduate capstone · Delhi',
    text: 'A 3D-printed, tendon-driven hand designed from anthropometric data, actuated by servos on an Arduino and driven by a voice-command classifier (TF-IDF + linear SVM) that reached 94% accuracy on 1,000+ commands.',
    project: 'bionic-hand',
  },
  {
    when: '2022–24',
    title: 'Field sensing for hybrid paddy and fish farming',
    sub: 'Research Lead · Council of Scientific and Industrial Research (CSIR), New Delhi',
    text: 'Built a field sensing and control system with continuous soil pH, moisture, temperature and dissolved-oxygen monitoring plus automated valve control, deployed in trench-based trials across the Yamuna plains. Over consecutive growing cycles the hybrid model delivered 4× higher fish yield than mono-crop baselines.',
  },
]

export const papers: Paper[] = [
  {
    venue: 'Key Engineering Materials, Vol. 1058 · 2026',
    title: 'Systematic Review of Anthropomorphic 3D Printed Bionic Hands',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'Reviews materials and actuation for low-cost anthropomorphic hands; PLA–TPU blends dominate, and small servos can grip without overheating.',
    thumb: m('bionic-hand/prototype.jpg'),
    links: [{ label: 'DOI', href: 'https://doi.org/10.4028/p-Oz1Ok0' }],
  },
  {
    venue: 'arXiv (cs.RO) · 2026',
    title: 'Development of a Voice-Controlled Tendon-Driven Bionic Hand',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'Design, firmware and voice pipeline of our hand. Presented at ACME-2026 and ICAMDM-2025.',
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
    note: 'Compares Gemini, DeepSeek, Claude, GPT and LLaMA on accuracy, reasoning, bias mitigation and deployment.',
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
    title: 'Stanford Department of Electrical Engineering',
    sub: 'Course Assistant, EE 186 / CS 140M: Introduction to Embedded Systems',
    text: 'Graded STM32 (ARM Cortex-M) labs on GPIO, interrupts, timers, PWM, UART, SPI and I2C in C and assembly, and debugged students’ embedded C with oscilloscopes and logic analyzers.',
  },
  {
    when: '2024–26',
    title: 'Sonetz Inc.',
    sub: 'Co-founder & Product Lead · Delaware, USA',
    text: 'Co-founded a B2B LLM platform that shipped four agentic products (CRM, support, marketing, legal) to 15 enterprise clients, backed by $600K+ in compute from NVIDIA Inception, Intel Liftoff, AWS Activate, Microsoft and Google Cloud. Ran 300+ discovery interviews, shipped services with Docker and CI/CD, and cut onboarding from 7 steps to 3.',
  },
  {
    when: '2025–26',
    title: 'Tmaker',
    sub: 'Product & Growth Associate · Paris, France',
    text: 'GTM and business operations across a 4-product B2B SaaS portfolio with $1M+ ARR and 20K+ users. Led a churn teardown with five prioritized recommendations, and built RedditReady, a RAG tool, in 24 hours.',
  },
  {
    when: '2025–26',
    title: 'Deccan AI',
    sub: 'Applied AI Analyst · Remote',
    text: 'Assessed 800+ LLM outputs for reasoning, instruction adherence and safety, and red-teamed models with adversarial prompts, documenting failure modes for RLHF post-training.',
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
  { when: '2026–', title: 'Stanford Founders', sub: 'Vice President', text: 'Graduate founder community of 1,200+ students across Stanford’s seven schools.' },
  { when: '2025–26', title: '180 Degrees Consulting', sub: 'Client Relations Director', text: 'Led client acquisition for 45 consultants; portfolio grew 30%.' },
  { when: '2022–25', title: 'Enactus', sub: 'President', text: 'Led a 60-member chapter across two social ventures generating $30,000+ annually.' },
]
