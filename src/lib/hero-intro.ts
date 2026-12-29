/**
 * Shared start signal for the home hero. HeroWalk settles it once: `true` when
 * the walk-in video starts playing, `false` when it is skipped (reduced motion,
 * data saver, slow network, no autoplay). The falling letters wait for it so
 * Zain can look at them while they land.
 */
let settle: (walking: boolean) => void;
let over = false; // the walk-in plays once per page load
const signal = new Promise<boolean>((r) => (settle = r));

export const heroWalkOver = () => over;
export const endHeroWalk = () => void (over = true);
export const settleHeroIntro = (walking: boolean) => settle(walking);
export const whenHeroStarts = () => (over ? Promise.resolve(false) : signal);
