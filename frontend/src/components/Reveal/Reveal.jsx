import { useEffect, useRef, useState } from 'react';

export default function Reveal({
  as: Component = 'div',
  className = '',
  direction = 'up',
  delay = 0,
  children,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const revealClass = `reveal reveal-${direction} ${isVisible ? 'is-visible' : ''} ${className}`.trim();

  return (
    <Component
      ref={ref}
      className={revealClass}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
}
