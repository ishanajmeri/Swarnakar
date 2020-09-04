import React from 'react'
import { Row, Col } from 'antd'
import { withFormik, FormikProps } from 'formik'
import { isFormError } from '@gqlapp/forms-client-react'
import { contactFormSchema } from '@gqlapp/contact-common'
import {
  Button,
  Alert,
  Form,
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
          name='phone'
          component={RenderField}
          type='text'
          label={t('form.field.phone')}
          value={values.phone}
        />
      </Col>
    </Row>
    <Field
      name='email'
      component={RenderField}
      type='text'
      label={t('form.field.email')}
      value={values.email}
    />
    <Field
      name='comments'
      component={RenderField}
      type='textarea'
      label={'Remark'}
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
    phone: '',
    email: '',
    name: ''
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
  validate: values => validate(values, contactFormSchema),
  displayName: 'ContactUsForm' // helps with React DevTools
})

export default ContactFormWithFormik(BaseContactForm)
