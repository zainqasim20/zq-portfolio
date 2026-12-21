// Tiny shared store between the DOM (scroll, sections) and the WebGL scene.
// Plain mutable object: read every frame, no React re-renders.
//
// Scene states (see ZQScene): 0 ZQ · 1 Design layers · 2 Development code
// · 3 AI nodes · 4 Motion frames · 5 ZQ reassembled.
export const sceneStore = {
  /** Continuous state, 0..5, from scroll position. */
  p: 0,
  /** 0..1: should the canvas be visible here. */
  visible: 1,
  /** Horizontal anchor: -1 left, 0 centre, 1 right. */
  side: 1,
  /** Pointer in -1..1. */
  px: 0,
  py: 0,
  ready: false,
  mobile: false,
};
