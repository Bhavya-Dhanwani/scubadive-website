/**
 * What components and the stage share. A component hands its scene over here and the
 * stage plays it, so there is one animation loop for the whole page.
 */
export type Play = (progress: number) => void;

export const scenes = new Map<HTMLElement, Play>();

/** The drop's mood: when it was last touched, and whether it sleeps. */
export const mood = { poked: -1e9, asleep: false };

/** Makes the drop wobble, as when it is touched or has just done something. */
export const poke = () => {
  mood.poked = performance.now();
};
