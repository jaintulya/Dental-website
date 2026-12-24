import type { Metadata } from 'next';
import { TreatmentsDirectoryClient } from '@/components/dental/TreatmentsDirectoryClient';

export const metadata: Metadata = {
  title: 'Treatments & Fee Ledger',
  description:
    'Published ₹ fee ranges, durations, and clinical protocols for microscope root canals, dental implants, porcelain veneers, clear aligners, and preventive care at Toothwright Dental Practice, E-3 Quarter, Bhopal.',
};

export default function DentistTreatmentsPage() {
  return <TreatmentsDirectoryClient />;
}
