import React from 'react'
import { Row, Col } from 'antd'
import { withFormik, FormikProps } from 'formik'
import { isFormError } from '@gqlapp/forms-client-react'
import { makeAQueryFormSchema } from '@gqlapp/contact-common'
import {
  Option,
  Button,
  Alert,
  Form,
  FormItem,
  Select,
  RenderField,
  Icon
} from '@gqlapp/look-client-react'
import { TranslateFunction } from '@gqlapp/i18n-client-react'
import { validate } from '@gqlapp/validation-common-react'
import { FieldAdapter as Field } from '@gqlapp/forms-client-react'

import { ContactForm } from '../types'

interface ContactFormProps {
  t: TranslateFunction
  onSubmit: (values: ContactForm) => void
}

const BaseContactForm = ({
  values,
  handleSubmit,
  t,
  status,
  setFieldValue,
  errors
}: FormikProps<ContactForm> &
  ContactFormProps & { errors: { errorMsg: string } }) => (
  <Form name='contact' onSubmit={handleSubmit}>
    {status && status.sent && <Alert color='success'>{t('successMsg')}</Alert>}
    <Row gutter={24}>
      <Col md={12} xs={24}>
        <Field
          name='name'
          component={RenderField}
          type='text'
          label={t('form.field.name')}
          value={values.name}
        />
      </Col>
      <Col md={12} xs={24}>
        <Field
          name='email'
          component={RenderField}
          type='text'
          label={t('form.field.email')}
          value={values.email}
        />
      </Col>
    </Row>
    <Row gutter={24}>
      <Col md={12} xs={24}>
        <Field
          name='phone'
          component={RenderField}
          type='text'
          label={t('form.field.phone')}
          value={values.phone}
        />
      </Col>
      <Col md={12} xs={24}>
        <Field
          name='gem'
          component={RenderField}
          type='text'
          label={t('form.field.gem')}
          value={values.gem}
        />
      </Col>

      <Col md={12} xs={24}>
        <FormItem label={'Quantity'}>
          <Select
            name='quantity'
            defaultValue={'--Please Select--'}
            style={{ width: '100%' }}
            onChange={e => setFieldValue('quantity', e)}
          >
            <Option key={1} value=''>
              {'--Please Select--'}
            </Option>
            <Option key={2} value='Single piece'>
              Single piece
            </Option>
            <Option key={3} value='Bulk order'>
              Bulk order
            </Option>
          </Select>
        </FormItem>
      </Col>
      <Col md={12} xs={24}>
        <FormItem label={'Required range'}>
          <Select
            name='requiredRange'
            defaultValue={'--Please Select--'}
            style={{ width: '100%' }}
            onChange={e => setFieldValue('requiredRange', e)}
          >
            <Option key={1} value=''>
              {'--Please Select--'}
            </Option>
            <Option key={2} value='Price per carat'>
              Price per carat
            </Option>
            <Option key={3} value='Price per ratti'>
              Price per ratti
            </Option>
            <Option key={4} value='Total amount'>
              Total amount
            </Option>
          </Select>
        </FormItem>
      </Col>
    </Row>
    <Row gutter={24}>
      <Col md={12} xs={24}>
        <Field
          name='price'
          component={RenderField}
          type='text'
          label={'Price'}
          value={values.price}
        />
      </Col>
      <Col md={12} xs={24}>
        <FormItem label={'Shape'}>
          <Select
            name='shape'
            defaultValue={'--Please Select--'}
            style={{ width: '100%' }}
            onChange={e => setFieldValue('shape', e)}
          >
            <Option key={1} value=''>
              {'--Please Select--'}
            </Option>
            <Option key={2} value='Oval'>
              Oval
            </Option>
            <Option key={3} value='Octagon'>
              Octagon
            </Option>
            <Option key={4} value='Atomic mass'>
              Atomic mass
            </Option>
            <Option key={4} value='cushion'>
              cushion
            </Option>
            <Option key={4} value='square'>
              square
            </Option>
            <Option key={4} value='Any of the above'>
              Any of the above
            </Option>
          </Select>
        </FormItem>
      </Col>
    </Row>
    <Field
      name='comments'
      component={RenderField}
      type='textarea'
      label={'More suggestion'}
      value={values.comments}
    />
    <div className='text-center'>
      {errors && errors.errorMsg && (
        <Alert color='error'>{errors.errorMsg}</Alert>
      )}
      <Button block color='primary' type='submit'>
        <Icon type='mail' /> {t('form.btnSubmit')}
      </Button>
    </div>
  </Form>
)

const ContactFormWithFormik = withFormik<ContactFormProps, ContactForm>({
  enableReinitialize: true,
  mapPropsToValues: () => ({
    comments: '',
    quantity: '',
    gem: '',
    phone: '',
    email: '',
    name: '',
    price: '',
    requiredRange: '',
    shape: ''
  }),
  async handleSubmit (
    values,
    { resetForm, setErrors, setStatus, props: { onSubmit } }
  ) {
    try {
      await onSubmit(values)
      resetForm()
      setStatus({ sent: true })
    } catch (e) {
      if (isFormError(e)) {
        setErrors(e.errors)
      } else {
        throw e
      }
      setStatus({ sent: false })
    }
  },
  validate: values => validate(values, makeAQueryFormSchema),
  displayName: 'ContactUsForm' // helps with React DevTools
})

export default ContactFormWithFormik(BaseContactForm)
