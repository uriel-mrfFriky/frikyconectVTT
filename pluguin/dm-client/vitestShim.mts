/** The parts of Vitest the stand-ins touch, for the browser build. */
export const vi = { fn: <T,>(implementation?: T): T | (() => undefined) => implementation ?? (() => undefined) };
export const beforeAll = (run: () => void): void => run();
