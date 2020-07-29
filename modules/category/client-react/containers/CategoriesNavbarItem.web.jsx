import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';
import { Link } from 'react-router-dom';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { Button, PageLayout } from '@gqlapp/look-client-react';
import settings from '@gqlapp/config';

// import UsersFilterView from '../components/UsersFilterView';
import CategoriesNavbarItemComponent from '../components/CategoriesNavbarItemComponent';
// import { useCategoriesWithSubscription } from './withSubscription';
import {
  // withFilterUpdating,
  // withOrderByUpdating,
  withCategories,
  // withCategoriesDeleting,
  // withCategoriesState,
  // updateCategoriesState
} from './CategoryOperations';

const CategoriesNavbarItem = props => {
  const { t } = props;
 
  console.log('categories props', props);

  return (
    <>

      {!props.loading && (<CategoriesNavbarItemComponent {...props} />)}
    </>
  );
};

CategoriesNavbarItem.propTypes = {
  categoriesUpdated: PropTypes.object,
  updateQuery: PropTypes.func,
  t: PropTypes.func,
  subscribeToMore: PropTypes.func,
  filter: PropTypes.object
};

export default compose(
  // withCategoriesState,
  withCategories,
  // withCategoriesDeleting,
  // withOrderByUpdating,
  // withFilterUpdating
)(translate('category')(CategoriesNavbarItem));
