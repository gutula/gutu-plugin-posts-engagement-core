/** posts-engagement-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const postsEngagementCoreRoutes = new Hono();
postsEngagementCoreRoutes.use("*", requireAuth);

postsEngagementCoreRoutes.get("/", (c) => c.json({
  plugin: "posts-engagement-core",
  status: "scaffold",
  resources: ["engagement.posts","engagement.comments","engagement.reactions","engagement.shares","engagement.mentions","engagement.hashtags","engagement.counters"],
}));
