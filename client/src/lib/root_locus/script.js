import { findRoots, complex } from "control-systems-js";
import { cleanNumber, cleanCoefficients, formatGain, getViewport } from "./helper.js";
import { BranchTracker } from "./branch_tracker.js";


/**
 * Converts an array of real polynomial coefficients into complex coefficient objects.
 *
 * @param {number[]} arr - Array of real numbers.
 * @returns {Array<{re: number, im: number}>} Array of complex numbers.
 */
function toComplexCoeffs(arr) {
    return arr.map(c => typeof c === "number" ? complex(c, 0) : c);
}

/**
 * Extracts raw complex roots for each gain step in a given chunk.
 *
 * @param {object} tf - The transfer function object containing complex numerator and denominator.
 * @param {number[]} chunk - Array of feedback gain values K.
 * @returns {Array<Array<{re: number, im: number}>>} Array of root arrays per gain step.
 */
function getRawSteps(tf, chunk) {
    return findRoots(tf, chunk);
}

/**
 * Computes the root locus plot traces, open-loop poles, open-loop zeros, and default viewport.
 * Uses BranchTracker to guarantee continuous, artifact-free branch trajectories across all gains.
 * Supports both stable and open-loop unstable transfer functions.
 *
 * @param {number[]} numerator - Polynomial coefficients of the numerator (highest power first).
 * @param {number[]} denominator - Polynomial coefficients of the denominator (highest power first).
 * @param {number} [K_max=100] - Maximum feedback gain K.
 * @param {number} [step=0.01] - Gain step increment.
 * @param {((progress: {calculated: number, remaining: number, total: number, percent: number}) => void)|null} [onProgress=null] - Optional progress callback function.
 * @returns {Array<object> & {traces: Array<object>, branchTraces: Array<object>, markerTraces: Array<object>, poles: Array<object>, zeros: Array<object>, viewport: object}} Array of Plotly trace configurations with metadata properties attached.
 */
export function rootLocus(
    numerator,
    denominator,
    K_max = 100,
    step = 0.01,
    onProgress = null
) {
    const cleanNum = cleanCoefficients(numerator);
    const cleanDen = cleanCoefficients(denominator);

    if (!cleanDen || cleanDen.length === 0 || cleanDen.every(c => c === 0)) {
        throw new Error("Denominator polynomial cannot be zero.");
    }
    if (!cleanNum || cleanNum.length === 0 || cleanNum.every(c => c === 0)) {
        throw new Error("Numerator polynomial cannot be zero.");
    }
    if (cleanNum.length > cleanDen.length) {
        throw new Error("Transfer function must be proper (denominator degree must be greater than or equal to numerator degree).");
    }

    const tf = {
        numerator: toComplexCoeffs(cleanNum),
        denominator: toComplexCoeffs(cleanDen)
    };

    // Calculate open-loop poles: roots of D(s) = 0
    const rawPoles = cleanDen.length > 1
        ? findRoots({ numerator: [complex(0, 0)], denominator: toComplexCoeffs(cleanDen) }, [0])[0]
        : [];

    // Calculate open-loop zeros: roots of N(s) = 0
    const rawZeros = cleanNum.length > 1
        ? findRoots({ numerator: [complex(0, 0)], denominator: toComplexCoeffs(cleanNum) }, [0])[0]
        : [];

    const gains = [];
    const numSteps = Math.floor(K_max / step);
    for (let i = 0; i <= numSteps; i++) {
        const K = Math.round(i * step * 1e6) / 1e6;
        gains.push(K);
    }
    if (gains[gains.length - 1] < K_max) {
        gains.push(K_max);
    }

    const total = gains.length;
    const tracker = new BranchTracker(rawPoles);

    if (typeof onProgress === "function") {
        onProgress({
            calculated: 0,
            remaining: total,
            total,
            percent: 0
        });

        const chunkSize = Math.max(25, Math.ceil(total / 50));
        let calculated = 0;

        for (let i = 0; i < total; i += chunkSize) {
            const chunk = gains.slice(i, i + chunkSize);
            const steps = getRawSteps(tf, chunk);
            for (const stepRoots of steps) {
                tracker.addStep(stepRoots);
            }

            calculated += chunk.length;
            const remaining = total - calculated;
            const percent = total > 0 ? Math.min(100, Math.round((calculated / total) * 100)) : 100;

            onProgress({
                calculated,
                remaining,
                total,
                percent
            });
        }
    } else {
        const steps = getRawSteps(tf, gains);
        for (const stepRoots of steps) {
            tracker.addStep(stepRoots);
        }
    }

    const combinedRoots = tracker.branches;
    const formattedGains = gains.map(formatGain);

    const branchTraces = combinedRoots.map((branch, idx) => ({
        x: branch.map(pt => cleanNumber(pt.x)),
        y: branch.map(pt => cleanNumber(pt.y)),
        customdata: formattedGains,
        mode: "lines",
        type: "scatter",
        name: `Branch ${idx + 1}`,
        hovertemplate:
            `<b>Branch ${idx + 1}</b><br>` +
            `Real (σ): %{x:.4f}<br>` +
            `Imag (jω): %{y:.4f}<br>` +
            `Gain (K): %{customdata}<extra></extra>`
    }));

    const markerTraces = [];

    if (rawPoles.length > 0) {
        markerTraces.push({
            x: rawPoles.map(p => cleanNumber(p.re)),
            y: rawPoles.map(p => cleanNumber(p.im)),
            mode: "markers",
            type: "scatter",
            name: "Poles (x)",
            marker: {
                symbol: "x",
                size: 12,
                color: "#dc2626",
                line: {
                    width: 0.1,
                    color: "#dc2626"
                }
            },
            customdata: rawPoles.map(() => "0"),
            hovertemplate:
                `<b>Open-Loop Pole</b><br>` +
                `Real (σ): %{x:.4f}<br>` +
                `Imag (jω): %{y:.4f}<br>` +
                `Gain (K): 0<extra></extra>`
        });
    }

    if (rawZeros.length > 0) {
        markerTraces.push({
            x: rawZeros.map(z => cleanNumber(z.re)),
            y: rawZeros.map(z => cleanNumber(z.im)),
            mode: "markers",
            type: "scatter",
            name: "Zeros (o)",
            marker: {
                symbol: "circle-open",
                size: 12,
                color: "#2563eb",
                line: {
                    width: 2,
                    color: "#2563eb"
                }
            },
            customdata: rawZeros.map(() => "∞"),
            hovertemplate:
                `<b>Open-Loop Zero</b><br>` +
                `Real (σ): %{x:.4f}<br>` +
                `Imag (jω): %{y:.4f}<br>` +
                `Gain (K): ∞<extra></extra>`
        });
    }

    const viewport = getViewport(rawPoles, rawZeros);

    const traces = [...branchTraces, ...markerTraces];
    traces.traces = traces;
    traces.branchTraces = branchTraces;
    traces.markerTraces = markerTraces;
    traces.poles = rawPoles;
    traces.zeros = rawZeros;
    traces.viewport = viewport;

    return traces;
}

