import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Home } from '@/pages/Home';
import { DeveloperPreloader } from '@/components/ui/DeveloperPreloader';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <DeveloperPreloader />
      <Home />
    </MotionConfig>
  );
};

export default App;
