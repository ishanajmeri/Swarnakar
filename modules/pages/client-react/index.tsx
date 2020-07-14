import React from 'react';

import ClientModule from '@gqlapp/module-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import loadable from '@loadable/component';

import { Route, NavLink } from 'react-router-dom';
import { MenuItem } from '@gqlapp/look-client-react';
import resources from './locales';

const NavLinkWithI18n = translate('pages')(({ t }: { t: TranslateFunction }) => (
  <NavLink to="/pages" className="nav-link" activeClassName="active">
    {t('pages:navLink')}
  </NavLink>
));

export default new ClientModule({
  route: [
  <Route exact path="/about-us" component={loadable(() => import('./containers/AboutUs').then(c => c.default))} />,
  <Route exact path="/privacy-policy" component={loadable(() => import('./containers/PrivacyPolicy').then(c => c.default))} />,
  <Route exact path="/shipping-policy" component={loadable(() => import('./containers/ShippingPolicy').then(c => c.default))} />,
  <Route exact path="/terms-of-conditions" component={loadable(() => import('./containers/TermsOfConditions').then(c => c.default))} />,
  <Route exact path="/refund-policy" component={loadable(() => import('./containers/RefundPolicy').then(c => c.default))} />,
  <Route exact path="/payment-options" component={loadable(() => import('./containers/PaymentOptions').then(c => c.default))} />,
],
  navItem: [
    <MenuItem key="/pages">
      <NavLinkWithI18n />
    </MenuItem>
  ],
  localization: [{ ns: 'pages', resources }]
});
