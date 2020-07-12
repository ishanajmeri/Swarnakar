import React from "react";
import PropTypes from "prop-types";
import { withRouter } from "react-router-dom";
import { Drawer, Icon, Menu, Input } from "antd";
import MenuItem from "../MenuItem";
import NavItemCart from "@gqlapp/order-client-react/containers/NavItemWithUser";

const { SubMenu } = Menu;
const { Search } = Input;

class SearchDrawer extends React.Component {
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
      <div className='navbar-search-drawer'>
        <div onClick={this.showDrawer} className="navbar-drawer-logo">
          <Icon type="search" className="navbar-drawer-icon" />
        </div>

        <Drawer
          id="navbar-search-drawer"
          placement="top"
          onClose={this.onClose}
          visible={this.state.visible}
          style={{height:'100px', overflow:'overflow'}}
        >
          <Search
            className="navbar-search"
            placeholder="input search text"
            onSearch={(value) => console.log(value)}
            style={{ width: "100%", borderRadius: "40px" }}
          />{" "}
        </Drawer>
      </div>
    );
  }
}

SearchDrawer.propTypes = {
  location: PropTypes.object.isRequired,
  isMobile: PropTypes.bool,
};

export default withRouter(SearchDrawer);
