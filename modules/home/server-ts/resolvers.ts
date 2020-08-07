import { withFilter } from 'graphql-subscriptions';

const HOME_BANNER_SUBSCRIPTION = 'home_banner_subscription';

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
    async addHomeBanner(obj, { input }, { Home, req: { identity, t } }) {
      const res = await Home.addHomeBanner(input);
      if (res) {
        const dCItem = await Home.homeBanner(res.id);
        pubsub.publish(HOME_BANNER_SUBSCRIPTION, {
          homeBannerUpdated: {
            mutation: 'CREATED',
            node: dCItem
          }
        });
        return true;
      } else {
        return false;
      }
    },
    async editHomeBanner(obj, { input }, { Home, req: { identity, t } }) {
      const res = await Home.editHomeBanner(input);
      if (res) {
        const dCItem = await Home.homeBanner(res.id);
        pubsub.publish(HOME_BANNER_SUBSCRIPTION, {
          homeBannerUpdated: {
            mutation: 'UPDATED',
            node: dCItem
          }
        });
        return true;
      } else {
        return false;
      }
    },
    async deleteHomeBanner(obj, { id }, { Home, req: { identity, t } }) {
      const dC = await Home.homeBanner(id);
      const res = await Home.deleteHomeBanner(id);
      if (res) {
        pubsub.publish(HOME_BANNER_SUBSCRIPTION, {
          homeBannerUpdated: {
            mutation: 'DELETED',
            node: dC
          }
        });
        return true;
      } else {
        return false;
      }
    }
  },
  Subscription: {
    homeBannerUpdated: {
      subscribe: withFilter(
        () => pubsub.asyncIterator(HOME_BANNER_SUBSCRIPTION),
        (payload, variables) => {
          return payload.homeBannerUpdated.id === variables.id;
        }
      )
    }
  }
});
