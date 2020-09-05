/* eslint-disable react/display-name */
import React, { Fragment } from 'react';
import { Row, Col, message, Popconfirm, Icon, Card, Spin } from 'antd';
import PropTypes from 'prop-types';

import { Link } from 'react-router-dom';
import { translate } from '@gqlapp/i18n-client-react';
import { Option, Select, Table, Button, Pagination } from '@gqlapp/look-client-react';
// import ListingDrawerComponent from '@gqlapp/demo-client-react/components/ListingDrawerComponent';
// // import ListingDrawerComponent from './ListingDrawerComponent';
import MailCompleted from '../containers/MailCompleted';

import settings from '../../../../settings';
import { STATES } from './Constants';

const { itemsNumber, type } = settings.pagination.web;
const { Meta } = Card;

const NoOrderssMessage = ({ t }) => <div className="text-center">No orders</div>;
NoOrderssMessage.propTypes = { t: PropTypes.func };

const Loading = ({ t }) => <Spin text={t('order.loadMsg')} />;
Loading.propTypes = { t: PropTypes.func };

const OrdersView = ({ deleteOrder, onOrdersOrderBy, onState, orderBy, loading, orders, t, loadData }) => {
  const renderOrderByArrow = name => {
    if (orderBy && orderBy.column === name) {
      if (orderBy.order === 'desc') {
        return <span className="badge badge-primary">&#8595;</span>;
      } else {
        return <span className="badge badge-primary">&#8593;</span>;
      }
    } else {
      return <span className="badge badge-secondary">&#8645;</span>;
    }
  };
  const handleOrderBy = (e, name) => {
    e.preventDefault();
    let order = 'asc';
    if (orderBy && orderBy.column === name) {
      if (orderBy.order === 'asc') {
        order = 'desc';
      } else if (orderBy.order === 'desc') {
        return onOrdersOrderBy({
          column: '',
          order: ''
        });
      }
    }
    return onOrdersOrderBy({ column: name, order });
  };
  function cancel(e) {
    console.log(e);
    message.error('Click on No');
  }
  const columns = [
    {
      title: (
        <a onClick={e => handleOrderBy(e, 'id')} href="#">
          OrderId
          {renderOrderByArrow('id')}
        </a>
      ),
      dataIndex: 'id',
      key: 'id',
      render: (text, record) => (
        <>
          {record.id}
          {/* {console.log(record)} */}
        </>
      )
    },
    {
      title: (
        <a onClick={e => handleOrderBy(e, 'User')} href="#">
          OrderId
          {renderOrderByArrow('User')}
        </a>
      ),
      dataIndex: 'User',
      key: 'User',
      render: (text, record) => (
        <a href={`/public-profile/${record.consumerId}`} target="_blank">
          Public profile
          {/* {console.log(record)} */}
        </a>
      )
    },
    {
      title: (
        <a onClick={e => handleOrderBy(e, 'state')} href="#">
          State
          {renderOrderByArrow('state')}
        </a>
      ),
      dataIndex: 'state',
      key: 'state',
      render: (text, record) => (
        <>
          <Select
            name="state"
            defaultValue={record.state}
            style={{ width: '100px' }}
            onChange={e => onState(record.id, e.toUpperCase())}
          >
            {Object.values(STATES).map((item, i) => (
              <Option key={i + 2} value={item}>
                {/* {t(`orders.list.item.state.${item}`)} */}
                {item}
              </Option>
            ))}
          </Select>
        </>
      )
    },
    {
      title: (
        <a onClick={e => handleOrderBy(e, 'createdAt')} href="#">
          Created at
          {renderOrderByArrow('createdAt')}
        </a>
      ),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (text, record) => <>{record.createdAt}</>
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => (
        <Row>
          <Col span={8}>
            {record.state !== 'STALE' && (
              <a href={`/order-detail/${record.id}`}>
                <Button shape="circle" size="large">
                  <Icon type="eye" />
                </Button>
              </a>
            )}
          </Col>
          {/* <br /> */}
          {/* <ListingDrawerComponent listing={record.orderDetails} /> */}
          <Col span={8}>{record.state === 'COMPLETED' && <MailCompleted orderId={record.id} />}</Col>
          <Col span={8}>
            <Popconfirm
              title="Are you sure to delete this address?"
              onConfirm={() => deleteOrder(record.id)}
              onCancel={cancel}
              okText="Yes"
              cancelText="No"
            >
              <Button type="danger" shape="circle" size="large">
                <Icon type="delete" />
              </Button>
            </Popconfirm>
          </Col>
        </Row>
      )
    }
  ];

  const handlePageChange = (pagination, pageNumber) => {
    const {
      pageInfo: { endCursor }
    } = orders;
    pagination === 'relay' ? loadData(endCursor + 1, 'add') : loadData((pageNumber - 1) * itemsNumber, 'replace');
  };

  const RenderOrders = () => (
    <Fragment>
      <div style={{ overflowX: 'auto' }}>
        <Table dataSource={orders.edges.map(({ node }) => node)} columns={columns} />
      </div>
      <Pagination
        itemsPerPage={orders.edges.length}
        handlePageChange={handlePageChange}
        hasNextPage={orders.pageInfo.hasNextPage}
        pagination={type}
        total={orders.totalCount}
        loadMoreText={t('list.btn.more')}
        defaultPageSize={itemsNumber}
      />
    </Fragment>
  );

  return (
    <>
      {/* Render loader */}
      {loading && !orders && <Loading t={t} />}
      {/* Render main orders content */}
      {orders && orders.totalCount ? <RenderOrders /> : <NoOrderssMessage t={t} />}
    </>
  );
};

OrdersView.propTypes = {
  loading: PropTypes.bool.isRequired,
  orders: PropTypes.array,
  orderBy: PropTypes.object,
  onOrderBy: PropTypes.func.isRequired,
  deleteUser: PropTypes.func.isRequired,
  t: PropTypes.func
};

export default translate('user')(OrdersView);
