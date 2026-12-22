// Identity and contact links, used by the nav, hero and footer.
export const profile = {
  name: 'Urja Kohli',
  /** Shown under the name. */
  affiliation: 'Management Science & Engineering @ Stanford',
  role: 'Graduate Researcher, CHARM Lab · Stanford Robotics Center',
  /** Optional headshot in public/media/, e.g. 'media/urja.jpg'. Leave empty to hide. */
  photo: 'media/urja-portrait.jpg',
  links: [
    { label: 'Email', icon: 'email', href: 'mailto:urja@stanford.edu' },
    { label: 'Google Scholar', icon: 'scholar', href: 'https://scholar.google.com/citations?user=eRdDKfAAAAAJ&hl=en' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/urja14kohli' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/urja-kohli04/' },
    { label: 'X', icon: 'x', href: 'https://x.com/urja_kohli' },
  ] as const,
  email: 'urja@stanford.edu',
}
