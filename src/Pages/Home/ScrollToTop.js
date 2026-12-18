import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    // Only scroll to top if there is no hash or state.scrollTo targeting a specific section
    if (!hash && !state?.scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, state]);

  return null;
};

export default ScrollToTop;
