import type { Space } from '../../lib/space';
import styles from './space.module.css';

export const gapClass = (space: Space): string => styles[`gap-${space}`] ?? '';