let workerInstance = null;
let currentRequestId = 0;
let pendingReject = null;

/**
 * Returns or initializes the dedicated Web Worker singleton instance.
 *
 * @returns {Worker|null} The Web Worker instance, or null if Worker API is unsupported.
 */
function getWorker() {
    if (typeof Worker === "undefined") {
        return null;
    }
    if (!workerInstance) {
        workerInstance = new Worker(
            new URL("./worker.js", import.meta.url),
            { type: "module" }
        );
    }
    return workerInstance;
}

/**
 * Terminates the currently active Web Worker and cancels any in-flight calculation.
 *
 * @returns {void}
 */
export function terminateWorker() {
    if (workerInstance) {
        workerInstance.terminate();
        workerInstance = null;
    }
    if (pendingReject) {
        pendingReject(new DOMException("Computation superseded", "AbortError"));
        pendingReject = null;
    }
}

/**
 * Computes root locus asynchronously inside a Web Worker so the main UI thread remains completely responsive.
 * Reports granular computation progress via optional callback.
 *
 * @param {number[]} numerator - Polynomial coefficients of the numerator.
 * @param {number[]} denominator - Polynomial coefficients of the denominator.
 * @param {number} [K_max=100] - Maximum feedback gain K.
 * @param {number} [step=0.01] - Gain step increment.
 * @param {((progress: {calculated: number, remaining: number, total: number, percent: number}) => void)|null} [onProgress=null] - Optional progress callback function.
 * @returns {Promise<Array<object> & {traces: Array<object>, poles: Array<object>, zeros: Array<object>, viewport: object}>} Resolves with array of Plotly traces and metadata.
 */
export function rootLocusAsync(
    numerator,
    denominator,
    K_max = 100,
    step = 0.01,
    onProgress = null
) {
    if (typeof Worker === "undefined") {
        return Promise.resolve(rootLocus(numerator, denominator, K_max, step, onProgress));
    }

    if (pendingReject) {
        terminateWorker();
    }

    const worker = getWorker();
    const requestId = ++currentRequestId;

    return new Promise((resolve, reject) => {
        pendingReject = reject;

        const onMessage = (event) => {
            if (event.data?.id !== requestId) return;

            if (event.data.type === "progress") {
                if (typeof onProgress === "function") {
                    onProgress({
                        calculated: event.data.calculated,
                        remaining: event.data.remaining,
                        total: event.data.total,
                        percent: event.data.percent
                    });
                }
                return;
            }

            worker.removeEventListener("message", onMessage);
            worker.removeEventListener("error", onError);
            pendingReject = null;

            if (event.data.success) {
                const res = event.data.result;
                const traces = res.traces;
                traces.traces = traces;
                traces.poles = res.poles;
                traces.zeros = res.zeros;
                traces.viewport = res.viewport;
                resolve(traces);
            } else {
                reject(new Error(event.data.error || "Root locus computation failed"));
            }
        };

        const onError = (err) => {
            worker.removeEventListener("message", onMessage);
            worker.removeEventListener("error", onError);
            pendingReject = null;
            reject(new Error(err.message || "Worker error occurred"));
        };

        worker.addEventListener("message", onMessage);
        worker.addEventListener("error", onError);

        worker.postMessage({
            id: requestId,
            numerator,
            denominator,
            K_max,
            step
        });
    });
}