import React from 'react';
import moment from 'moment';
import { withFormik, FormikProps } from 'formik';
import { Select, InputNumber, Form as AntForm, DatePicker, TimePicker, Row, Col } from 'antd';
import { isFormError } from '@gqlapp/forms-client-react';
import { contactFormSchema } from '@gqlapp/contact-common';
import { TranslateFunction } from '@gqlapp/i18n-client-react';
import { validate } from '@gqlapp/validation-common-react';
import { FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { Form, RenderField, Button, Alert, Icon, RenderSelect } from '@gqlapp/look-client-react';
import { GemsRecommendationForm } from '../types';
import { countries } from '../constants/CountryList';

const { Option } = Select;
const FormItem = AntForm.Item;
const dateFormat = 'DD/MM/YYYY';

interface GemsRecommendationFormProps {
  t: TranslateFunction;
  onSubmit: (values: GemsRecommendationForm) => void;
}

const BaseGemsRecommendationForm = ({
  values,
  handleSubmit,
  t,
  status,
  errors,
  setFieldValue
}: FormikProps<GemsRecommendationForm> & GemsRecommendationFormProps & { errors: { errorMsg: string } }) => (
  <Form name="contact" onSubmit={handleSubmit}>
    {/* {console.log('form values', values)} */}
    {status && status.sent && <Alert color="success">{t('successMsg')}</Alert>}
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <Field name="name" component={RenderField} type="text" label={t('form.field.name')} value={values.name} />
      </Col>
      <Col xs={24} md={12}>
        <Field name="email" component={RenderField} type="text" label={t('form.field.email')} value={values.email} />
      </Col>
    </Row>
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <Field name="phone" component={RenderField} type="text" label={t('form.field.phone')} value={values.phone} />
      </Col>
      <Col xs={24} md={12}>
        <Field name="gender" component={RenderSelect} type="text" label={t('form.field.gender')} value={values.gender}>
          <Option value="Male" key="male">
            Male
          </Option>

          <Option key="female" value="Female">
            Female
          </Option>
        </Field>
      </Col>
    </Row>
    <Field name="purpose" component={RenderSelect} type="text" label={t('form.field.purpose')} value={values.purpose}>
      <Option value="General" key="General">
        General
      </Option>
      <Option value="Health" key="Health">
        Health
      </Option>
      <Option value="Career" key="Career">
        Career
      </Option>
      <Option value="Wealth & Fortune" key="Wealth & Fortune">
        Wealth & Fortune
      </Option>
      <Option value="Education" key="Education">
        Education
      </Option>
      <Option value="Personal Relation" key="Personal Relation">
        Personal Relation
      </Option>
    </Field>
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <div style={{ marginBottom: '30px' }}>
          <h4 style={{ height: '39px', paddingTop: '10px', margin: '0' }}>{t('form.field.bodyWeight')}</h4>
          <Field
            style={{ display: 'block', width: '100%' }}
            name="bodyWeight"
            component={InputNumber}
            type="text"
            label={t('form.field.bodyWeight')}
            value={values.bodyWeight}
          />
        </div>
      </Col>
      <Col xs={24} md={12}>
        <Field
          name="birthPlace"
          component={RenderField}
          type="text"
          label={t('form.field.birthPlace')}
          value={values.birthPlace}
        />
      </Col>
    </Row>
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <Field
          name="country"
          component={RenderSelect}
          type="text"
          label={t('form.field.country')}
          value={values.country}
          showSearch
        >
          {countries.map(item => (
            <Option value={item} key={item}>
              {item}{' '}
            </Option>
          ))}
        </Field>
      </Col>
      <Col xs={24} md={12}>
        <Field
          name="chartStyle"
          component={RenderSelect}
          type="text"
          label={t('form.field.chartStyle')}
          value={values.chartStyle}
        >
          <Option value="North Indian Chart Style" key="North Indian Chart Style">
            North Indian Chart Style
          </Option>
          <Option value="South Indian Chart Style" key="South Indian Chart Style">
            South Indian Chart Style
          </Option>
        </Field>
      </Col>
    </Row>
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <FormItem label={t('form.field.dob')}>
          <DatePicker
            // showTime
            format={dateFormat}
            // placeholder={moment(`${values.date} ${values.time}`, 'YYYY/MM/DD HH:mm:ss')._i}
            defaultValue={values.dob !== '' && moment(values.dob, dateFormat)}
            onChange={val => setFieldValue('dob', val.format(dateFormat))}
            // defaultValue={moment(`${values.date}`, 'DD-MM-YYYY')}
          />
          {/* {console.log('date+time', moment(`${values.date} ${values.time}`, 'DD-MM-YYYY HH:mm:ss')._i)} */}
        </FormItem>
      </Col>
      <Col xs={24} md={12}>
        <FormItem label={t('form.field.tob')}>
          <TimePicker
            id="events-time-picker"
            onChange={val => setFieldValue('tob', val._d.toTimeString())}
            defaultOpenValue={
              values.tob !== ''
                ? moment(values.tob.split(' ')[0], 'HH:mm:ss')
                : moment('00:00:00'.split(' ')[0], 'HH:mm:ss')
            }
            defaultValue={
              values.tob !== ''
                ? moment(values.tob.split(' ')[0], 'HH:mm:ss')
                : moment('00:00:00'.split(' ')[0], 'HH:mm:ss')
            }
          />
        </FormItem>
      </Col>
    </Row>

    <div className="text-center">
      {errors && errors.errorMsg && <Alert color="error">{errors.errorMsg}</Alert>}
      <Button block color="primary" type="submit">
        <Icon type="mail" /> {t('form.btnSubmit')}
      </Button>
    </div>
  </Form>
);

const GemsRecommendationFormWithFormik = withFormik<GemsRecommendationFormProps, GemsRecommendationForm>({
  enableReinitialize: true,
  mapPropsToValues: () => ({
    tob: '',
    dob: '',
    chartStyle: '',
    country: '',
    birthPlace: '',
    bodyWeight: 0,
    purpose: '',
    gender: '',
    phone: '',
    email: '',
    name: ''
  }),
  async handleSubmit(values, { resetForm, setErrors, setStatus, props: { onSubmit } }) {
    try {
      await onSubmit(values);
      resetForm();
      setStatus({ sent: true });
    } catch (e) {
      if (isFormError(e)) {
        setErrors(e.errors);
      } else {
        throw e;
      }
      setStatus({ sent: false });
    }
  },
  validate: values => validate(values, contactFormSchema),
  displayName: 'GemsRecommendationUsForm' // helps with React DevTools
});

export default GemsRecommendationFormWithFormik(BaseGemsRecommendationForm);
