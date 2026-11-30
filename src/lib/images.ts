/** What `import pic from './x.png?responsive'` gives you (vite-imagetools, as=picture). */
export interface Picture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}
