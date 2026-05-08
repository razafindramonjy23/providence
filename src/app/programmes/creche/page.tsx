import type { Metadata } from 'next';
import { translations } from '@/lib/i18n';
import EarlyYearsProgramPage from '@/components/programmes/EarlyYearsProgramPage';

export const metadata: Metadata = {
  title: translations.fr.earlyYears.nursery.metaTitle,
  description: translations.fr.earlyYears.nursery.metaDescription,
};

export default function CrechePage() {
  return <EarlyYearsProgramPage programId="nursery" />;
}
