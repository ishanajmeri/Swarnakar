import { UserInputError } from "apollo-server-errors";
import { isEmpty } from "lodash";

import { validate } from "@gqlapp/validation-common-react";
import {
  contactFormSchema,
  gemsRecommendationFormSchema,
} from "@gqlapp/contact-common";
import { log } from "@gqlapp/core-common";

interface ContactInput {
  input: {
    name: string;
    email: string;
    phone: string;
    gem: string;
    quantity: string;
    comments: string;  };
}

interface GemsRecommendationInput {
  input: {
    name: string,
  email: string,
  phone: string,
  gender:string,
  purpose: string,
  bodyWeight: number,
  birthPlace: string,
  country: string,
  chartStyle: string,
  dob: string,
  tob: string
  };
}

export default () => ({
  Mutation: {
    async contact(
      obj: any,
      { input }: ContactInput,
      { mailer, req: { t } }: any
    ) {
      const errors = validate(input, contactFormSchema);
      if (!isEmpty(errors)) {
        throw new UserInputError(t("contact:validateError"), { errors });
      }

      try {
        const {email, name, phone, gem, quantity, comments} = input;
        await mailer.sendMail({
          from: input.email,
          to: process.env.EMAIL_SENDER || process.env.EMAIL_USER,
          subject: "New email through contact us page",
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
            <td>Comment</td>
            <td>${comments}</td>
        </tr>`,
        });
      } catch (e) {
        log.error(e);
        throw new Error(t("contact:sendError"));
      }
    },
    async gemsRecommendation(
      obj: any,
      { input }: GemsRecommendationInput,
      { mailer, req: { t } }: any
    ) {
      const errors = validate(input, gemsRecommendationFormSchema);
      if (!isEmpty(errors)) {
        throw new UserInputError(t("contact:validateError"), { errors });
      }

      try {
        const {
          name,
          email,
          phone,
          gender,
          purpose,
          bodyWeight,
          birthPlace,
          country,
          chartStyle,
          dob,
          tob,
        } = input;
        await mailer.sendMail({
          from: input.email,
          to: process.env.EMAIL_SENDER || process.env.EMAIL_USER,
          subject: "Gems Recommendation",
          html: 
          `<table style="width:100%">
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
          </Table>`,
        });
      } catch (e) {
        log.error(e);
        throw new Error(t("contact:sendError"));
      }
    },
  },
});
