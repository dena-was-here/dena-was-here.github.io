/**
 * SkillGroup: a titled group of skills or tools (e.g. "Development", "Analytics").
 *
 * A11y notes:
 * - Heading + list, so it's announced as "list, 6 items" under a findable heading.
 * - Leave out `title` when the surrounding Section already names the group, so the
 *   same words aren't announced as two headings in a row.
 * - `tags` shows them as Tags; `pixels` one per line with a pixel bullet (decorative,
 *   drawn in CSS). Same semantics either way.
 */
import { Cluster } from '../../layout/Cluster';
import { Heading } from '../Heading';
import { List } from '../List';
import { Tag } from '../Tag';
import styles from './SkillGroup.module.css';

export interface SkillGroupProps {
  /** Omit when a parent Section already provides the heading. */
  title?: string;
  skills: string[];
  display?: 'tags' | 'pixels';
}

export function SkillGroup({ title, skills, display = 'tags' }: SkillGroupProps) {
  return (
    <div className={styles.group}>
      {title ? (
        <Heading level={3} size="xs">
          {title}
        </Heading>
      ) : null}
      {display === 'tags' ? (
        <Cluster as="ul" space="2xs">
          {skills.map((skill) => (
            <li key={skill}>
              <Tag>{skill}</Tag>
            </li>
          ))}
        </Cluster>
      ) : (
        <List variant="pixel">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </List>
      )}
    </div>
  );
}
