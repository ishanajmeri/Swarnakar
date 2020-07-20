import React from "react";

import ClientModule from "@gqlapp/module-client-react";
import { translate, TranslateFunction } from "@gqlapp/i18n-client-react";
import loadable from "@loadable/component";

import { Route, NavLink } from "react-router-dom";
import { MenuItem } from "@gqlapp/look-client-react";
import resources from "./locales";

const NavLinkWithI18n = translate("category")(
  ({ t }: { t: TranslateFunction }) => (
    <NavLink to="/category" className="nav-link" activeClassName="active">
      {t("category:navLink")}
    </NavLink>
  )
);

export default new ClientModule({
  route: [
    <Route
      exact
      path="/category"
      component={loadable(() =>
        import("./containers/Category").then((c) => c.default)
      )}
    />,
    <Route
      exact
      path="/categories"
      role={["user", "admin"]}
      redirect="/login"
      component={loadable(() =>
        import("./containers/Categories.web").then((c) => c.default)
      )}
    />,
    <Route
      exact
      path="/category/edit/:id"
      role={["user", "admin"]}
      redirect="/login"
      component={loadable(() =>
        import("./containers/CategoryEdit").then((c) => c.default)
      )}
    />,
  ],
  navItem: [
    <MenuItem key="/category">
      <NavLinkWithI18n />
    </MenuItem>,
  ],
  localization: [{ ns: "category", resources }],
});
