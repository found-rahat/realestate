'use client';

import { ThemeProvider } from '../context/theme';
import PropertyPageContent from './page-content';

export default function PropertyPageClient() {
  return (
    <ThemeProvider>
      <PropertyPageContent />
    </ThemeProvider>
  );
}