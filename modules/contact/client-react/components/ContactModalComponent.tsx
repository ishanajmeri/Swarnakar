import React from 'react';
import Grid from 'hedron';
import Helmet from 'react-helmet';

import { TranslateFunction } from '@gqlapp/i18n-client-react';
import { LayoutCenter, PageLayout, Card, CardTitle, Icon } from '@gqlapp/look-client-react';
import settings from '@gqlapp/config';

import ContactForm from './ContactForm';
import { ContactForm as IContactForm } from '../types';

interface ContactModalComponentProps {
  t: TranslateFunction;
  onSubmit: (values: IContactForm) => void;
}

const ContactModalComponent = (props: ContactModalComponentProps) => {
  const { t } = props;
  const renderContent = () => (
    <Card>
      <CardTitle>
        <Icon type="global" /> {t('form.title')}
      </CardTitle>
      <ContactForm {...props} />
    </Card>
  );
  return (
    <>
    {renderContent()}
    </>
  );
};

export default ContactModalComponent;
