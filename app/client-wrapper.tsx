'use client';

import { ThemeProvider } from './context/theme';
import HomePageContent from './page-content';

export default function HomePageClient() {
  return (
    <ThemeProvider>
      <HomePageContent />
    </ThemeProvider>
  );
}