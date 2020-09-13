/* eslint-disable react/display-name */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Card, Avatar, message } from 'antd';
import { translate } from '@gqlapp/i18n-client-react';
import { Icon, Table, Button, Popconfirm } from '@gqlapp/look-client-react';

const { Meta } = Card;

const Categories = ({ deleteCategory, orderBy, onOrderBy, loading, categories, t }) => {
  // const handleDeleteUser = async id => {
  //   const result = await deleteUser(id);
  //   if (result && result.errors) {
  //     setErrors(result.errors);
  //   } else {
  //     setErrors([]);
  //   }
  // };

  const cancel = () => {
    message.error('Click on No');
  };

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
        return onOrderBy({
          column: '',
          order: '',
        });
      }
    }

    return onOrderBy({ column: name, order });
  };

  const columns = [
    {
      title: (
        <a onClick={e => handleOrderBy(e, 'title')} href="#">
          {'Title'} {renderOrderByArrow('title')}
        </a>
      ),
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <Card style={{ width: '200px', height: '60px' }} bodyStyle={{ padding: '10px' }}>
          <Meta title={record.title} avatar={<Avatar size={46} src={record.avatar} alt="" />} />
        </Card>
      ),
    },
    // {
    //   title: (
    //     <a onClick={e => handleOrderBy(e, 'cover')} href="#">
    //       {'Cover'} {renderOrderByArrow('cover')}
    //     </a>
    //   ),
    //   dataIndex: 'cover',
    //   key: 'cover',
    //   render: (text, record) => <Avatar size={46} shape="square" src={record.cover} alt="" />
    // },
    // {
    //   title: (
    //     <a onClick={e => handleOrderBy(e, 'role')} href="#">
    //       {t('categories.column.role')} {renderOrderByArrow('role')}
    //     </a>
    //   ),
    //   dataIndex: 'role',
    //   key: 'role'
    // },
    // {
    //   title: (
    //     <a onClick={e => handleOrderBy(e, 'isActive')} href="#">
    //       {t('categories.column.active')} {renderOrderByArrow('isActive')}
    //     </a>
    //   ),
    //   dataIndex: 'isActive',
    //   key: 'isActive',
    //   render: text => text.toString()
    // },
    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => (
        <>
          <Link to={`/category/edit/${record.id}`}>
            <Button color="primary" shape="circle" icon="edit" />
          </Link>
          &nbsp; &nbsp;
          <Popconfirm
            title="Are you sure delete this category?"
            onConfirm={() => deleteCategory(record.id)}
            onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button type="danger" shape="circle" size="sm">
              <Icon type="delete" />
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <>
      {loading && !categories ? (
        <div className="text-center">{t('categories.loadMsg')}</div>
      ) : (
        <>
          {/* for horizontal table responsive on smaller screens */}
          <div style={{ overflowX: 'auto' }}>
            <Table dataSource={categories} columns={columns} />
          </div>
        </>
      )}
    </>
  );
};

Categories.propTypes = {
  loading: PropTypes.bool.isRequired,
  categories: PropTypes.array,
  orderBy: PropTypes.object,
  onOrderBy: PropTypes.func.isRequired,
  deleteUser: PropTypes.func.isRequired,
  t: PropTypes.func,
};

export default translate('user')(Categories);
