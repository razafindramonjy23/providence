import type { Metadata } from 'next';
import { translations } from '@/lib/i18n';
import EarlyYearsProgramPage from '@/components/programmes/EarlyYearsProgramPage';

export const metadata: Metadata = {
  title: translations.fr.earlyYears.preschool.metaTitle,
  description: translations.fr.earlyYears.preschool.metaDescription,
};

export default function PrescolairePage() {
  return <EarlyYearsProgramPage programId="preschool" />;
}
