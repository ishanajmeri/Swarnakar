import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';
import { translate } from '@gqlapp/i18n-client-react';
import { Card, CardText, PageLayout } from '@gqlapp/look-client-react';
import { Row, Col, Divider, Icon, Button } from 'antd';

import UserListings from '@gqlapp/listing-client-react/containers/UserListings';
import ProfileHeadComponent from './components/ProfileHeadComponent';
import userCardData from '../helpers/userCardData';
import settings from '../../../../settings';
import AddressCardComponent from './components/AddressCardComponent';

class ProfileView extends React.Component {
  getUserId = () => {
    let id = 0;
    if (this.props.match) {
      id = this.props.match.params.id;
    } else if (this.props.navigation) {
      id = this.props.navigation.state.params.id;
    }
    return id;
  };
  renderMetaData = t => {
    return (
      <Helmet
        title={`${settings.app.name} - ${t('profile.title')}`}
        meta={[
          {
            name: 'description',
            content: `${settings.app.name} - ${t('profile.meta')}`
          }
        ]}
      />
    );
  };

  render() {
    const { t, user: users, history, addresses } = this.props;
    const user = users && users.user;
    if (user) {
      return (
        <PageLayout select="/profile">
          {this.renderMetaData(t)}
          <Row gutter={5}>
            <Col xs={{ span: 24 }} lg={{ span: 24 }}>
              <Card style={{ display: 'block' }}>
                <h2
                  style={{
                    fontSize: '23px',
                    fontWeight: 'bold',
                    height: '61px',
                    marginBottom: '0px',
                    position: 'relative'
                  }}
                >
                  <Icon type="user" /> Public profile
                </h2>

                <ProfileHeadComponent
                  profile={user.profile && user.profile}
                  description={userCardData(t, user, this.getUserId()).profileHead}
                />
                <Divider />
                <Row type="flex" justify="space-around" align="middle">
                  <Col align="left" style={{ borderRight: '2px solid #16130f' }} span={12}>
                    <div>
                      <h2>
                        <Icon type="user" /> {t('profile.card.group.name')}:
                      </h2>

                      <CardText>{user.username}</CardText>
                    </div>
                  </Col>
                  <Col align="right" span={12}>
                    <div>
                      <h2>
                        <Icon type="mail" /> {t('profile.card.group.email')}:
                      </h2>

                      <CardText>{user.email ? user.email : 'Not Provided'}</CardText>
                    </div>

                    <div>
                      <h2>
                        <Icon type="shake" /> Mobile
                      </h2>
                      <CardText>{user.profile && user.profile.mobile ? user.profile.mobile : 'Not Provided'}</CardText>
                    </div>
                  </Col>
                </Row>
                <Divider />
                <h2>
                  <Icon type="contacts" /> {t('profile.card.group.addresses.title')}
                </h2>
                <Row gutter={10}>
                  {addresses && addresses.length !== 0
                    ? addresses.map((address, key) => (
                        <Col xs={{ span: 24 }} md={{ span: 12 }} key={key}>
                          <AddressCardComponent
                            address={address}
                            subTitle={t('profile.card.group.addresses.subTitle')}
                            index={key}
                          />
                        </Col>
                      ))
                    : 'Not Provided'}
                </Row>
              </Card>
            </Col>
          </Row>
        </PageLayout>
      );
    } else {
      return (
        <PageLayout>
          {this.renderMetaData(t)}
          <h2>{t('profile.errorMsg')}</h2>
        </PageLayout>
      );
    }
  }
}

ProfileView.propTypes = {
  currentUserLoading: PropTypes.bool,
  t: PropTypes.func,
  match: PropTypes.object,
  user: PropTypes.object,
  history: PropTypes.object,
  navigation: PropTypes.object
};
export default translate('user')(ProfileView);
