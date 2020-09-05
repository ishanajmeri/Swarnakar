import React from 'react';
import { Spin } from 'antd';
import Helmet from 'react-helmet';
import { PropTypes } from 'prop-types';

import { Row, PageLayout } from '@gqlapp/look-client-react';
import settings from '@gqlapp/config';

import HomeBannerFormComponent from './HomeBannerFormComponent';

const EditHomeBannerView = props => {
  const renderMetaData = t => (
    <Helmet
      title={`${settings.app.name} - ${t('title')}`}
      meta={[{ name: 'description', content: `${settings.app.name} - ${t('meta')}` }]}
    />
  );
  const { t, homeBanner, loading, editHomeBanner, currentUser } = props;

  return (
    <>
      <PageLayout>
        {renderMetaData(t)}
        {loading ? (
          <Spin />
        ) : (
          <>
            <Row type="flex" justify="center">
              <HomeBannerFormComponent
                cardTitle="Edit home banner"
                t={t}
                homeBanner={homeBanner}
                onSubmit={editHomeBanner}
                currentUser={currentUser}
              />
            </Row>
          </>
        )}
      </PageLayout>
    </>
  );
};

EditHomeBannerView.propTypes = {
  t: PropTypes.func,
  loading: PropTypes.bool,
  homeBanner: PropTypes.object,
  currentUser: PropTypes.object,
  editHomeBanner: PropTypes.func
};

export default EditHomeBannerView;
