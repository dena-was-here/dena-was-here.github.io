/**
 * ProjectMeta: the facts of a case study (role, timeframe, team, tools, outcome).
 *
 * A11y notes:
 * - Built on DetailList: a <dl> with dt/dd pairs, so the pairing is announced properly.
 * - Tools are a nested list. Empty fields are left out rather than shown blank.
 */
import type { ReactNode } from 'react';
import { DetailList, type Detail } from '../DetailList';
import styles from './ProjectMeta.module.css';

export interface ProjectMetaProps {
  /** Dena's role on the project. (Not `role`, which means something else in JSX.) */
  position: string;
  timeframe: string;
  team?: string;
  tools?: string[];
  outcome?: ReactNode;
}

export function ProjectMeta({ position, timeframe, team, tools = [], outcome }: ProjectMetaProps) {
  const items: Detail[] = [
    { label: 'Role', value: position },
    { label: 'Timeframe', value: timeframe },
  ];
  if (team) items.push({ label: 'Team', value: team });
  if (tools.length) {
    items.push({
      label: 'Tools',
      value: (
        <ul className={styles.tools}>
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      ),
    });
  }
  if (outcome) items.push({ label: 'Outcome', value: outcome });
  return <DetailList items={items} />;
}
