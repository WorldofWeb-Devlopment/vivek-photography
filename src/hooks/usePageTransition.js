import { createContext, createElement, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';

const PageTransitionContext = createContext({
  displayedLocation: null,
  pendingLocation: null,
  isTransitioning: false,
  isCurtainCovering: false,
  transitionId: 0,
  commitRouteSwap: () => {},
  releaseCurtainReveal: () => {},
  completeTransition: () => {},
  registerLenis: () => {},
  scrollToTop: () => {},
  scrollToPosition: () => {},
});

export function PageTransitionProvider({ children }) {
  const routerLocation = useLocation();
  const [displayedLocation, setDisplayedLocation] = useState(routerLocation);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isCurtainCovering, setIsCurtainCovering] = useState(false);
  const [transitionId, setTransitionId] = useState(0);

  const lenisRef = useRef(null);
  const targetLocationRef = useRef(routerLocation);
  const isFirstMount = useRef(true);

  const registerLenis = useCallback((lenisInstance) => {
    lenisRef.current = lenisInstance;
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate });
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const scrollToPosition = useCallback((target, options = {}) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, options);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      targetLocationRef.current = routerLocation;
      return;
    }

    const prevTarget = targetLocationRef.current;
    if (
      prevTarget.pathname === routerLocation.pathname &&
      prevTarget.search === routerLocation.search
    ) {
      return;
    }

    targetLocationRef.current = routerLocation;
    setIsTransitioning(true);
    setIsCurtainCovering(true);
    setTransitionId((id) => id + 1);

    if (lenisRef.current) {
      lenisRef.current.stop();
    }
  }, [routerLocation]);

  const commitRouteSwap = useCallback(() => {
    setDisplayedLocation(targetLocationRef.current);
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, []);

  const releaseCurtainReveal = useCallback(() => {
    setIsCurtainCovering(false);
  }, []);

  const completeTransition = useCallback(() => {
    setIsCurtainCovering(false);
    setIsTransitioning(false);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.start();
    }
  }, []);

  return createElement(
    PageTransitionContext.Provider,
    {
      value: {
        displayedLocation,
        pendingLocation: routerLocation,
        isTransitioning,
        isCurtainCovering,
        transitionId,
        commitRouteSwap,
        releaseCurtainReveal,
        completeTransition,
        registerLenis,
        scrollToTop,
        scrollToPosition,
      },
    },
    children
  );
}

export function usePageTransition() {
  return useContext(PageTransitionContext);
}
