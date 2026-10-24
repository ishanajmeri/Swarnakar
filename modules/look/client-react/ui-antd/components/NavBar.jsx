import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { withRouter, NavLink } from 'react-router-dom';
import { Drawer, Menu, Icon, Row, Col, Layout, Divider } from 'antd';
import UserAvatar from '@gqlapp/user-client-react/containers/UserAvatar';
import { Parallax } from 'rc-scroll-anim';
import NavItemCart from '@gqlapp/order-client-react/containers/NavItemWithUser';
import CategoriesNavbarItem from '@gqlapp/category-client-react/containers/CategoriesNavbarItem.web';
import MenuItem from './MenuItem';
import LoggedIn from '../auth/LoggedIn';
import DropDown from './Dropdown';
import AccountDrawer from './navbar-components/AccountDrawer';
import GemsDrawer from './navbar-components/GemsDrawer';
import CartDrawer from './navbar-components/CartDrawer';

const { SubMenu } = Menu;

const ref = { modules: null };

const { Header } = Layout;

export const onAppCreate = async modules => (ref.modules = modules);

const dataStones = [
  {
    label: 'GEMSTONES',
    items: [
      {
        key: 'Alexandrite',
        text: 'ALEXANDRITE'
      },
      {
        key: 'Alexandrite',
        text: 'ALEXANDRITE'
      }
    ]
  }
];
// Typographic wordmark used in place of the logo image. The serif and the gold
// hairline match the palette the home page uses.
const Brand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1;
`;

const BrandName = styled.span`
  font-family: 'Cormorant Garamond', 'Times New Roman', Georgia, serif;
  font-size: ${props => (props.small ? '20px' : '34px')};
  font-weight: 500;
  letter-spacing: ${props => (props.small ? '0.22em' : '0.3em')};
  /* Tracking leaves a gap after the final letter, which throws the centring off.
     A negative right margin absorbs exactly that gap, so the letters sit
     optically centred. Indenting instead would push the last glyph out of the
     box, where it gets clipped. */
  margin-right: ${props => (props.small ? '-0.22em' : '-0.3em')};
  text-transform: uppercase;
  color: #16130f;
  white-space: nowrap;
  transition: color 0.3s ease;
`;

const BrandRule = styled.div`
  width: ${props => (props.small ? '28px' : '46px')};
  height: 1px;
  margin-top: ${props => (props.small ? '6px' : '10px')};
  background: #b08d4f;
`;

const NavBarLeft = styled.div`
  display: flex;
  align-items: center;
  padding-left: 16px;
`;

const BrandLink = styled(NavLink)`
  display: inline-block;

  &:hover span {
    color: #7d1128;
  }
`;

const LineTop = styled.div`
  border-top: 1px solid #d3d3d3;
  width: 100%;
  margin: 0 -200%;
  padding: 0 200%;
