import React from 'react';
import { Menu } from 'antd';

const { SubMenu } = Menu;
import ClientModule from '@gqlapp/module-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import loadable from '@loadable/component';
import { MenuItem } from '@gqlapp/look-client-react';
import { AuthRoute, IfLoggedIn } from '@gqlapp/user-client-react';

import { Route, NavLink } from 'react-router-dom';
import resources from './locales';

const NavLinkBannerWithI18n = translate('home')(({ t }: { t: TranslateFunction }) => (
  <NavLink to="/home-banners" className="nav-link" activeClassName="active">
    Banner
  </NavLink>
));

export default new ClientModule({
  route: [
    <AuthRoute
      exact
      path="/home-banners"
      redirect="/profile"
      role="admin"
      component={loadable(() => import('./containers/HomeBanner.web').then(c => c.default))}
    />,
    <Route
      exact
      path="/new/home-banner"
      component={loadable(() => import('./containers/AddHomeBanner').then(c => c.default))}
    />,
    <Route
      exact
      path="/edit/home-banner/:id"
      component={loadable(() => import('./containers/EditHomeBanner').then(c => c.default))}
    />,
    <Route exact path="/" component={loadable(() => import('./containers/Home').then(c => c.default))} />,
    <Route exact path="/home1" component={loadable(() => import('./components/HomeView1').then(c => c.default))} />,
    <Route exact path="/home2" component={loadable(() => import('./components/HomeView2').then(c => c.default))} />,
    <Route exact path="/home3" component={loadable(() => import('./components/HomeView3').then(c => c.default))} />,
  ],
  navItemAdmin: [
    <IfLoggedIn key="/home-banners" role="admin">
      <SubMenu title="Home">
        <MenuItem>
          <NavLinkBannerWithI18n />
        </MenuItem>
      </SubMenu>
    </IfLoggedIn>,
  ],
  localization: [{ ns: 'home', resources }],
});
