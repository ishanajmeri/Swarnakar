import { PubSub, withFilter } from 'graphql-subscriptions';
import withAuth from 'graphql-auth';

const CATEGORY_SUBSCRIPTION = 'category_subscription';

export default (pubsub: PubSub) => ({
  Query: {
    async categories(obj: any, args: any, context: any) {
      return context.Category.categories();
    },
    async category(obj: any, { id }: any, context: any) {
      return context.Category.category(id);
    }
  },
  Mutation: {
    addCategory: withAuth(async (obj: any, { input }: any, { Category }: any) => {
      try {
        const id = await Category.addCategory(input);
        const item = await Category.category(id);
        pubsub.publish(CATEGORY_SUBSCRIPTION, {
          categoryUpdated: {
            mutation: 'CREATED',
            node: item
          }
        });
        return item;
      } catch (e) {
        return e;
      }
    }),
    updateCategory: withAuth(async (obj: any, { input }: any, { Category }: any) => {
      try {
        const inputId = input.id;
        // delete input.id;
        await Category.updateCategory(input);
        const item = await Category.category(inputId);
        pubsub.publish(CATEGORY_SUBSCRIPTION, {
          categoryUpdated: {
            mutation: 'UPDATED',
            node: item
          }
        });
        return item;
      } catch (e) {
        return e;
      }
    }),
    deleteCategory: withAuth(async (obj: any, { id }: any, { Category }: any) => {
      try {
        const data = await Category.category(id);
        await Category.deleteCategory(id);
        pubsub.publish(CATEGORY_SUBSCRIPTION, {
          categoryUpdated: {
            mutation: 'DELETED',
            node: data
          }
        });
        return data;
      } catch (e) {
        return e;
      }
    })
  },
  Subscription: {
    categoryUpdated: {
      subscribe: withFilter(
        () => pubsub.asyncIterator(CATEGORY_SUBSCRIPTION),
        (payload, variables) => {
          const { mutation, node } = payload.categoryUpdated;
          switch (mutation) {
            case "DELETED":
              return true;
            case "CREATED":
              return true;
            case "UPDATED":
              return  true;
          }
        }
      )
    }
  }
});