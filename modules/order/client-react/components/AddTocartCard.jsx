import React, { useState } from 'react';
import { PropTypes } from 'prop-types';
import { Select, Button, Tooltip, Form } from 'antd';

import { withFormik } from 'formik';

import { validate } from '@gqlapp/validation-common-react';
import CurrencyDisplay from '@gqlapp/currency-client-react/containers/CurrencyDisplay';
import { POOJA, LAB_CERTIFICATE } from './Constants';

// Quantity is fixed at one on the product page, so nothing here needs validating
// beyond what the selects already constrain.
const AddToCartCardFormSchema = {};

const FormItem = Form.Item;

const AddToCartCard = ({ currentUser, values, handleSubmit, listing, setFieldValue, onSubmit }) => {
  const [addPoojaPrice, setAddPoojaPrice] = useState(0);
  const [labPrice, setLabPrice] = useState(0);

  const handleChange = (field, value) => {
    const { addOnPrice } = values;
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
  const isOrderOptions = listing && listing.isOrderOptions;
  const sizes = ((listing && listing.listingSizes) || []).filter(item => item.isActive);
  const selectedSize = sizes.find(item => item.id === values.listingSizeId);
  const sizeExtra = (selectedSize && selectedSize.extraCost) || 0;
  const addOns = addPoojaPrice + labPrice + sizeExtra;
  const finalPrice = listing.isDiscount ? price - price * (dailyDiscount / 100) + addOns : price + addOns;
  // A sized piece is in stock while any of its sizes is.
  const inStock = sizes.length ? sizes.some(item => item.inventoryCount > 0) : listing && listing.inventoryCount > 0;
  const colors = ((listing && listing.listingColors) || []).filter(item => item.isActive);
  const selectedColor = colors.find(item => item.id === values.listingColorId);
  const needsSize = sizes.length > 0 && !selectedSize;
  const needsColor = colors.length > 0 && !selectedColor;
  const disabled = !listing || !inStock || !currentUser || needsSize || needsColor;
  const tooltip = !currentUser
    ? 'Sign in to continue'
    : inStock && needsSize
    ? 'Select a size'
    : inStock && needsColor
    ? 'Select a colour'
    : '';

  const renderSelect = (field, label, options) => (
    <FormItem label={label} className="pdp-option">
      <Select name={field} placeholder="Select" style={{ width: '100%' }} onChange={e => handleChange(field, e)}>
        {options
          .filter(e => e.title.trim())
          .map((e, idx) => (
            <Select.Option key={idx} value={e.title}>
              {e.title}
            </Select.Option>
          ))}
      </Select>
    </FormItem>
  );

  return (
    <div className="pdp-buy">
      <h1 className="pdp-buy__title">{listing && listing.title}</h1>
      {listing && listing.sku && <p className="pdp-buy__ref">{`Ref. ${listing.sku}`}</p>}
      <div className="pdp-buy__price">
        <CurrencyDisplay input={finalPrice.toFixed(2)} />
        {listing.isDiscount && (
          <span className="pdp-buy__was">
            <CurrencyDisplay input={(price + addOns).toFixed(2)} />
          </span>
        )}
      </div>

      <Form onSubmit={handleSubmit} className="pdp-buy__form">
        {sizes.length > 0 && (
          <FormItem label={(listing.sizeChart && listing.sizeChart.title) || 'Size'} className="pdp-option">
            <Select
              value={values.listingSizeId || undefined}
              placeholder="Select"
              style={{ width: 160 }}
              dropdownMatchSelectWidth={false}
              onChange={value => setFieldValue('listingSizeId', value)}
            >
              {sizes.map(item => (
                <Select.Option key={item.id} value={item.id} disabled={item.inventoryCount <= 0}>
                  {item.size.label}
                  {item.extraCost > 0 ? ` +₹${item.extraCost.toLocaleString('en-IN')}` : ''}
                  {item.inventoryCount <= 0 ? ' - sold out' : ''}
                </Select.Option>
              ))}
            </Select>
          </FormItem>
        )}
        {colors.length > 0 && (
          <FormItem label={selectedColor ? `Colour: ${selectedColor.color.name}` : 'Colour'} className="pdp-option">
            <div className="pdp-buy__colors" role="radiogroup" aria-label="Colour">
              {colors.map(item => {
                const selected = item.id === values.listingColorId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={item.color.name}
                    title={item.color.name}
                    className={`pdp-buy__color${selected ? ' pdp-buy__color--selected' : ''}`}
                    onClick={() => setFieldValue('listingColorId', item.id)}
                  >
                    <span className="pdp-buy__color-swatch" style={{ background: item.color.hex }} />
                  </button>
                );
              })}
            </div>
          </FormItem>
        )}
        {isOrderOptions && listing && (
          <>
            {listing.isPooja && renderSelect('pooja', 'Pooja', POOJA)}
            {listing.isLabCertificate && renderSelect('labCertificate', 'Lab certificate', LAB_CERTIFICATE)}
          </>
        )}

        <Tooltip title={tooltip}>
          <div className="pdp-buy__actions">
            <Button
              type="primary"
              size="large"
              block
              className="pdp-buy__cta"
              onClick={handleSubmit}
              disabled={disabled}
            >
              {inStock ? 'Add to cart' : 'Out of stock'}
            </Button>
            {inStock && (
              <Button
                size="large"
                block
                className="pdp-buy__secondary"
                onClick={() => onSubmit(values, true)}
                disabled={disabled}
              >
                Buy now
              </Button>
            )}
          </div>
        </Tooltip>
      </Form>
    </div>
  );
};

AddToCartCard.propTypes = {
  onSubmit: PropTypes.func,
  currentUser: PropTypes.object,
  values: PropTypes.object,
  handleSubmit: PropTypes.func
};

// Preselects the listing's default size when it is in stock.
const defaultSizeId = listing => {
  const sizes = ((listing && listing.listingSizes) || []).filter(item => item.isActive && item.inventoryCount > 0);
  const preferred = sizes.find(item => item.isDefault);
  return preferred ? preferred.id : null;
};

// Preselects the listing's default colour, or its only colour.
const defaultColorId = listing => {
  const colors = ((listing && listing.listingColors) || []).filter(item => item.isActive);
  const preferred = colors.find(item => item.isDefault) || (colors.length === 1 && colors[0]);
  return preferred ? preferred.id : null;
};

const AddToCartCardWithFormik = withFormik({
  mapPropsToValues: ({ listing }) => {
    return {
      addRingOrPendant: '',
      pooja: '',
      labCertificate: '',
      listingSizeId: defaultSizeId(listing),
      listingColorId: defaultColorId(listing),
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
