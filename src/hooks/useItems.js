import { useCallback, useEffect, useRef, useState } from 'react';
import { listItems, subscribeToItems } from '../services/itemService';
import usePreferences from './usePreferences';
import { PAGE_SIZE } from '../utils/config';

// Loads posts and keeps them up to date.
//  - Public feed:  useItems({ search, type, category })
//  - My posts:     useItems({ userId, pageSize: 500 })
// "Load more" works by asking for a bigger limit.
export default function useItems({
  search = '',
  type = 'all',
  category = 'all',
  userId = null,
  pageSize = PAGE_SIZE,
} = {}) {
  const { realtimeEnabled } = usePreferences();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // The limit resets to one page whenever the filters change.
  const filterKey = JSON.stringify([search, type, category, userId]);
  const [limitState, setLimitState] = useState({ key: filterKey, limit: pageSize });
  const limit = limitState.key === filterKey ? limitState.limit : pageSize;

  const requestId = useRef(0);

  const fetchItems = useCallback(
    async (silent = false) => {
      requestId.current += 1;
      const thisRequest = requestId.current;
      if (!silent) setLoading(true);
      try {
        const result = await listItems({ search, type, category, userId, limit });
        if (thisRequest !== requestId.current) return; // a newer request replaced this one
        setItems(result.items);
        setTotal(result.total);
        setError('');
      } catch (err) {
        if (thisRequest !== requestId.current) return;
        setError(err.message || 'Could not load items.');
      } finally {
        if (thisRequest === requestId.current) setLoading(false);
      }
    },
    [search, type, category, userId, limit]
  );

  useEffect(() => {
    fetchItems(false);
  }, [fetchItems]);

  // Always call the newest fetchItems from the realtime listener.
  const latestFetch = useRef(fetchItems);
  useEffect(() => {
    latestFetch.current = fetchItems;
  }, [fetchItems]);

  useEffect(() => {
    if (!realtimeEnabled) return undefined;
    return subscribeToItems(() => latestFetch.current(true));
  }, [realtimeEnabled]);

  const loadMore = useCallback(() => {
    setLimitState({ key: filterKey, limit: limit + pageSize });
  }, [filterKey, limit, pageSize]);

  const refresh = useCallback(() => fetchItems(false), [fetchItems]);

  return { items, total, loading, error, hasMore: items.length < total, loadMore, refresh };
}
