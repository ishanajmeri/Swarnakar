import React from "react";
import { Typography, Breadcrumb, Divider } from "antd";
import { NavLink } from "react-router-dom";
import { UrlMethod } from "@gqlapp/core-client-react";
import CategoryPageListings from '@gqlapp/listing-client-react/containers/CategoryPageListings';
const { Title, Paragraph, Text } = Typography;
const BreadCrumbItem = Breadcrumb.Item;

const CategoryPageView = (props) => {
  const {
    category,
    match: {
      params: { cid, scid, sscid },
    },
  } = props;
  const subCategory =
    category &&
    category.subCategories &&
    category.subCategories.find((suBB) => suBB.id === Number(scid));
  const subSubCategory =
    subCategory &&
    subCategory.subCategories &&
    subCategory.subCategories.find((suBBB) => suBBB.id === Number(sscid));

  console.log("categoryItem", cid, category);
  console.log("subCategoryItem", scid, subCategory);
  console.log("subSubCategoryItem", sscid, subSubCategory);

  const currentCategory = subSubCategory || subCategory || category;
  return (
    <>
      <Breadcrumb>
        <BreadCrumbItem>
          <NavLink to="/">Home</NavLink>
        </BreadCrumbItem>
        {category && (
          <BreadCrumbItem>
            <NavLink
              to={`/category-item/${category.id}/${UrlMethod(category.title)}`}
            >
              {category.title}
            </NavLink>
          </BreadCrumbItem>
        )}
        {category && subCategory && (
          <BreadCrumbItem>
            <NavLink
              to={`/category-item/${category.id}/${UrlMethod(category.title)}/${
                subCategory.id
              }/${UrlMethod(subCategory.title)}`}
            >
              {subCategory.title}
            </NavLink>
          </BreadCrumbItem>
        )}
        {category && subCategory && subSubCategory && (
          <BreadCrumbItem>
            <NavLink
              to={`/category-item/${category.id}/${UrlMethod(category.title)}/${
                subCategory.id
              }/${UrlMethod(subCategory.title)}/${
                subSubCategory.id
              }/${UrlMethod(subSubCategory.title)}`}
            >
              {subSubCategory.title}
            </NavLink>
          </BreadCrumbItem>
        )}
      </Breadcrumb>
      {currentCategory && (
        <Typography style={{ marginTop: "15px" }}>
          <Title level={2}>{currentCategory.title}</Title>
          <Paragraph>{currentCategory.description}</Paragraph>
        </Typography>
      )}
    <Divider />
    <CategoryPageListings categoryTitle={currentCategory && currentCategory.title} />
    </>
  );
};

export default CategoryPageView;
