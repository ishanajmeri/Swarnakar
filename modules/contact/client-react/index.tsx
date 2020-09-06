import React from 'react';
// import { Icon } from 'antd';

import {
  Route
  // NavLink
} from 'react-router-dom';
import loadable from '@loadable/component';

// import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import ClientModule from '@gqlapp/module-client-react';
// import { MenuItem } from '@gqlapp/look-client-react';
import resources from './locales';
import ContactModal from './containers/ContactModal';

export { ContactModal };
// const NavLinkWithI18n = translate('contact')(({ t }: { t: TranslateFunction }) => (
//   <NavLink to="/contact" className="nav-link" activeClassName="active">
//     <Icon type="contacts" /> {t('navLink')}
//   </NavLink>
// ));

export default new ClientModule({
  route: [
    <Route exact path="/contact" component={loadable(() => import('./containers/Contact').then(c => c.default))} />,
    <Route exact path="/wholesale" component={loadable(() => import('./containers/WholeSale').then(c => c.default))} />,
    <Route exact path="/franchise" component={loadable(() => import('./containers/WholeSale').then(c => c.default))} />,
    <Route
      exact
      path="/gems-recommendation"
      component={loadable(() => import('./containers/GemsRecommendation').then(c => c.default))}
    />
  ],

  localization: [{ ns: 'contact', resources }]
});
