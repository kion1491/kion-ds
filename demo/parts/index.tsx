import type { Part } from '../kit';
import { ACTION } from './action';
import { CHOICE } from './choice';
import { DATA } from './data';
import { DISPLAY } from './display';
import { INPUT } from './input';
import { LAYOUT } from './layout';
import { OVERLAY } from './overlay';

/** demo/components.json의 slug마다 하나 */
export const VIEWS: Record<string, Part> = { ...LAYOUT, ...ACTION, ...INPUT, ...CHOICE, ...OVERLAY, ...DATA, ...DISPLAY };
export { FRAMES } from './layout';
