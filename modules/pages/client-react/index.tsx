import React from "react";

import ClientModule from "@gqlapp/module-client-react";
import { translate, TranslateFunction } from "@gqlapp/i18n-client-react";
import loadable from "@loadable/component";

import { Route, NavLink } from "react-router-dom";
import { MenuItem } from "@gqlapp/look-client-react";
import resources from "./locales";

const NavLinkAboutUs = translate("pages")(({ t }: { t: TranslateFunction }) => (
  <NavLink to="/pages" className="nav-link" activeClassName="active">
    About Us
  </NavLink>
));

const NavLinkPrivacyPolicy = translate("pages")(
  ({ t }: { t: TranslateFunction }) => (
    <NavLink to="/privacy-policy" className="nav-link" activeClassName="active">
      Privacy Policy
    </NavLink>
  )
);

const NavLinkShippingPolicy = translate("pages")(
  ({ t }: { t: TranslateFunction }) => (
    <NavLink
      to="/shipping-policy"
      className="nav-link"
      activeClassName="active"
    >
      Shipping Policy
    </NavLink>
  )
);

const NavLinkTermsOfService = translate("pages")(
  ({ t }: { t: TranslateFunction }) => (
    <NavLink
      to="/terms-of-conditions"
      className="nav-link"
      activeClassName="active"
    >
      Terms Of Service
    </NavLink>
  )
);

const NavLinkRefundPolicy = translate("pages")(
  ({ t }: { t: TranslateFunction }) => (
    <NavLink
      to="/refund-policy"
      className="nav-link"
      activeClassName="active"
    >
      Refund Policy
    </NavLink>
  )
);

const NavLinkPaymentOptions = translate("pages")(
  ({ t }: { t: TranslateFunction }) => (
    <NavLink
      to="/payment-options"
      className="nav-link"
      activeClassName="active"
    >
      Payment Options
    </NavLink>
  )
);

export default new ClientModule({
  route: [
    <Route
      exact
      path="/about-us"
      component={loadable(() =>
        import("./containers/AboutUs").then((c) => c.default)
      )}
    />,
    <Route
      exact
      path="/privacy-policy"
      component={loadable(() =>
        import("./containers/PrivacyPolicy").then((c) => c.default)
      )}
    />,
    <Route
      exact
      path="/shipping-policy"
      component={loadable(() =>
        import("./containers/ShippingPolicy").then((c) => c.default)
      )}
    />,
    <Route
      exact
      path="/terms-of-conditions"
      component={loadable(() =>
        import("./containers/TermsOfConditions").then((c) => c.default)
      )}
    />,
    <Route
      exact
      path="/refund-policy"
      component={loadable(() =>
        import("./containers/RefundPolicy").then((c) => c.default)
      )}
    />,
    <Route
      exact
      path="/payment-options"
      component={loadable(() =>
        import("./containers/PaymentOptions").then((c) => c.default)
      )}
    />,
  ],
  navItemPage: [
    <MenuItem key="/about-us">
      <NavLinkAboutUs />
    </MenuItem>,
    <MenuItem key="/privacy-policy">
      <NavLinkPrivacyPolicy />
    </MenuItem>,
    <MenuItem key="/shipping-policy">
      <NavLinkShippingPolicy />
    </MenuItem>,
    <MenuItem key="/terms-of-conditions">
      <NavLinkTermsOfService />
    </MenuItem>,
    <MenuItem key="/refund-policy">
      <NavLinkRefundPolicy />
    </MenuItem>,
    <MenuItem key="/payment-options">
      <NavLinkPaymentOptions />
    </MenuItem>,
  ],
  localization: [{ ns: "pages", resources }],
});
