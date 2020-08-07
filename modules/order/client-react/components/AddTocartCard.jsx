import React from 'react';
import moment from 'moment';
import { PropTypes } from 'prop-types';
import { Card, Button, Icon, Tooltip, Form, DatePicker, Divider, Statistic, Row, Col } from 'antd';

import { withFormik } from 'formik';

import { FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { required, validate } from '@gqlapp/validation-common-react';
import { RenderField } from '@gqlapp/look-client-react';
import CurrencyDisplay from "@gqlapp/currency-client-react/containers/CurrencyDisplay";

const ButtonGroup = Button.Group;

const AddToCartCardFormSchema = {
  date: [required],
  quantity: [required]
};

const FormItem = Form.Item;

const AddToCartCard = ({ currentUser, values, handleSubmit, listing }) => {
  const onChange = value => {
    // const { values } = this.props;
    values.date = value._d.toDateString();
    console.log('values', values);
  };
  console.log('values', values);
  const price = listing && listing.listingCost && listing.listingCost.cost;
  const dailyDiscount =
    listing && listing.listingCost && listing.listingCost.dailyDiscount;
  const isDailyDeal = listing && listing.isDailyDeal;

  return (
    <>
      <h1 style={{ fontSize: '25px' }}>{listing && listing.title}</h1>
      <p>{`SKU: ${listing && listing.sku}`}</p>
      <Divider style={{ margin: '10px 5px' }} />
      <Row>
        <Col lg={8} md={12} xs ={12}>
          {isDailyDeal ? (
            <>

              <CurrencyDisplay
                style={{ display: "inline" }}
                input={(price - (price * (dailyDiscount / 100))).toFixed(
                  2
                )}
              />

              <CurrencyDisplay input={price.toFixed(2)} valueStyle={{ textDecoration: "line-through" }} />

            </>
          ) : (
              <CurrencyDisplay input={price.toFixed(2)} />
            )}
        </Col>
        {isDailyDeal && (
          <Col  lg={8} md={12} xs ={12}>
            <Statistic
              title=""
              precision={2}
              valueStyle={{ color: "#cf1322" }}
              value={dailyDiscount && dailyDiscount.toFixed(2)}
              suffix={"%"}
              prefix={<Icon type="arrow-down" />}
            />
          </Col>
        )}

        <Col lg={8}  md={24} xs ={24}>
          <p style={{ fontSize: '16px', marginTop: '5px' }}>
            {`Availability: ${listing && listing.inventoryCount > 0 ? "In Stock" : "Out of Stock"}`}
          </p>
        </Col>
      </Row>
      <Divider />
      <Form onSubmit={handleSubmit}>
        {/* <FormItem label="Date">
          <DatePicker placeholder={moment(`${values.date}`, 'YYYY-MM-DD')._i} onChange={onChange} />
        </FormItem> */}
        <Field
          name="quantity"
          component={RenderField}
          placeholder="Quantity"
          type="number"
          label="Quantity"
          value={values.quantity}
        />
        <Tooltip title={!currentUser ? 'SignIn To Continue' : 'Continue to Booking'}>
          <ButtonGroup>
            <Button
              size="large"
              // block
              onClick={handleSubmit}
            // disabled={!bookNowValidation}
            >
              BOOK NOW
            </Button>
            <Button
              type="primary"
              size="large"
              // block
              onClick={handleSubmit}
            // disabled={!bookNowValidation}
            >
              ADD TO CART <Icon type="shopping" />
            </Button>
          </ButtonGroup>
        </Tooltip>
      </Form>
    </>
  );
};

AddToCartCard.propTypes = {
  onSubmit: PropTypes.func,
  currentUser: PropTypes.object,
  values: PropTypes.object,
  handleSubmit: PropTypes.func
};

const AddToCartCardWithFormik = withFormik({
  mapPropsToValues: () => {
    return {
      date: '',
      quantity: 0
    };
  },
  async handleSubmit(values, { setErrors, props: { onSubmit } }) {
    // console.log('on submit called', values);
    console.log('hey there this is a test!');
    await onSubmit(values);
    // .catch(e => {
    //   if (isFormError(e)) {
    //     setErrors(e.errors);
    //   } else {
    //     throw e;
    //   }
    // });
  },
  validate: values => validate(values, AddToCartCardFormSchema),
  displayName: 'AddToCart Form' // helps with React DevTools
});

export default AddToCartCardWithFormik(AddToCartCard);
