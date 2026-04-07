"use client";

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: any;
  splitType?: 'chars' | 'words' | 'lines';
  from?: any;
  to?: any;
  threshold?: number;
  rootMargin?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  tag?: any;
  onLetterAnimationComplete?: () => void;
  showCallback?: boolean;
  initialDelay?: number;
  animationActive?: boolean;
}

const SplitText = ({
  text,
  className = '',
  delay = 50,
  duration = 1.25,
  ease = [0.25, 1, 0.5, 1], // ease out quart
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'center',
  tag: Tag = 'p',
  onLetterAnimationComplete,
  showCallback,
  initialDelay = 0,
  animationActive = true
}: SplitTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold, margin: rootMargin as any });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated && animationActive) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated, animationActive]);

  let elements: string[] = [];
  if (splitType === 'chars') {
    elements = text.split('');
  } else if (splitType === 'words') {
    elements = text.split(' ');
  } else {
    elements = text.split('\n');
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: delay / 1000,
        delayChildren: initialDelay,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      ...from,
      opacity: from.opacity !== undefined ? from.opacity : 0, 
      y: from.y !== undefined ? from.y : '100%' 
    },
    visible: {
      ...to,
      opacity: to.opacity !== undefined ? to.opacity : 1,
      y: to.y !== undefined ? to.y : 0,
      transition: {
        duration: duration,
        ease: ease,
      },
    },
  };

  const renderContent = () => {
    return elements.map((item, index) => {
      const char = item === ' ' ? '\u00A0' : item;
      const isSpace = item === ' ';
      
      return (
        <span 
          key={index} 
          style={{ 
            display: 'inline-block', 
            overflow: 'hidden', 
            verticalAlign: 'bottom',
            marginRight: splitType === 'words' ? '0.3em' : (splitType === 'chars' && isSpace ? '0em' : '0')
          }}
        >
          <motion.span
            variants={itemVariants}
            style={{ display: 'inline-block', willChange: 'transform, opacity' }}
            onAnimationComplete={
              index === elements.length - 1 && onLetterAnimationComplete
                ? onLetterAnimationComplete
                : undefined
            }
          >
            {char}
          </motion.span>
        </span>
      );
    });
  };

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial="hidden"
      animate={hasAnimated ? "visible" : "hidden"}
      variants={containerVariants}
      className={className}
      style={{ textAlign, display: 'inline-block', whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}
    >
      <Tag style={{ margin: 0, padding: 0 }}>
        {renderContent()}
      </Tag>
    </motion.div>
  );
};

export default SplitText;
