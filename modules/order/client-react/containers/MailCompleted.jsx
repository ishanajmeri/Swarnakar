import React from 'react';
import { message } from 'antd';
import { graphql } from 'react-apollo';
import { compose } from '@gqlapp/core-common';

import MailCompletedView from '../components/MailCompletedView';

import COMPLETED_MAIL from '../graphql/CompletedMail.graphql';

const MailCompleted = props => {
  const handleSubmit = (orderId, note) => {
    try {
      props.completedMail(orderId, note);
    } catch (e) {
      throw new Error(e);
    }
  };
  return <MailCompletedView onSubmit={handleSubmit} {...props} />;
};

export default compose(
  graphql(COMPLETED_MAIL, {
    props: ({ mutate }) => ({
      completedMail: async (orderId, note) => {
        // console.log('mutation start', note);
        const {
          data: { completedMail }
        } = await mutate({
          variables: {
            orderId,
            note
          }
        });
        message.destroy();
        return completedMail ? message.success('Mail sent.') : message.error('Please try again.');
      }
    })
  })
)(MailCompleted);
