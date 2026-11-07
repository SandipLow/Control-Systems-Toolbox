import { rootLocus } from "./script.js";

self.onmessage = (event) => {
    const { id, numerator, denominator, K_max, step } = event.data;
    try {
        const result = rootLocus(
            numerator,
            denominator,
            K_max,
            step,
            (progress) => {
                self.postMessage({
                    id,
                    type: "progress",
                    calculated: progress.calculated,
                    remaining: progress.remaining,
                    total: progress.total,
                    percent: progress.percent
                });
            }
        );

        self.postMessage({
            id,
            type: "done",
            success: true,
            result: {
                traces: [...result],
                poles: result.poles,
                zeros: result.zeros,
                viewport: result.viewport
            }
        });
    } catch (err) {
        self.postMessage({
            id,
            type: "done",
            success: false,
            error: err instanceof Error ? err.message : String(err)
        });
    }
};
