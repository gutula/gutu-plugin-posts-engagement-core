# Posts & Engagement

Posts, comments, reactions, shares, mentions, hashtags, counters.

**Status**: scaffold-only. Resources are declared and the plugin loads
into HOST_PLUGINS, but actions/events/jobs/workflows are TODOs. See
[docs/internet-products/01-todo.md](../../docs/internet-products/01-todo.md)
for per-plugin acceptance criteria.

## Resources

- `engagement.posts`
- `engagement.comments`
- `engagement.reactions`
- `engagement.shares`
- `engagement.mentions`
- `engagement.hashtags`
- `engagement.counters`

## Hard dependencies

- `auth-core`

## Author guide

Use `gutu-plugin-entitlements-core` as the canonical reference. Mirror
its structure: actions/, events/, jobs/, services/, tests/. Every action
returns `CommandResult<T>`; every state change emits a domain event via
`recordAudit`.
