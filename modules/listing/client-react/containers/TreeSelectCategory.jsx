import React, { useEffect } from 'react';
import PropTypes from 'prop-types';

import { compose } from '@gqlapp/core-common';


import CategoryTreeSelect from '../components/form-component/CategoryTreeSelect';
import {
  // withFilterUpdating,
  // withOrderByUpdating,
  withCategories,
  // withCategoriesDeleting,
  // withCategoriesState,
  // updateCategoriesState
} from '@gqlapp/category-client-react/containers/CategoryOperations';

const TreeSelectCategory = props => {

  return (
    <>
      
      {!props.loading && props.categories && (<CategoryTreeSelect {...props} />)}
    </>
  );
};

TreeSelectCategory.propTypes = {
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
)(TreeSelectCategory);
