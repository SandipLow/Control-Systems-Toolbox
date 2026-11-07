<script>
    import {
        parseCoeffs,
        formatPolyFromCoeffs,
        parseRoots,
        formatFactoredFromRoots,
        rootsToPolynomial
    } from "../helper.js";

    export let numeratorMode = "coefficients";
    export let denominatorMode = "coefficients";
    export let numeratorCoeffInput = "1, 3";
    export let denominatorCoeffInput = "1, 3, 2";
    export let zerosInput = "-3";
    export let polesInput = "-1, -2";
    export let maxGain = 100;
    export let gainStep = 0.01;
    export let poles = [];
    export let zeros = [];
    export let loading = false;
    export let progress = { calculated: 0, remaining: 0, total: 0, percent: 0 };
    export let error = "";
    export let onPlot = () => {};

    function formatRootVal(r) {
        const re = Number(Number(r.re).toFixed(4));
        const im = Number(Number(r.im).toFixed(4));
        if (im === 0) return `${re}`;
        if (re === 0) return `${im}j`;
        const sign = im > 0 ? "+" : "-";
        return `${re}${sign}${Math.abs(im)}j`;
    }

    function setNumeratorMode(newMode) {
        if (numeratorMode === newMode) return;
        if (newMode === "roots") {
            try {
                const coeffs = parseCoeffs(numeratorCoeffInput);
                if (coeffs && coeffs.length > 0) {
                    if (coeffs.length === 1) {
                        zerosInput = "";
                    } else if (coeffs.length === 2) {
                        const rootVal = -coeffs[1] / coeffs[0];
                        zerosInput = `${Number(rootVal.toFixed(4))}`;
                    } else if (zeros && zeros.length > 0) {
                        zerosInput = zeros.map(formatRootVal).join(", ");
                    }
                }
            } catch (e) {}
        } else {
            try {
                if (!zerosInput || zerosInput.trim() === "") {
                    numeratorCoeffInput = "1";
                } else {
                    const roots = parseRoots(zerosInput);
                    if (roots && roots.length > 0) {
                        const coeffs = rootsToPolynomial(roots);
                        numeratorCoeffInput = coeffs.join(", ");
                    }
                }
            } catch (e) {}
        }
        numeratorMode = newMode;
    }

    function setDenominatorMode(newMode) {
        if (denominatorMode === newMode) return;
        if (newMode === "roots") {
            try {
                if (poles && poles.length > 0) {
                    polesInput = poles.map(formatRootVal).join(", ");
                }
            } catch (e) {}
        } else {
            try {
                const roots = parseRoots(polesInput);
                if (roots && roots.length > 0) {
                    const coeffs = rootsToPolynomial(roots);
                    denominatorCoeffInput = coeffs.join(", ");
                }
            } catch (e) {}
        }
        denominatorMode = newMode;
    }

    function setGlobalMode(mode) {
        setNumeratorMode(mode);
        setDenominatorMode(mode);
    }
</script>

