import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { withRouter, NavLink } from 'react-router-dom';
import { Drawer, Menu, Icon, Row, Col, Layout, Input, Divider, Tag } from 'antd';
import UserAvatar from '@gqlapp/user-client-react/containers/UserAvatar';
import { Parallax } from 'rc-scroll-anim';
import NavItemCart from '@gqlapp/order-client-react/containers/NavItemWithUser';
import SearchComponent from '@gqlapp/listing-client-react/containers/SearchComponent';
import CategoriesNavbarItem from '@gqlapp/category-client-react/containers/CategoriesNavbarItem.web';
import CurrencyDropDown from '@gqlapp/currency-client-react/containers/CurrencyDropDown';
import MenuItem from './MenuItem';
import LoggedIn from '../auth/LoggedIn';
import DropDown from './Dropdown';
import AccountDrawer from './navbar-components/AccountDrawer';
import GemsDrawer from './navbar-components/GemsDrawer';
import CartDrawer from './navbar-components/CartDrawer';
import SearchDrawer from './navbar-components/SearchDrawer';

const { CheckableTag } = Tag;
const { SubMenu } = Menu;
const { Search } = Input;

const AboutUs = styled.span`
  color: black;
  &:hover {
    color: #1890ff;
  }
`;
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
const Text = styled.i`
  margin-right: 9px;
  position: relative;
  bottom: 24px;
  font-size: 10px;
  color: black;
`;
const Text1 = styled.i`
  position: relative;
  bottom: 23px;
  font-size: 10px;
  color: black;
`;
const Text2 = styled.i`
  position: relative;
  bottom: 19px;
  font-size: 10px;
  color: black;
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
                <Row
                  // style={{ lineHeight: '70px' }}
                  align="middle"
                >
                  <Col xs={1} md={2} lg={0} align="left" />
                  <Col xs={5} md={4} lg={8} align="left">
                    <Col span={24}>
                      <CurrencyDropDown />
                      {!isMobile && (
                        <>
                          &nbsp; &nbsp;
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
                          &nbsp; &nbsp;
                          <NavLink className="navbar-link" to="/about-us">
                            <AboutUs>About us</AboutUs>
                          </NavLink>
                          &nbsp; &nbsp;
                          <CheckableTag checked={true}>Since 2005</CheckableTag>
                        </>
                      )}
                    </Col>
                    <Col xs={0} md={0} lg={24} align="right">
                      <Menu
                        onClick={this.handleClick}
                        selectedKeys={[this.props.location.pathname]}
                        mode="horizontal"
                        overflowedIndicator={'See More'}
                        style={{
                          lineHeight: '0px',
                          position: 'relative',
                          bottom: '15px',
                          background: '#f7f7f7'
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
                    </Col>
                  </Col>
                  <Col xs={12} md={12} lg={6} align="right">
                    <NavLink to="/">
                      <div style={{ height: !isMobile ? '80px' : '88px' }} className="navbar-logo-img">
                        <img
                          height={'65px'}
                          src={
                            'https://res.cloudinary.com/approxyma/image/upload/v1596304728/rsz_logo_final-0-removebg-preview_biq5n2.png'
                          }
                          alt="Mountain"
                        />
                        <br />
                        <Text>{'Widest range @ Affordable price'}</Text>
                        {/* <Text1>{' & '}</Text1> */}
                        {/* <Text2>{'Affordable price'}</Text2> */}
                      </div>
                    </NavLink>
                  </Col>
                  <Col xs={0} md={0} lg={10} align="right">
                    <Col span={24} style={{ lineHeight: '40px', paddingTop: '5px' }}>
                      <SearchComponent history={history} />
                      {/* <span style={{ color: '#676767', marginLeft: '5px' }}>Since 2005</span> */}
                    </Col>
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
                        {/* <MenuItem key="account">Account</MenuItem> */}
                        <MenuItem key="/daily-deal">
                          <NavLink to="/daily-deal">
                            <Icon type="schedule" /> Month&apos;s Gemstone
                          </NavLink>
                        </MenuItem>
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
                {/* <Col align="left" xs={12} md={12} lg={0}>
                  <NavLink to="/" className="nav-link">
                    <img
                      height="40px"
                      src={
                        "https://res.cloudinary.com/approxyma/image/upload/v1596304728/rsz_logo_final-0-removebg-preview_biq5n2.png"
                      }
                      className="navbar-logo-img"
                      alt="Mountain"
                    />
                  </NavLink>
                </Col> */}
                <Col xs={0} md={0} lg={2} align="left">
                  <Parallax
                    location="page-layout"
                    animation={{ opacity: 1, playScale: [1, 1.3] }}
                    style={{ opacity: 0 }}
                  >
                    <NavLink to="/" className="nav-link">
                      <img
                        height="35px"
                        src={
                          'https://res.cloudinary.com/approxyma/image/upload/v1596304728/rsz_logo_final-0-removebg-preview_biq5n2.png'
                        }
                        // className="navbar-logo-img"
                        style={{ marginTop: '-20px' }}
                        alt="Mountain"
                      />
                    </NavLink>
                  </Parallax>
                </Col>
                <Col xs={0} md={0} lg={20} align="center">
                  <CategoriesNavbarItem location={location} match={match} history={history} mobile={false} />
                </Col>
                <Col xs={6} md={6} lg={0} align="center" style={{ lineHeight: '0px' }}>
                  <GemsDrawer location={location} match={match} history={history} />
                </Col>
                <Col xs={6} md={6} lg={0} align="center" style={{ lineHeight: '0px' }}>
                  <SearchDrawer history={history} />
                </Col>
                <Col xs={6} md={6} lg={0} style={{ lineHeight: '0px' }}>
                  <CartDrawer />
                </Col>
                <Col xs={0} md={0} lg={2} align="right" style={{ lineHeight: '40px', overflow: 'hidden' }}></Col>
                <Col xs={6} md={6} lg={0} style={{ lineHeight: '0px' }}>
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
