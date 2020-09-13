import React from 'react';
import { PropTypes } from 'prop-types';
import { Form, Card, Select } from 'antd';
import { withFormik } from 'formik';

import { isFormError, FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { required, validate } from '@gqlapp/validation-common-react';
import { RenderSelect, RenderField, Button, RenderUpload } from '@gqlapp/look-client-react';
import { LABEL } from '@gqlapp/order-client-react/components/Constants';

const HomeBannerFormSchema = {
  imageUrl: [required]
};

class HomeBannerFormComponent extends React.Component {
  state = {
    load: false
  };
  render() {
    const { cardTitle, values, handleSubmit } = this.props;
    console.log(values.imageUrl);
    return (
      <Card
        title={
          <h1>
            <strong>{cardTitle}</strong>
          </h1>
        }
      >
        <Form onSubmit={handleSubmit}>
          <Field name="label" component={RenderSelect} type="select" label="Label" value={values.label}>
            {LABEL.map((e, idx) => (
              <Select.Option key={idx} value={e}>
                {e}
              </Select.Option>
            ))}
          </Field>
          <Field
            name="title"
            component={RenderField}
            placeholder="Title"
            type="text"
            label="Title"
            value={values.title}
          />
          {/* <Field name="label" component={RenderField} placeholder="Label" type="text" label="Label" value={values.label} /> */}
          <Field name="link" component={RenderField} placeholder="Link" type="url" label="Link" value={values.link} />
          <Field
            name="imageUrl"
            component={RenderUpload}
            type="text"
            setload={e => this.setState({ load: e })}
            label={'Image url'}
            value={values.imageUrl}
          />
          <Button color="primary" type="submit" disabled={this.state.load}>
            Submit
          </Button>
        </Form>
      </Card>
    );
  }
}

HomeBannerFormComponent.propTypes = {
  cardTitle: PropTypes.string,
  t: PropTypes.func,
  handleSubmit: PropTypes.func,
  values: PropTypes.object
};

const HomeBannerWithFormik = withFormik({
  enableReinitialize: true,
  mapPropsToValues: props => ({
    id: (props.homeBanner && props.homeBanner.id) || null,
    title: (props.homeBanner && props.homeBanner.title) || '',
    link: (props.homeBanner && props.homeBanner.link) || null,
    label: (props.homeBanner && props.homeBanner.label) || '',
    imageUrl: (props.homeBanner && props.homeBanner.imageUrl) || ''
  }),

  async handleSubmit(values, { setErrors, props: { onSubmit } }) {
    // console.log('on submit called', values);
    await onSubmit(values).catch(e => {
      if (isFormError(e)) {
        setErrors(e.errors);
      } else {
        throw e;
      }
    });
  },
  validate: values => validate(values, HomeBannerFormSchema),
  displayName: 'HomeBanner Form' // helps with React DevTools
});

export default HomeBannerWithFormik(HomeBannerFormComponent);
