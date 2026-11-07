<script>
    export let plotElement = null;
    export let loading = false;
    export let progress = { calculated: 0, remaining: 0, total: 0, percent: 0 };
    export let hasViewport = false;
    export let onResetView = () => {};
</script>

<section class="chart-panel">
    <div class="chart-header">
        <div>
            <h2>Root Locus Diagram</h2>
            <span>Closed-loop pole trajectories</span>
        </div>
        {#if hasViewport}
            <button
                type="button"
                class="reset-btn"
                onclick={onResetView}
                title="Reset view to center on poles and zeros"
            >
                Center on Poles &amp; Zeros
            </button>
        {/if}
    </div>

    {#if loading}
        <div class="progress-box" aria-live="polite">
            <div class="progress-header">
                <div class="progress-info-left">
                    <div class="spinner"></div>
                    <span class="progress-status-text">
                        Computing Root Locus Trajectories ({progress.percent}%)
                    </span>
                </div>
                <span class="progress-pct-badge">{progress.percent}%</span>
            </div>

            <div
                class="progress-track"
                role="progressbar"
                aria-valuenow={progress.percent}
                aria-valuemin="0"
                aria-valuemax="100"
            >
                <div
                    class="progress-fill"
                    style="width: {progress.percent}%;"
                ></div>
            </div>

            <div class="progress-metrics">
                <div class="metric">
                    <span class="metric-label">Calculated K:</span>
                    <strong class="metric-val calculated">{progress.calculated.toLocaleString()}</strong>
                </div>
                <div class="metric">
                    <span class="metric-label">Remaining K:</span>
                    <strong class="metric-val remaining">{progress.remaining.toLocaleString()}</strong>
                </div>
                <div class="metric">
                    <span class="metric-label">Total Gains:</span>
                    <strong class="metric-val total">{progress.total.toLocaleString()}</strong>
                </div>
                <div class="metric thread-info">
                    <span class="metric-icon">⚡</span>
                    <span>Offloaded to Web Worker</span>
                </div>
            </div>
        </div>
    {/if}

    <div bind:this={plotElement} class="plot"></div>
</section>

<style>
    .chart-panel {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 24px;
        margin-bottom: 20px;
    }

    .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 12px;
    }

    .chart-header h2 {
        margin: 0 0 4px;
        font-size: 19px;
    }

    .chart-header span {
        font-size: 13px;
        color: #64748b;
    }

    .reset-btn {
        margin: 0;
        padding: 8px 14px;
        background: #f1f5f9;
        color: #1e293b;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.15s, border-color 0.15s;
    }

    .reset-btn:hover {
        background: #e2e8f0;
        border-color: #94a3b8;
    }

    .progress-box {
        margin-bottom: 16px;
        background: #f8fafc;
        border: 1px solid #bfdbfe;
        border-radius: 10px;
        padding: 16px 18px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        display: flex;
        flex-direction: column;
        gap: 12px;
        animation: fadeIn 0.2s ease-in;
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-4px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .progress-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
    }

    .progress-info-left {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .spinner {
        width: 18px;
        height: 18px;
        border: 2.5px solid #bfdbfe;
        border-top-color: #2563eb;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
        flex-shrink: 0;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }

    .progress-status-text {
        font-weight: 600;
        font-size: 14px;
        color: #1e293b;
    }

    .progress-pct-badge {
        font-size: 13px;
        font-weight: 700;
        color: #2563eb;
        background: #eff6ff;
        padding: 3px 8px;
        border-radius: 6px;
        border: 1px solid #dbeafe;
    }

    .progress-track {
        width: 100%;
        height: 10px;
        background: #e2e8f0;
        border-radius: 9999px;
        overflow: hidden;
        position: relative;
    }

    .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #3b82f6, #2563eb);
        border-radius: 9999px;
        transition: width 0.15s ease-out;
    }

    .progress-metrics {
        display: flex;
        align-items: center;
        gap: 20px;
        flex-wrap: wrap;
        font-size: 13px;
        color: #475569;
    }

    .metric {
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .metric-label {
        color: #64748b;
    }

    .metric-val {
        font-weight: 700;
        font-size: 14px;
    }

    .metric-val.calculated {
        color: #16a34a;
    }

    .metric-val.remaining {
        color: #d97706;
    }

    .metric-val.total {
        color: #0f172a;
    }

    .thread-info {
        margin-left: auto;
        color: #0284c7;
        font-size: 12px;
        font-weight: 500;
        background: #f0f9ff;
        padding: 3px 8px;
        border-radius: 4px;
        border: 1px solid #e0f2fe;
    }

    .plot {
        width: 100%;
        height: 720px;
        min-height: 720px;
    }

    @media (max-width: 640px) {
        .chart-panel {
            padding: 16px;
        }

        .plot {
            height: 520px;
            min-height: 520px;
        }
    }
</style>

