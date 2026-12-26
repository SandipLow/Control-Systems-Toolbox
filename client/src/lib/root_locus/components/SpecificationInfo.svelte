<script>
    import { formatPolyFromCoeffs, formatComplex } from "../helper.js";

    export let numerator = [1, 3];
    export let denominator = [1, 3, 2];
    export let maxGain = 100;
    export let gainStep = 0.01;
    export let poles = [];
    export let zeros = [];
    export let asymptotes = { count: 0, centroid: null, anglesDeg: [], anglesRad: [], isNegativeGain: false };
    export let activeRefSummary = [];
</script>

<section class="info">
    <h2>Current transfer function &amp; specifications</h2>
    <p>
        <strong>Numerator:</strong>
        {formatPolyFromCoeffs(numerator.join(", ")) || "1"} [{numerator.join(", ")}]
    </p>
    <p>
        <strong>Denominator:</strong>
        {formatPolyFromCoeffs(denominator.join(", ")) || "1"} [{denominator.join(", ")}]
    </p>
    <p>
        <strong>Gain range:</strong>
        0 to {maxGain}, with step {gainStep}
    </p>
    {#if poles.length > 0}
        <p>
            <strong>Open-loop Poles (x):</strong>
            {poles.map(p => formatComplex(p.re, p.im)).join(", ")}
        </p>
    {/if}
    {#if zeros.length > 0}
        <p>
            <strong>Open-loop Zeros (o):</strong>
            {zeros.map(z => formatComplex(z.re, z.im)).join(", ")}
        </p>
    {/if}
    {#if poles.length > 0 || zeros.length > 0}
        <p>
            <strong>Asymptotes:</strong>
            {#if asymptotes.count > 0}
                {asymptotes.count} (n − m = {poles.length} − {zeros.length})
                &nbsp;|&nbsp;
                <strong>Centroid (σₐ):</strong> {asymptotes.centroid}
                &nbsp;|&nbsp;
                <strong>Angles (θₐ):</strong> {asymptotes.anglesDeg.map(a => `${a}°`).join(", ")}{#if asymptotes.isNegativeGain} <em>(0° rule — negative leading gain)</em>{/if}
            {:else}
                None (n − m = 0; all branches terminate at finite zeros)
            {/if}
        </p>
    {/if}
    {#if activeRefSummary.length > 0}
        <p>
            <strong>Reference Lines:</strong>
            {activeRefSummary.join(" | ")}
        </p>
    {/if}
</section>

<style>
    .info {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 24px;
        margin-bottom: 20px;
    }

    h2 {
        font-size: 19px;
        margin: 0 0 16px;
    }

    p {
        color: #475569;
        font-size: 14px;
        overflow-wrap: anywhere;
        margin: 8px 0;
    }

    @media (max-width: 640px) {
        .info {
            padding: 16px;
        }
    }
</style>

