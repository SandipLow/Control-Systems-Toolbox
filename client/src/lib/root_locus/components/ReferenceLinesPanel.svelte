<script>
    export let sigmaLines = [];
    export let omegaLines = [];
    export let zetaLines = [];
    export let showAsymptotes = false;
    export let asymptotes = { count: 0, centroid: null, anglesDeg: [], anglesRad: [], isNegativeGain: false };
    export let refLineError = "";
    export let loading = false;
    export let onUpdateRefLines = () => {};

    function addSigmaLine(val = null) {
        if (val === null) {
            val = sigmaLines.length > 0 ? Number((sigmaLines[sigmaLines.length - 1] - 1).toFixed(2)) : -2;
        }
        sigmaLines = [...sigmaLines, val];
        onUpdateRefLines();
    }

    function removeSigmaLine(index) {
        sigmaLines = sigmaLines.filter((_, i) => i !== index);
        onUpdateRefLines();
    }

    function addOmegaLine(val = null) {
        if (val === null) {
            val = omegaLines.length > 0 ? Number((omegaLines[omegaLines.length - 1] + 1).toFixed(2)) : 2;
        }
        omegaLines = [...omegaLines, val];
        onUpdateRefLines();
    }

    function removeOmegaLine(index) {
        omegaLines = omegaLines.filter((_, i) => i !== index);
        onUpdateRefLines();
    }

    function addZetaLine(val = null) {
        if (val === null) {
            val = zetaLines.includes(0.707) ? 0.5 : 0.707;
        }
        zetaLines = [...zetaLines, val];
        onUpdateRefLines();
    }

    function removeZetaLine(index) {
        zetaLines = zetaLines.filter((_, i) => i !== index);
        onUpdateRefLines();
    }

    function clearRefLines() {
        sigmaLines = [];
        omegaLines = [];
        zetaLines = [];
        showAsymptotes = false;
        onUpdateRefLines();
    }
</script>

