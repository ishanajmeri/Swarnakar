import React from 'react';
import Helmet from 'react-helmet';
import PropTypes from 'prop-types';
import { Layout, BackTop, Button, Tooltip, Icon } from 'antd';
import { enquireScreen } from 'enquire-js';
import { ContactModal } from '@gqlapp/contact-client-react';
import NavBar from './NavBar';
import Footer from './Footer';

import styles from '../styles/index.less';

const layoutTypes = [
  {
    type: null,
    outerClassName: 'content-layout',
    innerClassName: null
  },
  {
    type: 'home',
    outerClassName: 'home-content-layout',
    innerClassName: null
  },
  {
    type: 'forms',
    outerClassName: 'form-layout-outer',
    innerClassName: 'form-content-layout'
  }
];

// The navbar wordmark and the home page headings use this serif, so it is
// loaded here rather than per page. It cannot come from the stylesheet:
// less-loader resolves every @import through webpack, which cannot fetch a URL.
const DISPLAY_FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&display=swap';

const { Content } = Layout;
let isMobile;
enquireScreen(b => {
  isMobile = b;
});

class PageLayout extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      current: '/',
      isMobile,
      show: true //!location.port, ToDo - find a better approach this
    };
  }

  componentDidMount() {
    if (document) {
      if (document.body) {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
      }
    }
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
    const { children, navBar, type } = this.props;
    const contentStyle = layoutTypes.filter(item => item.type === type);

    const renderContent = () => {
      return (
        <Content
          id="content"
          className={(contentStyle.length !== 0 && contentStyle[0].outerClassName) || 'content-layout'}
        >
          {children}
        </Content>
      );
    };
    return (
      <Layout id="page-layout">
        <Helmet link={[{ rel: 'stylesheet', href: DISPLAY_FONT_HREF }]} />
        {navBar !== false && <NavBar isMobile={this.state.isMobile} />}
        {__SERVER__ && __DEV__ && (
          <Helmet>
            <style type="text/css">{styles._getCss()}</style>
          </Helmet>
        )}
        {renderContent()}
        <Tooltip title="Install app" placement="right">
          <Button
            shape="circle"
            id="install-button"
            style={{ display: 'none' }}
            size="large"
            type="primary"
            icon="plus"
          />
        </Tooltip>

        <div className="whatsapp-icon">
          <Tooltip title="Contact us" placement="right">
            <Button
              href="https://wa.me/+919588845793"
              target="_blank"
              type="primary"
              shape="circle-outline"
              size="large"
              style={{ background: 'transparent', border: '0' }}
            >
              <img
                src="https://res.cloudinary.com/dpvrqxttb/image/upload/v1594450879/nodejs-starterkit/gsgjeuomzm87ohn7hj1e.png"
                alt=""
                style={{
                  width: '40px',
                  height: '40px',
                  boxShadow: '3px 5px 5px rgba(0, 0, 0, 0.3)',
                  borderRadius: '50%'
                }}
              />
            </Button>
          </Tooltip>
        </div>
        <ContactModal />
        <BackTop>
          <Tooltip placement="left" title="Back to Top" autoAdjustOverflow={true}>
            <Button icon="arrow-up" type="primary" shape="circle-outline" size="large" />
          </Tooltip>
        </BackTop>
        <Footer />
      </Layout>
    );
  }
}

PageLayout.propTypes = {
  children: PropTypes.node,
  navBar: PropTypes.bool,
  type: PropTypes.string
};

export default PageLayout;