<section class="panel">
    <div class="panel-top-bar">
        <span class="mode-bar-label">Input Format:</span>
        <div class="mode-toggle-group">
            <button
                type="button"
                class="mode-btn"
                class:active={numeratorMode === "coefficients" && denominatorMode === "coefficients"}
                onclick={() => setGlobalMode("coefficients")}
            >
                Polynomial Coefficients
            </button>
            <button
                type="button"
                class="mode-btn"
                class:active={numeratorMode === "roots" && denominatorMode === "roots"}
                onclick={() => setGlobalMode("roots")}
            >
                Poles &amp; Zeros (Factored)
            </button>
        </div>
    </div>

    <div class="fields">
        <div class="field-item">
            <div class="field-header">
                <label for="num-input">
                    {numeratorMode === "coefficients" ? "Numerator coefficients" : "Numerator zeros"}
                </label>
                <div class="mini-toggle">
                    <button
                        type="button"
                        class:active={numeratorMode === "coefficients"}
                        onclick={() => setNumeratorMode("coefficients")}
                    >Coeffs</button>
                    <button
                        type="button"
                        class:active={numeratorMode === "roots"}
                        onclick={() => setNumeratorMode("roots")}
                    >Zeros</button>
                </div>
            </div>

            {#if numeratorMode === "coefficients"}
                <input
                    id="num-input"
                    bind:value={numeratorCoeffInput}
                    placeholder="1"
                />
                {#if formatPolyFromCoeffs(numeratorCoeffInput)}
                    <small class="poly-preview">{formatPolyFromCoeffs(numeratorCoeffInput)}</small>
                {:else}
                    <small>Example: 1 or 1, 2</small>
                {/if}
            {:else}
                <input
                    id="num-input"
                    bind:value={zerosInput}
                    placeholder="e.g. 1, 2 or leave empty for 1"
                />
                {#if formatFactoredFromRoots(zerosInput)}
                    <small class="poly-preview">{formatFactoredFromRoots(zerosInput)}</small>
                {:else}
                    <small>Example: 1, 2 or 1, 3, 2</small>
                {/if}
            {/if}
        </div>

        <div class="field-item">
            <div class="field-header">
                <label for="den-input">
                    {denominatorMode === "coefficients" ? "Denominator coefficients" : "Denominator poles"}
                </label>
                <div class="mini-toggle">
                    <button
                        type="button"
                        class:active={denominatorMode === "coefficients"}
                        onclick={() => setDenominatorMode("coefficients")}
                    >Coeffs</button>
                    <button
                        type="button"
                        class:active={denominatorMode === "roots"}
                        onclick={() => setDenominatorMode("roots")}
                    >Poles</button>
                </div>
            </div>

            {#if denominatorMode === "coefficients"}
                <input
                    id="den-input"
                    bind:value={denominatorCoeffInput}
                    placeholder="1, 3, 2"
                />
                {#if formatPolyFromCoeffs(denominatorCoeffInput)}
                    <small class="poly-preview">{formatPolyFromCoeffs(denominatorCoeffInput)}</small>
                {:else}
                    <small>Example: 1 or 1, 2</small>
                {/if}
            {:else}
                <input
                    id="den-input"
                    bind:value={polesInput}
                    placeholder="e.g. 1, 2, 3 or -1, -2"
                />
                {#if formatFactoredFromRoots(polesInput)}
                    <small class="poly-preview">{formatFactoredFromRoots(polesInput)}</small>
                {:else}
                    <small>Example: 1, 2 or 1, 3, 2</small>
                {/if}
            {/if}
        </div>

        <label>
            Maximum gain (K)
            <input
                type="number"
                bind:value={maxGain}
                min="0"
            />
        </label>

        <label>
            Gain step
            <input
                type="number"
                bind:value={gainStep}
                min="0.001"
                step="0.01"
            />
        </label>
    </div>

    <div class="plot-actions">
        <button onclick={onPlot} disabled={loading}>
            {#if loading}
                Computing... {progress.percent}% ({progress.calculated.toLocaleString()} / {progress.total.toLocaleString()} K)
            {:else}
                Plot Root Locus
            {/if}
        </button>
        {#if loading}
            <span class="worker-badge">⚡ Calculating ({progress.calculated.toLocaleString()} done, {progress.remaining.toLocaleString()} remaining)</span>
        {/if}
    </div>

    {#if error}
        <p class="error">{error}</p>
    {/if}
</section>

<style>
    .panel {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 24px;
        margin-bottom: 20px;
    }

    .fields {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }

    .panel-top-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 20px;
        padding-bottom: 14px;
        border-bottom: 1px solid #e2e8f0;
        flex-wrap: wrap;
    }

    .mode-bar-label {
        font-size: 13px;
        font-weight: 700;
        color: #475569;
    }

    .mode-toggle-group {
        display: flex;
        background: #f1f5f9;
        padding: 3px;
        border-radius: 8px;
        gap: 4px;
    }

    .mode-btn {
        margin: 0;
        border: none;
        background: transparent;
        font-size: 13px;
        font-weight: 600;
        padding: 6px 14px;
        border-radius: 6px;
        cursor: pointer;
        color: #64748b;
        transition: all 0.15s ease;
    }

    .mode-btn:hover {
        color: #1e293b;
    }

    .mode-btn.active {
        background: white;
        color: #2563eb;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }

    .field-item {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .field-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
    }

    .field-header label {
        margin: 0;
    }

    .mini-toggle {
        display: flex;
        background: #f1f5f9;
        border-radius: 6px;
        padding: 2px;
        gap: 2px;
    }

    .mini-toggle button {
        margin: 0;
        border: none;
        background: transparent;
        font-size: 11px;
        font-weight: 600;
        padding: 2px 7px;
        border-radius: 4px;
        cursor: pointer;
        color: #64748b;
        transition: all 0.15s ease;
    }

    .mini-toggle button:hover {
        color: #0f172a;
    }

    .mini-toggle button.active {
        background: white;
        color: #2563eb;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    }

    .poly-preview {
        font-weight: 600;
        color: #2563eb;
        background: #eff6ff;
        border: 1px solid #dbeafe;
        padding: 3px 8px;
        border-radius: 4px;
        display: inline-block;
        width: fit-content;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }

    label {
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 14px;
        font-weight: 600;
    }

    input {
        box-sizing: border-box;
        width: 100%;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        padding: 11px 12px;
        font: inherit;
        color: #0f172a;
        background: white;
    }

    input:focus {
        outline: 2px solid #93c5fd;
        border-color: #2563eb;
    }

    small {
        color: #64748b;
        font-weight: 400;
    }

    button {
        margin-top: 22px;
        padding: 12px 20px;
        border: none;
        border-radius: 8px;
        background: #2563eb;
        color: white;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
    }

    button:hover {
        background: #1d4ed8;
    }

    button:disabled {
        opacity: 0.6;
        cursor: wait;
    }

    .plot-actions {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
    }

    .worker-badge {
        margin-top: 22px;
        font-size: 13px;
        color: #0284c7;
        background: #e0f2fe;
        border: 1px solid #bae6fd;
        border-radius: 6px;
        padding: 10px 14px;
        font-weight: 600;
        animation: pulse 1.5s infinite ease-in-out;
    }

    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
    }

    .error {
        margin-top: 16px;
        color: #dc2626;
    }

    @media (max-width: 640px) {
        .panel {
            padding: 16px;
        }

        .fields {
            grid-template-columns: 1fr;
        }
    }
</style>

