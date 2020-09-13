import React from "react";
import PropTypes from "prop-types";
import { withFormik, FieldArray } from "formik";
import { isEmpty } from "lodash";

import { isFormError, FieldAdapter as Field } from "@gqlapp/forms-client-react";
import { translate } from "@gqlapp/i18n-client-react";
import {
  email,
  minLength,
  required,
  match,
  validate,
} from "@gqlapp/validation-common-react";
import {
  Form,
  RenderField,
  RenderUpload,
  RenderSelect,
  RenderCheckBox,
  Option,
  Button,
  Alert,
} from "@gqlapp/look-client-react";
// import RenderContentField from "@gqlapp/look-client-react/ui-antd/components/RenderContentField";
import settings from "@gqlapp/config";
import RenderSubCategory from "./form-components/RenderSubCategory";

const categoryFormSchema = {
  title: [required, minLength(3)],
  description: [required, minLength(3)],
};

const CategoryForm = ({
  category,
  values,
  handleSubmit,
  errors,
  setFieldValue,
  t,
  shouldDisplayRole,
  shouldDisplayActive,
}) => {
  const DataUpdate = (data) => (values.description = data);
  const { title, description, cover, avatar, subCategories } = values;
  console.log("form values", values);
  const [load, setload] = React.useState(false);
  // React.useEffect(()=>{
  //   setload(true);
  // })  

  return (
    <Form name="category" onSubmit={handleSubmit}>
      <Field
        name="title"
        component={RenderField}
        type="text"
        label={"Title"}
        value={title}
      />

      <Field
        name="description"
        component={RenderField}
        type="text"
        label={"Content"}
        // DataUpdate={DataUpdate}
        value={values.description}
      />
      {/* <Field
        name="cover"
        component={RenderUpload}
        type="text"
        setload={setload}
        label={"Cover"}
        value={cover}
      /> */}
      <Field
        name="avatar"
        component={RenderUpload}
        type="text"
        setload={setload}
        label={"Avatar"}
        value={avatar}
      />
      <Field
        name="level"
        component={RenderField}
        placeholder="Category levels"
        type="number"
        label="Category levels"
        value={values.level}
      />
      <FieldArray
        name={"subCategories"}
        render={(arrayHelpersA) => (
          <RenderSubCategory
            // setload={setload}
            arrayHelpers={arrayHelpersA}
            values={subCategories}
            categoryLevel={values.level}
            // label={"Add Choices"}
            name={"subType"}
            setload={setload}
          />
        )}
        // skills={skills}
        values={subCategories}
      //   handleQuestions={handleChoices}
      />

      {errors && errors.errorMsg && (
        <Alert color="error">{errors.errorMsg}</Alert>
      )}
      <Button color="primary" type="submit">
        Submit
      </Button>
    </Form>
  );
};

CategoryForm.propTypes = {
  handleSubmit: PropTypes.func,
  handleChange: PropTypes.func,
  setFieldValue: PropTypes.func,
  onSubmit: PropTypes.func,
  setTouched: PropTypes.func,
  isValid: PropTypes.bool,
  shouldDisplayRole: PropTypes.bool,
  shouldDisplayActive: PropTypes.bool,
  values: PropTypes.object,
  errors: PropTypes.object,
  initialValues: PropTypes.object.isRequired,
  touched: PropTypes.object,
  t: PropTypes.func,
};

const CategoryFormWithFormik = withFormik({
  mapPropsToValues: (props) => {
    console.log("map props", props);
    const {
      title,
      cover,
      avatar,
      description,
      subCategories,
      level,
    } = props.initialValues;

    function getSubCategories(subCategory) {
      return {
        id: subCategory.id || null,
        title: subCategory.title || "",
        cover: subCategory.cover || "",
        avatar: subCategory.avatar || "",
        description: subCategory.description || "",
        categoryId: subCategory.categoryId,
        subCategories:
          (subCategory.subCategories &&
            subCategory.subCategories.map(getSubCategories)) ||
          [],
      };
    }
    return {
      title: title || "",
      cover: cover || "",
      avatar: avatar || "",
      description: description || "",
      level: level || 0,
      subCategories:
        (subCategories && subCategories.map(getSubCategories)) || [],
    };
  },
  async handleSubmit(values, { setErrors, props: { onSubmit } }) {
    console.log("vvvvvallllll", values);
    await onSubmit(values).catch((e) => {
      if (isFormError(e)) {
        setErrors(e.errors);
      } else {
        throw e;
      }
    });
  },
  displayName: "SignUpForm ", // helps with React DevTools
  validate: (values, props) => validate(values, categoryFormSchema),
});

export default translate("category")(CategoryFormWithFormik(CategoryForm));
