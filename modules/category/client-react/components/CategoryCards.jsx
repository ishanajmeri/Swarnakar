import React from "react";
import { Typography, Card, Row, Col } from "antd";
import { NavLink } from "react-router-dom";
import { UrlMethod } from "@gqlapp/core-client-react";

const { Title, Text } = Typography;

const CategoryCards = (props) => {
  console.log("category card", props);
  const { categories, category, subCategory, subSubCategory } = props;

  const getUrl = (caT) => {
    if (category && subCategory && caT) {
      return `/category-item/${category.id}/${UrlMethod(category.title)}/${
        subCategory.id
      }/${UrlMethod(subCategory.title)}/${caT.id}/${UrlMethod(caT.title)}`;
    } else if (category && caT) {
      return `/category-item/${category.id}/${UrlMethod(category.title)}/${
        caT.id
      }/${UrlMethod(caT.title)}`;
    }
  };

  return (
    <Row gutter={24}>
      {categories &&
        categories.length !== 0 &&
        categories.map((caT, caI) => (
          <NavLink to={getUrl(caT)}>
            <Col lg={6} md={8} xs={12}  key={caI}>
              <Card
                bordered={false}
                style={{ marginBottom: "30px" }}
                bodyStyle={{ padding: "5px 0" }}
                cover={<img alt="" src={caT.avatar} height="200px" />}
              >
                <Text style={{ textAlign: "left" }}>{caT && caT.title}</Text>
              </Card>
            </Col>
          </NavLink>
        ))}
    </Row>
  );
};

export default CategoryCards;
