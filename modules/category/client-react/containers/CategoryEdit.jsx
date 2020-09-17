import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'react-apollo';
import { pick } from 'lodash';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { FormError } from '@gqlapp/forms-client-react';
import settings from '@gqlapp/config';

import CategoryEditView from '../components/CategoryEditView';
// import CategoryFormatter from '../helpers/CategoryFormatter';

import CATEGORY_QUERY from '../graphql/CategoryQuery.graphql';
import EDIT_CATEGORY from '../graphql/EditCategory.graphql';
import { withCategory, withEditCategory } from './CategoryOperations';

const CategoryEdit = props => {
  const { category, editCategory, t, history, navigation } = props;
  // console.log('props', category);
  const onSubmit = async values => {
    var newValues = {};
    newValues.id = category.id;
    newValues.title = values.title;
    newValues.descritption = values.descritption;
    newValues.isHidden = values.isHidden;
    newValues.cover = values.cover;
    newValues.avatar = values.avatar;
    newValues.level = values.level;
    newValues.subCategories = Object.values(values.subCategories);
    newValues.subCategories.map((subC, i) => {
      var newSub = subC;
      newValues.subCategories[i] = newSub;
    });
    // newValues.subCategories =
    // var subCategoryArray = [];
    // values.subCategories.map(item=> subCategoryArray.push(item));
    // newValues.subCategories = subCategoryArray;
    // newValues.subCategories = [...newValues.subCategories.map];
    // console.log(values.subCategories, newValues.subCategories);

    try {
      await editCategory(newValues);
      history.push('/categories');
    } catch (e) {
      throw new FormError(t('categoryEdit.errorMsg'), e);
    }

    // if (history) {
    //   return history.goBack();
    // }

    // if (navigation) {
    //   return navigation.goBack();
    // }
  };

  return <CategoryEditView onSubmit={onSubmit} {...props} />;
};

CategoryEdit.propTypes = {
  category: PropTypes.object,
  editCategory: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
  navigation: PropTypes.object,
  history: PropTypes.object,
  location: PropTypes.object
};

export default compose(
  translate('category'),
  withCategory,

  withEditCategory
)(CategoryEdit);
