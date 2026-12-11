import { useEffect, useState } from 'react';
import useCancelToken from '../../../hooks/useCancelToken';
import { useStoreActions } from '../../../store';

const REFRESH_MS = 30000;

export default function usePolledGet<T>(
  path: string,
  refreshMs = REFRESH_MS
): T | null {
  const [result, setResult] = useState<{ path: string; data: T } | null>(null);
  const apiGet = useStoreActions((store) => store.api.get);
  const [, cancelToken] = useCancelToken();

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;

    let loading = false;

    const run = (background: boolean) => {
      clearTimeout(timer);
      loading = true;

      apiGet({
        path,
        params: {},
        cancelToken,
        background,
        silenceErrors: background,
        ignoreForbidden: background,
        successCallback: async (response) => {
          if (active) {
            setResult({ path, data: response as T });
          }
        },
      })
        .catch(() => undefined)
        .finally(() => {
          loading = false;
          if (active) {
            timer = setTimeout(refresh, refreshMs);
          }
        });
    };

    const refresh = () => {
      if (!document.hidden && !loading) {
        run(true);
      }
    };

    document.addEventListener('visibilitychange', refresh);
    run(false);

    return () => {
      active = false;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [apiGet, cancelToken, path, refreshMs]);

  return result?.path === path ? result.data : null;
}
