export const projects = [
  {
    name: 'Causana',
    slug: 'causana-temporal-causal-inference-explorer',
    summary: 'Explore how changes in one time series influence another over time.',
    details: 'Upload a dataset, configure time lags, and explore the results as an interactive graph. A Go job runner handles concurrent analyses behind an API gateway.',
    stack: ['FastAPI', 'Go', 'Python'],
    cover: '/projects/causana.webp',
    screenshots: [],
  },
  {
    name: 'Convidat',
    slug: 'convidat-ai-powered-sustainable-tourism-platform',
    summary: 'Plan lower-impact trips with personalized city and stay recommendations.',
    details: 'A recommendation model matches travelers with destinations. The trip planner brings together seasonal rankings, carbon estimates, itineraries, and budgets.',
    stack: ['React', 'Node.js', 'Flask'],
    cover: '/projects/convidat.webp',
    screenshots: Array.from({ length: 7 }, (_, i) => `/projects/convidat${i + 1}.png`),
  },
  {
    name: 'OccluFix',
    slug: 'occlufix-face-inpainting-with-perceptual-and-adversarial-losses',
    summary: 'Reconstruct missing regions in portraits with a deep learning model.',
    details: 'A modified U-Net trained on CelebA uses perceptual and adversarial losses to recover facial structure and reduce visual artifacts.',
    stack: ['Python', 'U-Net', 'PatchGAN'],
    cover: '/projects/occlufix.webp',
    screenshots: Array.from({ length: 3 }, (_, i) => `/projects/occlufix${i + 1}.png`),
  },
];

export function repository(project) {
  return `https://github.com/xorhaan/${project.name}`;
}
