'use client';

import { useSearchParams } from 'next/navigation';
import { type MealPlanId, RIVERHOUSE_DATA } from '@/data/hotel-resort';
import { ReservationInquiryForm } from './ReservationInquiryForm';

const VALID_MEALS: MealPlanId[] = ['breakfast', 'half-board', 'all-inclusive'];

export function ContactFormWithParams() {
  const searchParams = useSearchParams();
  const rawPavilion = searchParams.get('pavilion') ?? searchParams.get('suite') ?? '';
  const matchedPavilion =
    RIVERHOUSE_DATA.pavilions.find((p) => p.slug === rawPavilion)?.slug ??
    RIVERHOUSE_DATA.pavilions[0].slug;

  const rawNights = Number(searchParams.get('nights'));
  const validNights =
    Number.isFinite(rawNights) && rawNights >= 1 && rawNights <= 7 ? Math.round(rawNights) : 2;

  const rawMeal = searchParams.get('meal') as MealPlanId | null;
  const validMeal: MealPlanId =
    rawMeal && VALID_MEALS.includes(rawMeal) ? rawMeal : 'half-board';

  return (
    <ReservationInquiryForm
      initialPavilionSlug={matchedPavilion}
      initialNights={validNights}
      initialMealPlan={validMeal}
    />
  );
}
