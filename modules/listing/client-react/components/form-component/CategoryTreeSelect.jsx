import React from "react";
import { TreeSelect } from "antd";

const { TreeNode } = TreeSelect;

export default class CategoryTreeSelect extends React.Component {
  onChange = (value) => {
    const { formik, name } = this.props;
    console.log(value);
    formik.setFieldValue(name, value);
  };

  render() {
    console.log("category data", this.props);
    const { categories } = this.props;
    return (
      <>
        <h5 style={{ fontSize: "14px" }}>{this.props.label}:</h5>
        <TreeSelect
          showSearch
          style={{ width: "100%" }}
          value={this.props.value}
          dropdownStyle={{ maxHeight: 400, overflow: "auto" }}
          placeholder="Please select"
          allowClear
          treeDefaultExpandAll={false}
          onChange={this.onChange}
        >
          {categories.map((categoryItem, categoryKey) => (
            <TreeNode
              value={categoryItem.id}
              title={categoryItem.title}
              key={categoryKey}
              disabled
            >
              {categoryItem.subCategories &&
                categoryItem.subCategories.map(
                  (subCategoryItem, subCategoryKey) => (
                    <TreeNode
                      value={subCategoryItem.id}
                      title={subCategoryItem.title}
                      key={`${categoryKey} ${subCategoryKey}`}
                    >
                      {subCategoryItem.subCategories &&
                        subCategoryItem.subCategories.map(
                          (subSubCategoryItem, subSubCategoryKey) => (
                            <TreeNode
                              value={subSubCategoryItem.id}
                              title={subSubCategoryItem.title}
                              key={`${categoryKey} ${subCategoryKey} ${subSubCategoryKey}`}
                            />
                          )
                        )}
                    </TreeNode>
                  )
                )}
            </TreeNode>
          ))}
        </TreeSelect>
      </>
    );
  }
}