<section class="panel ref-panel">
    <div class="panel-header">
        <h2>Design Reference Lines</h2>
        <p>Add custom constant σ, ω, and damping ratio (ζ) lines, or toggle root locus asymptotes.</p>
    </div>

    <div class="asymptote-card" class:active={showAsymptotes}>
        <div class="asymptote-info">
            <div class="asymptote-title-row">
                <span class="category-title">Asymptotes</span>
                {#if asymptotes.count > 0}
                    <span class="asymptote-badge">n − m = {asymptotes.count}</span>
                {/if}
            </div>
            <span class="category-subtitle">
                {#if asymptotes.count > 0}
                    Centroid (σₐ): <strong>{asymptotes.centroid}</strong>
                    &nbsp;|&nbsp;
                    Angles (θₐ): <strong>{asymptotes.anglesDeg.map(a => `${a}°`).join(", ")}</strong>
                    {#if asymptotes.isNegativeGain}
                        <span class="neg-gain-note">(0° rule)</span>
                    {/if}
                {:else}
                    No asymptotes for current system (n − m = 0)
                {/if}
            </span>
        </div>
        <label class="toggle-switch" title="Show or hide root locus asymptotes on the plot">
            <input
                type="checkbox"
                bind:checked={showAsymptotes}
                onchange={onUpdateRefLines}
            />
            <span class="toggle-track">
                <span class="toggle-thumb"></span>
            </span>
            <span class="toggle-label">{showAsymptotes ? "Shown" : "Hidden"}</span>
        </label>
    </div>

    <div class="fields ref-fields">
        <div class="ref-category">
            <div class="category-header">
                <span class="category-title">Sigma (σ) Lines</span>
                <span class="category-subtitle">Inverse of Time constant (s = σ)</span>
            </div>
            {#if sigmaLines.length === 0}
                <p class="empty-hint">No σ lines added</p>
            {:else}
                <div class="line-list">
                    {#each sigmaLines as sigma, i}
                        <div class="line-row">
                            <input
                                type="number"
                                step="0.5"
                                bind:value={sigmaLines[i]}
                                oninput={onUpdateRefLines}
                                placeholder="-2"
                            />
                            <button
                                type="button"
                                class="delete-btn"
                                onclick={() => removeSigmaLine(i)}
                                title="Remove this σ line"
                            >✕</button>
                        </div>
                    {/each}
                </div>
            {/if}
            <button
                type="button"
                class="add-btn"
                onclick={() => addSigmaLine()}
            >
                + Add σ Line
            </button>
            <div class="presets">
                <span class="preset-tag">Presets:</span>
                <button type="button" class="preset-btn" onclick={() => addSigmaLine(-1)}>-1</button>
                <button type="button" class="preset-btn" onclick={() => addSigmaLine(-2)}>-2</button>
                <button type="button" class="preset-btn" onclick={() => addSigmaLine(-4)}>-4</button>
            </div>
        </div>

        <div class="ref-category">
            <div class="category-header">
                <span class="category-title">Omega (ω) Lines</span>
                <span class="category-subtitle">Natural Freq (s = ±jω)</span>
            </div>
            {#if omegaLines.length === 0}
                <p class="empty-hint">No ω lines added</p>
            {:else}
                <div class="line-list">
                    {#each omegaLines as omega, i}
                        <div class="line-row">
                            <input
                                type="number"
                                min="0.001"
                                step="0.5"
                                bind:value={omegaLines[i]}
                                oninput={onUpdateRefLines}
                                placeholder="2"
                            />
                            <button
                                type="button"
                                class="delete-btn"
                                onclick={() => removeOmegaLine(i)}
                                title="Remove this ω line"
                            >✕</button>
                        </div>
                    {/each}
                </div>
            {/if}
            <button
                type="button"
                class="add-btn"
                onclick={() => addOmegaLine()}
            >
                + Add ω Line
            </button>
            <div class="presets">
                <span class="preset-tag">Presets:</span>
                <button type="button" class="preset-btn" onclick={() => addOmegaLine(1)}>1</button>
                <button type="button" class="preset-btn" onclick={() => addOmegaLine(2)}>2</button>
                <button type="button" class="preset-btn" onclick={() => addOmegaLine(4)}>4</button>
            </div>
        </div>

        <div class="ref-category">
            <div class="category-header">
                <span class="category-title">Zeta (ζ) Lines</span>
                <span class="category-subtitle">Damping Ratio (0 to 1)</span>
            </div>
            {#if zetaLines.length === 0}
                <p class="empty-hint">No ζ lines added</p>
            {:else}
                <div class="line-list">
                    {#each zetaLines as zeta, i}
                        <div class="line-row">
                            <input
                                type="number"
                                min="0"
                                max="1"
                                step="0.01"
                                bind:value={zetaLines[i]}
                                oninput={onUpdateRefLines}
                                placeholder="0.707"
                            />
                            <button
                                type="button"
                                class="delete-btn"
                                onclick={() => removeZetaLine(i)}
                                title="Remove this ζ line"
                            >✕</button>
                        </div>
                    {/each}
                </div>
            {/if}
            <button
                type="button"
                class="add-btn"
                onclick={() => addZetaLine()}
            >
                + Add ζ Line
            </button>
            <div class="presets">
                <span class="preset-tag">Presets:</span>
                <button type="button" class="preset-btn" onclick={() => addZetaLine(0.5)}>0.5 (60°)</button>
                <button type="button" class="preset-btn" onclick={() => addZetaLine(0.707)}>0.707 (45°)</button>
                <button type="button" class="preset-btn" onclick={() => addZetaLine(0.866)}>0.866 (30°)</button>
            </div>
        </div>
    </div>

    {#if sigmaLines.length > 0 || omegaLines.length > 0 || zetaLines.length > 0 || showAsymptotes}
        <div class="ref-actions">
            <button type="button" class="clear-btn" onclick={clearRefLines} disabled={loading}>
                Clear All Reference Lines
            </button>
        </div>
    {/if}

    {#if refLineError}
        <p class="error">{refLineError}</p>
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

    .panel-header {
        margin-bottom: 20px;
    }

    .panel-header h2 {
        margin: 0 0 4px;
        font-size: 19px;
    }

    .panel-header p {
        margin: 0;
        font-size: 14px;
        color: #64748b;
    }

    .asymptote-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 18px;
        transition: border-color 0.15s ease, background 0.15s ease;
    }

    .asymptote-card.active {
        background: #f1f5f9;
        border-color: #94a3b8;
    }

    .asymptote-info {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 220px;
    }

    .asymptote-title-row {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .asymptote-badge {
        font-size: 11px;
        font-weight: 600;
        color: #475569;
        background: #e2e8f0;
        padding: 1px 7px;
        border-radius: 9999px;
    }

    .neg-gain-note {
        color: #b45309;
        font-weight: 600;
        margin-left: 4px;
    }

    .toggle-switch {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        user-select: none;
    }

    .toggle-switch input {
        position: absolute;
        opacity: 0;
        width: 0;
        height: 0;
    }

    .toggle-track {
        position: relative;
        width: 40px;
        height: 22px;
        border-radius: 9999px;
        background: #cbd5e1;
        transition: background 0.18s ease;
        flex-shrink: 0;
    }

    .toggle-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: white;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);
        transition: transform 0.18s ease;
    }

    .toggle-switch input:checked + .toggle-track {
        background: #2563eb;
    }

    .toggle-switch input:checked + .toggle-track .toggle-thumb {
        transform: translateX(18px);
    }

    .toggle-switch input:focus-visible + .toggle-track {
        outline: 2px solid #93c5fd;
        outline-offset: 2px;
    }

    .toggle-label {
        font-size: 13px;
        font-weight: 600;
        color: #334155;
        min-width: 46px;
    }

    .ref-fields {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
    }

    .ref-category {
        display: flex;
        flex-direction: column;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 16px;
    }

    .category-header {
        display: flex;
        flex-direction: column;
        margin-bottom: 12px;
    }

    .category-title {
        font-size: 14px;
        font-weight: 700;
        color: #0f172a;
    }

    .category-subtitle {
        font-size: 12px;
        color: #64748b;
    }

    .line-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 10px;
    }

    .line-row {
        display: flex;
        gap: 8px;
        align-items: center;
    }

    .line-row input {
        margin: 0;
        flex: 1;
        padding: 8px 10px;
        box-sizing: border-box;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        font: inherit;
        color: #0f172a;
        background: white;
    }

    .line-row input:focus {
        outline: 2px solid #93c5fd;
        border-color: #2563eb;
    }

    .delete-btn {
        margin: 0;
        padding: 0;
        width: 34px;
        height: 38px;
        flex-shrink: 0;
        background: #fee2e2;
        border: 1px solid #fecaca;
        color: #dc2626;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s, border-color 0.15s;
    }

    .delete-btn:hover {
        background: #fecaca;
        border-color: #fca5a5;
    }

    .empty-hint {
        font-size: 13px;
        color: #94a3b8;
        font-style: italic;
        margin: 4px 0 12px;
    }

    .add-btn {
        margin: 0;
        width: 100%;
        padding: 8px 12px;
        background: white;
        color: #2563eb;
        border: 1px dashed #93c5fd;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s;
    }

    .add-btn:hover {
        background: #eff6ff;
        border-color: #3b82f6;
        color: #1d4ed8;
    }

    .presets {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        margin-top: 10px;
        align-items: center;
    }

    .preset-tag {
        font-size: 11px;
        color: #64748b;
        font-weight: 500;
    }

    .preset-btn {
        margin: 0;
        padding: 3px 8px;
        font-size: 11px;
        font-weight: 500;
        background: white;
        border: 1px solid #cbd5e1;
        border-radius: 4px;
        color: #334155;
        cursor: pointer;
        transition: all 0.15s;
    }

    .preset-btn:hover {
        background: #f1f5f9;
        border-color: #94a3b8;
        color: #0f172a;
    }

    .ref-actions {
        display: flex;
        gap: 12px;
        align-items: center;
        flex-wrap: wrap;
        margin-top: 22px;
    }

    .clear-btn {
        padding: 12px 20px;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        background: #f8fafc;
        color: #475569;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.15s, border-color 0.15s, color 0.15s;
    }

    .clear-btn:hover {
        background: #f1f5f9;
        border-color: #94a3b8;
        color: #0f172a;
    }

    .clear-btn:disabled {
        opacity: 0.6;
        cursor: wait;
    }

    .error {
        margin-top: 16px;
        color: #dc2626;
    }

    @media (max-width: 640px) {
        .panel {
            padding: 16px;
        }

        .ref-fields {
            grid-template-columns: 1fr;
        }
    }
</style>

