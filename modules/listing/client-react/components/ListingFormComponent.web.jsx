import React from 'react';
import { PropTypes } from 'prop-types';
import { Icon, Form, Card, Row, Col, Divider, Button, Typography } from 'antd';
import { withFormik, FieldArray } from 'formik';

import { isFormError, FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { minLength, required, validate } from '@gqlapp/validation-common-react';
import { RenderField, RenderUploadMultiple, RenderUpload, RenderCheckBox } from '@gqlapp/look-client-react';
import RenderFieldNumber from '@gqlapp/look-client-react/ui-antd/components/RenderNumberFIeld';
import TreeSelectCategory from '../containers/TreeSelectCategory';
import ListingSizesField from './form-component/ListingSizesField';
import ListingColorsField from './form-component/ListingColorsField';

const ButtonGroup = Button.Group;
const { Title } = Typography;

const ListingFormSchema = {
  title: [required, minLength(3)],
  description: [required, minLength(10)]
};

class ListingFormComponent extends React.Component {
  state = {
    load: false,
    step: 0
  };

  changeStep = s => {
    this.setState({ step: s });
  };

  render() {
    const { cardTitle, values, handleSubmit, formik } = this.props;
    // console.log('load', load);

    // console.log('props form component', this.props.values);
    return (
      <Form onSubmit={handleSubmit}>
        <Card
          title={
            <Title style={{ marginBottom: '0' }} level={2}>
              {cardTitle}
            </Title>
          }
          // extra={
          //   <Button color="primary" type="submit" disabled={this.state.load}>
          //     Submit
          //   </Button>
          // }
        >
          {this.state.step === 0 && (
            <Row gutter={24}>
              <Col align="left">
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
                  <Field
                    name="listingCost.cost"
                    component={RenderFieldNumber}
                    placeholder="Cost"
                    type="number"
                    label="Cost"
                    value={values.listingCost.cost}
                  />
                </Col>
                <Col md={12} xs={24}>
                  <br />
                  <Field
                    component={TreeSelectCategory}
                    type="number"
                    name="categoryItem.categoryId"
                    placeholder="category"
                    label="Select a category"
                    value={values.categoryItem.categoryId}
                  />
                  <br />
                  <br />
                  <Field
                    name="sku"
                    component={RenderField}
                    placeholder="Listing Sku"
                    type="text"
                    label="Listing Sku"
                    value={values.sku}
                  />
                </Col>
                <Col md={12} xs={24}>
                  <Field
                    name="inventoryCount"
                    component={RenderField}
                    placeholder="Listing Invontory Count"
                    type="number"
                    label="Listing Invontory Count"
                    value={values.inventoryCount}
                  />
                </Col>
                {/* <Col span={24}>
                  <Divider />
                </Col> */}
              </Col>
              {/* <Col align="left">
                <Col md={12} xs={24}>
                  <Field
                    name="isDailyDeal"
                    component={RenderCheckBox}
                    type="checkbox"
                    label={`Is Month's Gemstone`}
                    checked={values.isDailyDeal}
                  />
                </Col>
                <Col md={12} xs={24}>
                  <Field
                    name="isDiscount"
                    component={RenderCheckBox}
                    type="checkbox"
                    label={'Is Discount'}
                    checked={values.isDiscount}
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
              </Col> */}
              <Col span={24} align="right">
                <br />
                <Button type="primary" onClick={() => this.changeStep(1)}>
                  Next <Icon type="arrow-right" />
                </Button>
              </Col>
            </Row>
          )}
          {/*  */}
          {this.state.step === 1 && (
            <Row type="flex" align="middle">
              <Col md={24} xs={0}>
                <br />
                <br />
                <br />
                <br />
                <br />
              </Col>
              <Col md={12} xs={24} align="left">
                <Col md={12} xs={24}>
                  <Field
                    name="isFeatured"
                    component={RenderCheckBox}
                    type="checkbox"
                    label={'Is Rare Collection'}
                    checked={values.isFeatured}
                  />
                  <Field
                    name="isActive"
                    component={RenderCheckBox}
                    type="checkbox"
                    label={'Is Active'}
                    checked={values.isActive}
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
                <Col md={12} xs={24}>
                  <Field
                    name="isNew"
                    component={RenderCheckBox}
                    type="checkbox"
                    label={'Is New'}
                    checked={values.isNew}
                  />
                  <Field
                    name="isQuantityFixed"
                    component={RenderCheckBox}
                    type="checkbox"
                    label={'Is Quantity Fixed'}
                    checked={values.isQuantityFixed}
                  />
                </Col>
              </Col>
              <Col md={12} xs={24} align="left">
                <Card title={<strong>Form fields</strong>}>
                  <Col md={12} xs={24}>
                    <Field
                      name="isRing"
                      component={RenderCheckBox}
                      type="checkbox"
                      label={'Is Ring'}
                      checked={values.isRing}
                    />
                    {/* <Field
                      name="isLabCertificate"
                      component={RenderCheckBox}
                      type="checkbox"
                      label={'Is Lab Certificate'}
                      checked={values.isLabCertificate}
                    /> */}
                  </Col>
                  {/* <Col md={12} xs={24}>
                    <Field
                      name="isPooja"
                      component={RenderCheckBox}
                      type="checkbox"
                      label={'Is Pooja'}
                      checked={values.isPooja}
                    />
                  </Col> */}
                </Card>
              </Col>
              <Col span={24} align="left">
                <br />
                <Card title={<strong>Sizes</strong>}>
                  <ListingSizesField
                    sizeChartId={values.sizeChartId}
                    listingSizes={values.listingSizes}
                    setFieldValue={this.props.setFieldValue}
                  />
                </Card>
              </Col>
              <Col span={24} align="left">
                <br />
                <Card title={<strong>Colours</strong>}>
                  <ListingColorsField listingColors={values.listingColors} setFieldValue={this.props.setFieldValue} />
                </Card>
              </Col>
              <Col md={24} xs={0}>
                <br />
                <br />
                <br />
                <br />
                <br />
              </Col>
              <Col span={24} align="right">
                <br />
                <ButtonGroup>
                  <Button size="large" onClick={() => this.changeStep(0)}>
                    <Icon type="arrow-left" /> Previous
                  </Button>
                  <Button type="primary" size="large" onClick={() => this.changeStep(2)}>
                    Next <Icon type="arrow-right" />
                  </Button>
                </ButtonGroup>
              </Col>
            </Row>
          )}

          {this.state.step === 2 && (
            <>
              <Row gutter={24}>
                <Col md={12} xs={24} align="left">
                  <Field
                    name="listingInfo.weightInCaret"
                    component={RenderFieldNumber}
                    placeholder="Stone Weight In Caret"
                    type="number"
                    label="Stone Weight In Caret"
                    value={values.listingInfo.weightInCaret}
                  />

                  {/* <Field
                    name="listingInfo.weightInRatti"
                    component={RenderFieldNumber}
                    placeholder="Weight In Ratti"
                    type="number"
                    label="Weight In Ratti"
                    value={values.listingInfo.weightInRatti}
                  /> */}

                  <Field
                    name="listingInfo.weightInGram"
                    component={RenderFieldNumber}
                    placeholder="Weight In Gram"
                    type="number"
                    label="Metal Weight In Gram"
                    value={values.listingInfo.weightInGram}
                  />
                </Col>
                <Col md={12} xs={24} align="left">
                  <Field
                    name="listingInfo.color"
                    component={RenderField}
                    placeholder="Color"
                    type="text"
                    label="Stone Color"
                    value={values.listingInfo.color}
                  />
                  {/* <Field
                    name="listingInfo.benefits"
                    component={RenderField}
                    placeholder="Benefits"
                    type="text"
                    label="Benefits"
                    value={values.listingInfo.benefits}
                  /> */}
                  <Field
                    name="listingInfo.quality"
                    component={RenderField}
                    placeholder="Quality"
                    type="text"
                    label="Quality"
                    value={values.listingInfo.quality}
                  />
                </Col>
                <Col md={12} xs={24} align="left">
                  {/* <Field
                    name="listingInfo.origin"
                    component={RenderField}
                    placeholder="Origin"
                    type="text"
                    label="Origin"
                    value={values.listingInfo.origin}
                  /> */}
                  <Field
                    name="listingInfo.shape"
                    component={RenderField}
                    placeholder="Shape"
                    type="text"
                    label="Stone Shape"
                    value={values.listingInfo.shape}
                  />
                </Col>
                <Col md={12} xs={24} align="left">
                  {/* <Field
                    name="listingInfo.mantra"
                    component={RenderField}
                    placeholder="Mantra"
                    type="text"
                    label="Mantra"
                    value={values.listingInfo.mantra}
                  /> */}

                  <Field
                    name="listingInfo.size"
                    component={RenderField}
                    placeholder="Size"
                    type="text"
                    label="Stone Size"
                    value={values.listingInfo.size}
                  />
                </Col>
                <Col span={24} align="right">
                  <br />
                  <ButtonGroup>
                    <Button size="large" onClick={() => this.changeStep(1)}>
                      <Icon type="arrow-left" /> Previous
                    </Button>
                    <Button type="primary" size="large" onClick={() => this.changeStep(3)}>
                      Next <Icon type="arrow-right" />
                    </Button>
                  </ButtonGroup>
                </Col>
              </Row>
            </>
          )}
          {this.state.step === 3 && (
            <Row gutter={24}>
              <Col md={24} xs={0}>
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
              </Col>
              <Col span={24}>
                <Field
                  name="youtubeUrl"
                  component={RenderField}
                  placeholder="Youtube Url"
                  type="text"
                  label="Youtube Url"
                  value={values.youtubeUrl}
                />
              </Col>
              <Col span={24}>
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
              </Col>
              <Col md={24} xs={0}>
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
              </Col>
              <Col span={24} align="right">
                <ButtonGroup>
                  <Button size="large" onClick={() => this.changeStep(2)}>
                    <Icon type="arrow-left" /> Previous
                  </Button>
                  <Button type="primary" size="large" onClick={() => handleSubmit(values)}>
                    Submit <Icon type="arrow-right" />
                  </Button>
                </ButtonGroup>
              </Col>
            </Row>
          )}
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
      title: (propListing && propListing.title) || '',
      description: (propListing && propListing.description) || '',
      sku: (propListing && propListing.sku) || '',
      inventoryCount: (propListing && propListing.inventoryCount) || 0,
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

      isRing: (propListing && propListing.isRing) || false,
      isPooja: (propListing && propListing.isPooja) || false,
      isLabCertificate: (propListing && propListing.isLabCertificate) || false,
      isRingSize: (propListing && propListing.isRingSize) || false,
      isOrderOptions: (propListing && propListing.isOrderOptions) || false,

      isActive: (propListing && propListing.isActive) || false,
      isFeatured: (propListing && propListing.isFeatured) || false,
      isNew: (propListing && propListing.isNew) || false,
      isDailyDeal: (propListing && propListing.isDailyDeal) || false,
      isQuantityFixed: (propListing && propListing.isQuantityFixed) || false,
      isDiscount: (propListing && propListing.isDiscount) || false,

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

      sizeChartId: (propListing && propListing.sizeChartId) || null,
      listingSizes:
        (propListing &&
          propListing.listingSizes &&
          propListing.listingSizes.map(item => ({
            id: item.id,
            listingId: item.listingId,
            sizeId: item.sizeId,
            extraCost: item.extraCost,
            inventoryCount: item.inventoryCount,
            isDefault: item.isDefault,
            isActive: item.isActive
          }))) ||
        [],
      listingColors:
        (propListing &&
          propListing.listingColors &&
          propListing.listingColors.map(item => ({
            id: item.id,
            listingId: item.listingId,
            colorId: item.colorId,
            isDefault: item.isDefault,
            isActive: item.isActive
          }))) ||
        [],

      youtubeUrl: (propListing && propListing.youtubeUrl) || '',
      listingImages: (propListing && propListing.listingImages && propListing.listingImages.map(getListingImage)) || []
    };
  },
  async handleSubmit(values, { setErrors, props: { onSubmit } }) {
    // console.log('on submit called');
    // values.isDailyDeal && (values.isDiscount = true);
    // (values.isRing || values.isPooja || values.isLabCertificate || values.isRingSize) && (values.isOrderOptions = true);
    // console.log('values', values);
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
