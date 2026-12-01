import { useStoreActions, useStoreState } from 'store';
import { ROUTE_PAGE_KEY } from '../../../store/route';
import _ from '../../../services/translations/translate';
import { hasFilters, isFilter } from '../List.helpers';

export interface NoResultsProps {
  className?: string;
}

export const NoResults = (props: NoResultsProps): JSX.Element => {
  const { className } = props;

  const queryStringCriteria = useStoreState(
    (state) => state.route.queryStringCriteria
  );
  const setQueryStringCriteria = useStoreActions(
    (actions) => actions.route.setQueryStringCriteria
  );

  const clearFilters = () => {
    setQueryStringCriteria(
      queryStringCriteria.filter(
        (criteria) => !isFilter(criteria) && criteria.name !== ROUTE_PAGE_KEY
      )
    );
  };

  return (
    <div className={className ? `${className} no-results` : 'no-results'}>
      <p>{_('No results found')}</p>
      {hasFilters(queryStringCriteria) && (
        <button type='button' onClick={clearFilters} className='link'>
          {_('Clear all filters')}
        </button>
      )}
    </div>
  );
};

export default NoResults;
