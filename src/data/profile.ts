/**
 * Everything the business card says. Edit here; there is no other content source.
 */
export const site = {
  title: 'Ethan Chang',
  description: 'Ethan Chang builds native iOS apps and AI tools for thinking and getting things done.',
  url: 'https://ethanchang.io',
} as const;

export const profile = {
  name: 'Ethan Chang',
  chineseName: '张峻源',
  /** Cycled under the name, one at a time. */
  roles: ['iOS developer', 'AI tool maker', 'Note-taking nerd'],
  bio: 'I build native iOS apps and AI tools that help people think and get things done.',
  email: 'hey@ethanchang.io',
  links: [
    { label: 'GitHub', url: 'https://github.com/ethanchangit' },
    { label: 'X', url: 'https://x.com/ethanchang_' },
  ],
} as const;
