import React from 'react';
import PropTypes from 'prop-types';
import { Menu, Icon } from 'antd';
import { MenuItem } from '@gqlapp/look-client-react';
import DropDown from '@gqlapp/look-client-react/ui-antd/components/Dropdown';
import { UrlMethod } from '@gqlapp/core-client-react';
import { NavLink } from 'react-router-dom';
import { match } from '@gqlapp/validation-common-react';

import CategoryNavListings from './CategoryNavListings';

const { SubMenu } = Menu;

const CategoriesNavbarItemComponent = ({
  orderBy,
  onOrderBy,
  loading,
  categories,
  mobile,
  t,
  history,
  navigation,
  match
}) => {
  // console.log('history history', history, navigation, match);
  const handleClick = e => {
    // console.log('click ', e);
  };

  return (
    <>
      {!mobile ? (
        <Menu
          overflowedIndicator={'View More...'}
          mode="horizontal"
          style={{ lineHeight: '50px', background: '#f7f7f7' }}
        >
          {!loading &&
            categories &&
            categories.map((caT, caI) => (
              <MenuItem key={caI}>
                {!caT.isHidden && (
                  <DropDown trigger={['hover']} content={<strong>{caT.title}</strong>}>
                    <CategoryNavListings category={caT} />
                  </DropDown>
                )}
              </MenuItem>
            ))}
          {/* <MenuItem key="/gems-recommendation">
            <NavLink className="navbar-link" to="/gems-recommendation">
              GEMS RECOMMENDATION
            </NavLink>
          </MenuItem> */}
        </Menu>
      ) : (
        <Menu
          onClick={handleClick}
          // selectedKeys={[this.props.location.pathname]}
          mode="inline"
          overflowedIndicator={<Icon type="menu" />}
          style={{ lineHeight: '40px', background: '#f7f7f7' }}
        >
          {!loading &&
            categories &&
            categories.map(
              (caT, caI) =>
                !caT.isHidden && (
                  <SubMenu
                    key={caT.title}
                    title={
                      <NavLink className="navbar-link" to={`/category-item/${caT.id}/${UrlMethod(caT.title)}`}>
                        {caT.title}
                      </NavLink>
                    }
                  >
                    <Menu.Item key={`${caI}-all`}>
                      <NavLink className="navbar-link" to={`/category-item/${caT.id}/${UrlMethod(caT.title)}`}>
                        All
                      </NavLink>
                    </Menu.Item>

                    {caT.subCategories &&
                      caT.subCategories.map((caTT, caTTI) => {
                        return (
                          !caTT.isHidden &&
                          (caT.level > 2 ? (
                            <SubMenu
                              key={caTT.title}
                              title={
                                <NavLink
                                  className="navbar-link"
                                  to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${caTT.id}/${UrlMethod(
                                    caTT.title
                                  )}`}
                                >
                                  {caTT.title}
                                </NavLink>
                              }
                            >
                              <Menu.Item key={`${caTT}-all`}>
                                <NavLink
                                  className="navbar-link"
                                  to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${caTT.id}/${UrlMethod(
                                    caTT.title
                                  )}`}
                                >
                                  All
                                </NavLink>
                              </Menu.Item>

                              {caTT.subCategories &&
                                caTT.subCategories.map(
                                  (caTTT, caTTTI) =>
                                    !caTTT.isHidden && (
                                      <Menu.Item key={caTTT.title}>
                                        <NavLink
                                          className="navbar-link"
                                          to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${caTT.id}/${UrlMethod(
                                            caTT.title
                                          )}/${caTTT.id}/${UrlMethod(caTTT.title)}`}
                                        >
                                          {caTTT.title}
                                        </NavLink>
                                      </Menu.Item>
                                    )
                                )}
                            </SubMenu>
                          ) : (
                            <Menu.Item key={caTT.title}>
                              <NavLink
                                className="navbar-link"
                                to={`/category-item/${caT.id}/${UrlMethod(caT.title)}/${caTT.id}/${UrlMethod(
                                  caTT.title
                                )}`}
                              >
                                {caTT.title}
                              </NavLink>
                            </Menu.Item>
                          ))
                        );
                      })}
                  </SubMenu>
                )
            )}
          {/* <MenuItem key="/gems-recommendation">
            <NavLink className="navbar-link" to="/gems-recommendation">
              GEMS RECOMMENDATION
            </NavLink>
          </MenuItem> */}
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
  t: PropTypes.func
};

export default CategoriesNavbarItemComponent;
