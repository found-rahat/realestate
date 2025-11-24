'use client';

import { ThemeProvider } from '../context/theme';
import PropertiesPageContent from './page-content';

export default function PropertiesPageClient() {
  return (
    <ThemeProvider>
      <PropertiesPageContent />
    </ThemeProvider>
  );
}