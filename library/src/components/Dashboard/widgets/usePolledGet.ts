import { useEffect, useState } from 'react';
import useCancelToken from '../../../hooks/useCancelToken';
import { useStoreActions } from '../../../store';

const REFRESH_MS = 30000;

export default function usePolledGet<T>(path: string): T | null {
  const [data, setData] = useState<T | null>(null);
  const apiGet = useStoreActions((store) => store.api.get);
  const [, cancelToken] = useCancelToken();

  useEffect(() => {
    let active = true;
    setData(null);

    const run = (background: boolean) =>
      apiGet({
        path,
        params: {},
        cancelToken,
        background,
        silenceErrors: background,
        ignoreForbidden: true,
        successCallback: async (response) => {
          if (active) {
            setData(response as T);
          }
        },
      }).catch(() => undefined);

    run(false);

    const timer = setInterval(() => {
      if (!document.hidden) {
        run(true);
      }
    }, REFRESH_MS);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [apiGet, cancelToken, path]);

  return data;
}
