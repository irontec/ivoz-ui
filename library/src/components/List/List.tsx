/* eslint-disable no-script-url */

import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import ErrorBoundary from '../../components/ErrorBoundary';
import EntityInterface, {
  foreignKeyResolverType,
} from '../../entities/EntityInterface';
import useCancelToken from '../../hooks/useCancelToken';
import useCurrentPathMatch from '../../hooks/useCurrentPathMatch';
import useRouteChain from '../../hooks/useRouteChain';
import findRoute from '../../router/findRoute';
import { RouteMap } from '../../router/routeMapParser';
import { isPropertyFk } from '../../services';
import EntityService from '../../services/entity/EntityService';
import { useStoreActions, useStoreState } from '../../store';
import { ROUTE_PAGE_KEY } from '../../store/route';
import ErrorMessage from '../shared/ErrorMessage';
import useFirstColumn from './Content/hook/useFirstColumn';
import { CriteriaFilterValues } from './Filter/ContentFilterDialog';
import {
  criteriaToQuerystring,
  encodeCriteria,
  getTotalItems,
  hasFilters,
  queryStringToCriteria,
} from './List.helpers';
import useQueryStringParams from './useQueryStringParams';

export type ListProps = EntityInterface & {
  path: string;
  routeMap: RouteMap;
  entityService: EntityService;
  foreignKeyResolver: () => Promise<foreignKeyResolverType>;
  className?: string;
};

