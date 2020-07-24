import React from "react";
import PropTypes from "prop-types";
import { withRouter } from "react-router-dom";
import { Drawer, Icon, Menu } from "antd";
import MenuItem from "../MenuItem";

const { SubMenu } = Menu;

class GemsDrawer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      current: "/",
      visible: false,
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
    const children = this.props.childrenItems;
    return (
      <>
        <div onClick={this.showDrawer} className="navbar-drawer-logo">
          <Icon type="menu" className="navbar-drawer-icon" />
        </div>

        <Drawer
          id="gems-drawer"
          placement="left"
          onClose={this.onClose}
          visible={this.state.visible}
        >
          <Menu
            onClick={this.handleClick}
            selectedKeys={[this.props.location.pathname]}
            mode="inline"
            overflowedIndicator={<Icon type="menu" />}
            style={{ lineHeight: "40px", background: "#f7f7f7" }}
          >
            <SubMenu key="gemstones" title={<>GEMSTONES</>}>
              <MenuItem key="alexandrite">Alexandrite</MenuItem>
              <MenuItem key="coral">
                <a>Coral</a>
              </MenuItem>
              <MenuItem key="diamond">Diamond</MenuItem>
              <MenuItem key="ruby">Ruby</MenuItem>
            </SubMenu>
            <SubMenu key="semi-precious" title={<>SEMI PRECIOUS STONES</>}>
              <MenuItem key="agata">Agata</MenuItem>
              <MenuItem key="fluorite">Fluorite</MenuItem>
              <MenuItem key="garnet">Garnet</MenuItem>
              <MenuItem key="zircon">Zircon</MenuItem>
            </SubMenu>
            <SubMenu key="rudrakshas" title={<>RUDRAKSHA</>}>
              <MenuItem key="one-m">One Mokhi</MenuItem>
              <MenuItem key="two-m">Two Mokhi</MenuItem>
              <MenuItem key="three-m">Three Mokhi</MenuItem>
              <MenuItem key="four-m">Four Mokhi</MenuItem>
            </SubMenu>
            <SubMenu key="gem-locket" title={<>{"GEM LOCKET & RING"}</>}>
              <Menu.ItemGroup key="puja-article" title="Puja Article">
                <MenuItem key="p-shivling">Parad Shivling</MenuItem>
                <MenuItem key="p-ganesh">Parad Ganesh</MenuItem>
                <MenuItem key="p-hanuman">Parad Hanuman</MenuItem>
                <MenuItem key="p-nandi">Parad Nandi</MenuItem>
              </Menu.ItemGroup>
              <Menu.ItemGroup key="gemstone-locket" title="Gemstone Locket">
                <MenuItem key="r-locket">Ruby Locket</MenuItem>
                <MenuItem key="b-s-locket">Blue Sapphire Locket</MenuItem>
                <MenuItem key="c-locket">Coral Locket</MenuItem>
                <MenuItem key="pearn-locket">Pearn Locket</MenuItem>
              </Menu.ItemGroup>
            </SubMenu>
            <MenuItem key="gems-recommendation">GEMS RECOMMENDATION</MenuItem>
          </Menu>
        </Drawer>
      </>
    );
  }
}

GemsDrawer.propTypes = {
  location: PropTypes.object.isRequired,
  isMobile: PropTypes.bool,
};

export default withRouter(GemsDrawer);
