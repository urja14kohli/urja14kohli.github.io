// Everything on the home page except the project cards lives here.
// Facts must match ~/Documents/internship-ops/resumes/facts.md. Do not add a title, number or claim that is not there.

export type Entry = {
  /** Draw extra attention to this row. */
  highlight?: boolean
  /** Left column, e.g. "2026" or "2022–24". */
  when: string
  title: string
  /** Second line: role, place. */
  sub?: string
  text?: string
  /** Link for the title. */
  href?: string
  /** Internal project slug, renders as "Project page →". */
  project?: string
  links?: { label: string; href: string }[]
}

export type Paper = {
  /** Short venue for the left column, e.g. "arXiv 2026". */
  short: string
  venue: string
  title: string
  authors: string[]
  note?: string
  thumb?: string
  links: { label: string; href: string }[]
}

const m = (path: string) => `${import.meta.env.BASE_URL}media/${path}`

export const about = [
  'I’m a first-year master’s student in Management Science and Engineering at Stanford. I work with Prof. Allison Okamura in the CHARM Lab on human motion characterization: tracking upper-body kinematics while a person dresses, when the garment hides the very joints we want to measure, by fusing optical motion capture, wearable IMUs and markerless video. From January 2027, I’m also building motion capture pipelines with Stanford Neurosurgery that estimate neurological state from patient kinematics.',
  'I also co-founded Sonetz, where we built agentic LLM products for enterprise workflows and took them from customer discovery to containerized deployment with automated regression testing.',
  'Before Stanford, I studied Mechatronics Engineering in Delhi. I led the design of a tendon-driven bionic hand that maps free-form voice commands to grasps with a TF-IDF and linear SVM classifier, and at CSIR I built field sensing and automated valve control for hybrid paddy and fish farming. I also received the CSIR Invention Title, conferred by the Prime Minister of India. More on my [research](/research) and [projects](/projects).',
]

export const research: Entry[] = [
  {
    when: '2027–',
    title: 'Clinical motion capture',
    sub: 'Research Assistant · [Stanford Neurosurgery](https://med.stanford.edu/neurosurgery.html) and [CHARM Lab](https://charm.stanford.edu/)',
    text: 'Building full-stack motion capture and data pipelines that assess neurological state from patient kinematics and video, covering both ambient movement and evoked motor responses. Improving BLE interfaces and multi-sensor synchronization so capture keeps up with throughput in active clinical settings.',
  },
  {
    when: '2026',
    title: 'Zipper Robot: human motion characterization',
    sub: 'ML Research Engineer · [CHARM Lab](https://charm.stanford.edu/), [Stanford Robotics Center](https://src.stanford.edu/)',
    text: 'Measuring upper-body motion during donning and doffing, when the garment occludes the joints being tracked. Built a 13-camera OptiTrack pipeline (100 Hz) with a custom 25-marker upper-body skeleton, synchronized it with Movella DOT IMUs, and wrote Python tools for joint angles, filtering and IMU-based gap filling. Validated markerless OpenCap against OptiTrack: r up to 0.96 for shoulder elevation, but 23 to 32° error on elbow and shoulder angles. Iterating on the garment itself (a tulle top over a taped suit) raised wrist and hand marker visibility from 55% to 85%. Presented to Stanford and the [UPenn GRASP Lab](https://www.grasp.upenn.edu/); IROS 2027 submission in preparation.',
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
    sub: 'Research Lead · [Council of Scientific and Industrial Research (CSIR)](https://www.csir.res.in/), New Delhi',
    text: 'Built a field sensing and control system with continuous soil pH, moisture, temperature and dissolved-oxygen monitoring plus automated valve control, to evaluate a paddy and fish hybrid farming model across the Yamuna plains. In trench-based trials against mono-crop baselines over consecutive growing cycles, the hybrid model delivered four times the fish yield.',
  },
]

export const papers: Paper[] = [
  {
    short: 'ICAMDM 2025',
    venue: 'ICAMDM 2025 · International Conference on Advances in Materials, Design and Manufacturing · published in Key Engineering Materials, Vol. 1058 (2026)',
    title: 'Systematic Review of Anthropomorphic 3D Printed Bionic Hands',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'Reviews 3D-printed anthropomorphic hands: PLA–TPU blends are the most common material, and small servos deliver enough output to grip without overheating or excess power draw.',
    thumb: m('bionic-hand/object-grasping.jpg'),
    links: [{ label: 'DOI', href: 'https://doi.org/10.4028/p-Oz1Ok0' }],
  },
  {
    short: 'ACME 2026',
    venue: 'ACME-2026 · Advances in Civil and Mechanical Engineering for the 22nd Century',
    title: 'Development of a Voice-Controlled Tendon-Driven Bionic Hand',
    authors: ['Urja Kohli', 'Shagata Chanda', 'Kritika Gandhi', 'Charu Nigam', 'Aditi Surya Kamal', 'Pooja Bhati'],
    note: 'Tendon-driven mechanism, servo control on an Arduino, and a TF-IDF + linear SVM voice-command classifier at 94% accuracy. Accepted for publication in a Scopus-indexed journal.',
    thumb: m('bionic-hand/flexion-sequence.jpg'),
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2608.25222' },
      { label: 'project', href: '/projects/bionic-hand' },
    ],
  },
  {
    short: 'AIST 2025',
    venue: 'AIST 2025',
    title: 'Critical Insights into Leading Conversational AI Models',
    authors: ['Urja Kohli', 'Aditi Singh', 'Arun Sharma'],
    note: 'Compares Gemini, DeepSeek, Claude, GPT and LLaMA on performance and accuracy, ethics and bias mitigation, and usability and integration.',
    thumb: m('conversational-ai/fig2-cognitive-capabilities.png'),
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2510.22729' },
      { label: 'project', href: '/projects/conversational-ai' },
    ],
  },
  {
    short: 'Conf. 2024',
    venue: 'International Conference on Advancing Software and Computing Technologies · 2024 (accepted)',
    title: 'Pattern Recognition: An Overview to Text, Image and Sound Processing',
    authors: ['Urja Kohli', 'Arun Sharma'],
    links: [],
  },
]

