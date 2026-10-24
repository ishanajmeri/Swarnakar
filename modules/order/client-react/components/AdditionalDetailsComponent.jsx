import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { Row, Col, Modal } from 'antd';

const Ribbon = styled.div`
  width: ${props => (props.width ? props.width : '150px')};
  bottom: ${props => props.bottom && props.bottom};
  background: ${props => (props.color ? props.color : '#16130f')};

  position: absolute;
  right: -2.75em;
  z-index: 1;
  padding: 0.15em 0.5em;
  font-size: 1.3em;
  margin: 0 0 0 -0.625em;
  line-height: 1.875em;
  text-align: center;
  color: #e6e2c8;
  border-radius: 0 0.156em 0.156em 0;
  box-shadow: -1px 2px 3px rgba(0, 0, 0, 0.5);
`;

const AdditionalDetailsComponent = props => {
  const { details, visible, handleVisible } = props;
  return (
    <Modal visible={visible} title={details.title} okText="Save" footer={null} onCancel={handleVisible}>
      <Row type="flex" align="top">
        <Col span={8}>
          <img alt="" src={details.thumbnail} width="100%" />
        </Col>
        <Col span={16}>
          <div style={{ padding: '20px' }}>
            <Col span={24}>
              <h4>
                <span>Quantity:</span>
                <strong>{`  ${details.quantity}`}</strong>
              </h4>
            </Col>
            {details.listing.isLabCertificate && (
              <Col span={24}>
                <h4>
                  <span>Lab certificate:</span>
                  <strong>{`  ${details.labCertificate ? details.labCertificate : 'Not selected'}`}</strong>
                </h4>
              </Col>
            )}
            {details.listing.isRing && (
              <Col span={24}>
                <h4>
                  <span>Add ring:</span>
                  <strong>{`  ${details.addRingOrPendant ? details.addRingOrPendant : 'Not selected'}`}</strong>
                </h4>
              </Col>
            )}
            {details.sizeLabel && (
              <Col span={24}>
                <h4>
                  <span>{`${details.sizeChartTitle || 'Size'}:`}</span>
                  <strong>{`  ${details.sizeLabel}`}</strong>
                </h4>
              </Col>
            )}
            {details.colorName && (
              <Col span={24}>
                <h4>
                  <span>Colour:</span>
                  <strong>{`  ${details.colorName}`}</strong>
                </h4>
              </Col>
            )}
            {/* {details.listing.isPooja && (
              <Col span={24}>
                <h4>
                  <span>Pooja:</span>
                  <strong>{`  ${details.pooja ? details.pooja : 'Not selected'}`}</strong>
                </h4>
              </Col>
            )} */}
            {/* <Col span={24}>
              <h4>
                <span>Refered By:</span>
                <strong>{`  ${details.referedBy ? details.referedBy : 'Not provided'}`}</strong>
              </h4>
            </Col> */}
            {/* <Col span={24}>
              <h4>
                <span>Gst number:</span>
                <strong>{`  ${details.gst ? details.gst : 'Not provided'}`}</strong>
              </h4>
            </Col> */}
            {/* <Col span={24}>
              <h4>
                <span>Firm/Company name</span>
                <strong>{`  ${details.firm ? details.firm : 'Not provided'}`}</strong>
              </h4>
            </Col> */}
            <Col span={24}>
              <br />
              <h3>
                <span>Amount</span> &#8377; {`${details.cost} X ${details.quantity}`}
              </h3>
              <Ribbon bottom="2px">&#8377; {` ${details.cost * details.quantity}`}</Ribbon>
            </Col>
          </div>
        </Col>
      </Row>
    </Modal>
  );
};

AdditionalDetailsComponent.propTypes = {
  details: PropTypes.object,
  visible: PropTypes.bool,
  handleVisible: PropTypes.func
};

export default AdditionalDetailsComponent;
