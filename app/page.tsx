import type { Metadata } from 'next';
import { AGENCY_BRAND } from '@/data/ecosystem';
import { ShowcaseHubClient } from '@/components/showcase/ShowcaseHubClient';

export const metadata: Metadata = {
  title: `${AGENCY_BRAND.studioName} — See Our Sample Websites`,
  description:
    'Explore live sample websites across Dental, Gym, Salon, Restaurant, Real Estate, Interior Design, Hotel & Resort, Coaching, Car Detailing, Spa, Hostel & PG, and Event Planner.',
};

export default function ShowcaseHomePage() {
  return <ShowcaseHubClient />;
}
