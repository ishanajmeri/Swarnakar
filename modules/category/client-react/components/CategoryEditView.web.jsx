import React from 'react';
import { Spin } from 'antd';
import Grid from 'hedron';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';
import { Link } from 'react-router-dom';

import { translate } from '@gqlapp/i18n-client-react';
import { LayoutCenter, PageLayout, Card } from '@gqlapp/look-client-react';
import settings from '@gqlapp/config';

import CategoryForm from './CategoryForm';

const CategoryEditView = ({ loading, category, t, onSubmit }) => {
  // const isNotSelf = !category || (category && category.id !== currentCategory.id);

  const renderMetaData = () => (
    <Helmet
      title={`${settings.app.name} - ${'Edit Category'}`}
      meta={[
        {
          name: 'description',
          content: `${settings.app.name} - ${'Edit Category'}`,
        },
      ]}
    />
  );

  const renderContent = () => (
    <Card>
      <h2>Edit Category</h2>

      <CategoryForm onSubmit={onSubmit} initialValues={category} />
    </Card>
  );

  return (
    <PageLayout type="forms">
      <Grid.Provider breakpoints={{ sm: '-500', md: '501-768', lg: '+769' }}>
        <Grid.Bounds direction="vertical">
          {renderMetaData()}
          {loading && !category ? (
            <div className="text-center" align="center">
              <Spin />
            </div>
          ) : (
            <>
              <Grid.Box sm={{ hidden: 'true' }}>
                <LayoutCenter>{renderContent()}</LayoutCenter>
              </Grid.Box>
              <Grid.Box md={{ hidden: 'true' }} lg={{ hidden: 'true' }}>
                {renderContent()}
              </Grid.Box>
            </>
          )}
        </Grid.Bounds>
      </Grid.Provider>
    </PageLayout>
  );
};

CategoryEditView.propTypes = {
  loading: PropTypes.bool.isRequired,
  category: PropTypes.object,
  currentCategory: PropTypes.object,
  t: PropTypes.func,
  onSubmit: PropTypes.func,
};

export default translate('category')(CategoryEditView);
