import React from "react";
import PropTypes from "prop-types";
import { withRouter } from "react-router-dom";
import { Drawer, Icon, Menu } from "antd";
import CategoriesNavbarItem from '@gqlapp/category-client-react/containers/CategoriesNavbarItem.web';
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
    const {history, location, match} = this.props; 
    return (
      <>
        <div onClick={this.showDrawer} className="navbar-drawer-logo">
          <Icon type="menu" className="navbar-drawer-icon" />
        </div>

        <Drawer
          id="gems-drawer"
          placement="left"
          closable={false}
          onClose={this.onClose}
          visible={this.state.visible}
        >
          <CategoriesNavbarItem  location={location} match={match} history={history} mobile={true} />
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
