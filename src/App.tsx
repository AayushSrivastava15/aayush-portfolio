import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Home } from '@/pages/Home';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Home />
    </MotionConfig>
  );
};

export default App;
