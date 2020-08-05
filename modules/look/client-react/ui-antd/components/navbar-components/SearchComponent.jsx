import React from "react";
import PropTypes from "prop-types";
import { withRouter } from "react-router-dom";
import { Drawer, Icon, Menu, Input } from "antd";
import MenuItem from "../MenuItem";
import NavItemCart from "@gqlapp/order-client-react/containers/NavItemWithUser";

const { SubMenu } = Menu;
const { Search } = Input;

class SearchComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      current: "/",
      visible: false,
    };
  }

  render() {
    const { history } = this.props;
    const handleSearch = (e) => {
      console.log("handle search", e);
      history.push(`/listing_catalogue?${e}`);
    };
    return (
      <Search
        className="navbar-search"
        placeholder="input search text"
        onSearch={(value) => handleSearch(value)}
        style={{ width: "100%", borderRadius: "40px" }}
      />
    );
  }
}

SearchComponent.propTypes = {
  location: PropTypes.object.isRequired,
  isMobile: PropTypes.bool,
};

export default withRouter(SearchComponent);
