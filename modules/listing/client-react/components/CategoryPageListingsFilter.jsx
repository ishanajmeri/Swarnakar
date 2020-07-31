import React from "react";
import PropTypes from "prop-types";
import { Divider, Button, Select } from "antd";
import { translate } from "@gqlapp/i18n-client-react";
import { Form, FormItem } from "@gqlapp/look-client-react";
import WeightFilterComponent from "./form-component/WeightFilterComponent";
import SliderControlled from "./form-component/FIlterSliderControlledComponent";

const { Option } = Select;

const ListingsFilterComponent = (props) => {
  console.log("listings filter component", props);
  const {
    filter: {
      searchText,
      lowerCost,
      upperCost,
      isActive,
      category,
      weightCategory,
      lowerWeight,
      upperWeight,
    },
    orderBy,
    onIsActiveChange,
    onOrderBy,
    onSearchTextChange,
    onLowerCostChange,
    onUpperCostChange,
    categories,
    onCategoryChange,
    onWeightChange,
    onFiltersRemove,
    listings,
  } = props;
  const rangeValues = listings && listings.rangeValues;
  const handleChangeSlider = (e) => {
    onLowerCostChange(e[0]);
    onUpperCostChange(e[1]);
    console.log(e);
  };

  const handleFiltersRemove = () => {
    const filter = {
      searchText: "",
      category: "",
      lowerCost: 0,
      upperCost: 0,
      isActive: false,
      weightCategory: "",
      lowerWeight: 0,
      upperWeight: 0,
    };
    onFiltersRemove(filter);
  };

  const minCostRangeValues = Math.round(rangeValues && rangeValues.minCost);
  const maxCostRangeValues = Math.round(rangeValues && rangeValues.maxCost);
  var costMarks = {
    [`${minCostRangeValues}`]: minCostRangeValues,
    [`${maxCostRangeValues}`]: maxCostRangeValues,
  };

  const renderOrderByArrow = () => {
    if (orderBy.order === "desc") {
      return <span className="badge badge-primary">&#8595;</span>;
    } else {
      return <span className="badge badge-primary">&#8593;</span>;
    }
  };
  const handleOrderBy = (name) => {
    
    let order = "asc";
    // if (orderBy && orderBy.column === name) {
    //   if (orderBy.order === "asc") {
    //     order = "desc";
    //   } else if (orderBy.order === "desc") {
    //     return onOrderBy({
    //       column: "",
    //       order: "",
    //     });
    //   }
    // }
    return onOrderBy({ column: name, order });
  };

  const onDropDownChange = (e) => {
    handleOrderBy(e);
  };
  return (
    <>
      <Form layout="inline">
        <FormItem>
          <Select
            defaultValue={orderBy.column}
            value={orderBy.column}
            style={{ width: 120 }}
            onChange={onDropDownChange}
          >
            <Option value={""}>All</Option>
            <Option value={"title"}>Name</Option>
            <Option value={"listing_cost.cost"}>Price</Option>
            <Option value={"listing_info.color"}>Color</Option>
            <Option value={"listing_info.mantra"}>Mantra</Option>
            <Option value={"listing_info.weight_in_ratti"}>Ratti</Option>
          </Select>
        </FormItem>
        <FormItem>{renderOrderByArrow()}</FormItem>
        <FormItem>
          <Button type="primary" onClick={handleFiltersRemove}>
            Reset Filters
          </Button>
        </FormItem>
        <Divider />
        <div style={{ display: "block" }}>
          <WeightFilterComponent
            filterValue={{
              weightCategory: weightCategory,
              lowerWeight: lowerWeight,
              upperWeight: upperWeight,
            }}
            onWeightChange={onWeightChange}
            rangeValues={rangeValues}
          />
        </div>
        <Divider />
        <div style={{ display: "block" }}>
          <h5 style={{ fontSize: "" }}>Cost Filter</h5>
          <SliderControlled
            style={{
              width: "100%",
              background: "white",
            }}
            max={Math.round(rangeValues && rangeValues.maxCost + 1)}
            min={Math.floor(rangeValues && rangeValues.minCost)}
            marks={costMarks}
            range
            value={[lowerCost, upperCost]}
            // value={[lowerCost, upperCost]}
            // disabled={false}
            handleSliderChange={(e) => handleChangeSlider(e)}
          />
        </div>
      </Form>
    </>
  );
};

ListingsFilterComponent.propTypes = {
  filter: PropTypes.object.isRequired,
  onSearchTextChange: PropTypes.func.isRequired,
  onRoleChange: PropTypes.func.isRequired,
  onIsActiveChange: PropTypes.func.isRequired,
  t: PropTypes.func,
};

export default translate("user")(ListingsFilterComponent);
