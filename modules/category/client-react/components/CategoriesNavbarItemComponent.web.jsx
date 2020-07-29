/* eslint-disable react/display-name */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Card, Avatar } from 'antd'
import { translate } from '@gqlapp/i18n-client-react';
import { Table, Button } from '@gqlapp/look-client-react';

const { Meta } = Card;

const CategoriesNavbarItemComponent = ({ orderBy, onOrderBy, loading, categories, t }) => {
  console.log('categories', categories);
  return (
    <>
    {/* <Menu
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
    </Menu> */}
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

export default translate('user')(CategoriesNavbarItemComponent);
