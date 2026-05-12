---
"miniflare": minor
"wrangler": minor
---

Support `max_concurrency` for local Queue consumers

Local Queue consumers now respect `max_concurrency` as a fixed cap on concurrently dispatched batches. This lets `wrangler dev` and Miniflare exercise serial consumers with `max_concurrency: 1` and higher fixed concurrency limits locally, without attempting to emulate production autoscaling decisions.
