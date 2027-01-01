import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ContainerScrollProps {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
  className?: string;
  cardClassName?: string;
}

export const ContainerScroll: React.FC<ContainerScrollProps> = ({
  titleComponent,
  children,
  className,
  cardClassName,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const scaleDimensions: [number, number] = isMobile ? [0.88, 0.99] : [1.04, 1];

  const rotate = useTransform(
    scrollYProgress,
    [0.08, 0.52],
    prefersReduced ? [0, 0] : [18, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [0.08, 0.52],
    prefersReduced ? [1, 1] : scaleDimensions
  );
  const translate = useTransform(
    scrollYProgress,
    [0, 0.55],
    prefersReduced ? [0, 0] : [0, -48]
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex items-center justify-center px-4 sm:px-6 md:px-10 py-10 sm:py-16 md:py-24',
        className
      )}
    >
      <div className="relative w-full max-w-6xl mx-auto" style={{ perspective: '1000px' }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card
          rotate={rotate}
          translate={translate}
          scale={scale}
          className={cardClassName}
        >
          {children}
        </Card>
      </div>
    </div>
  );
};

export interface HeaderProps {
  translate: MotionValue<number>;
  titleComponent: string | React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ translate, titleComponent }) => {
  return (
    <motion.div
      style={{ translateY: translate }}
      className="max-w-4xl mx-auto text-center mb-8 md:mb-12"
    >
      {titleComponent}
    </motion.div>
  );
};

export interface CardProps {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  rotate,
  scale,
  children,
  className,
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        transformOrigin: '50% 0%',
        boxShadow:
          '0 0 0 1px rgba(255,255,255,0.08), 0 28px 90px rgba(0,0,0,0.92), 0 0 80px rgba(139,92,246,0.10)',
      }}
      className={cn(
        'mx-auto w-full border border-white/15 p-2 sm:p-3 md:p-4 bg-[#101118] rounded-[20px] sm:rounded-[26px] md:rounded-[30px] will-change-transform',
        className
      )}
    >
      <div className="h-full w-full overflow-hidden rounded-[14px] sm:rounded-[18px] md:rounded-[22px] bg-[#09090D] border border-white/[0.12]">
        {children}
      </div>
    </motion.div>
  );
};

export default ContainerScroll;
