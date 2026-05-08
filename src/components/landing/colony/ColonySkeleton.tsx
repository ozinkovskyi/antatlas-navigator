// Empty placeholder for AntColonyHero — matches the canvas height to prevent
// layout shift while the lazy chunk loads. No frame, no text, no buttons —
// the area simply shows the page background until the real component mounts.

const ColonySkeleton = () => (
  <div
    aria-hidden="true"
    className="relative w-full"
    style={{ height: "min(600px, 60vw)" }}
  />
);

export default ColonySkeleton;
