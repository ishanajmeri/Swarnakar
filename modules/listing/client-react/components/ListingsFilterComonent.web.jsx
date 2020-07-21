import React from "react";
import PropTypes from "prop-types";
import { DebounceInput } from "react-debounce-input";
import { Slider } from "antd";
import { translate } from "@gqlapp/i18n-client-react";
import {
  Form,
  FormItem,
  Select,
  Option,
  Label,
  Input,
} from "@gqlapp/look-client-react";
import FilterCategoryTreeSelect from './form-component/FilterCategoryTreeSelect';
const ListingsFilterComponent = (props) => {
  console.log("listings filter component", props);
  const {
    filter: { searchText, lowerCost, upperCost, isActive, category },
    onIsActiveChange,
    onOrderBy,
    onSearchTextChange,
    onLowerCostChange,
    onUpperCostChange,
    categories,
    onCategoryChange,
  } = props;

  const handleChangeSlider = (e) => {
    setTimeout(function() {
      onLowerCostChange(e[0]);
      onUpperCostChange(e[1]);
      console.log(e);
    }, 500);
  };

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
          <FilterCategoryTreeSelect value={category}  label='Category' categories={categories} onCategoryChange={onCategoryChange} />
          </FormItem>
        <div style={{ display: "block" }}>
          <FormItem label={"Cost Filter"}>
            <Slider
              style={{
                maxWidth: "1100px",
                width: "90vw",
                minWidth: "400px",
                background: "white",
              }}
              max={10000}
              range
              defaultValue={[lowerCost, upperCost]}
              onAfterChange={(e) => handleChangeSlider(e)}
            />
          </FormItem>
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
