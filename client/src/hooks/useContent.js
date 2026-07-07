import { useState, useEffect } from 'react';
import { fetchContent } from '../utils/api';

const cache = {};

export default function useContent(section) {
  const [data, setData] = useState(cache[section] || null);
  const [loading, setLoading] = useState(!cache[section]);

  useEffect(() => {
    if (cache[section]) {
      setData(cache[section]);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchContent(section)
      .then((res) => {
        const formatted = {};
        res.data.forEach((item) => {
          formatted[item.key] = item.value;
        });
        cache[section] = formatted;
        setData(formatted);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [section]);

  return { data, loading };
}
