import React from 'react';
import { Spin } from 'antd';
import Helmet from 'react-helmet';
import { PropTypes } from 'prop-types';

import settings from '@gqlapp/config';
import { Row, PageLayout } from '@gqlapp/look-client-react';

import HomeBannerFormComponent from './HomeBannerFormComponent';

const renderMetaData = t => (
  <Helmet
    title={`${settings.app.name} - ${t('title')}`}
    meta={[{ name: 'description', content: `${settings.app.name} - ${t('meta')}` }]}
  />
);
const AddHomeBannerView = ({ t, loading, addHomeBanner, currentUser }) => {
  return (
    <PageLayout>
      {renderMetaData(t)}
      {loading ? (
        <Spin />
      ) : (
        <>
          <Row type="flex" justify="center">
            <HomeBannerFormComponent
              cardTitle="Add home banner"
              t={t}
              onSubmit={addHomeBanner}
              currentUser={currentUser}
            />
          </Row>
        </>
      )}
    </PageLayout>
  );
};

AddHomeBannerView.propTypes = {
  t: PropTypes.func,
  loading: PropTypes.bool,
  currentUser: PropTypes.object,
  addHomeBanner: PropTypes.func
};

export default AddHomeBannerView;
