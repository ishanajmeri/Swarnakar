import React from "react";
import { Select, Row, Col, Slider } from "antd";
import { WeightTableColumn } from "@gqlapp/listing-common";
import SliderControlled from "./FIlterSliderControlledComponent";
import { filter } from "lodash";
const { Option } = Select;

export default class WeightCategoryFilter extends React.Component {
  constructor(props) {
    super(props);
    var {filterValue} = props;
    if(filterValue.weightCategory === '' ){
      filterValue.weightCategory = WeightTableColumn.GRAM;
    }
    this.state = { filterValue: filterValue };
    this.onDropDownChange = this.onDropDownChange.bind(this);
    this.handleChangeSlider = this.handleChangeSlider.bind(this);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps !== this.props) {
      this.setState({ filterValue: this.props.filterValue });
    }
  }
  

  onDropDownChange = (value) => {
    var filterValue = this.state.filterValue;
    filterValue.weightCategory = value;
    console.log(value);
    this.setState({ filterValue });
  };

  handleChangeSlider = (e) => {
    const { onWeightChange } = this.props;
    const { weightCategory } = this.state.filterValue;
    onWeightChange(weightCategory, e[0], e[1]);
    console.log(e, weightCategory);
  };

  render() {
    console.log("weight filter", this.state.filterValue.weightCategory);
    const rangeValues = this.props.rangeValues;
    const getWeight = (type) => {
      const weightCat =
        this.state.filterValue && this.state.filterValue.weightCategory;
      if (weightCat === WeightTableColumn.CARET) {
        return type === "min"
          ? Math.floor((rangeValues && rangeValues.minWeightCaret) || 0)
          : Math.round((rangeValues && rangeValues.maxWeightCaret + 1) || 0);
      } else if (weightCat === WeightTableColumn.GRAM) {
        return type === "min"
          ? Math.floor((rangeValues && rangeValues.minWeightGram) || 0)
          : Math.round((rangeValues && rangeValues.maxWeightGram + 1) || 0);
      } else if (weightCat === WeightTableColumn.RATTI) {
        return type === "min"
          ? Math.floor((rangeValues && rangeValues.minWeightRatti) || 0)
          : Math.round((rangeValues && rangeValues.maxWeightRatti + 1) || 0);
      }
    };
    const minWeightRangeValues = getWeight("min");
    const maxWeightRangeValues = getWeight("");
    var costMarks = {
      [`${minWeightRangeValues}`]: minWeightRangeValues,
      [`${maxWeightRangeValues}`]: maxWeightRangeValues,
    };

    const { style } = this.props;
    const { lowerWeight, upperWeight, weightCategory } = this.state.filterValue;
    var {filterValue} = this.state;
    return (
      <Row>
        <Col xs={24} md={8} lg={6}>
          <h5 style={{ fontSize: "14px", height:'39px', marginBottom:'0', paddingTop:'9px' }}>Weight type:</h5>
          <Select
            defaultValue={WeightTableColumn.GRAM}
            value={
              this.props.filterValue && this.props.filterValue.weightCategory
            }
            style={{ width: 120 }}
            onChange={this.onDropDownChange}
          >
            <Option value={WeightTableColumn.CARET}>Caret</Option>
            <Option value={WeightTableColumn.RATTI}>Ratti</Option>
            <Option value={WeightTableColumn.GRAM}>Gram</Option>
          </Select>
        </Col>
          <Col xs={24} md={16} lg={18}>
            <h5 style={{ fontSize: "14px" }}>Select Weight Range</h5>
            <SliderControlled
              style={{
                width: "100%",
                background: "white",
              }}
              max={maxWeightRangeValues}
              min={minWeightRangeValues}
              marks={costMarks}
              range
              value={[lowerWeight, upperWeight]}
              handleSliderChange={(e) => this.handleChangeSlider(e)}
            />
          </Col>
      </Row>
    );
  }
}
