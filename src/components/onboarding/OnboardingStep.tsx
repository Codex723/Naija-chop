import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface OnboardingStepProps {
  children: ReactNode;
  direction?: 'forward' | 'backward';
}

export const OnboardingStep = ({ children, direction = 'forward' }: OnboardingStepProps) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        x: direction === 'forward' ? 40 : -40 
      }}
      animate={{ 
        opacity: 1, 
        x: 0 
      }}
      exit={{ 
        opacity: 0, 
        x: direction === 'forward' ? -40 : 40 
      }}
      transition={{ 
        duration: 0.4, 
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};
