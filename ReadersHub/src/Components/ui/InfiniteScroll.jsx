import React, { useEffect, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';

const InfiniteScroll = ({
  children,
  loadMore,
  hasMore,
  threshold = 0.1,
  loader = <div>Loading...</div>,
  endMessage = <div>No more items</div>,
  scrollableTarget = null,
}) => {
  const observerRef = useRef();
  const sentinelRef = useRef();

  const handleObserver = useCallback((entries) => {
    const [entry] = entries;
    if (entry.isIntersecting && hasMore) {
      loadMore();
    }
  }, [hasMore, loadMore]);

  useEffect(() => {
    const options = {
      root: scrollableTarget ? document.querySelector(scrollableTarget) : null,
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
  }, [handleObserver, scrollableTarget, threshold]);

  return (
    <div className="infinite-scroll-container">
      {children}
      <div ref={sentinelRef} className="infinite-scroll-sentinel" />
      {hasMore ? loader : endMessage}
    </div>
  );
};

InfiniteScroll.propTypes = {
  children: PropTypes.node.isRequired,
  loadMore: PropTypes.func.isRequired,
  hasMore: PropTypes.bool.isRequired,
  threshold: PropTypes.number,
  loader: PropTypes.node,
  endMessage: PropTypes.node,
  scrollableTarget: PropTypes.string,
};

export default InfiniteScroll;