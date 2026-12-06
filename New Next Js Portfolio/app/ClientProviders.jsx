'use client';

import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './components/ThemeProvider';
import AIAssistant from './components/AIAssistant/AIAssistant';

export default function ClientProviders({ children }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        {children}
        <AIAssistant />
      </MotionConfig>
    </ThemeProvider>
  );
}
