import { useState, useEffect, useCallback } from 'react';

export interface KPIDataPoint {
  value: number;
  label: string;
  unit: string;
  description: string;
  trend: number;
  history: number[];
}

export interface KPIDataResponse {
  timestamp: string;
  version: number;
  kpis: {
    mae: KPIDataPoint;
    mape: KPIDataPoint;
    errorReduction: KPIDataPoint;
    r2Score: KPIDataPoint;
  };
}

export interface UseKPIDataOptions {
  /** Polling interval in milliseconds (default: 30000 = 30 seconds) */
  pollInterval?: number;
  /** Enable/disable polling (default: true) */
  enablePolling?: boolean;
  /** API endpoint (default: '/kpi-data.json') */
  endpoint?: string;
}

export interface UseKPIDataReturn {
  /** Current KPI data */
  data: KPIDataResponse | null;
  /** Loading state */
  loading: boolean;
  /** Error state */
  error: Error | null;
  /** Manually trigger a refresh */
  refresh: () => Promise<void>;
  /** Last successful fetch timestamp */
  lastUpdated: Date | null;
  /** Whether a poll is currently in progress */
  isPolling: boolean;
}

/**
 * Custom hook for fetching and polling KPI data from a JSON API endpoint.
 * 
 * Features:
 * - Automatic polling with configurable interval
 * - Manual refresh capability
 * - Loading and error states
 * - Timestamp tracking for last update
 * - Graceful error handling with data persistence
 */
export function useKPIData(options: UseKPIDataOptions = {}): UseKPIDataReturn {
  const {
    pollInterval = 30000,
    enablePolling = true,
    endpoint = '/kpi-data.json',
  } = options;

  const [data, setData] = useState<KPIDataResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isPolling, setIsPolling] = useState(false);

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setIsPolling(true);
    setError(null);

    try {
      const response = await fetch(endpoint, {
        cache: 'no-store',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json: KPIDataResponse = await response.json();
      
      // Validate response structure
      if (!json.kpis || !json.timestamp) {
        throw new Error('Invalid data structure received from API');
      }

      setData(json);
      setLastUpdated(new Date(json.timestamp));
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      console.error('[KPI Data] Fetch failed:', error);
    } finally {
      setLoading(false);
      setIsPolling(false);
    }
  }, [endpoint]);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Polling setup
  useEffect(() => {
    if (!enablePolling) return;

    const interval = setInterval(() => {
      fetchData(true); // Silent polling
    }, pollInterval);

    return () => clearInterval(interval);
  }, [enablePolling, pollInterval, fetchData]);

  // Refresh function for manual trigger
  const refresh = useCallback(async () => {
    await fetchData(false);
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refresh,
    lastUpdated,
    isPolling,
  };
}

/**
 * Hook for getting formatted KPI display values
 */
export function useKPIValues(data: KPIDataResponse | null) {
  if (!data) return null;

  return {
    mae: {
      ...data.kpis.mae,
      displayValue: data.kpis.mae.value.toFixed(2),
      displayTrend: data.kpis.mae.trend >= 0 ? `+${(data.kpis.mae.trend * 100).toFixed(1)}%` : `${(data.kpis.mae.trend * 100).toFixed(1)}%`,
    },
    mape: {
      ...data.kpis.mape,
      displayValue: data.kpis.mape.value.toFixed(2),
      displayTrend: data.kpis.mape.trend >= 0 ? `+${(data.kpis.mape.trend * 100).toFixed(1)}%` : `${(data.kpis.mape.trend * 100).toFixed(1)}%`,
    },
    errorReduction: {
      ...data.kpis.errorReduction,
      displayValue: data.kpis.errorReduction.value.toFixed(0),
      displayTrend: data.kpis.errorReduction.trend >= 0 ? `+${(data.kpis.errorReduction.trend * 100).toFixed(1)}%` : `${(data.kpis.errorReduction.trend * 100).toFixed(1)}%`,
    },
    r2Score: {
      ...data.kpis.r2Score,
      displayValue: data.kpis.r2Score.value.toFixed(2),
      displayTrend: data.kpis.r2Score.trend >= 0 ? `+${(data.kpis.r2Score.trend * 100).toFixed(1)}%` : `${(data.kpis.r2Score.trend * 100).toFixed(1)}%`,
    },
  };
}