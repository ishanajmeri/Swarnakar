import React from "react";
import PropTypes from "prop-types";
import { withRouter, NavLink } from "react-router-dom";
import { Drawer, Menu, Icon, Row, Col, Layout, Input } from "antd";
import UserAvatar from "@gqlapp/user-client-react/containers/UserAvatar";
import { Parallax } from "rc-scroll-anim";
import MenuItem from "./MenuItem";
import LoggedIn from "../auth/LoggedIn";
import DropDown from "./Dropdown";

const { SubMenu } = Menu;
const { Search } = Input;

const ref = { modules: null };

const { Header } = Layout;

export const onAppCreate = async (modules) => (ref.modules = modules);

class NavBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      current: "/",
    };
  }

  handleClick = (e) => {
    this.setState({
      current: e.key,
    });
  };

  showDrawer = () => {
    this.setState({
      visible: true,
    });
  };

  onClose = () => {
    this.setState({
      visible: false,
    });
  };

  render() {
    const isMobile = this.props && this.props.isMobile;
    return (
      <Parallax
        location="page-layout"
        className="navbar-parallex"
        animation={{ y: '-88px', playScale: [1, 1.3] }}
        style={{ transform: 'translateY(0px)' }}

      >
        <Header className="no-print">
          <Row className="navbar-wrapper">
            <Col lg={24} xs={0}>
              <div align="right" className="navbar-contact-menu">
                <Row style={{ lineHeight: "88px" }}>
                  <Col span={8} align="left">
                    <DropDown content={"Currency"}>
                      <Menu>
                        <MenuItem key="rupee">&#8377; INR</MenuItem>
                        <MenuItem key="doller">$ USD</MenuItem>
                        <MenuItem key="pound">&#163; POUND</MenuItem>
                      </Menu>
                    </DropDown>
                  </Col>
                  <Col span={8} align="center">
                    <a href="/">
                      <img
                        height="80px"
                        src={
                          "https://res.cloudinary.com/www-lenshood-in/image/upload/v1580224348/nodejs-starterkit/untitled_5.svg"
                        }
                        className="navbar-logo-img"
                        alt="Mountain"
                      /></a>
                  </Col>
                  <Col span={8} align="left">
                    <Col span={24} style={{ lineHeight: "50px" }}>
                      <Search
                        size="large"
                        placeholder="input search text"
                        onSearch={(value) => console.log(value)}
                        style={{ width: "100%" }}
                      />
                    </Col>
                    <Col span={24} style={{ lineHeight: "30px" }}>
                      <Menu mode="horizontal" style={{ lineHeight: "30px", width: 'fit-content', background: '#f7f7f7' }}>
                        <LoggedIn>
                          <MenuItem>
                            <DropDown content={"Account"} noicon>
                              {ref.modules.navItemsUser}
                            </DropDown>
                          </MenuItem>
                        </LoggedIn>
                        {/* <MenuItem key="account">Account</MenuItem> */}
                        <MenuItem key="daily-deal">Daily deal</MenuItem>
                        <MenuItem key="wishlist">Wishlist</MenuItem>
                        {/* <MenuItem key="login">Login</MenuItem> */}
                      </Menu>
                    </Col>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col span={24}>
              <Row>
                <Col align="left" xs={12} md={12} lg={0}>
                  <NavLink to="/" className="nav-link">
                    <img
                      height="40px"
                      src={
                        "https://res.cloudinary.com/www-lenshood-in/image/upload/v1580224348/nodejs-starterkit/untitled_5.svg"
                      }
                      className="navbar-logo-img"
                      alt="Mountain"
                    />
                  </NavLink>
                </Col>

                <Col xs={0} md={0} lg={2}>
                  <Menu
                    onClick={this.handleClick}
                    selectedKeys={[this.props.location.pathname]}
                    mode="horizontal"
                    theme="light"
                    className="navbar-menu"
                    style={{ background: '#f7f7f7' }}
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

                    <LoggedIn role="admin">
                      <MenuItem key="admin">
                        <DropDown type="safety-certificate">
                          {ref.modules.navItemsAdmin}
                        </DropDown>
                      </MenuItem>
                    </LoggedIn>
                  </Menu>
                </Col>
                <Col md={0} lg={19} align="center">
                  <Menu
                    onClick={this.handleClick}

                    mode="horizontal" style={{ lineHeight: "40px", background: '#f7f7f7' }}>
                    <SubMenu title={"GEMSTONES"}>
                      <MenuItem key="alexandrite">Alexandrite</MenuItem>
                      <MenuItem key="coral">Coral</MenuItem>
                      <MenuItem key="diamond">Diamond</MenuItem>
                      <MenuItem key="ruby">Ruby</MenuItem>
                    </SubMenu>
                    <SubMenu title={"SEMI PRECIOUS STONES"}>
                      <MenuItem key="agata">Agata</MenuItem>
                      <MenuItem key="fluorite">Fluorite</MenuItem>
                      <MenuItem key="garnet">Garnet</MenuItem>
                      <MenuItem key="zircon">Zircon</MenuItem>
                    </SubMenu>
                    <SubMenu title={"RUDRAKSHA"}>
                      <MenuItem key="one-m">One Mokhi</MenuItem>
                      <MenuItem key="two-m">Two Mokhi</MenuItem>
                      <MenuItem key="three-m">Three Mokhi</MenuItem>
                      <MenuItem key="four-m">Four Mokhi</MenuItem>
                    </SubMenu>
                    <SubMenu title={"GEM LOCKET & RING"}>
                      <Menu.ItemGroup key="puja-article" title="Puja Article">
                        <MenuItem key="p-shivling">Parad Shivling</MenuItem>
                        <MenuItem key="p-ganesh">Parad Ganesh</MenuItem>
                        <MenuItem key="p-hanuman">Parad Hanuman</MenuItem>
                        <MenuItem key="p-nandi">Parad Nandi</MenuItem>
                      </Menu.ItemGroup>
                      <Menu.ItemGroup
                        key="gemstone-locket"
                        title="Gemstone Locket"
                      >
                        <MenuItem key="r-locket">Ruby Locket</MenuItem>
                        <MenuItem key="b-s-locket">
                          Blue Sapphire Locket
                        </MenuItem>
                        <MenuItem key="c-locket">Coral Locket</MenuItem>
                        <MenuItem key="pearn-locket">Pearn Locket</MenuItem>
                      </Menu.ItemGroup>
                    </SubMenu>
                    <MenuItem key="gems-recommendation">
                      GEMS RECOMMENDATION
                    </MenuItem>
                  </Menu>
                </Col>
                <Col xs={0} md={0} lg={3} align="right">
                  <Menu
                    onClick={this.handleClick}
                    selectedKeys={[this.props.location.pathname]}
                    mode="horizontal"
                    theme="light"
                    style={{ lineHeight: "40px", background: '#f7f7f7' }}
                  >
                    {ref.modules.navItems}
                    {ref.modules.navItemsRight}

                    <LoggedIn>
                      <MenuItem>
                        <Icon type="shopping-cart" /> Cart
                      </MenuItem>
                    </LoggedIn>
                  </Menu>
                </Col>
                <Col xs={12} md={12} lg={0}>
                  <div onClick={this.showDrawer} className="navbar-drawer-logo">
                    <Icon
                      type="menu"
                      style={{
                        color: "inherit",
                        fontSize: "20px",
                        position: "absolute",
                        top: "10px",
                        right: "0px",
                      }}
                    />
                  </div>
                </Col>
              </Row>
            </Col>

            <Drawer
              placement="right"
              onClose={this.onClose}
              visible={this.state.visible}
            >
              <Menu
                mode="inline"
                selectedKeys={[this.props.location.pathname]}
                theme="light"
                style={{ lineHeight: "50px" }}
              >
                {ref.modules.navItemsRight}
                <LoggedIn>
                  <div style={{ height: "100px" }} align="center">
                    <UserAvatar shape="square" size={100} />
                  </div>
                </LoggedIn>
                {ref.modules.navItemsUser}
                {/* {this.NavLinkMyInvitesWithI18n()} */}
                {__DEV__ && (
                  <SubMenu
                    key="test"
                    style={{ color: "black !important" }}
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
              </Menu>
            </Drawer>
          </Row>
        </Header>{" "}
      </Parallax>
    );
  }
}

NavBar.propTypes = {
  location: PropTypes.object.isRequired,
  isMobile: PropTypes.bool,
};

export default withRouter(NavBar);
