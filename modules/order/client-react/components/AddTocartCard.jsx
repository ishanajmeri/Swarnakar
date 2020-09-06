import React, { useState } from 'react';
import moment from 'moment';
import { PropTypes } from 'prop-types';
import { Select, Button, Icon, Tooltip, Form, DatePicker, Divider, Statistic, Row, Col } from 'antd';

import { withFormik } from 'formik';

import { FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { required, validate } from '@gqlapp/validation-common-react';
import CurrencyDisplay from '@gqlapp/currency-client-react/containers/CurrencyDisplay';
import { RenderField } from '@gqlapp/look-client-react';
import { RING, POOJA, LAB_CERTIFICATE } from './Constants';

const ButtonGroup = Button.Group;

const AddToCartCardFormSchema = {
  // addRingOrPendant: [required],
  // pooja: [required],
  // labCertificate: [required],
  quantity: [required]
  // date: [required],
};

const FormItem = Form.Item;

const AddToCartCard = ({ currentUser, values, handleSubmit, listing, setFieldValue, onSubmit }) => {
  const [addRingPrice, setAddRingPrice] = useState(0);
  const [addPoojaPrice, setAddPoojaPrice] = useState(0);
  const [labPrice, setLabPrice] = useState(0);

  const handleChange = (field, value) => {
    const { addOnPrice } = values;
    field === 'addRingOrPendant' &&
      (setFieldValue(field, value),
      setAddRingPrice(RING.filter(r => r.title === value)[0].price),
      setFieldValue('addOnPrice', addOnPrice - addRingPrice + RING.filter(r => r.title === value)[0].price));
    field === 'pooja' &&
      (setFieldValue(field, value),
      setAddPoojaPrice(POOJA.filter(r => r.title === value)[0].price),
      setFieldValue('addOnPrice', addOnPrice - addPoojaPrice + POOJA.filter(r => r.title === value)[0].price));
    field === 'labCertificate' &&
      (setFieldValue(field, value),
      setLabPrice(LAB_CERTIFICATE.filter(r => r.title === value)[0].price),
      setFieldValue('addOnPrice', addOnPrice - labPrice + LAB_CERTIFICATE.filter(r => r.title === value)[0].price));
  };
  // const onChange = value => {
  //   // const { values } = this.props;
  //   values.date = value._d.toDateString();
  // };
  const price = listing && listing.listingCost && listing.listingCost.cost;
  const dailyDiscount = listing && listing.listingCost && listing.listingCost.dailyDiscount;
  const isDailyDeal = listing && listing.isDailyDeal;
  const isOrderOptions = listing && listing.isOrderOptions;
  return (
    <>
      <h1 style={{ fontSize: '25px' }}>{listing && listing.title}</h1>
      <p>{`SKU: ${listing && listing.sku}`}</p>
      <Divider style={{ margin: '10px 5px' }} />
      <Row>
        <Col lg={8} md={12} xs={12}>
          {listing.isDiscount ? (
            <>
              <CurrencyDisplay
                style={{ display: 'inline' }}
                input={(price - price * (dailyDiscount / 100) + addRingPrice + addPoojaPrice + labPrice).toFixed(2)}
              />
              <i>
                *Including GST
                <br /> *free shipping
                <br /> *certified
              </i>
            </>
          ) : (
            <>
              <CurrencyDisplay input={(price + addRingPrice + addPoojaPrice + labPrice).toFixed(2)} />
              <i>
                *Including GST
                <br /> *free shipping
                <br /> *certified
              </i>
            </>
          )}
        </Col>
        {listing.isDiscount && (
          <Col lg={8} md={12} xs={12}>
            <Statistic
              title=""
              precision={2}
              valueStyle={{ color: '#cf1322' }}
              value={dailyDiscount && dailyDiscount.toFixed(2)}
              suffix={'%'}
              prefix={<Icon type="arrow-down" />}
            />
          </Col>
        )}

        <Col lg={8} md={24} xs={24}>
          <p style={{ fontSize: '16px', marginTop: '5px' }}>
            {`Availability: ${listing && listing.inventoryCount > 0 ? 'In Stock' : 'Out of Stock'}`}
          </p>
        </Col>
        <Col span={24}>
          <div style={{ display: 'flex' }}>
            <CurrencyDisplay input={price.toFixed(2)} valueStyle={{ textDecoration: 'line-through' }} />
            &nbsp; &nbsp;
            <div style={{ lineHeight: '45px', display: 'flex' }}>
              <div style={{ fontSize: '15px' }}>
                <b>Saving Amount: &nbsp;</b>
              </div>
              {(
                price.toFixed(2) -
                (price - price * (dailyDiscount / 100) + addRingPrice + addPoojaPrice + labPrice).toFixed(2)
              ).toFixed(2)}
            </div>
          </div>
        </Col>
      </Row>
      <Divider />
      <Form onSubmit={handleSubmit}>
        <Row type="flex">
          {isOrderOptions && listing && (
            <>
              {listing.isRing && (
                <>
                  <Col span={10}>
                    <FormItem label={'Add ring or pendant'}>
                      <Select
                        name="addRingOrPendant"
                        defaultValue={'-- Please select --'}
                        style={{ width: '100%' }}
                        onChange={e => handleChange('addRingOrPendant', e)}
                      >
                        {RING.map((e, idx) => (
                          <Select.Option key={idx} value={e.title}>
                            {e.title}
                          </Select.Option>
                        ))}
                      </Select>
                    </FormItem>
                  </Col>
                  <Col span={2} />
                </>
              )}
              {listing.isPooja && (
                <>
                  <Col span={10}>
                    <FormItem label={'Pooja'}>
                      <Select
                        name="pooja"
                        defaultValue={'-- Please select --'}
                        style={{ width: '100%' }}
                        onChange={e => handleChange('pooja', e)}
                      >
                        {POOJA.map((e, idx) => (
                          <Select.Option key={idx} value={e.title}>
                            {e.title}
                          </Select.Option>
                        ))}
                      </Select>
                    </FormItem>
                  </Col>
                  {!listing.isRing && <Col span={2} />}
                </>
              )}
              {listing.isLabCertificate && (
                <>
                  <Col span={10}>
                    <FormItem label={'Lab certificate'}>
                      <Select
                        name="labCertificate"
                        defaultValue={'-- Please select --'}
                        style={{ width: '100%' }}
                        onChange={e => handleChange('labCertificate', e)}
                      >
                        {LAB_CERTIFICATE.map((e, idx) => (
                          <Select.Option key={idx} value={e.title}>
                            {e.title}
                          </Select.Option>
                        ))}
                      </Select>
                    </FormItem>
                  </Col>
                  <Col span={2} />
                </>
              )}
              {listing.isRingSize && (
                <>
                  <Col span={10}>
                    <Field
                      name="ringSize"
                      component={RenderField}
                      placeholder=" "
                      type="text"
                      label="Mention Ring Size or Adjustable (Free Size)"
                      value={values.ringSize}
                    />
                  </Col>
                  {(!listing.isLabCertificate || !listing.isPooja || !listing.isRing) && <Col span={2} />}
                </>
              )}
            </>
          )}
          <Col span={10}>
            <Field
              name="referedBy"
              component={RenderField}
              placeholder="Refered by"
              type="text"
              label="Refered by"
              value={values.referedBy}
            />
          </Col>
          <Col span={2} />
          <Col span={10}>
            <Field
              name="gst"
              component={RenderField}
              placeholder="Gst number"
              type="text"
              label="Gst number"
              value={values.gst}
            />
          </Col>
          <Col span={2} />
          <Col span={10}>
            <Field
              name="firm"
              component={RenderField}
              placeholder="Firm / Company name"
              type="text"
              label="Firm / Company name"
              value={values.firm}
            />
          </Col>
          <Col span={2} />
          {/* <FormItem label="Date">
          <DatePicker placeholder={moment(`${values.date}`, 'YYYY-MM-DD')._i} onChange={onChange} />
        </FormItem> */}
          <Col span={10}>
            <Field
              name="quantity"
              disabled={listing.isQuantityFixed}
              component={RenderField}
              placeholder="Quantity"
              type="number"
              label="Quantity"
              value={values.quantity}
            />
          </Col>
          <Col span={2} />
          <Col span={12}>
            <br />
            <br />
            <Tooltip title={!currentUser ? 'SignIn To Continue' : 'Continue to Booking'}>
              <ButtonGroup>
                <Button
                  size="large"
                  // block
                  onClick={() => onSubmit(values, true)}
                  disabled={!listing || !(listing.inventoryCount > 0) || !currentUser}
                >
                  BOOK NOW
                </Button>
                <Button
                  type="primary"
                  size="large"
                  // block
                  onClick={handleSubmit}
                  disabled={!listing || !(listing.inventoryCount > 0) || !currentUser}
                >
                  ADD TO CART <Icon type="shopping" />
                </Button>
              </ButtonGroup>
            </Tooltip>
          </Col>
        </Row>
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
      addRingOrPendant: '',
      pooja: '',
      labCertificate: '',
      ringSize: '',
      quantity: 1,
      addOnPrice: 0,
      referedBy: '',
      gst: '',
      firm: ''
      // date: '',
    };
  },
  async handleSubmit(values, { setErrors, props: { onSubmit } }) {
    // console.log('on submit called', values);
    // console.log('hey there this is a test!', values);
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
