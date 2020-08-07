import React from "react";
import PropTypes from "prop-types";
import { withRouter } from "react-router-dom";
import { Drawer, Icon } from "antd";

class AccountDrawer extends React.Component {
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
          <Icon type="user" className="navbar-drawer-icon" />
        </div>

        <Drawer
          id="account-drawer"
          placement="right"
          closable={false}
          onClose={this.onClose}
          visible={this.state.visible}
        >
          {children}
        </Drawer>
      </>
    );
  }
}

AccountDrawer.propTypes = {
  location: PropTypes.object.isRequired,
  isMobile: PropTypes.bool,
};

export default withRouter(AccountDrawer);
