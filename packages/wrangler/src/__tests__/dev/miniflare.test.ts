import { describe, test } from "vitest";
import { buildMiniflareBindingOptions } from "../../dev/miniflare";

describe("buildMiniflareBindingOptions", () => {
	test("passes queue consumer max_concurrency to Miniflare", ({ expect }) => {
		const { bindingOptions } = buildMiniflareBindingOptions(
			{
				bindings: {
					QUEUE: { type: "queue", queue_name: "queue" },
				},
				migrations: undefined,
				queueConsumers: [
					{
						queue: "queue",
						max_batch_timeout: 0,
						max_concurrency: 2,
					},
				],
				name: "worker",
				tails: undefined,
				streamingTails: undefined,
				complianceRegion: undefined,
				containerDOClassNames: undefined,
				containerBuildId: undefined,
				enableContainers: true,
			},
			undefined
		);

		expect(bindingOptions.queueConsumers).toMatchObject({
			queue: {
				maxBatchTimeout: 0,
				maxConcurrency: 2,
			},
		});
	});
});
