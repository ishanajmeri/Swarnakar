export default (pubsub: any) => ({
  Query: {
    homeBanners(obj, { label }, { Home, req: { identity, t } }) {
      return Home.homeBanners(label);
    },
    homeBanner(obj, { id }, { Home, req: { identity, t } }) {
      return Home.homeBanner(id);
    }
  },
  Mutation: {
    addHomeBanner(obj, { input }, { Home, req: { identity, t } }) {
      const res = Home.addHomeBanner(input);
      if (res) {
        return true;
      } else {
        return false;
      }
    },
    editHomeBanner(obj, { input }, { Home, req: { identity, t } }) {
      const res = Home.editHomeBanner(input);
      if (res) {
        return true;
      } else {
        return false;
      }
    },
    async deleteHomeBanner(obj, { id }, { Home, req: { identity, t } }) {
      const res = await Home.deleteHomeBanner(id);
      if (res) {
        return true;
      } else {
        return false;
      }
    }
  },
  Subscription: {}
});
