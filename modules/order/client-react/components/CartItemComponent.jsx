import React, { Component } from 'react';
import { Icon, Button, Card, Popconfirm, Tooltip, message } from 'antd';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { PropTypes } from 'prop-types';

import AddToCartForm from './AddToCartForm';
import AdditionalDetailsComponent from './AdditionalDetailsComponent';

const ItemBody = styled.div`
  display: flex;
  align-items: flex-start;
  padding: ${props => (props.mobile ? '12px' : '20px')};
`;

const Thumb = styled.img`
  width: ${props => (props.mobile ? '88px' : '140px')};
  height: ${props => (props.mobile ? '88px' : '140px')};
  flex-shrink: 0;
  object-fit: contain;
  background: #fff;
`;

const Info = styled.div`
  flex: 1;
  min-width: 0;
  margin-left: ${props => (props.mobile ? '12px' : '24px')};
  display: flex;
  flex-direction: column;
  min-height: ${props => (props.mobile ? '88px' : '140px')};
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

const Title = styled.div`
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: ${props => (props.mobile ? '15px' : '18px')};
  font-weight: 500;
  line-height: 1.4;

  a {
    color: inherit;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 6px;
  margin-left: 12px;
`;

const Meta = styled.div`
  margin-top: 4px;
  font-size: 13px;
  color: #8c8c8c;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 12px;
`;

const UnitPrice = styled.div`
  font-size: 14px;
  color: #595959;
`;

const LineTotal = styled.div`
  font-size: ${props => (props.mobile ? '16px' : '20px')};
  font-weight: 600;
  white-space: nowrap;
`;

const formatPrice = value => `₹ ${Number(value || 0).toLocaleString('en-IN')}`;

class CartItemComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      visibleEditModal: false,
      visibleDetailsModal: false
    };
  }

  cancel = () => {
    message.error('Click on No');
  };

  render() {
    const { item, onEditItem, deleteProduct, mobile } = this.props;
    const productLink = `/listing-detail/${item.listingId}`;
    const variant = [
      item.sizeLabel && `${item.sizeChartTitle || 'Size'}: ${item.sizeLabel}`,
      item.colorName && `Colour: ${item.colorName}`
    ]
      .filter(Boolean)
      .join(' · ');

    return (
      <Card
        type={this.props.inner && 'inner'}
        style={this.props.componentStyle || { boxShadow: '0px 1px 24px rgba(0, 0, 0, 0.08)' }}
        bodyStyle={{ padding: 0 }}
      >
        <ItemBody mobile={mobile}>
          <Link to={productLink}>
            <Thumb alt={item.title} src={item.thumbnail} mobile={mobile} />
          </Link>
          <Info mobile={mobile}>
            <Header>
              <Title title={item.title} mobile={mobile}>
                <Link to={productLink}>{item.title}</Link>
              </Title>
              <Actions>
                {(item.isOrderOptions || item.referedBy) && (
                  <Tooltip title="Details">
                    <Button shape="circle" size="small" onClick={() => this.setState({ visibleDetailsModal: true })}>
                      <Icon type="info-circle" />
                    </Button>
                  </Tooltip>
                )}
                {onEditItem && (
                  <Tooltip title="Edit">
                    <Button shape="circle" size="small" onClick={() => this.setState({ visibleEditModal: true })}>
                      <Icon type="edit" />
                    </Button>
                  </Tooltip>
                )}
                {deleteProduct && (
                  <Popconfirm
                    title="Are you sure to delete this order?"
                    onConfirm={() => deleteProduct(item.id)}
                    onCancel={this.cancel}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button type="danger" shape="circle" size="small" ghost>
                      <Icon type="delete" />
                    </Button>
                  </Popconfirm>
                )}
              </Actions>
            </Header>
            {variant && <Meta>{variant}</Meta>}
            <PriceRow>
              <UnitPrice>
                Qty {item.quantity} × {formatPrice(item.cost)}
              </UnitPrice>
              <LineTotal mobile={mobile}>{formatPrice(item.cost * item.quantity)}</LineTotal>
            </PriceRow>
          </Info>
        </ItemBody>

        {(item.isOrderOptions || item.referedBy) && (
          <AdditionalDetailsComponent
            details={item}
            visible={this.state.visibleDetailsModal}
            handleVisible={() => this.setState({ visibleDetailsModal: false })}
          />
        )}
        {onEditItem && (
          <AddToCartForm
            onSubmit={onEditItem}
            showForm={item.isOrderOptions}
            details={item}
            visible={this.state.visibleEditModal}
            handleVisible={() => this.setState({ visibleEditModal: false })}
          />
        )}
      </Card>
    );
  }
}

CartItemComponent.propTypes = {
  item: PropTypes.object,
  onEditItem: PropTypes.func,
  deleteProduct: PropTypes.func,
  mobile: PropTypes.bool,
  inner: PropTypes.bool,
  componentStyle: PropTypes.object
};

export default CartItemComponent;
