import { createContext, createElement, useContext, useState, useCallback, useEffect } from 'react';

const CursorContext = createContext({
  isSupported: false,
  getCursorProps: () => ({}),
});

export function CursorProvider({ children }) {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const hoverCapable = window.matchMedia('(hover: hover)');

    const evaluate = () => {
      const supported = finePointer.matches && hoverCapable.matches;
      setIsSupported(supported);
      if (supported) {
        document.documentElement.classList.add('has-custom-cursor');
      } else {
        document.documentElement.classList.remove('has-custom-cursor');
      }
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    hoverCapable.addEventListener('change', evaluate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      finePointer.removeEventListener('change', evaluate);
      hoverCapable.removeEventListener('change', evaluate);
    };
  }, []);

  const getCursorProps = useCallback((type = 'default', extra = {}) => {
    return {
      'data-cursor': type,
      ...extra,
    };
  }, []);

  return createElement(
    CursorContext.Provider,
    { value: { isSupported, getCursorProps } },
    children
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
