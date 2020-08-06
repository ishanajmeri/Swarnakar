import React from "react";
import PropTypes from "prop-types";
import { withRouter } from "react-router-dom";
import { Drawer, Icon, Menu } from "antd";
import MenuItem from "../MenuItem";
import NavItemCart from "@gqlapp/order-client-react/containers/NavItemWithUser";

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
          <Icon type="shopping-cart" className="navbar-drawer-icon" />
        </div>

        <Drawer
          id="cart-drawer"
          placement="bottom"
          onClose={this.onClose}
          closable={false}
          visible={this.state.visible}
        >
          <NavItemCart />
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
