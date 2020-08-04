import React from "react";
import PropTypes from "prop-types";
import { Menu, Icon, Row, Col, Divider } from "antd";
import { MenuItem } from "@gqlapp/look-client-react";
import DropDown from "@gqlapp/look-client-react/ui-antd/components/Dropdown";
import { UrlMethod } from "@gqlapp/core-client-react";
import { NavLink } from "react-router-dom";

const { SubMenu } = Menu;

const CategoriesNavbarItemComponent = ({
  orderBy,
  onOrderBy,
  loading,
  categories,
  mobile,
  t,
}) => {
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
                <DropDown
                  content={
                    <NavLink className='navbar-link' to={`/category-item/${caT.id}/${UrlMethod(caT.title)}`}>
                      {caT.title}
                    </NavLink>
                  }
                >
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
                              <NavLink className='navbar-link'
                                to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${
                                  caTT.id
                                }/${UrlMethod(caTT.title)}`}
                              >
                                <h3>{caTT.title}</h3>
                              </NavLink>
                              <br />
                              {caTT.subCategories &&
                                caTT.subCategories.map((caTTT, caTTTI) => (
                                  <NavLink className='navbar-link'
                                    to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${
                                      caTT.id
                                    }/${UrlMethod(caTT.title)}/${
                                      caTTT.id
                                    }/${UrlMethod(caTTT.title)}`}
                                  >
                                    <h4 key={caTTTI}>{caTTT.title}</h4>
                                  </NavLink>
                                ))}
                              <Divider />
                            </Col>
                          ) : (
                            <Col key={caTTI} span={6}>
                              <NavLink className='navbar-link'
                                to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${
                                  caTT.id
                                }/${UrlMethod(caTT.title)}`}
                              >
                                <h3>{caTT.title}</h3>
                              </NavLink>
                            </Col>
                          )}
                        </>
                      ))}
                  </Row>
                </DropDown>
              </MenuItem>
            ))}

          <MenuItem key="/gems-recommendation">
            <NavLink className='navbar-link' to="/gems-recommendation">GEMS RECOMMENDATION</NavLink>
          </MenuItem>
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
              <SubMenu
                key={caT.title}
                title={
                  <NavLink className='navbar-link' to={`/category-item/${caT.id}/${UrlMethod(caT.title)}`}>
                    {caT.title}
                  </NavLink>
                }
              >
                {caT.subCategories &&
                  caT.subCategories.map((caTT, caTTI) => {
                    return caT.level > 2 ? (
                      <SubMenu
                        key={caTT.title}
                        title={
                          <NavLink className='navbar-link'
                            to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${
                              caTT.id
                            }/${UrlMethod(caTT.title)}`}
                          >
                            {caTT.title}
                          </NavLink>
                        }
                      >
                        {caTT.subCategories &&
                          caTT.subCategories.map((caTTT, caTTTI) => (
                            <Menu.Item key={caTTT.title}>
                              <NavLink className='navbar-link'
                                to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${
                                  caTT.id
                                }/${UrlMethod(caTT.title)}/${
                                  caTTT.id
                                }/${UrlMethod(caTTT.title)}`}
                              >
                                {caTTT.title}
                              </NavLink>
                            </Menu.Item>
                          ))}
                      </SubMenu>
                    ) : (
                      <Menu.Item key={caTT.title}>
                        <NavLink className='navbar-link'
                          to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${
                            caTT.id
                          }/${UrlMethod(caTT.title)}`}
                        >
                          {caTT.title}
                        </NavLink>
                      </Menu.Item>
                    );
                  })}
              </SubMenu>
            ))}
          <MenuItem key="/gems-recommendation">
            <NavLink className='navbar-link' to="/gems-recommendation">GEMS RECOMMENDATION</NavLink>
          </MenuItem>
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
