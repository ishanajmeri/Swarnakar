import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';
import { Link } from 'react-router-dom';
import {message} from 'antd';
import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { Button, PageLayout } from '@gqlapp/look-client-react';
import settings from '@gqlapp/config';

// import UsersFilterView from '../components/UsersFilterView';
import CategoriesListView from '../components/CategoriesListView';
import { useCategoriesWithSubscription } from './withSubscription';
import {
  // withFilterUpdating,
  // withOrderByUpdating,
  withCategories,
  withCategoryDeleting,
  // withCategoriesState,
  updateCategoriesState
} from './CategoryOperations';

const Categories = props => {
  const { t, updateQueryCategories, subscribeToMore } = props;
  const filter = { isActive: true };
  const categoriesUpdated = useCategoriesWithSubscription(subscribeToMore, filter);

  useEffect(() => {
    if (categoriesUpdated) {
      updateCategoriesState(categoriesUpdated, updateQueryCategories);
    }
  });
  console.log('categories props', props);
  const renderMetaData = () => (
    <Helmet
      title={`${settings.app.name} - ${t('categories.title')}`}
      meta={[
        {
          name: 'description',
          content: `${settings.app.name} - ${t('categories.meta')}`
        }
      ]}
    />
  );

  return (
    <PageLayout>
      {renderMetaData()}
      <h2>{'Categories'}</h2>
      <Link to="/category/add">
        <Button color="primary">{'Add New'}</Button>
      </Link>
      <hr />
      {/* <UsersFilterView {...props} filter={filter} /> */}
      <hr />
      <CategoriesListView {...props} filter={filter} />
    </PageLayout>
  );
};

Categories.propTypes = {
  categoriesUpdated: PropTypes.object,
  updateQuery: PropTypes.func,
  t: PropTypes.func,
  subscribeToMore: PropTypes.func,
  filter: PropTypes.object
};

export default compose(
  // withCategoriesState,
  withCategories,
  withCategoryDeleting,
  // withCategoriesDeleting,
  // withOrderByUpdating,
  // withFilterUpdating
)(translate('category')(Categories));
