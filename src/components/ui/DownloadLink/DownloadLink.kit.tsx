import { Cluster } from '../../layout/Cluster';
import { DownloadLink } from './DownloadLink';

export const meta = {
  name: 'DownloadLink',
  description:
    'A file link that says the type and size up front. The sample file is a tiny text file, standing in for the CV PDF.',
};

export default function DownloadLinkKit() {
  return (
    <Cluster>
      <DownloadLink href="/kit-sample.txt" label="Download sample" fileType="TXT" fileSize="1 KB" />
      <DownloadLink
        href="/kit-sample.txt"
        label="Download sample"
        fileType="TXT"
        fileSize="1 KB"
        appearance="button"
      />
    </Cluster>
  );
}
