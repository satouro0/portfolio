export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const reveal = {
  initial: { opacity: 0, y: 36, scale: 0.97, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: EASE },
};
