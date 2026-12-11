/** Curated Unsplash stills for prototype frames (stable photo ids). */
const q = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const shots = {
  /* Soft paint / pigment / gallery — not offices or server rooms. */
  studio: q("photo-1541701494587-cb58502866ab", 1800),
  desk: q("photo-1513364776144-60967b0f800f", 1400),
  facade: q("photo-1579783902614-a3fb3927b6a5", 1600),
  materials: q("photo-1618005182384-a83a8bd57fbe", 1400),
  editorial: q("photo-1513542789411-b6a5d4f31634", 1400),
  gallery: q("photo-1513364776144-60967b0f800f", 1400),
  quiet: q("photo-1452860606245-08befc0ff44b", 900),
  paper: q("photo-1455390582262-044cdead277a", 1200),
  night: q("photo-1519681393784-d120267933ba", 1600),
};
