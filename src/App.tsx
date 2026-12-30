import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { Home } from '@/pages/Home';
import { DeveloperPreloader } from '@/components/ui/DeveloperPreloader';
import { detectPerformanceProfile } from '@/lib/devicePerformance';

export const App: React.FC = () => {
  useEffect(() => {
    const profile = detectPerformanceProfile();
    document.documentElement.classList.toggle('low-spec', profile.isLowSpec);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <DeveloperPreloader />
      <Home />
      <Analytics />
    </MotionConfig>
  );
};

export default App;
