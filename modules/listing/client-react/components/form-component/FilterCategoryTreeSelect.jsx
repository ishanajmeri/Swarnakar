import React from "react";
import { TreeSelect } from "antd";

const { TreeNode } = TreeSelect;

export default class CategoryTreeSelect extends React.Component {
  onChange = (value) => {
    const { onCategoryChange} = this.props;
    console.log(value);
    onCategoryChange(value);
  };

  render() {
    console.log("category data", this.props);
    const { categories } = this.props;
    return (
      <>
        <span style={{ fontSize: "14px" }}>{this.props.label}:</span>
        <TreeSelect
          showSearch
          style={{ width: "200px" }}
          value={this.props.value}
          dropdownStyle={{ maxHeight: 400, overflow: "auto" }}
          placeholder="Please select"
          allowClear
          treeDefaultExpandAll={false}
          onChange={this.onChange}
        >
          <TreeNode value={''} title='All' key='all' />
          {categories.map((categoryItem, categoryKey) => (
            <TreeNode
              value={categoryItem.title}
              title={categoryItem.title}
              key={categoryKey}
              disabled
            >
              {categoryItem.subCategories &&
                categoryItem.subCategories.map(
                  (subCategoryItem, subCategoryKey) => (
                    <TreeNode
                      value={subCategoryItem.title}
                      title={subCategoryItem.title}
                      key={`${categoryKey} ${subCategoryKey}`}
                    >
                      {subCategoryItem.subCategories &&
                        subCategoryItem.subCategories.map(
                          (subSubCategoryItem, subSubCategoryKey) => (
                            <TreeNode
                              value={subSubCategoryItem.title}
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
