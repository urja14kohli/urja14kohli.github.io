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
    text: 'Building full-stack motion capture and data pipelines that assess neurological state from patient kinematics and video, covering both ambient movement and evoked motor responses. Improving BLE interfaces and multi-sensor synchronization so capture keeps up with throughput in active clinical settings.',
  },
  {
    when: '2026',
    title: 'Zipper Robot: human motion under clothing',
    sub: 'ML Research Engineer · CHARM Lab, Stanford Robotics Center',
    text: 'Measuring upper-body motion during donning and doffing, when the garment occludes the joints being tracked. Built a 13-camera OptiTrack pipeline (100 Hz) with a custom 25-marker upper-body skeleton, synchronized it with Movella DOT IMUs, and wrote Python tools for joint angles, filtering and IMU-based gap filling. Validated markerless OpenCap against OptiTrack: r up to 0.96 for shoulder elevation, but 23 to 32° error on elbow and shoulder angles. Iterating on the garment itself (a tulle top over a taped suit) raised wrist and hand marker visibility from 55% to 85%. Presented to Stanford and the UPenn GRASP Lab; IROS 2027 submission in preparation.',
    project: 'zipper-robot',
  },
  {
    when: '2025–26',
    title: 'Voice-actuated bionic hand',
    sub: 'Project Lead, undergraduate capstone · Delhi',
    text: 'A 3D-printed, tendon-driven prosthetic hand designed in SolidWorks from anthropometric data, with servo actuation and calibrated angular control on an Arduino executing open, fist, pinch and half-flexion grasps. Commands travel over a Bluetooth sender-receiver link to a text classifier (TF-IDF + linear SVM) that maps loosely phrased speech to a grasp, reaching 94% accuracy on 1,000+ commands. Validated repeatable actuation without loss of tendon tension and stable grasps across object shapes.',
    project: 'bionic-hand',
  },
  {
    when: '2022–24',
    title: 'Field sensing for hybrid paddy and fish farming',
    sub: 'Research Lead · Council of Scientific and Industrial Research (CSIR), New Delhi',
    text: 'Built a field sensing and control system with continuous soil pH, moisture, temperature and dissolved-oxygen monitoring plus automated valve control, to evaluate a paddy and fish hybrid farming model across the Yamuna plains. In trench-based trials against mono-crop baselines over consecutive growing cycles, the hybrid model delivered 4× higher fish yield.',
  },
]

export const papers: Paper[] = [
  {
    venue: 'Key Engineering Materials, Vol. 1058 · 2026',
    title: 'Systematic Review of Anthropomorphic 3D Printed Bionic Hands',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'Reviews 3D-printed anthropomorphic hands: PLA–TPU blends are the most common material, and small servos deliver enough output to grip without overheating or excess power draw.',
    thumb: m('bionic-hand/prototype.jpg'),
    links: [{ label: 'DOI', href: 'https://doi.org/10.4028/p-Oz1Ok0' }],
  },
  {
    venue: 'arXiv (cs.RO) · 2026',
    title: 'Development of a Voice-Controlled Tendon-Driven Bionic Hand',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'Tendon-driven mechanism, servo control on an Arduino, and a TF-IDF + linear SVM voice-command classifier at 94% accuracy. Presented at ACME-2026 and ICAMDM-2025.',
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
    note: 'Compares Gemini, DeepSeek, Claude, GPT and LLaMA on performance and accuracy, ethics and bias mitigation, and usability and integration.',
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
    text: 'Graded STM32 (ARM Cortex-M) labs and homework on GPIO, interrupts, timers, PWM, UART, SPI and I2C, in C and assembly. Ran lab run-throughs and debugged students’ embedded C with oscilloscopes and logic analyzers, from GPIO bring-up to I2C sensor interfacing.',
  },
  {
    when: '2024–26',
    title: 'Sonetz Inc.',
    sub: 'Co-founder & Product Lead · Delaware, USA',
    text: 'Co-founded a B2B LLM platform that shipped four agentic products (CRM, support, marketing, legal) to 15 enterprise clients, backed by $600K+ in compute from NVIDIA Inception, Intel Liftoff, AWS Activate, Microsoft and Google Cloud. Ran 300+ discovery interviews, shipped services with Docker and CI/CD with automated regression tests, tracked latency and error metrics, and cut onboarding from 7 steps to 3.',
  },
  {
    when: '2025–26',
    title: 'Tmaker',
    sub: 'Product & Growth Associate · Paris, France',
    text: 'GTM and business operations across a 4-product B2B SaaS portfolio with $1M+ ARR and 20K+ users. Led a churn teardown on SuperX with five prioritized product recommendations, and built RedditReady, a RAG tool, in 24 hours.',
  },
  {
    when: '2025–26',
    title: 'Deccan AI',
    sub: 'Applied AI Analyst · Remote',
    text: 'Assessed 800+ LLM outputs for reasoning, instruction adherence and safety compliance, and red-teamed models with adversarial prompts, documenting failure modes for RLHF post-training.',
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
  { when: '2025–26', title: '180 Degrees Consulting', sub: 'Client Relations Director', text: 'Led client acquisition for 45 consultants; the portfolio grew 30%.' },
  { when: '2022–25', title: 'Enactus', sub: 'President', text: 'Led a 60-member chapter across two social ventures generating $30,000+ annually.' },
]
