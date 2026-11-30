/**
 * Tabs: switch between panels of related content in one spot.
 *
 * A11y notes:
 * - React Aria Tabs: tablist/tab/tabpanel roles, arrow keys move between tabs, Home/End jump,
 *   Tab moves into the active panel. Selection follows focus.
 * - `label` names the tab list (e.g. "Project views").
 * - The selected tab is shown by a thick underline AND bolder text, not colour alone.
 * - Don't use tabs for page navigation; that's Nav.
 */
import type { ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs as AriaTabs } from 'react-aria-components';
import styles from './Tabs.module.css';

export interface TabItem {
  id: string;
  label: ReactNode;
  content: ReactNode;
}

export interface TabsProps {
  label: string;
  items: TabItem[];
  defaultSelectedKey?: string;
}

export function Tabs({ label, items, defaultSelectedKey }: TabsProps) {
  return (
    <AriaTabs className={styles.tabs} defaultSelectedKey={defaultSelectedKey}>
      <TabList aria-label={label} className={styles.list}>
        {items.map((item) => (
          <Tab key={item.id} id={item.id} className={styles.tab}>
            {item.label}
          </Tab>
        ))}
      </TabList>
      {items.map((item) => (
        <TabPanel key={item.id} id={item.id} className={styles.panel}>
          {item.content}
        </TabPanel>
      ))}
    </AriaTabs>
  );
}
