import React from "react";
import PropTypes from "prop-types";
import { withRouter, NavLink } from "react-router-dom";
import { Drawer, Menu, Icon, Row, Col, Layout, Input } from "antd";
import UserAvatar from "@gqlapp/user-client-react/containers/UserAvatar";
import { Parallax } from "rc-scroll-anim";
import MenuItem from "./MenuItem";
import LoggedIn from "../auth/LoggedIn";
import DropDown from "./Dropdown";
import NavItemCart from "@gqlapp/order-client-react/containers/NavItemWithUser";

const { SubMenu } = Menu;
const { Search } = Input;

const ref = { modules: null };

const { Header } = Layout;

export const onAppCreate = async (modules) => (ref.modules = modules);

const dataStones = [
  {
    label: "GEMSTONES",
    items: [
      {
        key: "Alexandrite",
        text: "ALEXANDRITE",
      },
      {
        key: "Alexandrite",
        text: "ALEXANDRITE",
      },
    ],
  },
];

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
        animation={{ y: "-88px", playScale: [1, 1.3] }}
        style={{ transform: "translateY(0px)" }}
      >
        <Header className="no-print">
          <Row className="navbar-wrapper">
            <Col span={24}>
              <div align="right" className="navbar-contact-menu">
                <Row style={{ lineHeight: "73px" }}>
                  <Col xs={0} md={0} lg={8} align="left">
                    <DropDown content={"Currency"}>
                      <Menu
                        onClick={this.handleClick}
                        selectedKeys={[this.props.location.pathname]}
                      >
                        <MenuItem key="rupee">&#8377; INR</MenuItem>
                        <MenuItem key="doller">$ USD</MenuItem>
                        <MenuItem key="pound">&#163; POUND</MenuItem>
                      </Menu>
                    </DropDown>
                  </Col>
                  <Col xs={24} md={24} lg={8} align="center">
                    <NavLink to="/">
                      <img
                        height="56px"
                        src={
                          "https://res.cloudinary.com/www-lenshood-in/image/upload/v1580224348/nodejs-starterkit/untitled_5.svg"
                        }
                        className="navbar-logo-img"
                        alt="Mountain"
                      />
                    </NavLink>
                  </Col>
                  <Col xs={0} md={0} lg={8} align="left">
                    <Col
                      span={24}
                      style={{ lineHeight: "40px", paddingTop: "5px" }}
                    >
                      <Search
                        className="navbar-search"
                        placeholder="input search text"
                        onSearch={(value) => console.log(value)}
                        style={{ width: "100%", borderRadius: "40px" }}
                      />
                    </Col>
                    <Col span={24} style={{ lineHeight: "25px" }}>
                      <Menu
                        onClick={this.handleClick}
                        selectedKeys={[this.props.location.pathname]}
                        mode="horizontal"
                        overflowedIndicator={"See More"}
                        style={{
                          lineHeight: "25px",
                          background: "#f7f7f7",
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

                        <LoggedIn role="admin">
                          <MenuItem key="admin">
                            <DropDown type="safety-certificate">
                              {ref.modules.navItemsAdmin}
                            </DropDown>
                          </MenuItem>
                        </LoggedIn>
                        <SubMenu
                          title={
                            <>
                              Account <Icon type="down" />
                            </>
                          }
                        >
                          {ref.modules.navItemsUser}
                        </SubMenu>
                        {/* <MenuItem key="account">Account</MenuItem> */}
                        <MenuItem key="daily-deal">Daily deal</MenuItem>
                        {ref.modules.navItemsRight}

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
                    {/* <img
                      height="40px"
                      src={
                        "https://res.cloudinary.com/www-lenshood-in/image/upload/v1580224348/nodejs-starterkit/untitled_5.svg"
                      }
                      className="navbar-logo-img"
                      alt="Mountain"
                    /> */}
                  </NavLink>
                </Col>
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
                          "https://res.cloudinary.com/www-lenshood-in/image/upload/v1580224348/nodejs-starterkit/untitled_5.svg"
                        }
                        // className="navbar-logo-img"
                        style={{ marginTop: "-25px" }}
                        alt="Mountain"
                      />
                    </NavLink>
                  </Parallax>
                </Col>
                <Col xs={0} md={0} lg={18} align="center">
                  <Menu
                    onClick={this.handleClick}
                    selectedKeys={[this.props.location.pathname]}
                    mode="horizontal"
                    style={{ lineHeight: "40px", background: "#f7f7f7" }}
                  >
                    <MenuItem>
                      <DropDown content={"GEMSTONES"}>
                        <Row
                          gutter={24}
                          style={{ padding: "20px" }}
                          className="navbar-large-stone-menu"
                        >
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                        </Row>
                      </DropDown>
                    </MenuItem>
                    <MenuItem>
                      <DropDown content={"SEMI PRECIOUS STONES"}>
                        <Row
                          gutter={24}
                          style={{ padding: "20px" }}
                          className="navbar-large-stone-menu"
                        >
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                        </Row>
                      </DropDown>
                    </MenuItem>
                    <MenuItem>
                      <DropDown content={"RUDRAKSHA"}>
                        <Row
                          gutter={24}
                          style={{ padding: "20px" }}
                          className="navbar-large-stone-menu"
                        >
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                        </Row>
                      </DropDown>
                    </MenuItem>
                    <MenuItem>
                      <DropDown content={"GEM LOCKET & RING"}>
                        <Row
                          gutter={24}
                          style={{ padding: "20px" }}
                          className="navbar-large-stone-menu"
                        >
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                          <Col span={6}>
                            <h3>Alexandrite</h3>
                            <h3>Coral</h3>
                            <h3>Diamond</h3>
                            <h3>Ruby</h3>
                          </Col>
                        </Row>
                      </DropDown>
                    </MenuItem>

                    <MenuItem key="gems-recommendation">
                      GEMS RECOMMENDATION
                    </MenuItem>
                  </Menu>
                </Col>
                <Col xs={6} md={6} lg={0} align="center" style={{ lineHeight: '40px' }}>
                  <DropDown
                    content={<Icon type='menu' />}
                  >

                    <Menu
                      onClick={this.handleClick}
                      selectedKeys={[this.props.location.pathname]}
                      mode="inline"
                      overflowedIndicator={<Icon type="menu" />}
                      style={{ lineHeight: "40px", background: "#f7f7f7" }}
                    >
                      <SubMenu
                        key='gemstones'
                        title={
                          <>
                            GEMSTONES <Icon type="down" />
                          </>
                        }
                      >
                        <MenuItem key="alexandrite">Alexandrite</MenuItem>
                        <MenuItem key="coral">
                          <a>Coral</a>
                        </MenuItem>
                        <MenuItem key="diamond">Diamond</MenuItem>
                        <MenuItem key="ruby">Ruby</MenuItem>
                      </SubMenu>
                      <SubMenu
                        key='semi-precious'
                        title={
                          <>
                            SEMI PRECIOUS STONES <Icon type="down" />
                          </>
                        }
                      >
                        <MenuItem key="agata">Agata</MenuItem>
                        <MenuItem key="fluorite">Fluorite</MenuItem>
                        <MenuItem key="garnet">Garnet</MenuItem>
                        <MenuItem key="zircon">Zircon</MenuItem>
                      </SubMenu>
                      <SubMenu
                        key='rudrakshas'
                        title={
                          <>
                            RUDRAKSHA <Icon type="down" />
                          </>
                        }
                      >
                        <MenuItem key="one-m">One Mokhi</MenuItem>
                        <MenuItem key="two-m">Two Mokhi</MenuItem>
                        <MenuItem key="three-m">Three Mokhi</MenuItem>
                        <MenuItem key="four-m">Four Mokhi</MenuItem>
                      </SubMenu>
                      <SubMenu
                        key='gem-locket'
                        title={
                          <>
                            {"GEM LOCKET & RING"} <Icon type="down" />
                          </>
                        }
                      >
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
                  </DropDown>
                </Col>
                <Col
                  xs={0}
                  md={0}
                  lg={4}
                  align="right"
                  style={{ lineHeight: "40px", overflow: "hidden" }}
                >
                  <span style={{ paddingRight: "10px" }}>
                    <a href="/">
                      <img
                        src="https://res.cloudinary.com/dpvrqxttb/image/upload/v1594476361/nodejs-starterkit/fc4pxfvdzqficwl9j8vy.png"
                        alt=""
                        height="20px"
                        width="20px"
                      />
                    </a>
                  </span>
                  <DropDown
                    placement="bottomRight"
                    style={{ width: "fit-content" }}
                    trigger={["hover"]}
                    content={
                      <>
                        <Icon type="shopping-cart" />
                        {"Cart "}
                      </>
                    }
                  >
                    <NavItemCart />
                  </DropDown>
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
