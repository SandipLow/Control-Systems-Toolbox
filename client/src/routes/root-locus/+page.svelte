<script>
    import { onMount, onDestroy } from "svelte";
        import { rootLocusAsync, terminateWorker } from "#lib/root_locus/script.js";
    import { getViewport, parseCoeffs, parseRoots, rootsToPolynomial, computeAsymptotes, cleanNumber } from "#lib/root_locus/helper.js";

    import InputPanel from "#lib/root_locus/components/InputPanel.svelte";
    import ReferenceLinesPanel from "#lib/root_locus/components/ReferenceLinesPanel.svelte";
    import PlotPanel from "#lib/root_locus/components/PlotPanel.svelte";
    import SpecificationInfo from "#lib/root_locus/components/SpecificationInfo.svelte";

    let numeratorMode = "coefficients"; // "coefficients" | "roots"
    let denominatorMode = "coefficients"; // "coefficients" | "roots"

    let numeratorCoeffInput = "1, 3";
    let denominatorCoeffInput = "1, 3, 2";

    let zerosInput = "-3";
    let polesInput = "-1, -2";

    let maxGain = 100;
    let gainStep = 0.01;

    let sigmaLines = [];
    let omegaLines = [];
    let zetaLines = [];
    let showAsymptotes = false;

    let plotElement;
    let Plotly;
    let error = "";
    let refLineError = "";
    let loading = false;
    let progress = { calculated: 0, remaining: 0, total: 0, percent: 0 };

    let numerator = [1, 3];
    let denominator = [1, 3, 2];
    let poles = [];
    let zeros = [];
    let activeRefSummary = [];
    let currentViewport = null;

    $: asymptotes = computeAsymptotes(poles, zeros, numerator, denominator);

    onDestroy(() => {
        terminateWorker();
    });

    async function resetView() {
        if (!Plotly || !plotElement || !currentViewport) return;
        await Plotly.relayout(plotElement, {
            "xaxis.range": currentViewport.xaxis,
            "yaxis.range": currentViewport.yaxis
        });
    }

    function getActivePolynomials() {
        let num;
        if (numeratorMode === "coefficients") {
            num = parseCoeffs(numeratorCoeffInput);
            if (!num || num.length === 0) {
                throw new Error("Enter valid comma-separated numerator coefficients.");
            }
        } else {
            if (!zerosInput || zerosInput.trim() === "") {
                num = [1];
            } else {
                const roots = parseRoots(zerosInput);
                if (!roots || roots.length === 0) {
                    throw new Error("Enter valid zeros (e.g. 1, 2 or -3).");
                }
                num = rootsToPolynomial(roots);
            }
        }

        let den;
        if (denominatorMode === "coefficients") {
            den = parseCoeffs(denominatorCoeffInput);
            if (!den || den.length === 0) {
                throw new Error("Enter valid comma-separated denominator coefficients.");
            }
        } else {
            if (!polesInput || polesInput.trim() === "") {
                throw new Error("Enter at least one pole (e.g. 1, 2 or -1, -2).");
            }
            const roots = parseRoots(polesInput);
            if (!roots || roots.length === 0) {
                throw new Error("Enter valid poles (e.g. 1, 2 or -1, -2).");
            }
            den = rootsToPolynomial(roots);
        }

        if (den.every(v => v === 0) || num.every(v => v === 0)) {
            throw new Error("Numerator and denominator cannot be all zeros.");
        }

        return { num, den };
    }

    function createAsymptoteTraces(asymSpec, bound = 500) {
        if (!asymSpec || asymSpec.count <= 0 || asymSpec.centroid === null) {
            return [];
        }

        const x = [];
        const y = [];
        const customdata = [];
        const c = asymSpec.centroid;

        for (let i = 0; i < asymSpec.anglesRad.length; i++) {
            const rad = asymSpec.anglesRad[i];
            const degStr = `${asymSpec.anglesDeg[i]}°`;
            const endX = cleanNumber(c + bound * Math.cos(rad));
            const endY = cleanNumber(bound * Math.sin(rad));

            x.push(c, endX);
            y.push(0, endY);
            customdata.push(degStr, degStr);

            if (i < asymSpec.anglesRad.length - 1) {
                x.push(null);
                y.push(null);
                customdata.push(null);
            }
        }

        const anglesSummary = asymSpec.anglesDeg.map(a => `${a}°`).join(", ");

        return [
            {
                x,
                y,
                customdata,
                mode: "lines",
                type: "scatter",
                name: `Asymptotes (σₐ = ${c})`,
                meta: "refLine",
                line: {
                    dash: "dot",
                    color: "#64748b",
                    width: 1.8
                },
                hovertemplate:
                    `<b>Asymptote</b><br>` +
                    `Centroid (σₐ): ${c}<br>` +
                    `Angle (θₐ): %{customdata}<extra></extra>`
            },
            {
                x: [c],
                y: [0],
                mode: "markers",
                type: "scatter",
                name: "Centroid (σₐ)",
                meta: "refLine",
                marker: {
                    symbol: "diamond",
                    size: 9,
                    color: "#475569",
                    line: {
                        width: 1.5,
                        color: "#ffffff"
                    }
                },
                hovertemplate:
                    `<b>Asymptote Centroid (σₐ)</b><br>` +
                    `Real (σ): %{x:.4f}<br>` +
                    `Imag (jω): 0<br>` +
                    `Angles (θₐ): ${anglesSummary}<extra></extra>`
            }
        ];
    }

    function createReferenceLines(sigmas = [], omegas = [], zetas = [], asymSpec = null, bound = 500) {
        const traces = [];

        if (showAsymptotes && asymSpec) {
            traces.push(...createAsymptoteTraces(asymSpec, bound));
        }

        for (const sigma of sigmas) {
            if (!Number.isFinite(sigma)) continue;
            traces.push({
                x: [sigma, sigma],
                y: [-bound, bound],
                mode: "lines",
                type: "scatter",
                name: `σ = ${sigma}`,
                meta: "refLine",
                line: {
                    dash: "dash",
                    color: "#8b5cf6",
                    width: 1.5
                },
                hovertemplate:
                    `<b>σ Reference Line</b><br>` +
                    `Real (σ): ${sigma}<br>` +
                    `Settling Time Line<extra></extra>`
            });
        }

        for (const omega of omegas) {
            if (!Number.isFinite(omega) || omega <= 0) continue;
            traces.push({
                x: [-bound, bound, null, -bound, bound],
                y: [omega, omega, null, -omega, -omega],
                mode: "lines",
                type: "scatter",
                name: `ω = ±${omega}`,
                meta: "refLine",
                line: {
                    dash: "dash",
                    color: "#06b6d4",
                    width: 1.5
                },
                hovertemplate:
                    `<b>ω Reference Line</b><br>` +
                    `Imag (jω): ±${omega}<br>` +
                    `Peak Time / Damped Freq<extra></extra>`
            });
        }

        for (const zeta of zetas) {
            if (!Number.isFinite(zeta) || zeta < 0 || zeta > 1) continue;
            const thetaRad = Math.acos(zeta);
            const thetaDeg = (thetaRad * 180 / Math.PI).toFixed(1);

            const xTop = -bound * zeta;
            const yTop = bound * Math.sqrt(Math.max(0, 1 - zeta * zeta));
            const xBot = xTop;
            const yBot = -yTop;

            traces.push({
                x: [xTop, 0, xBot],
                y: [yTop, 0, yBot],
                mode: "lines",
                type: "scatter",
                name: `ζ = ${zeta} (${thetaDeg}°)`,
                meta: "refLine",
                line: {
                    dash: "dashdot",
                    color: "#f59e0b",
                    width: 1.8
                },
                hovertemplate:
                    `<b>ζ Damping Line</b><br>` +
                    `Damping Ratio (ζ): ${zeta}<br>` +
                    `Angle (θ): ${thetaDeg}°<extra></extra>`
            });
        }

        return traces;
    }

    function parseRefLines(asymSpec = null) {
        const sigmas = sigmaLines
            .filter(s => s !== null && s !== "" && Number.isFinite(Number(s)))
            .map(Number);

        const omegas = omegaLines
            .filter(w => w !== null && w !== "" && Number.isFinite(Number(w)) && Number(w) > 0)
            .map(Number);

        const zetas = zetaLines
            .filter(z => z !== null && z !== "" && Number.isFinite(Number(z)) && Number(z) >= 0 && Number(z) <= 1)
            .map(Number);

        if (zetaLines.some(z => z !== null && z !== "" && (Number(z) < 0 || Number(z) > 1))) {
            refLineError = "Zeta (ζ) values must be between 0 and 1.";
        } else {
            refLineError = "";
        }

        const asymRefCount = asymSpec ? asymSpec.count : 0;
        activeRefSummary = [
            ...(showAsymptotes && asymRefCount > 0 ? [`Asymptotes`] : []),
            ...sigmas.map(s => `σ = ${s}`),
            ...omegas.map(w => `ω = ±${w}`),
            ...zetas.map(z => {
                const deg = (Math.acos(z) * 180 / Math.PI).toFixed(1);
                return `ζ = ${z} (${deg}°)`;
            })
        ];

        return { sigmas, omegas, zetas };
    }

    function getPlotLayout(viewport = null) {
        return {
            title: {
                text: "Root Locus",
                font: { size: 22 }
            },
            xaxis: {
                title: "Real Axis (σ)",
                range: viewport ? viewport.xaxis : undefined,
                zeroline: true,
                zerolinewidth: 2,
                zerolinecolor: "#64748b",
                gridcolor: "#e2e8f0"
            },
            yaxis: {
                title: "Imaginary Axis (jω)",
                range: viewport ? viewport.yaxis : undefined,
                zeroline: true,
                zerolinewidth: 2,
                zerolinecolor: "#64748b",
                gridcolor: "#e2e8f0",
                scaleanchor: "x",
                scaleratio: 1
            },
            paper_bgcolor: "#ffffff",
            plot_bgcolor: "#ffffff",
            margin: { l: 65, r: 25, t: 65, b: 70 },
            legend: {
                orientation: "h",
                y: -0.15
            },
            hovermode: "closest",
            autosize: true
        };
    }

    const plotConfig = {
        responsive: true,
        displaylogo: false,
        doubleClick: "reset"
    };

    async function updateRefLines() {
        if (!Plotly || !plotElement) return;

        if (!plotElement.data || plotElement.data.length === 0) {
            await drawPlot();
            return;
        }

        const currentAsymptotes = computeAsymptotes(poles, zeros, numerator, denominator);
        const { sigmas, omegas, zetas } = parseRefLines(currentAsymptotes);

        const currentTraces = plotElement.data || [];
        const refIndices = currentTraces
            .map((t, idx) => t.meta === "refLine" ? idx : -1)
            .filter(idx => idx !== -1);

        if (refIndices.length > 0) {
            await Plotly.deleteTraces(plotElement, refIndices);
        }

        const newRefTraces = createReferenceLines(sigmas, omegas, zetas, currentAsymptotes);
        if (newRefTraces.length > 0) {
            await Plotly.addTraces(plotElement, newRefTraces);
        }

        const centroid = (showAsymptotes && currentAsymptotes.count > 0) ? currentAsymptotes.centroid : null;
        currentViewport = getViewport(poles, zeros, { sigmas, omegas, zetas, centroid });
        await Plotly.relayout(plotElement, {
            "xaxis.range": currentViewport.xaxis,
            "yaxis.range": currentViewport.yaxis
        });
    }

    onMount(async () => {
        const module = await import("plotly.js-dist-min");
        Plotly = module.default ?? module;
        drawPlot();
    });

    async function drawPlot() {
        if (!Plotly || !plotElement) return;

        loading = true;
        error = "";

        const estTotal = (Number.isFinite(maxGain) && Number.isFinite(gainStep) && gainStep > 0)
            ? Math.floor(maxGain / gainStep) + 1
            : 0;
        progress = { calculated: 0, remaining: estTotal, total: estTotal, percent: 0 };

        try {
            const { num, den } = getActivePolynomials();
            numerator = num;
            denominator = den;

            if (
                !Number.isFinite(maxGain) ||
                maxGain < 0 ||
                !Number.isFinite(gainStep) ||
                gainStep <= 0
            ) {
                throw new Error(
                    "Maximum gain must be non-negative and step must be positive."
                );
            }

            parseRefLines();

            const result = await rootLocusAsync(
                numerator,
                denominator,
                maxGain,
                gainStep,
                (p) => {
                    progress = p;
                }
            );

            poles = result.poles || [];
            zeros = result.zeros || [];

            const currentAsymptotes = computeAsymptotes(poles, zeros, numerator, denominator);
            const { sigmas, omegas, zetas } = parseRefLines(currentAsymptotes);
            const centroid = (showAsymptotes && currentAsymptotes.count > 0) ? currentAsymptotes.centroid : null;
            currentViewport = getViewport(poles, zeros, { sigmas, omegas, zetas, centroid });

            await Plotly.react(
                plotElement,
                result.traces || result,
                getPlotLayout(currentViewport),
                plotConfig
            );

            const initialRefTraces = createReferenceLines(sigmas, omegas, zetas, currentAsymptotes);
            if (initialRefTraces.length > 0) {
                await Plotly.addTraces(plotElement, initialRefTraces);
            }
        } catch (err) {
            if (err?.name === "AbortError" || err?.message?.includes("superseded") || err?.message?.includes("aborted")) {
                return;
            }
            error = err instanceof Error
                ? err.message
                : "Unable to calculate the root locus.";
        } finally {
            loading = false;
        }
    }
