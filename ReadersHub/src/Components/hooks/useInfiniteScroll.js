import { useState, useEffect, useRef, useCallback } from 'react';

export const useInfiniteScroll = ({
  loading,
  hasMore,
  threshold = 0.1,
  onLoadMore,
}) => {
  const [isFetching, setIsFetching] = useState(false);
  const observerRef = useRef();
  const sentinelRef = useRef();

  const handleObserver = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !loading && hasMore && !isFetching) {
        setIsFetching(true);
        onLoadMore().finally(() => setIsFetching(false));
      }
    },
    [loading, hasMore, isFetching, onLoadMore]
  );

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '20px',
      threshold,
    };

    observerRef.current = new IntersectionObserver(handleObserver, options);
    if (sentinelRef.current) {
      observerRef.current.observe(sentinelRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleObserver, threshold]);

  return {
    sentinelRef,
    isFetching,
  };
};
