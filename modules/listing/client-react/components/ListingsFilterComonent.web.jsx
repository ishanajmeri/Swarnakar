import React from "react";
import PropTypes from "prop-types";
import { DebounceInput } from "react-debounce-input";
import { Slider, Divider } from "antd";
import { translate } from "@gqlapp/i18n-client-react";
import {
  Form,
  FormItem,
  Select,
  Option,
  Label,
  Input,
} from "@gqlapp/look-client-react";
import FilterCategoryTreeSelect from "./form-component/FilterCategoryTreeSelect";
import WeightFilterComponent from "./form-component/WeightFilterComponent";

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
    onIsActiveChange,
    onOrderBy,
    onSearchTextChange,
    onLowerCostChange,
    onUpperCostChange,
    categories,
    onCategoryChange,
    onWeightChange,
    listings
  } = props;
  const rangeValues = listings && listings.rangeValues;
  const handleChangeSlider = (e) => {
    setTimeout(function () {
      onLowerCostChange(e[0]);
      onUpperCostChange(e[1]);
      console.log(e);
    }, 500);
  };

  const minCostRangeValues = Math.round(rangeValues && rangeValues.minCost);
  const maxCostRangeValues = Math.round(rangeValues && rangeValues.maxCost)
  var costMarks = {
    [`${minCostRangeValues}`]: minCostRangeValues,
    [`${maxCostRangeValues}`]: maxCostRangeValues
  }
  return (
    <>
      <Form layout="inline">
        <FormItem label={"search"}>
          <DebounceInput
            minLength={2}
            debounceTimeout={300}
            placeholder={"search"}
            element={Input}
            value={searchText}
            onChange={(e) => onSearchTextChange(e.target.value)}
          />
        </FormItem>
        &nbsp;
        <FormItem>
          <Label>
            <Input
              type="checkbox"
              defaultChecked={isActive}
              onChange={() => onIsActiveChange(!isActive)}
            />
            Is Active
          </Label>
        </FormItem>
        <FormItem>
          <FilterCategoryTreeSelect
            value={category}
            label="Category"
            categories={categories}
            onCategoryChange={onCategoryChange}
          />
        </FormItem>
        <Divider />
        {/* <div style={{ display: 'block' }}>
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
        <Divider /> */}
        <div style={{ display: "block" }}>
          <h5 style={{ fontSize: '' }}>Cost Filter</h5>
          <Slider
            style={{
              width: "100%",
              background: "white",

            }}
            max={Math.round(rangeValues && rangeValues.maxCost + 1)}
            min={Math.floor(rangeValues && rangeValues.minCost)}
            marks={costMarks}
            range
            defaultValue={[lowerCost, upperCost]}
            onAfterChange={(e) => handleChangeSlider(e)}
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
