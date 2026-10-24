import React, { useState } from 'react';
// import moment from 'moment';
import { Modal, Row, Col, Button, Icon, Tooltip, Form, DatePicker, Select } from 'antd';
import { PropTypes } from 'prop-types';

import { withFormik } from 'formik';

import { FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { required, validate } from '@gqlapp/validation-common-react';
import { RenderSelect, RenderField } from '@gqlapp/look-client-react';
import { RING, POOJA, LAB_CERTIFICATE } from './Constants';

const FormItem = Form.Item;

const AddToCartFormSchema = {
  // date: [required],
  quantity: [required]
};

// Saved values that are not one of the listed options (e.g. seed data) count as no add-on.
const addOnPrice = (options, title) => {
  const option = title && options.find(item => item.title === title);
  return option ? option.price : 0;
};

const AddToCartForm = props => {
  const { values, visible, details, handleSubmit, setFieldValue, handleVisible, showForm } = props;
  const sizes = ((details.listing && details.listing.listingSizes) || []).filter(item => item.isActive);
  const colors = ((details.listing && details.listing.listingColors) || []).filter(item => item.isActive);
  const [addRingPrice, setAddRingPrice] = useState(addOnPrice(RING, details.addRingOrPendant));
  const [addPoojaPrice, setAddPoojaPrice] = useState(addOnPrice(POOJA, details.pooja));
  const [labPrice, setLabPrice] = useState(addOnPrice(LAB_CERTIFICATE, details.labCertificate));
  const handleChange = (field, value) => {
    const { cost } = values;
    field === 'addRingOrPendant' &&
      (setFieldValue(field, value),
        setAddRingPrice(RING.filter(r => r.title === value)[0].price),
        setFieldValue('cost', cost - addRingPrice + RING.filter(r => r.title === value)[0].price));
    field === 'pooja' &&
      (setFieldValue(field, value),
        setAddPoojaPrice(POOJA.filter(r => r.title === value)[0].price),
        setFieldValue('cost', cost - addPoojaPrice + POOJA.filter(r => r.title === value)[0].price));
    field === 'labCertificate' &&
      (setFieldValue(field, value),
        setLabPrice(LAB_CERTIFICATE.filter(r => r.title === value)[0].price),
        setFieldValue('cost', cost - labPrice + LAB_CERTIFICATE.filter(r => r.title === value)[0].price));
  };
  // const onChange = value => {
  //   // const { values } = this.props;
  //   values.date = value._d.toDateString();
  //   console.log('values', values);
  // };
  return (
    <Modal visible={visible} title={details.title} okText="Save" onCancel={handleVisible} onOk={handleSubmit}>
      <Form onSubmit={handleSubmit}>
        <Row>
          {/* <FormItem label="Date">
          <DatePicker placeholder={moment(`${values.date}`, 'YYYY-MM-DD')._i} onChange={onChange} />
        </FormItem> */}
          {showForm && (
            <>
              {/* {details.listing.isRing && (
                <>
                  <Col span={10}>
                    <FormItem label={'Add ring or pendant'}>
                      <Select
                        name="addRingOrPendant"
                        defaultValue={(props.details && props.details.addRingOrPendant) || '-- Please select --'}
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
              )} */}
              {/* {details.listing.isPooja && (
                <>
                  <Col span={10}>
                    <FormItem label={'Pooja'}>
                      <Select
                        name="pooja"
                        defaultValue={(props.details && props.details.pooja) || '-- Please select --'}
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
                  {!details.listing.isRing && <Col span={2} />}
                </>
              )} */}
              {details.listing.isLabCertificate && (
                <>
                  <Col span={10}>
                    <FormItem label={'Lab certificate'}>
                      <Select
                        name="labCertificate"
                        defaultValue={(props.details && props.details.labCertificate) || '-- Please select --'}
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
                  {!details.listing.isPooja && !details.listing.isRing && <Col span={2} />}
                </>
              )}
            </>
          )}
          {sizes.length > 0 && (
            <>
              <Col span={10}>
                <FormItem label={(details.listing.sizeChart && details.listing.sizeChart.title) || 'Size'}>
                  <Select
                    value={values.listingSizeId || undefined}
                    placeholder="Select a size"
                    style={{ width: '100%' }}
                    onChange={value => setFieldValue('listingSizeId', value)}
                  >
                    {sizes.map(item => (
                      <Select.Option
                        key={item.id}
                        value={item.id}
                        // The size already in the cart stays selectable even if it has since sold out.
                        disabled={item.inventoryCount <= 0 && item.id !== details.listingSizeId}
                      >
                        {item.size.label}
                        {item.extraCost > 0 ? ` (+₹${item.extraCost})` : ''}
                        {item.inventoryCount <= 0 ? ' - sold out' : ''}
                      </Select.Option>
                    ))}
                  </Select>
                </FormItem>
              </Col>
              <Col span={2} />
            </>
          )}
          {colors.length > 0 && (
            <>
              <Col span={10}>
                <FormItem label="Colour">
                  <Select
                    value={values.listingColorId || undefined}
                    placeholder="Select a colour"
                    style={{ width: '100%' }}
                    onChange={value => setFieldValue('listingColorId', value)}
                  >
                    {colors.map(item => (
                      <Select.Option key={item.id} value={item.id}>
                        {item.color.name}
                      </Select.Option>
                    ))}
                  </Select>
                </FormItem>
              </Col>
              <Col span={2} />
            </>
          )}
          {/* <Col span={10}>
            <Field
              name="referedBy"
              component={RenderField}
              placeholder="Refered by"
              type="text"
              label="Refered by"
              value={values.referedBy}
            />
          </Col>
          <Col span={2} /> */}
          {/* <Col span={10}>
            <Field
              name="gst"
              component={RenderField}
              placeholder="Gst number"
              type="text"
              label="Gst number"
              value={values.gst}
            />
          </Col> */}
          {/* <Col span={2} /> */}
          {/* <Col span={10}>
            <Field
              name="firm"
              component={RenderField}
              placeholder="Firm / Company name"
              type="text"
              label="Firm / Company name"
              value={values.firm}
            />
          </Col> */}
          <Col span={24}>
            <Field
              name="quantity"
              disabled={details.listing.isQuantityFixed}
              component={RenderField}
              placeholder="Quantity"
              type="number"
              label="Quantity"
              value={values.quantity}
            />
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

AddToCartForm.propTypes = {
  onSubmit: PropTypes.func,
  currentUser: PropTypes.object,
  values: PropTypes.object,
  handleSubmit: PropTypes.func
};
const AddToCartWithFormik = withFormik({
  mapPropsToValues: props => {
    return {
      addRingOrPendant: (props.details && props.details.addRingOrPendant) || '',
      pooja: (props.details && props.details.pooja) || '',
      labCertificate: (props.details && props.details.labCertificate) || '',
      listingSizeId: (props.details && props.details.listingSizeId) || null,
      listingColorId: (props.details && props.details.listingColorId) || null,
      listingId: props.details && props.details.listingId,
      cost: (props.details && props.details.cost) || 0,
      isOrderOptions: (props.details && props.details.isOrderOptions) || false,
      // date: (props.details && props.details.date) || '',
      id: props.details && props.details.id,
      quantity: (props.details && props.details.quantity) || 1,
      thumbnail: props.details && props.details.thumbnail,
      title: props.details && props.details.title,
      referedBy: (props.details && props.details.referedBy) || '',
      gst: (props.details && props.details.gst) || '',
      firm: (props.details && props.details.firm) || ''
    };
  },
  handleSubmit(values, { setErrors, props: { onSubmit, handleVisible } }) {
    handleVisible();
    // console.log('hey there this is a test!', values);
    onSubmit(values);
    // .catch(e => {
    //   if (isFormError(e)) {
    //     setErrors(e.errors);
    //   } else {
    //     throw e;
    //   }
    // });
  },
  validate: values => validate(values, AddToCartFormSchema),
  displayName: 'AddToCart Form' // helps with React DevTools
});

export default AddToCartWithFormik(AddToCartForm);
