import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { translate } from '@gqlapp/i18n-client-react';
import { Table, Button } from '@gqlapp/look-client-react';

const HomeBannerListView = ({ deleteHomeBanner, homeBanners }) => {
  const columns = [
    {
      title: <>Banner Id</>,
      dataIndex: 'id',
      key: 'id',
      render: (text, record) => (
        <>
          {record.id}
          {console.log(record)}
        </>
      )
    },
    {
      title: <>Title</>,
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => <>{text}</>
    },
    {
      title: <>Image</>,
      dataIndex: 'imageUrl',
      key: 'imageUrl',
      render: (text, record) => (
        <>
          <img src={record.imageUrl} width="200px" />
          {console.log(record)}
        </>
      )
    },
    {
      title: <>Label</>,
      dataIndex: 'label',
      key: 'label',
      render: (text, record) => <>{record.label}</>
    },
    {
      title: <>Link</>,
      dataIndex: 'link',
      key: 'link',
      render: (text, record) => <>{record.link}</>
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => (
        <>
          <Link to={`/edit/home-banner/${record.id}`}>
            <Button color="primary" size="sm">
              Edit
            </Button>
          </Link>
          &nbsp; &nbsp;
          <Button color="primary" size="sm" onClick={() => deleteHomeBanner(record.id)}>
            Delete
          </Button>
        </>
      )
    }
  ];
  return (
    <>
      <div style={{ overflowX: 'auto' }}>
        <Table dataSource={homeBanners} columns={columns} />
      </div>
    </>
  );
};

HomeBannerListView.propTypes = {
  loading: PropTypes.bool.isRequired,
  deleteHomeBanner: PropTypes.func,
  homeBanners: PropTypes.array,
  t: PropTypes.func
};

export default translate('user')(HomeBannerListView);
