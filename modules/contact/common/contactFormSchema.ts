import { email, minLength, required, number } from '@gqlapp/validation-common-react';

export const makeAQueryFormSchema = {
  name: [required, minLength(3)],
  email: [required, email],
  phone: [required, minLength(3)]
};
export const contactFormSchema = {
  name: [required, minLength(3)],
  email: [required, email],
  phone: [required, minLength(3)]
};

export const gemsRecommendationFormSchema = {
  name: [required, minLength(3)],
  email: [required, email],
  phone: [required, minLength(8)],
  gender: [required, minLength(2)],
  purpose: [required, minLength(2)],
  bodyWeight: [required, number],
  birthPlace: [required, minLength(4)],
  country: [required, minLength(1)],
  chartStyle: [required, minLength(2)],
  dob: [required, minLength(2)],
  tob: [required, minLength(2)]
};
