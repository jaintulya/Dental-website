import type { Metadata } from 'next';
import { ProjectsArchiveClient } from '@/components/interior-design/ProjectsArchiveClient';

export const metadata: Metadata = {
  title: 'Monograph Works',
  description:
    'Completed residential and hospitality interior monographs across Civil Lines, Shankar Nagar, Ramdaspeth, and Wardha Road (Sample Demo).',
};

export default function InteriorDesignProjectsPage() {
  return <ProjectsArchiveClient />;
}
