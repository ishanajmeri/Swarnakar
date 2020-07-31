/* eslint-disable react/display-name */

import React from "react";
import PropTypes from "prop-types";
import { Menu, Icon, Row, Col, Divider } from "antd";
import { MenuItem } from "@gqlapp/look-client-react";
import DropDown from "@gqlapp/look-client-react/ui-antd/components/Dropdown";

const { SubMenu } = Menu;

const CategoriesNavbarItemComponent = ({
  orderBy,
  onOrderBy,
  loading,
  categories,
  mobile,
  t,
}) => {
  console.log("categories", categories);
  const handleClick = (e) => {
    console.log("click ", e);
  };
  return (
    <>
      {!mobile ? (
        <Menu
          mode="horizontal"
          style={{ lineHeight: "40px", background: "#f7f7f7" }}
        >
          {!loading &&
            categories &&
            categories.map((caT, caI) => (
              <MenuItem key={caI}>
                <DropDown content={caT.title}>
                  <Row
                    gutter={24}
                    style={{ padding: "20px" }}
                    className="navbar-large-stone-menu"
                  >
                    {caT.subCategories &&
                      caT.subCategories.map((caTT, caTTI) => (
                        <>
                          {caT.level > 2 ? (
                            <Col
                              key={caTTI}
                              span={
                                Math.round(24 / caT.subCategories.length) + 1
                              }
                            >
                              <h3>{caTT.title}</h3>
                              <br />
                              {caTT.subCategories &&
                                caTT.subCategories.map((caTTT, caTTTI) => (
                                  <h4 key={caTTTI}>{caTTT.title}</h4>
                                ))}
                              <Divider />
                            </Col>
                          ) : (
                            <Col key={caTTI} span={6}>
                              <h3>{caTT.title}</h3>
                            </Col>
                          )}
                        </>
                      ))}
                  </Row>
                </DropDown>
              </MenuItem>
            ))}

          <MenuItem key="gems-recommendation">GEMS RECOMMENDATION</MenuItem>
        </Menu>
      ) : (
        <Menu
          onClick={handleClick}
          // selectedKeys={[this.props.location.pathname]}
          mode="inline"
          overflowedIndicator={<Icon type="menu" />}
          style={{ lineHeight: "40px", background: "#f7f7f7" }}
        >
          {!loading &&
            categories &&
            categories.map((caT, caI) => (
              <SubMenu key={caT.title} title={caT.title}>
                {caT.subCategories &&
                  caT.subCategories.map((caTT, caTTI) => {
                    return caT.level > 2 ? (
                      <SubMenu key={caTT.title} title={caTT.title}>
                        {caTT.subCategories &&
                          caTT.subCategories.map((caTTT, caTTTI) => (
                            <Menu.Item key={caTTT.title}>
                              {caTTT.title}
                            </Menu.Item>
                          ))}
                      </SubMenu>
                    ) : (
                      <Menu.Item key={caTT.title}>{caTT.title}</Menu.Item>
                    );
                  })}
              </SubMenu>
            ))}
          <MenuItem key="gems-recommendation">GEMS RECOMMENDATION</MenuItem>
        </Menu>
      )}
    </>
  );
};

CategoriesNavbarItemComponent.propTypes = {
  loading: PropTypes.bool.isRequired,
  categories: PropTypes.array,
  orderBy: PropTypes.object,
  onOrderBy: PropTypes.func.isRequired,
  deleteUser: PropTypes.func.isRequired,
  t: PropTypes.func,
};

export default CategoriesNavbarItemComponent;
