// The topics, in menu order. "photo" is the quiet block shown when a post has no photo.
export const topics = [
  { name: 'Fitness', slug: 'fitness', dot: 'var(--green)', photo: '#2f4133' },
  { name: 'Travel', slug: 'travel', dot: 'var(--blue)', photo: '#1f3d50' },
  { name: 'Food', slug: 'food', dot: 'var(--front)', photo: '#3a3a3a' },
  { name: 'Kitties', slug: 'kitties', dot: 'var(--gold)', photo: '#4d3f1c' },
  { name: 'Life', slug: 'life', dot: 'var(--coral)', photo: '#4f3235' },
];
export const topicOf = (name: string) => topics.find((t) => t.name === name)!;
