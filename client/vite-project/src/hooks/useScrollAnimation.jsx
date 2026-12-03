import { useEffect, useState } from "react";

export const useScrollAnimation = () => {
  const [ref, setRef] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(false);
          setTimeout(() => setVisible(true), 50); // retrigger animation
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(ref);

    return () => observer.disconnect();
  }, [ref]);

  return [setRef, visible];
};