</script>

<svelte:head>
    <title>Root Locus Plotter</title>
    <meta
        name="description"
        content="Interactive control systems root locus calculator"
    />
</svelte:head>

<div class="page">
    <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/" class="back-link">
            <img src="/icons/arrow-left.svg" alt="" class="back-arrow" />
            <span>Tools Overview</span>
        </a>
        <span class="crumb-separator">/</span>
        <span class="crumb-current">Root Locus Plotter</span>
    </nav>

    <header>
        <h1>Root Locus Plotter</h1>
        <p>Explore how closed-loop poles move as the gain K changes.</p>
    </header>

    <section class="system-model-card">
        <div class="model-info">
            <div class="model-header-badge">
                <span class="badge-dot"></span>
                <span>System Model</span>
            </div>
            <h2>Negative Feedback Closed-Loop Configuration</h2>
            <p class="model-desc">
                The root locus tracks closed-loop pole locations as scalar forward gain <em>K</em> varies from 0 to ∞.
            </p>
            <div class="formula-box">
                <div class="formula-row">
                    <span class="formula-title">Closed-Loop Transfer Function:</span>
                    <span class="formula-text">T(s) = Y(s)/R(s) = K·G(s) / [1 + K·G(s)H(s)]</span>
                </div>
                <div class="formula-row">
                    <span class="formula-title">Characteristic Equation:</span>
                    <span class="formula-text highlight">1 + K · G(s)H(s) = 0</span>
                    <span class="formula-note">(Unity Feedback: H(s) = 1)</span>
                </div>
            </div>

            <div class="learning-resource-box">
                <span class="resource-label">Learning Resource:</span>
                <a
                    href="https://www.youtube.com/playlist?list=PLUMWjy5jgHK3-ca6GP6PL0AgcNGHqn33f"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="resource-link"
                    title="Control Systems Lectures by Brian Douglas"
                >
                    <img src="/icons/youtube.svg" alt="YouTube" class="youtube-icon" />
                    <span>Root Locus Lectures by Brian Douglas</span>
                    <img src="/icons/external-link.svg" alt="" class="external-icon" />
                </a>
            </div>
        </div>

        <div class="model-diagram-box">
            <div class="diagram-img-container">
                <img
                    src="/images/Negative_Feedback_Closed_Loop_Block_Diagram.jpg"
                    alt="Negative Feedback Closed Loop Block Diagram"
                    class="diagram-img"
                    loading="eager"
                />
            </div>
            <span class="diagram-caption">Block Diagram of Closed-Loop Negative Feedback System</span>
        </div>
    </section>

    <InputPanel
        bind:numeratorMode
        bind:denominatorMode
        bind:numeratorCoeffInput
        bind:denominatorCoeffInput
        bind:zerosInput
        bind:polesInput
        bind:maxGain
        bind:gainStep
        {poles}
        {zeros}
        {loading}
        {progress}
        {error}
        onPlot={drawPlot}
    />

    <ReferenceLinesPanel
        bind:sigmaLines
        bind:omegaLines
        bind:zetaLines
        bind:showAsymptotes
        {asymptotes}
        {refLineError}
        {loading}
        onUpdateRefLines={updateRefLines}
    />

    <PlotPanel
        bind:plotElement
        {loading}
        {progress}
        hasViewport={!!currentViewport}
        onResetView={resetView}
    />

    <SpecificationInfo
        {numerator}
        {denominator}
        {maxGain}
        {gainStep}
        {poles}
        {zeros}
        {asymptotes}
        {activeRefSummary}
    />
