import { Grid } from './Grid';

export const meta = {
  name: 'Grid',
  description:
    'Auto-fit grid with no breakpoints. Columns come and go with the space. Used for the tool groups on the CV.',
};

const cells = [1, 2, 3, 4, 5, 6];

export default function GridKit() {
  return (
    <Grid>
      {cells.map((n) => (
        <p key={n} data-kit-box>
          #{n}
        </p>
      ))}
    </Grid>
  );
}
