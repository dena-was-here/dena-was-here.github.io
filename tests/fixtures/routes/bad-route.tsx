// DELIBERATELY BAD. tests/guardrails.test.ts lints this as if it were a page in
// src/routes and asserts every rule below fires. Do not fix it.
import { motion } from 'motion/react';
import '../styles/page.css';
import { Something } from './sibling-route';

export default function BadRoute() {
  return (
    <div style={{ padding: 12 }}>
      <h2>Raw heading</h2>
      <img src="/photo.jpg" />
      <button type="button">Raw button</button>
      <motion.p animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: [0.1, 0, 0, 1] }}>
        <Something />
      </motion.p>
    </div>
  );
}
