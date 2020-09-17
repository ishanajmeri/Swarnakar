import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'react-apollo';
import { pick } from 'lodash';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { FormError } from '@gqlapp/forms-client-react';
import settings from '@gqlapp/config';

import CategoryAddView from '../components/CategoryAddView';
import { withAddCategory } from './CategoryOperations';

const CategoryAdd = props => {
  const { addCategory, t, history, navigation } = props;

  const onSubmit = async values => {
    var newValues = {};
    newValues.title = values.title;
    newValues.descritption = values.descritption;
    newValues.cover = values.cover;
    newValues.avatar = values.avatar;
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
      await addCategory(newValues);
    } catch (e) {
      throw new FormError(t('userAdd.errorMsg'), e);
    }

    if (history) {
      return history.push('/categories');
    }
    if (navigation) {
      return navigation.goBack();
    }
  };

  return <CategoryAddView onSubmit={onSubmit} {...props} />;
};

CategoryAdd.propTypes = {
  addCategory: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
  navigation: PropTypes.object,
  history: PropTypes.object
};

export default compose(translate('user'), withAddCategory)(CategoryAdd);
