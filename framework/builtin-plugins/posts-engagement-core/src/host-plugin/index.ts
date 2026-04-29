/** Host-plugin contribution for posts-engagement-core.
 *
 *  Posts, comments, reactions, shares, mentions, hashtags, counters.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { postsEngagementCoreRoutes } from "./routes/posts-engagement-core";

export const hostPlugin: HostPlugin = {
  id: "posts-engagement-core",
  version: "1.0.0",
  manifest: {
    label: "Posts & Engagement",
    description: "Posts, comments, reactions, shares, mentions, hashtags, counters.",
    icon: "Heart",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core"],
  resources: [
      "engagement.posts",
      "engagement.comments",
      "engagement.reactions",
      "engagement.shares",
      "engagement.mentions",
      "engagement.hashtags",
      "engagement.counters"
  ],
  migrate,
  routes: [
    { mountPath: "/posts-engagement", router: postsEngagementCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
