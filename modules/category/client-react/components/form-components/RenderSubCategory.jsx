import React from 'react';
import PropTypes from 'prop-types';
import { FieldArray } from 'formik';

import { FieldAdapter as Field } from '@gqlapp/forms-client-react';
import { Form, Icon, Row, Col } from 'antd';
import {
  RenderField,
  RenderUpload,
  Button,
  RenderCheckBox,
  RenderSelect,
  Option,
  Card
} from '@gqlapp/look-client-react';
// import RenderContentField from "@gqlapp/look-client-react/ui-antd/components/RenderContentField";

import RenderDynamicField from '@gqlapp/look-client-react/ui-antd/components/RenderDynamicField';
import RenderSubSubCategory from './RenderSubSubCategory';

const FormItem = Form.Item;

export default class RenderQuestionsField extends React.Component {
  constructor(props) {
    super(props);
    this.state = { load: false };
  }
  add = () => {
    const arrayHelpers = this.props.arrayHelpers;
    let obj = {};

    obj['description'] = '';
    obj['title'] = '';
    obj['cover'] = '';
    obj['avatar'] = '';
    obj['subCategories'] = [];

    arrayHelpers.push(obj);
  };

  render() {
    // const { getFieldDecorator, getFieldValue } = this.props.form;
    // const formItemLayoutWithOutLabel = {
    //   wrapperCol: {
    //     xs: { span: 24, offset: 0 },
    //     sm: { span: 20, offset: 4 }
    //   }
    // };
    // getFieldDecorator('keys', { initialValue: [] });
    const keys = this.props.keys;
    const name = this.props.name;
    const setload = this.props.setload;
    const values = this.props.values;
    const arrayHelpers = this.props.arrayHelpers;
    const sectionIndex = this.props.sectionIndex;
    const { categoryLevel } = this.props;
    let formItems = null;
    // console.log('valllll', values);

    if (values && values.length !== 0) {
      formItems = values.map((v, indexv) => {
        const DataUpdate = data => (v.description = data);
        return (
          <FormItem required={false} key={indexv} style={{ margin: '0px' }}>
            <Card
              type="inner"
              style={{ background: '#f3f3f3', marginBottom: '20px' }}
              title={
                <Row>
                  <Col span={18}>
                    <Field
                      name={`subCategories[${indexv}].title`}
                      component={RenderField}
                      placeholder={'Sub Category Title'}
                      type="text"
                      style={{ marginBottom: '0px' }}
                      // label={<h3 style={{ marginBottom: '0', display: 'inline' }}>{`Question Description`}</h3>}
                      // label={`${k.label || k.key} #${indexv + 1}`}
                      value={v.title}
                      //   key={indexv}
                      // style={{ display: 'inline-block', margin: '0px 5px' }}
                    />
                  </Col>
                  <Col span={6} align="right">
                    <>
                      {values.length >= 1 ? (
                        <Icon
                          style={{ fontSize: '25px', paddingTop: '5px' }}
                          title="Remove "
                          className="dynamic-delete-button"
                          type="minus-circle-o"
                          onClick={() => arrayHelpers.remove(indexv)}
                        />
                      ) : null}
                    </>
                  </Col>
                </Row>
              }
            >
              <Col span={24}>
                <Row gutter={10}>
                  <Field
                    name={`subCategories[${indexv}].description`}
                    component={RenderField}
                    type="text"
                    label={'Description'}
                    // DataUpdate={DataUpdate}
                    value={v.description}
                  />
                  {/* <Field
                    name={`subCategories[${indexv}].cover`}
                    component={RenderUpload}
                    type="text"
                    setload={load => this.setState({ load: load })}
                    label={"Cover"}
                    value={v.cover}
                  /> */}
                  <Field
                    name={`subCategories[${indexv}].isHidden`}
                    component={RenderCheckBox}
                    type="checkbox"
                    label={'Is Hidden'}
                    checked={v.isHidden}
                  />
                  <Field
                    name={`subCategories[${indexv}].avatar`}
                    component={RenderUpload}
                    type="text"
                    setload={load => this.setState({ load: load })}
                    label={'Avatar'}
                    value={v.avatar}
                  />
                </Row>
                {categoryLevel > 2 && (
                  <FieldArray
                    name={`subCategories[${indexv}].subCategories`}
                    render={arrayHelpersA => (
                      <RenderSubSubCategory
                        // setload={setload}
                        arrayHelpers={arrayHelpersA}
                        values={v.subCategories}
                        setload={load => this.setState({ load: load })}
                        // label={"Add Choices"}
                        name={`subCategories[${indexv}].subCategories`}
                        buttonText={'Add Sub Sub Type'}
                      />
                    )}
                    // skills={skills}
                    values={v.subSubCategories}
                    //   handleQuestions={handleChoices}
                  />
                )}
              </Col>
            </Card>
          </FormItem>
        );
      });
    }
    return (
      <div>
        <FormItem label={this.props.label}>
          {formItems}
          <FormItem>
            <Button style={{ width: '100%' }} onClick={this.add}>
              {/* <Icon type="plus" /> */}
              {'Add Sub Type'}
            </Button>
          </FormItem>
        </FormItem>
      </div>
    );
  }
}
