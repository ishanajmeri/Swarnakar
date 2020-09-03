import React from 'react';
import { Modal } from '@gqlapp/look-client-react';
import { Button, Tooltip } from 'antd';
import { Mutation, FetchResult, MutationFn } from 'react-apollo';
import { FormError } from '@gqlapp/forms-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import ContactModalComponent from '../components/ContactModalComponent';
import CONTACT from '../graphql/Contact.graphql';
import { ContactForm } from '../types';

class ContactModal extends React.Component {
  state = { visible: false };

  showModal = () => {
    this.setState({
      visible: true
    });
  };

  handleOk = e => {
    console.log(e);
    this.setState({
      visible: false
    });
  };

  handleCancel = e => {
    console.log(e);
    this.setState({
      visible: false
    });
  };

  render() {
    const onSubmit = sendContact => async values => {
      const { t } = this.props;

      try {
        await sendContact(values);
      } catch (e) {
        throw new FormError(t('serverError'), e);
      }
    };

    return (
      <div>
        <Tooltip title="Make a query" placement="left">
          <Button
            size="large"
            icon="mail"
            className="layout-contact-modal"
            type="primary"
            onClick={this.showModal}
            shape="circle"
          />
        </Tooltip>
        <Modal
          centered={true}
          title="Basic Modal"
          visible={this.state.visible}
          onOk={this.handleOk}
          onCancel={this.handleCancel}
          footer={null}
          title={null}
          bodyStyle={{ padding: '0' }}
          closable
        >
          <Mutation mutation={CONTACT}>
            {mutate => {
              const sendContact = async values => {
                const {
                  data: { contact }
                } = await mutate({ variables: { input: values } });
                return contact;
              };
              return <ContactModalComponent {...this.props} onSubmit={onSubmit(sendContact)} />;
            }}
          </Mutation>
        </Modal>
      </div>
    );
  }
}

export default translate('contact')(ContactModal);
