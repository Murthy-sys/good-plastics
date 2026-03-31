declare module '*.css' {}
declare module 'lenis' {
  export default class Lenis {
    constructor(options?: {
      lerp?: number;
      smoothWheel?: boolean;
      duration?: number;
      easing?: (t: number) => number;
    });
    raf(time: number): void;
    destroy(): void;
    on(event: string, callback: (...args: any[]) => void): void;
    scrollTo(target: string | number | HTMLElement, options?: Record<string, any>): void;
  }
}