/** Projects shown as cards, in this order. Papers above already cover conversational-ai. */
export const featuredProjects = ['zipper-robot', 'pawnzi-scheme', 'bionic-hand', 'doppelganger', 'postweekly', 'olivy']

/** The three cards shown on the home page. */
export const homeProjects = ['zipper-robot', 'pawnzi-scheme', 'bionic-hand']

export const experience: Entry[] = [
  {
    when: '2026–',
    title: 'CHARM Lab, Stanford Robotics Center',
    href: 'https://charm.stanford.edu/',
    sub: 'Graduate Researcher · Prof. Allison M. Okamura',
    text: 'Human motion characterization for the Zipper Robot, with OptiTrack, IMUs and OpenCap. From January 2027, Research Assistant on a clinical motion capture project with Stanford Neurosurgery.',
  },
  {
    when: '2026',
    title: 'Stanford Department of Electrical Engineering',
    href: 'https://ee.stanford.edu/',
    sub: 'Course Assistant · EE 186 / CS 140M, Introduction to Embedded Systems',
    text: 'Supported embedded systems labs on STM32 (ARM Cortex-M) microcontrollers in C and assembly.',
  },
  {
    when: '2024–26',
    title: 'Sonetz',
    sub: 'Co-founder & Product Lead',
    text: 'B2B LLM platform that shipped four agentic products to 15 enterprise clients, backed by $600K+ in compute from NVIDIA, Intel, AWS, Microsoft and Google.',
  },
  {
    when: '2025–26',
    title: 'Tmaker',
    href: 'https://www.tmaker.io/',
    sub: 'Product & Growth Associate · Paris',
    text: 'Growth and operations across a four-product B2B SaaS portfolio with $1M+ ARR.',
  },
  {
    when: '2025–26',
    title: 'Deccan AI',
    href: 'https://www.deccan.ai/',
    sub: 'Applied AI Analyst',
    text: 'Evaluated and red-teamed LLM outputs for reasoning and safety, feeding RLHF post-training.',
  },
  {
    when: '2022–24',
    title: 'Council of Scientific and Industrial Research (CSIR)',
    href: 'https://www.csir.res.in/',
    sub: 'Research Lead · New Delhi',
    text: 'Field sensing and automated valve control to evaluate hybrid paddy and fish farming, which gave four times the fish yield of mono-crop baselines.',
  },
]

export const education: Entry[] = [
  {
    when: '2026–28',
    title: 'Stanford University',
    href: 'https://www.stanford.edu/',
    sub: 'MS in Management Science and Engineering',
    text: 'Expected June 2028.',
  },
  {
    when: '2022–26',
    title: 'Indira Gandhi Delhi Technical University',
    sub: 'B.Tech in Mechatronics Engineering',
    text: 'GPA 3.9/4.0, top 1% of the cohort.',
  },
]

export const awards: Entry[] = [
  { when: '2023', title: 'CSIR Invention Title', sub: 'Conferred by the Prime Minister of India', text: 'All India Rank 3 of 200K+ proposals.', highlight: true },
  { when: '2024, 25', title: 'Nutanix Spark Scholar', text: 'Only two-time recipient worldwide; 0.55% acceptance rate.' },
  { when: '2026', title: 'Zafin Aspire & Achieve Global Merit Scholar', text: '1 of 8 globally, for excellence in computer science.' },
  { when: '2026', title: 'K.C. Mahindra Scholar & J.N. Tata Scholar', text: 'Two of India’s most competitive national merit awards.' },
  { when: '2026', title: 'Global Finalist, HSBC India Business Case Programme', text: 'University of Hong Kong. Top 24 of 8,000+ teams.' },
]

export const leadership: Entry[] = [
  { when: '2026–', title: 'Stanford Founders', href: 'https://www.stanfordfounders.com/', sub: 'Vice President' },
  { when: '2025–26', title: '180 Degrees Consulting', href: 'https://www.180dc.org/', sub: 'Client Relations Director' },
  { when: '2022–25', title: 'Enactus', href: 'https://enactus.org/', sub: 'President' },
]
