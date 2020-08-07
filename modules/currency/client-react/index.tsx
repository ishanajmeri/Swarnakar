import React from 'react';

import ClientModule from '@gqlapp/module-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import loadable from '@loadable/component';

import { Route, NavLink } from 'react-router-dom';
import { MenuItem } from '@gqlapp/look-client-react';
import resources from './locales';
import resolvers from "./resolvers";

// const NavLinkWithI18n = translate('currency')(({ t }: { t: TranslateFunction }) => (
//   <NavLink to="/currency" className="nav-link" activeClassName="active">
//     {t('currency:navLink')}
//   </NavLink>
// ));

export default new ClientModule({
  // route: [<Route exact path="/currency" component={loadable(() => import('./containers/Currency').then(c => c.default))} />],
  // navItem: [
  //   <MenuItem key="/currency">
  //     <NavLinkWithI18n />
  //   </MenuItem>
  // ],
  resolver: [resolvers],
  localization: [{ ns: 'currency', resources }]
});