const List = function (props: ListProps) {
  const {
    path,
    foreignKeyResolver,
    entityService,
    routeMap,
    className,
    List: EntityListDecorator,
  } = props;

  const location = useLocation();
  const match = useCurrentPathMatch();
  const params = useParams();
  const navigate = useNavigate();
  const currentRoute = findRoute(routeMap, match);
  const routeChain = useRouteChain({
    routeMap,
    match,
  });

  const [dataRequested, setHasBeenDataRequested] = useState(false);
  const reloadTimestamp = useStoreState((store) => store.list.reloadTimestamp);
  const resetList = useStoreActions((actions: any) => {
    return actions.list.reset;
  });

  const setRows = useStoreActions((actions: any) => {
    return actions.list.setRows;
  });

  const setHeaders = useStoreActions((actions: any) => {
    return actions.list.setHeaders;
  });

  const reqError = useStoreState((store) => store.api.errorMsg);
  const apiGet = useStoreActions((actions: any) => {
    return actions.api.get;
  });
  const defaultItemsPerPage = useStoreState(
    (state) => state.route.defaultItemsPerPage
  );
  const [mounted, cancelToken] = useCancelToken();

  const [criteriaIsReady, setCriteriaIsReady] = useState<boolean>(false);
  const queryStringCriteria: CriteriaFilterValues = useStoreState(
    (state) => state.route.queryStringCriteria
  );
  const currentPage = useStoreState((state) => state.route.page);
  const setQueryStringCriteria = useStoreActions((actions) => {
    return actions.route.setQueryStringCriteria;
  });

  const [prevPath, setPrevPath] = useState<string>('');
  useEffect(() => {
    resetList();
    setPrevPath(path);
  }, [path]);

  ////////////////////////////
  // Filters
  ////////////////////////////
  const currentQueryParams = useQueryStringParams();
  const filterBy: Array<string> = [];

  if (currentRoute?.filterBy) {
    filterBy.push(currentRoute.filterBy);
    filterBy.push(Object.values(params).pop() as string);
  }

  const ignoreColumn = filterBy[0];
  const [, firstColumnSpec] = useFirstColumn({
    entityService,
    ignoreColumn,
  });
  const isFirstColumnFk = isPropertyFk(firstColumnSpec);
  const preload = currentQueryParams.length > 0 || isFirstColumnFk;

  const filterValues: Array<string> = [];
  const entityFilterValues = currentRoute?.filterValues || {};
  for (const idx in entityFilterValues) {
    const value = entityFilterValues[idx];
    if (Array.isArray(value)) {
      for (const valueInArray of value) {
        filterValues.push(`${idx}[]=${valueInArray}`);
      }
      continue;
    }

    const param = value !== null ? `${idx}=${value}` : `${idx}`;

    filterValues.push(param);
  }

  const filterByStr = filterBy.join('[]=');
  const reqQuerystring = currentQueryParams.join('&');
  const [prevReqQuerystring, setPrevReqQuerystring] = useState<string | null>(
    null
  );

  useEffect(() => {
    // Path change listener
    if (reqQuerystring === prevReqQuerystring) {
      return;
    }

    setPrevReqQuerystring(reqQuerystring);
    setQueryStringCriteria(encodeCriteria(queryStringToCriteria()));
    setCriteriaIsReady(true);
  }, [
    reqQuerystring,
    prevReqQuerystring,
    setPrevReqQuerystring,
    setQueryStringCriteria,
    setCriteriaIsReady,
  ]);

  useEffect(() => {
    // Criteria change listener
    if (reqQuerystring !== prevReqQuerystring) {
      return;
    }
    const newReqQuerystring = criteriaToQuerystring(queryStringCriteria);

    if (reqQuerystring === newReqQuerystring) {
      return;
    }

    let referrer = location.pathname;
    if (newReqQuerystring) {
      referrer += `?${newReqQuerystring}`;
    }

    // Change path
    navigate(
      {
        pathname: location.pathname,
        search: newReqQuerystring,
      },
      {
        state: {
          referrer,
        },
      }
    );
  }, [
    reqQuerystring,
    prevReqQuerystring,
    location.pathname,
    queryStringCriteria,
    history,
  ]);

  // Latest values for the fetch callback, without re-triggering the fetch
  const latestRef = useRef({
    queryStringCriteria,
    currentPage,
    setQueryStringCriteria,
  });
  latestRef.current = {
    queryStringCriteria,
    currentPage,
    setQueryStringCriteria,
  };

  useEffect(() => {
    if (!mounted) {
      return;
    }

    setHasBeenDataRequested(false);
    // Fetch data request
    if (!criteriaIsReady) {
      return;
    }

    const qsEncoder = (item: string) =>
      item
        .split('=')
        .map((val) => encodeURIComponent(val))
        .join('=');

    let reqPath = path;
    if (currentQueryParams.length) {
      reqPath =
        path +
        '?' +
        [...currentQueryParams, ...filterValues, filterByStr]
          .map(qsEncoder)
          .join('&');
    } else if (filterByStr || filterValues.length > 0) {
      reqPath =
        path + '?' + [...filterValues, filterByStr].map(qsEncoder).join('&');
    }

    let page = currentQueryParams.find(
      (str: string) => str.indexOf('_page=') === 0
    );
    if (!page) {
      page = encodeURI(`_page=1`);
      const glue = reqPath.indexOf('?') !== -1 ? '&' : '?';

      reqPath += `${glue}${page}`;
    }

    let itemsPerPage = currentQueryParams.find(
      (str: string) => str.indexOf('_itemsPerPage=') === 0
    );
    if (!itemsPerPage) {
      itemsPerPage = encodeURI(`_itemsPerPage=${defaultItemsPerPage}`);
      const glue = reqPath.indexOf('?') !== -1 ? '&' : '?';

      reqPath += `${glue}${itemsPerPage}`;
    }

    let orderBy = currentQueryParams.find(
      (str: string) => str.indexOf('_order[') === 0
    );
    if (!orderBy && entityService.getOrderBy() !== '') {
      orderBy = encodeURI(
        `_order[${entityService.getOrderBy()}]=${entityService.getOrderDirection()}`
      );

      const glue = reqPath.indexOf('?') !== -1 ? '&' : '?';

      reqPath += `${glue}${orderBy}`;
    }

    let stale = false;

    apiGet({
      path: reqPath,
      cancelToken,
      successCallback: async (data: any, headers: any) => {
        if (stale || !mounted) {
          return;
        }

        if (headers) {
          setHeaders(headers);
        }

        const totalItems = getTotalItems(headers);
        const latest = latestRef.current;
        const criteriaMatchUrl =
          criteriaToQuerystring(latest.queryStringCriteria) ===
          criteriaToQuerystring(encodeCriteria(queryStringToCriteria()));
        if (
          criteriaMatchUrl &&
          !data.length &&
          totalItems > 0 &&
          latest.currentPage > 1
        ) {
          latest.setQueryStringCriteria(
            latest.queryStringCriteria.filter(
              (criteria) => criteria.name !== ROUTE_PAGE_KEY
            )
          );

          return;
        }

        setRows(data);

        foreignKeyResolver().then((foreignKeyResolver) => {
          foreignKeyResolver({
            data,
            allowLinks: true,
            entityService,
            cancelToken,
          }).then((data: any) => {
            if (stale || !mounted) {
              return;
            }

            const fixedData = [];
            for (const idx in data) {
              fixedData.push(data[idx]);
            }

            setRows(fixedData);
          });
        });

        setHasBeenDataRequested(true);
      },
    });

    return () => {
      stale = true;
    };
  }, [
    foreignKeyResolver,
    entityService,
    criteriaIsReady,
    path,
    currentQueryParams,
    apiGet,
    reqQuerystring,
    filterByStr,
    cancelToken,
    mounted,
    reloadTimestamp,
  ]);

  const rows = useStoreState((state) => state.list.rows);
  const headers = useStoreState((state) => state.list.headers);

  if (prevPath !== path) {
    return null;
  }

  if (!criteriaIsReady || !mounted || !dataRequested) {
    return null;
  }

  const hasItems = getTotalItems(headers) > 0;
  const empty = !rows?.length && !hasItems && !hasFilters(queryStringCriteria);

  return (
    <div className={className}>
      <ErrorBoundary>
        <EntityListDecorator
          empty={empty}
          childEntities={currentRoute?.children || []}
          path={path}
          ignoreColumn={ignoreColumn}
          preloadData={preload}
          entityService={entityService}
          cancelToken={cancelToken}
          match={match}
          routeChain={routeChain}
          location={location}
        />
        {reqError && <ErrorMessage message={reqError} />}
      </ErrorBoundary>
    </div>
  );
};

export default List;
