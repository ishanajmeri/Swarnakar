import React from 'react';
import Helmet from 'react-helmet';
import { Spin } from 'antd';

import { PageLayout } from '@gqlapp/look-client-react';
// import { TranslateFunction } from '@gqlapp/i18n-client-react';
import { enquireScreen } from 'enquire-js';
import settings from '../../../../settings';

import Banner1 from './components/Banner1';

import FeaturedListing from './components/FeaturedListing';
import NewArrivalListing from './components/NewArrivalListing';
import Feature0 from './components/Feature0';
import Feature1 from './components/Feature1';
import Feature2 from './components/Feature2';
import MidBanner from './components/MidBanner';
import SocialAccounts from './components/SocialAccounts';
import YVideo from './components/YVideo';
import WhyUs from './components/WhyUs';
import Affiliation from './components/Affiliation';
import Location from './components/Location';
import YouVideo from './components/YouVideo';

let isMobile;
enquireScreen(b => {
  isMobile = b;
});

class HomeView extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isMobile,
      show: true //!location.port, ToDo - find a better approach this
    };
  }

  componentDidMount() {
    // 适配手机屏幕;
    enquireScreen(b => {
      this.setState({ isMobile: !!b });
    });
    // ToDo - find a better approach for below statement
    // if (true) {

    setTimeout(() => {
      this.setState({
        show: true
      });
    }, 500);
    // }
  }

  render() {
    const { loading, currentUser, homeBannersCarousel, homeBannersGem, history } = this.props;
    // const renderMetaData = t => (
    //   <Helmet
    //     title={`${settings.app.name} - ${t('title')}`}
    //     meta={[{ name: 'description', content: `${settings.app.name} - ${t('meta')}` }]}
    //   />
    // );
    const children = [
      homeBannersCarousel ? (
        <Banner1 id="Banner1_0" key="Banner1_0" data={homeBannersCarousel} isMobile={this.state.isMobile} />
      ) : (
        <div align="center">
          <Spin />
        </div>
      ),
      <YouVideo id="YouVideo_0" key="YouVideo_0" isMobile={this.state.isMobile} />,
      homeBannersGem ? (
        <Feature0 id="Feature0_0" data={homeBannersGem} key="Feature0_0" isMobile={this.state.isMobile} />
      ) : (
        <div align="center">
          <Spin />
        </div>
      ),
      <Feature2 id="Feature2_0" key="Feature2_0" isMobile={this.state.isMobile} />,
      <MidBanner id="MidBanner_0" key="MidBanner_0" isMobile={this.state.isMobile} />,
      <FeaturedListing
        currentUserLoading={loading}
        history={history}
        currentUser={currentUser}
        id="FeaturedListing_0"
        key="FeaturedListing_0"
        isMobile={this.state.isMobile}
      />,
      <Affiliation id="Affiliation_0" key="Affiliation_0" isMobile={this.state.isMobile} />,
      <NewArrivalListing
        currentUserLoading={loading}
        history={history}
        currentUser={currentUser}
        id="NewArrivalListing_0"
        key="NewArrivalListing_0"
        isMobile={this.state.isMobile}
      />,
      <YVideo id="YVideo_0" key="YVideo_0" isMobile={this.state.isMobile} />,
      <Feature1 id="Feature1_0" key="Feature1_0" isMobile={this.state.isMobile} />,
      <SocialAccounts id="social_account_0" key="social_account_0" />,
      // <WhyUs id="WhyUs_0" key="WhyUs_0" isMobile={this.state.isMobile} />,
      <Location id="Location_0" key="Location_0" isMobile={this.state.isMobile} />
    ];
    return (
      <PageLayout type="home">
        <Helmet
          title={`${settings.app.name} - Home`}
          meta={[
            {
              name: 'description',
              content: `${settings.app.name} - Home page`
            }
          ]}
        />
        <div
          className="templates-wrapper"
          ref={d => {
            this.dom = d;
          }}
        >
          {/* 如果不是 dva 2.0 替换成 {children} start */}
          {this.state.show && children}
          {/* 如果不是 dva 2.0 替换成 {children} end */}
        </div>
      </PageLayout>
    );
  }
}

export default HomeView;
