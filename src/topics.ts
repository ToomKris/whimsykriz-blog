// The six topics, in menu order. "photo" is the quiet block shown when a post has no photo.
export const topics = [
  { name: 'Wellness', slug: 'wellness', dot: 'var(--green)', photo: '#2f4133' },
  { name: 'Fitness', slug: 'fitness', dot: 'var(--blue)', photo: '#1f3d50' },
  { name: 'Cats', slug: 'cats', dot: 'var(--gold)', photo: '#4d3f1c' },
  { name: 'My life', slug: 'my-life', dot: 'var(--coral)', photo: '#1f3d50' },
  { name: 'Travel', slug: 'travel', dot: 'transparent', photo: '#2f4133' },
  { name: 'Food', slug: 'food', dot: 'var(--front)', photo: '#4f3235' },
];
export const topicOf = (name: string) => topics.find((t) => t.name === name)!;
