import React from 'react';
import { PropTypes } from 'prop-types';
import { Form, Card, Row, Col, Divider, Typography } from 'antd';
import { withFormik, FieldArray } from 'formik';
import { removeTypename } from '@gqlapp/core-common';

import { isFormError, FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { minLength, required, validate } from '@gqlapp/validation-common-react';
import { RenderField, RenderUploadMultiple, Button, RenderUpload, RenderCheckBox } from '@gqlapp/look-client-react';
import RenderFieldNumber from '@gqlapp/look-client-react/ui-antd/components/RenderNumberFIeld';
import TreeSelectCategory from '../containers/TreeSelectCategory';

const { Title } = Typography;

const ListingFormSchema = {
  title: [required, minLength(3)],
  description: [required, minLength(10)]
};

class ListingFormComponent extends React.Component {
  state = {
    load: false
  };
  render() {
    const { cardTitle, values, handleSubmit, formik } = this.props;

    // console.log('load', load);

    console.log('props form component', this.props.values);
    return (
      <Form onSubmit={handleSubmit}>
        <Card
          title={
            <Title style={{ marginBottom: '0' }} level={2}>
              {cardTitle}
            </Title>
          }
          extra={
            <Button color="primary" type="submit" disabled={this.state.load}>
              Submit
            </Button>
          }
        >
          <Row gutter={24}>
            <Col md={12} xs={24}>
              <Field
                name="title"
                component={RenderField}
                placeholder="Listing Title"
                type="text"
                label="Listing Title"
                value={values.title}
              />
              <Field
                name="description"
                component={RenderField}
                placeholder="Description"
                type="textarea"
                label="Description"
                value={values.description}
              />
            </Col>
            <Col md={12} xs={24}>
              <Col span={12}>
                <Field
                  name="isActive"
                  component={RenderCheckBox}
                  type="checkbox"
                  label={'Is Active'}
                  checked={values.isActive}
                />
                <Field
                  name="isFeatured"
                  component={RenderCheckBox}
                  type="checkbox"
                  label={'Is Featured'}
                  checked={values.isFeatured}
                />
              </Col>
              <Col span={12}>
                <Field
                  name="isNew"
                  component={RenderCheckBox}
                  type="checkbox"
                  label={'Is New'}
                  checked={values.isNew}
                />
                <Field
                  name="isDailyDeal"
                  component={RenderCheckBox}
                  type="checkbox"
                  label={`Is Month's Gemstone`}
                  checked={values.isDailyDeal}
                />
                {/* <Field
                  name="isOrderOptions"
                  component={RenderCheckBox}
                  type="checkbox"
                  label={'Is Order Options'}
                  checked={
                    values.isOrderOptions || values.isRing || values.isPooja || values.isLabCertificate || values.isRingSize
                  }
                /> */}
              </Col>
            </Col>
            <Col span={24}>
              <Col span={12}>
                <Field
                  name="isQuantityFixed"
                  component={RenderCheckBox}
                  type="checkbox"
                  label={'Is Quantity Fixed'}
                  checked={values.isQuantityFixed}
                />
                <Field
                  name="isDiscount"
                  component={RenderCheckBox}
                  type="checkbox"
                  label={'Is Discount'}
                  checked={values.isDiscount || values.isDailyDeal}
                />
              </Col>
              <Col md={12} xs={24}>
                <Card title={<strong>Form fields</strong>}>
                  <Col md={12} xs={24}>
                    <Field
                      name="isRing"
                      component={RenderCheckBox}
                      type="checkbox"
                      label={'Is Ring'}
                      checked={values.isRing}
                    />
                  </Col>
                  <Col md={12} xs={24}>
                    <Field
                      name="isPooja"
                      component={RenderCheckBox}
                      type="checkbox"
                      label={'Is Pooja'}
                      checked={values.isPooja}
                    />
                  </Col>
                  <Col md={12} xs={24}>
                    <Field
                      name="isLabCertificate"
                      component={RenderCheckBox}
                      type="checkbox"
                      label={'Is Lab Certificate'}
                      checked={values.isLabCertificate}
                    />
                  </Col>
                  <Col md={12} xs={24}>
                    <Field
                      name="isRingSize"
                      component={RenderCheckBox}
                      type="checkbox"
                      label={'Is Ring Size'}
                      checked={values.isRingSize}
                    />
                  </Col>
                </Card>
              </Col>
            </Col>
          </Row>
          <Divider />
          <Field
            component={TreeSelectCategory}
            type="number"
            name="categoryItem.categoryId"
            placeholder="category"
            label="Select a category"
            value={values.categoryItem.categoryId}
          />
          <Divider />
          <Row gutter={24}>
            <Col md={12} xs={24}>
              <Field
                name="sku"
                component={RenderField}
                placeholder="Listing Sku"
                type="text"
                label="Listing Sku"
                value={values.sku}
              />
              <Field
                name="youtubeUrl"
                component={RenderField}
                placeholder="Youtube Url"
                type="text"
                label="Youtube Url"
                value={values.youtubeUrl}
              />
              <Field
                name="inventoryCount"
                component={RenderField}
                placeholder="Listing Invontory Count"
                type="number"
                label="Listing Invontory Count"
                value={values.inventoryCount}
              />
            </Col>
            <Col md={12} xs={24}>
              <Field
                name="listingCost.cost"
                component={RenderFieldNumber}
                placeholder="Cost"
                type="number"
                label="Cost"
                value={values.listingCost.cost}
              />
              <Field
                name="listingCost.dailyDiscount"
                component={RenderFieldNumber}
                placeholder="Daily Discount"
                type="number"
                label="Daily Discount"
                value={values.listingCost.dailyDiscount}
              />
            </Col>
          </Row>

          <Row gutter={24}>
            <Col md={12} xs={24}>
              <Field
                name="listingInfo.weightInCaret"
                component={RenderFieldNumber}
                placeholder="Weight In Caret"
                type="number"
                label="Weight In Caret"
                value={values.listingInfo.weightInCaret}
              />

              <Field
                name="listingInfo.weightInRatti"
                component={RenderFieldNumber}
                placeholder="Weight In Ratti"
                type="number"
                label="Weight In Ratti"
                value={values.listingInfo.weightInRatti}
              />

              <Field
                name="listingInfo.weightInGram"
                component={RenderFieldNumber}
                placeholder="Weight In Gram"
                type="number"
                label="Weight In Gram"
                value={values.listingInfo.weightInGram}
              />
            </Col>
            <Col md={12} xs={24}>
              <Field
                name="listingInfo.color"
                component={RenderField}
                placeholder="Color"
                type="text"
                label="Color"
                value={values.listingInfo.color}
              />
              <Field
                name="listingInfo.benefits"
                component={RenderField}
                placeholder="Benefits"
                type="text"
                label="Benefits"
                value={values.listingInfo.benefits}
              />
              <Field
                name="listingInfo.quality"
                component={RenderField}
                placeholder="Quality"
                type="text"
                label="Quality"
                value={values.listingInfo.quality}
              />
            </Col>
          </Row>
          <Row gutter={24}>
            <Col md={12} xs={24}>
              <Field
                name="listingInfo.origin"
                component={RenderField}
                placeholder="Origin"
                type="text"
                label="Origin"
                value={values.listingInfo.origin}
              />
              <Field
                name="listingInfo.shape"
                component={RenderField}
                placeholder="Shape"
                type="text"
                label="Shape"
                value={values.listingInfo.shape}
              />
            </Col>
            <Col md={12} xs={24}>
              <Field
                name="listingInfo.mantra"
                component={RenderField}
                placeholder="Mantra"
                type="text"
                label="Mantra"
                value={values.listingInfo.mantra}
              />

              <Field
                name="listingInfo.size"
                component={RenderField}
                placeholder="Size"
                type="text"
                label="Size"
                value={values.listingInfo.size}
              />
            </Col>
          </Row>
          <FieldArray
            name="listingImages"
            label={'Listing Image'}
            render={arrayHelpers => (
              <RenderUploadMultiple
                setload={load => this.setState({ load: load })}
                arrayHelpers={arrayHelpers}
                values={values.listingImages}
                dictKey="imageUrl"
              />
            )}
          />
          <Button color="primary" block type="submit" disabled={this.state.load}>
            Submit
          </Button>
        </Card>
      </Form>
    );
  }
}

ListingFormComponent.propTypes = {
  cardTitle: PropTypes.string,
  t: PropTypes.func,
  handleSubmit: PropTypes.func,
  values: PropTypes.object
};

const ListingWithFormik = withFormik({
  enableReinitialize: true,
  mapPropsToValues: props => {
    const propListing = props.listing;
    function getListingImage(listingImg) {
      return {
        id: (listingImg && listingImg.id) || null,
        imageUrl: (listingImg && listingImg.imageUrl) || ''
      };
    }

    return {
      id: (propListing && propListing.id) || null,
      userId: (propListing && propListing.userId) || (props.currentUser && props.currentUser.id) || null,
      isActive: (propListing && propListing.isActive) || false,
      title: (propListing && propListing.title) || '',
      description: (propListing && propListing.description) || '',
      sku: (propListing && propListing.sku) || '',
      youtubeUrl: (propListing && propListing.youtubeUrl) || '',
      inventoryCount: (propListing && propListing.inventoryCount) || 0,
      isFeatured: (propListing && propListing.isFeatured) || false,
      isOrderOptions: (propListing && propListing.isOrderOptions) || false,
      isNew: (propListing && propListing.isNew) || false,
      isDailyDeal: (propListing && propListing.isDailyDeal) || false,
      isQuantityFixed: (propListing && propListing.isQuantityFixed) || false,
      isDiscount: (propListing && propListing.isDiscount) || false,
      isRing: (propListing && propListing.isRing) || false,
      isPooja: (propListing && propListing.isPooja) || false,
      isLabCertificate: (propListing && propListing.isLabCertificate) || false,
      isRingSize: (propListing && propListing.isRingSize) || false,
      listingCost: (propListing &&
        propListing.listingCost && {
          id: propListing.listingCost.id,
          listingId: propListing.listingCost.listingId,
          cost: propListing.listingCost.cost,
          dailyDiscount: propListing.listingCost.dailyDiscount
        }) || {
        cost: 0,
        dailyDiscount: 0
      },
      categoryItem: (propListing &&
        propListing.categoryItem && {
          id: propListing.categoryItem.id,
          listingId: propListing.categoryItem.listingId,
          categoryId: propListing.categoryItem.categoryId
        }) || {
        categoryId: null
      },

      listingInfo: (propListing &&
        propListing.listingInfo && {
          id: propListing.listingInfo.id,
          listingId: propListing.listingInfo.listingId,
          weightInCaret: propListing.listingInfo.weightInCaret,
          weightInRatti: propListing.listingInfo.weightInRatti,
          weightInGram: propListing.listingInfo.weightInGram,
          color: propListing.listingInfo.color,
          benefits: propListing.listingInfo.benefits,
          quality: propListing.listingInfo.quality,
          shape: propListing.listingInfo.shape,
          mantra: propListing.listingInfo.mantra,
          size: propListing.listingInfo.size,
          origin: propListing.listingInfo.origin
        }) || {
        weightInCaret: 0,
        weightInRatti: 0,
        weightInGram: 0,
        color: '',
        benefits: '',
        quality: '',
        shape: '',
        mantra: '',
        size: '',
        origin: ''
      },
      listingImages: (propListing && propListing.listingImages && propListing.listingImages.map(getListingImage)) || []
    };
  },
  async handleSubmit(values, { setErrors, props: { onSubmit } }) {
    console.log('on submit called');
    values.isDailyDeal && (values.isDiscount = true);
    (values.isRing || values.isPooja || values.isLabCertificate || values.isRingSize) && (values.isOrderOptions = true);
    console.log('values', values);
    // values.isOrderOptions === true && (
    //   values.isRing === true && values.isPooja === true && values.isLabCertificate === true && values.isRingSize  )

    await onSubmit(values).catch(e => {
      if (isFormError(e)) {
        setErrors(e.errors);
      } else {
        throw e;
      }
    });
  },
  validate: values => validate(values, ListingFormSchema),
  displayName: 'Listing Form' // helps with React DevTools
});

export default ListingWithFormik(ListingFormComponent);
