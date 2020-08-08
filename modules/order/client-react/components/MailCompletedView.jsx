import React, { useState } from 'react';
import { Modal, Button, Icon, Form } from 'antd';
import { withFormik } from 'formik';

import { isFormError, FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { RenderSelect, RenderField, RenderUpload } from '@gqlapp/look-client-react';

const MailCompletedView = props => {
  const [visible, setVisible] = useState(false);
  const { values, handleSubmit } = props;
  return (
    <>
      <Button type="primary" shape="circle" size="large" onClick={() => setVisible(true)}>
        <Icon type="mail" />
      </Button>
      <Modal
        title={`Mail details for order id: ${props.orderId}`}
        // visible={true}
        visible={visible}
        onOk={handleSubmit}
        onCancel={() => setVisible(false)}
      >
        <Form onSubmit={handleSubmit}>
          <Field
            name="note"
            component={RenderField}
            placeholder="Note"
            type="textarea"
            label="Extra note"
            value={values.note}
          />
        </Form>
      </Modal>
    </>
  );
};

const MailCompletedWithFormik = withFormik({
  enableReinitialize: true,
  mapPropsToValues: () => ({
    note: ''
  }),
  async handleSubmit(values, { props: { onSubmit, orderId } }) {
    // console.log('on submit called', values);
    await onSubmit(orderId, values.note);
  },
  displayName: 'MailCompleted Form' // helps with React DevTools
});
export default MailCompletedWithFormik(MailCompletedView);