`;
class NavBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      current: '/'
    };
  }

  handleClick = e => {
    this.setState({
      current: e.key
    });
  };

  showDrawer = () => {
    this.setState({
      visible: true
    });
  };

  onClose = () => {
    this.setState({
      visible: false
    });
  };

  render() {
    const isMobile = this.props && this.props.isMobile;
    const { history, location, match } = this.props;
    return (
      <Parallax
        location="page-layout"
        className="navbar-parallex"
        animation={{
          y: !isMobile ? '-86px' : '-97px',
          boxShadow: '0  1px 6px 0 rgba(32, 33, 36, 0.28)',
          playScale: [1, 1.3]
        }}
        style={{ transform: 'translateY(0px)', boxShadow: '0' }}
      >
        <Header className="no-print">
          <Row className="navbar-wrapper">
            <Col span={24}>
              <div align="right" className="navbar-contact-menu">
                <Row type="flex" align="middle">
                  <Col xs={1} md={2} lg={0} align="left" />
                  <Col xs={5} md={4} lg={8} align="left">
                    <NavBarLeft>
                      {!isMobile && (
                        <LoggedIn>
                          <DropDown
                            id="navbar-cart-dropdown"
                            placement="bottomLeft"
                            style={{ width: '400px' }}
                            noMenu={true}
                            trigger={['hover']}
                            content={
                              <>
                                <Icon type="shopping" style={{ marginRight: '5px' }} />
                                {'Cart '}
                              </>
                            }
                          >
                            <NavItemCart />
                          </DropDown>
                        </LoggedIn>
                      )}
                      <Menu
                        onClick={this.handleClick}
                        selectedKeys={[this.props.location.pathname]}
                        mode="horizontal"
                        overflowedIndicator={'See More'}
                        style={{
                          lineHeight: '32px',
                          background: 'transparent',
                          borderBottom: 'none'
                        }}
                      >
                        {__DEV__ && (
                          <MenuItem key="dev">
                            <DropDown type="deployment-unit">
                              {ref.modules.navItemsTest}
                              <MenuItem key="graphiql">
                                <a href="/graphiql">GraphiQL</a>
                              </MenuItem>
                            </DropDown>
                          </MenuItem>
                        )}
                        {__DEV__ && <Divider type="vertical" />}

                        <LoggedIn role="admin">
                          <MenuItem key="admin">
                            <DropDown type="safety-certificate">{ref.modules.navItemsAdmin}</DropDown>
                          </MenuItem>
                        </LoggedIn>
                      </Menu>
                    </NavBarLeft>
                  </Col>
                  <Col xs={12} md={12} lg={6} align="center">
                    <BrandLink to="/">
                      <Brand style={{ height: !isMobile ? '80px' : '88px' }}>
                        <BrandName small={isMobile}>Swarnakar</BrandName>
                        <BrandRule small={isMobile} />
                      </Brand>
                    </BrandLink>
                  </Col>
                  <Col xs={0} md={0} lg={10} align="right">
                    <Col span={24} style={{ lineHeight: '25px' }}>
                      <Menu
                        onClick={this.handleClick}
                        selectedKeys={[this.props.location.pathname]}
                        mode="horizontal"
                        overflowedIndicator={'See More'}
                        style={{
                          lineHeight: '25px',
                          background: '#f7f7f7'
                        }}
                      >
                        {/* {__DEV__ && (
                          <MenuItem key="dev">
                            <DropDown type="deployment-unit">
                              {ref.modules.navItemsTest}
                              <MenuItem key="graphiql">
                                <a href="/graphiql">GraphiQL</a>
                              </MenuItem>
                            </DropDown>
                          </MenuItem>
                        )}
                        {__DEV__ && <Divider type="vertical" />}

                        <LoggedIn role="admin">
                          <MenuItem key="admin">
                            <DropDown type="safety-certificate">{ref.modules.navItemsAdmin}</DropDown>
                          </MenuItem>
                        </LoggedIn>
                        <LoggedIn role="admin">
                          <Divider type="vertical" />
                        </LoggedIn> */}
                        <SubMenu
                          key="account-menu"
                          title={
                            <>
                              <Icon type="user" /> Account
                            </>
                          }
                        >
                          {ref.modules.navItemsUser}
                        </SubMenu>
                        <Divider type="vertical" />
                        {ref.modules.navItemsRight}

                        {/* <MenuItem key="login">Login</MenuItem> */}
                      </Menu>
                    </Col>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col span={24}>
              <LineTop />
              <Row>
                <Col
                  xs={0}
                  md={0}
                  lg={2}
                  align="left"
                  style={{
                    width: 'fit-content'
                  }}
                >
                  <Parallax
                    location="page-layout"
                    animation={{ opacity: 1, playScale: [1, 1.3] }}
                    style={{ opacity: 0 }}
                  >
                    <BrandLink to="/" className="nav-link">
                      <Brand style={{ marginTop: '-20px' }}>
                        <BrandName small>Swarnakar</BrandName>
                        <BrandRule small />
                      </Brand>
                    </BrandLink>
                  </Parallax>
                </Col>
                <Col xs={0} md={0} lg={20} align="center">
                  <CategoriesNavbarItem location={location} match={match} history={history} mobile={false} />
                </Col>
                <Col xs={8} md={8} lg={0} align="center" style={{ lineHeight: '0px' }}>
                  <GemsDrawer location={location} match={match} history={history} />
                </Col>
                <Col xs={8} md={8} lg={0} style={{ lineHeight: '0px' }}>
                  <LoggedIn>
                    <CartDrawer />
                  </LoggedIn>
                </Col>
                <Col xs={0} md={0} lg={2} align="right" style={{ lineHeight: '40px', overflow: 'hidden' }}></Col>
                <Col xs={8} md={8} lg={0} style={{ lineHeight: '0px' }}>
                  <AccountDrawer
                    childrenItems={
                      <Menu
                        mode="inline"
                        selectedKeys={[this.props.location.pathname]}
                        theme="light"
                        style={{ lineHeight: '0px' }}
                      >
                        <LoggedIn>
                          <div style={{ height: '100px' }} align="center">
                            <UserAvatar shape="square" size={100} />
                          </div>
                        </LoggedIn>
                        {ref.modules.navItemsRight}
                        {ref.modules.navItemsUser}
                        {/* {this.NavLinkMyInvitesWithI18n()} */}
                        {__DEV__ && (
                          <SubMenu
                            key="test"
                            style={{ color: 'black !important' }}
                            title={
                              <MenuItem>
                                <Icon type="deployment-unit" /> Dev
                              </MenuItem>
                            }
                          >
                            {ref.modules.navItemsTest}
                            <MenuItem>
                              <a href="/graphiql">GraphiQL</a>
                            </MenuItem>
                          </SubMenu>
                        )}
                        <LoggedIn role="admin">
                          <SubMenu
                            key="admin"
                            title={
                              <MenuItem>
                                <Icon type="safety-certificate" /> Admin
                              </MenuItem>
                            }
                          >
                            {ref.modules.navItemsAdmin}
                          </SubMenu>
                        </LoggedIn>
                        {ref.modules.navItems}
                        <SubMenu
                          key="pages"
                          title={
                            <MenuItem>
                              <Icon type="file-text" /> Pages
                            </MenuItem>
                          }
                        >
                          {ref.modules.navItemsPage}
                        </SubMenu>
                      </Menu>
                    }
                  />
                </Col>
              </Row>
            </Col>
          </Row>
        </Header>{' '}
      </Parallax>
    );
  }
}

NavBar.propTypes = {
  location: PropTypes.object.isRequired,
  isMobile: PropTypes.bool
};

export default withRouter(NavBar);
