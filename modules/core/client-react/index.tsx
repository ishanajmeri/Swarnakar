import { PLATFORM } from "@gqlapp/core-common";
export { default as clientOnly } from "./clientOnly";
export { default as UrlMethod } from "./UrlMethods";
export default __CLIENT__ && PLATFORM === "web" ? require("./app").default : {};
