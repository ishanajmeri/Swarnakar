import { UserInputError } from 'apollo-server-errors';
import { isEmpty } from 'lodash';

import { validate } from '@gqlapp/validation-common-react';
import { makeAQueryFormSchema, contactFormSchema, gemsRecommendationFormSchema } from '@gqlapp/contact-common';
import { log } from '@gqlapp/core-common';

interface ContactInput {
  input: {
    name: string;
    email: string;
    phone: string;
    gem: string;
    quantity: string;
    comments: string;
  };
}

interface GemsRecommendationInput {
  input: {
    name: string;
    email: string;
    phone: string;
    gender: string;
    purpose: string;
    bodyWeight: number;
    birthPlace: string;
    country: string;
    chartStyle: string;
    dob: string;
    tob: string;
  };
}

export default () => ({
  Mutation: {
    async makeAQuery(obj: any, { input }: any, { mailer, req: { t } }: any) {
      const errors = validate(input, makeAQueryFormSchema);
      if (!isEmpty(errors)) {
        throw new UserInputError(t('contact:validateError'), { errors });
      }

      try {
        // console.log('input', input);
        const { name, email, phone, gem, quantity, requiredRange, price, shape, comments } = input;
        await mailer.sendMail({
          from: input.email,
          to: process.env.EMAIL_SENDER || process.env.EMAIL_USER,
          subject: 'New email through contact us page',
          html: `<table style="width:100%">
          <tr>
            <th>Field</th>
            <th>Value</th>
          </tr>
          <tr>
            <td>Name</td>
            <td>${name}</td>
          </tr>
          <tr>
            <td>email</td>
            <td>${email}</td>
          </tr>
          <tr>
            <td>Phone</td>
            <td>${phone}</td>
          </tr>
          <tr>
            <td>Gem</td>
            <td>${gem}</td>
          </tr>
          <tr>
            <td>Quantity</td>
            <td>${quantity}</td>
          </tr>
          <tr>
            <td>Required Range</td>
            <td>${requiredRange}</td>
          </tr>
          <tr>
            <td>Price</td>
            <td>${price}</td>
          </tr>
          <tr>
            <td>Shape</td>
            <td>${shape}</td>
          </tr>
          <tr>
            <td>Comment</td>
            <td>${comments}</td>
        </tr></Table>`
        });
      } catch (e) {
        log.error(e);
        throw new Error(t('contact:sendError'));
      }
    },
    async contact(obj: any, { input }: ContactInput, { mailer, req: { t } }: any) {
      const errors = validate(input, contactFormSchema);
      if (!isEmpty(errors)) {
        throw new UserInputError(t('contact:validateError'), { errors });
      }

      try {
        // console.log('input', input);
        const { email, name, phone, comments } = input;
        await mailer.sendMail({
          from: input.email,
          to: process.env.EMAIL_SENDER || process.env.EMAIL_USER,
          subject: 'New email through contact us page',
          html: `<table style="width:100%">
          <tr>
            <th>Field</th>
            <th>Value</th>
          </tr>
          <tr>
            <td>Name</td>
            <td>${name}</td>
          </tr>
          <tr>
            <td>email</td>
            <td>${email}</td>
          </tr>
          <tr>
            <td>Phone</td>
            <td>${phone}</td>
          </tr>
          <tr>
            <td>Remark</td>
            <td>${comments}</td>
        </tr>
        </Table>`
        });
      } catch (e) {
        log.error(e);
        throw new Error(t('contact:sendError'));
      }
    },
    async gemsRecommendation(obj: any, { input }: GemsRecommendationInput, { mailer, req: { t } }: any) {
      const errors = validate(input, gemsRecommendationFormSchema);
      if (!isEmpty(errors)) {
        throw new UserInputError(t('contact:validateError'), { errors });
      }

      try {
        const { name, email, phone, gender, purpose, bodyWeight, birthPlace, country, chartStyle, dob, tob } = input;
        await mailer.sendMail({
          from: input.email,
          to: process.env.EMAIL_SENDER || process.env.EMAIL_USER,
          subject: 'Gems Recommendation',
          html: `<table style="width:100%">
            <tr>
              <th>Field</th>
              <th>Value</th>
            </tr>
            <tr>
              <td>Name</td>
              <td>${name}</td>
            </tr>
            <tr>
              <td>email</td>
              <td>${email}</td>
            </tr>
            <tr>
              <td>Phone</td>
              <td>${phone}</td>
            </tr>
            <tr>
              <td>Purpose</td>
              <td>${purpose}</td>
            </tr>
            <tr>
              <td>Gender</td>
              <td>${gender}</td>
            </tr>
            <tr>
              <td>Body Weight</td>
              <td>${bodyWeight}</td>
            </tr>
            <tr>
              <td>Birth Place</td>
              <td>${birthPlace}</td>
            </tr>
            <tr>
              <td>Country</td>
              <td>${country}</td>
            </tr>
            <tr>
              <td>Chart Style</td>
              <td>${chartStyle}</td>
            </tr>
            <tr>
              <td>Date Of Birth</td>
              <td>${dob}</td>
            </tr>
            <tr>
              <td>Time of Birth</td>
              <td>${tob}</td>
            </tr>
          </Table>`
        });
      } catch (e) {
        log.error(e);
        throw new Error(t('contact:sendError'));
      }
    },
    async wholesale(obj: any, { input }: any, { mailer, req: { t } }: any) {
      const errors = validate(input, contactFormSchema);
      if (!isEmpty(errors)) {
        throw new UserInputError(t('contact:validateError'), { errors });
      }

      try {
        // console.log('input', input);
        const { phone, email, name, address, city, state, firm, designation, turnOver } = input;
        await mailer.sendMail({
          from: input.email,
          to: process.env.EMAIL_SENDER || process.env.EMAIL_USER,
          subject: 'Gems Recommendation',
          html: `<table style="width:100%">
            <tr>
              <th>Field</th>
              <th>Value</th>
            </tr>
            <tr>
              <td>Name</td>
              <td>${name}</td>
            </tr>
            <tr>
              <td>email</td>
              <td>${email}</td>
            </tr>
            <tr>
              <td>Phone</td>
              <td>${phone}</td>
            </tr>
            <tr>
              <td>Address</td>
              <td>${address}</td>
            </tr>
            <tr>
              <td>City</td>
              <td>${city}</td>
            </tr>
            <tr>
              <td>State</td>
              <td>${state}</td>
            </tr>
            <tr>
              <td>Firm</td>
              <td>${firm}</td>
            </tr>
            <tr>
              <td>Designation</td>
              <td>${designation}</td>
            </tr>
            <tr>
              <td>Annual turnOver</td>
              <td>${turnOver}</td>
            </tr>
          </Table>`
        });
      } catch (e) {
        log.error(e);
        throw new Error(t('contact:sendError'));
      }
    }
  }
});
