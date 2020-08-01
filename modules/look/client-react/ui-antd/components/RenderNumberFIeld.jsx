import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input } from 'antd';
import InputNumber from './InputNumber';

const FormItem = Form.Item;
const { TextArea } = Input;

const RenderField = ({ input, label, type, meta: { touched, error }, placeholder }) => {
  let validateStatus = '';
  if (touched && error) {
    validateStatus = 'error';
  }
  return (
    <FormItem label={label} hasFeedback={type != 'textarea'} validateStatus={validateStatus} help={touched && error}>
      {<InputNumber {...input} style={{width:'100%'}} />}

    </FormItem>
  );
};

RenderField.propTypes = {
  input: PropTypes.object,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  type: PropTypes.string,
  meta: PropTypes.object
};

export default RenderField;