</div>

<style>
    :global(body) {
        margin: 0;
        background: #f1f5f9;
        color: #0f172a;
        font-family: Inter, system-ui, sans-serif;
    }

    .page {
        max-width: 1200px;
        margin: 0 auto;
        padding: 24px 24px 60px;
    }

    .breadcrumb {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        margin-bottom: 20px;
    }

    :global(.back-link) {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #2563eb;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.15s ease;
    }

    :global(.back-link:hover) {
        color: #1d4ed8;
    }

    .back-arrow {
        width: 14px;
        height: 14px;
    }

    .crumb-separator {
        color: #94a3b8;
    }

    .crumb-current {
        color: #64748b;
        font-weight: 500;
    }

    header {
        margin-bottom: 24px;
    }

    h1 {
        margin: 0 0 8px;
        font-size: 32px;
        letter-spacing: -0.8px;
    }

    header p {
        color: #64748b;
        margin: 0;
    }

    /* System Model Card */
    .system-model-card {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 24px;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 28px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
    }

    .model-info {
        flex: 1;
        min-width: 300px;
    }

    .model-header-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #2563eb;
        background: #eff6ff;
        border: 1px solid #bfdbfe;
        padding: 3px 9px;
        border-radius: 9999px;
        margin-bottom: 10px;
    }

    .badge-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #2563eb;
    }

    .model-info h2 {
        margin: 0 0 8px;
        font-size: 19px;
        color: #0f172a;
    }

    .model-desc {
        color: #64748b;
        font-size: 14px;
        line-height: 1.5;
        margin: 0 0 14px;
    }

    .formula-box {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .formula-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
        font-size: 13px;
        flex-wrap: wrap;
    }

    .formula-title {
        color: #475569;
        font-weight: 600;
    }

    .formula-text {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        color: #1e293b;
        font-size: 12.5px;
    }

    .formula-text.highlight {
        color: #2563eb;
        font-weight: 700;
        background: #eff6ff;
        padding: 1px 6px;
        border-radius: 4px;
    }

    .formula-note {
        color: #64748b;
        font-size: 12px;
        font-style: italic;
    }

    .learning-resource-box {
        margin-top: 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
    }

    .resource-label {
        font-size: 12.5px;
        font-weight: 600;
        color: #475569;
    }

    .resource-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 8px;
        color: #dc2626;
        font-size: 12.5px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.15s ease;
    }

    .resource-link:hover {
        background: #fee2e2;
        border-color: #fca5a5;
        color: #b91c1c;
        transform: translateY(-1px);
    }

    .youtube-icon {
        width: 16px;
        height: 16px;
        fill: #dc2626;
        flex-shrink: 0;
    }

    .external-icon {
        width: 13px;
        height: 13px;
        opacity: 0.7;
        flex-shrink: 0;
    }

    .model-diagram-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
    }

    .diagram-img-container {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 12px 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        max-width: 440px;
    }

    .diagram-img {
        max-width: 100%;
        height: auto;
        display: block;
        object-fit: contain;
    }

    .diagram-caption {
        font-size: 11.5px;
        color: #64748b;
        text-align: center;
    }

    @media (max-width: 960px) {
        .system-model-card {
            flex-direction: column;
            align-items: stretch;
            gap: 20px;
        }

        .model-diagram-box {
            width: 100%;
        }

        .diagram-img-container {
            max-width: 100%;
            width: 100%;
        }
    }

    @media (max-width: 640px) {
        .page {
            padding: 20px 12px;
        }
    }
</style>
