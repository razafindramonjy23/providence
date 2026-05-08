import type { Metadata } from 'next';
import { translations } from '@/lib/i18n';
import EarlyYearsProgramPage from '@/components/programmes/EarlyYearsProgramPage';

export const metadata: Metadata = {
  title: translations.fr.earlyYears.daycare.metaTitle,
  description: translations.fr.earlyYears.daycare.metaDescription,
};

export default function GarderiePage() {
  return <EarlyYearsProgramPage programId="daycare" />;
}
