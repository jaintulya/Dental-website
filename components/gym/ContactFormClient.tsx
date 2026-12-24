'use client';

import { useSearchParams } from 'next/navigation';
import { FreeTrialForm } from '@/components/gym/FreeTrialForm';

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') ?? undefined;
  return <FreeTrialForm key={plan ?? 'default'} defaultPlan={plan} />;
}
