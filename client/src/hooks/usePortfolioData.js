import { useCallback, useEffect, useState } from 'react';
import { portfolioApi } from '../services/api';

export function usePortfolioData() {
  const [data, setData] = useState({
    projects: [],
    skills: [],
    education: [],
    certificates: [],
    achievements: [],
    githubProfile: null,
    siteConfig: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await portfolioApi.getAll();
      setData(res);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load portfolio data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { ...data, loading, error, refetch };
}
