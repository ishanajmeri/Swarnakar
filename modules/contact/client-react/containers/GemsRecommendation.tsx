import React from 'react';
import { Mutation, FetchResult, MutationFn } from 'react-apollo';
import { FormError } from '@gqlapp/forms-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import GemsRecommendationView from '../components/GemsRecommendationView';
import GEMS_RECOMMENDATION from '../graphql/GemsRecommendation.graphql';
import { GemsRecommendationForm } from '../types';

interface GemsReProps {
  t: TranslateFunction;
}

const GemsRecommendation = (props: GemsReProps): any => {
  const onSubmit = (sendGemsRecommendation: any) => async (values: GemsRecommendationForm) => {
    const { t } = props;

    try {
      await sendGemsRecommendation(values);
    } catch (e) {
      throw new FormError(t('serverError'), e);
    }
  };

  return (
    <Mutation mutation={GEMS_RECOMMENDATION}>
      {(mutate: MutationFn) => {
        const sendGemsRecommendation = async (values: GemsRecommendationForm) => {
          const {
            data: { contact }
          } = (await mutate({ variables: { input: values } })) as FetchResult;
          return contact;
        };
        return <GemsRecommendationView {...props} onSubmit={onSubmit(sendGemsRecommendation)} />;
      }}
    </Mutation>
  );
};

export default translate('contact')(GemsRecommendation);
