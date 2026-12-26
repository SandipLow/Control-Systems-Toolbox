/**
 * Rounds a number to 6 decimal places and zeros out values below a given threshold.
 *
 * @param {number} val - The numerical value to clean.
 * @param {number} [eps=1e-10] - The tolerance threshold below which the value is treated as 0.
 * @returns {number} The cleaned and rounded number.
 */
export function cleanNumber(val, eps = 1e-10) {
    if (Math.abs(val) < eps) return 0;
    return Number(val.toFixed(6));
}

/**
 * Formats a feedback gain value K into a clean string for display.
 *
 * @param {number} k - The gain value.
 * @returns {string} Formatted gain string (integer or up to 4 decimal places).
 */
export function formatGain(k) {
    if (Number.isInteger(k)) return k.toString();
    return Number(k.toFixed(4)).toString();
}

/**
 * Formats real and imaginary components into a standard complex number string (e.g. "3 + 4j", "-2j", "5").
 *
 * @param {number} re - The real part.
 * @param {number} im - The imaginary part.
 * @returns {string} Formatted complex number string.
 */
export function formatComplex(re, im) {
    const cRe = cleanNumber(re);
    const cIm = cleanNumber(im);

    if (cIm === 0) return `${cRe}`;
    if (cRe === 0) return `${cIm}j`;
    const sign = cIm > 0 ? "+" : "-";
    return `${cRe} ${sign} ${Math.abs(cIm)}j`;
}

/**
 * Strips leading zeros from a polynomial coefficient array.
 *
 * @param {number[]} coeffs - Array of polynomial coefficients.
 * @returns {number[]} Array of coefficients with leading zeros removed.
 */
export function cleanCoefficients(coeffs) {
    if (!coeffs || !Array.isArray(coeffs)) return [];
    const firstNonZero = coeffs.findIndex(c => Math.abs(c) > 1e-12);
    if (firstNonZero === -1) return [0];
    return coeffs.slice(firstNonZero);
}

/**
 * Parses a comma-separated string of polynomial coefficients into an array of numbers.
 *
 * @param {string} input - Comma-separated coefficients (e.g. "1, 3, 2").
 * @returns {number[]|null} Array of numeric coefficients, or null if input is empty or invalid.
 */
export function parseCoeffs(input) {
    if (!input || input.trim() === "") return null;
    const parts = input.split(",").map(s => s.trim()).filter(s => s !== "");
    if (parts.length === 0) return null;
    if (parts.some(p => !Number.isFinite(Number(p)))) return null;
    return parts.map(Number);
}

/**
 * Formats a comma-separated coefficient string into a readable polynomial string representation (e.g. "s^2 + 3s + 2").
 *
 * @param {string} input - Comma-separated polynomial coefficients.
 * @returns {string|null} Formatted polynomial expression string, or null if input is empty or invalid.
 */
export function formatPolyFromCoeffs(input) {
    const coeffs = parseCoeffs(input);
    if (!coeffs || coeffs.length === 0) return null;
    if (coeffs.every(c => c === 0)) return "0";

    const firstNonZero = coeffs.findIndex(c => c !== 0);
    if (firstNonZero === -1) return "0";
    const effective = coeffs.slice(firstNonZero);

    const n = effective.length - 1;
    const terms = [];

    for (let i = 0; i <= n; i++) {
        const c = effective[i];
        if (c === 0) continue;
        const power = n - i;
        const isPositive = c > 0;
        const absVal = Math.abs(c);
        const absStr = Number.isInteger(absVal) ? absVal.toString() : Number(absVal.toFixed(4)).toString();

        let termStr = "";
        if (power === 0) {
            termStr = absStr;
        } else if (power === 1) {
            termStr = (absVal === 1 ? "" : absStr) + "s";
        } else {
            termStr = (absVal === 1 ? "" : absStr) + `s^${power}`;
        }

        if (terms.length === 0) {
            terms.push((isPositive ? "" : "-") + termStr);
        } else {
            terms.push((isPositive ? "+ " : "- ") + termStr);
        }
    }

    return terms.join(" ");
}

/**
 * Parses a comma-separated string of roots (real and complex) into an array of complex root objects.
 * Supports formats like "1, 2", "-1+2j, -1-2j", "0, -3".
 *
 * @param {string} input - Comma-separated root values.
 * @returns {Array<{re: number, im: number}>|null} Array of complex roots, or null if invalid.
 */
export function parseRoots(input) {
    if (!input || input.trim() === "") return [];
    const parts = input.split(",").map(s => s.trim()).filter(s => s !== "");
    if (parts.length === 0) return [];

    const roots = [];
    for (const part of parts) {
        const num = Number(part);
        if (Number.isFinite(num)) {
            roots.push({ re: num, im: 0 });
            continue;
        }
        const clean = part.replace(/\s+/g, "").replace(/i/g, "j");
        const pureImag = clean.match(/^([+-]?\d*\.?\d*|\+|-)?j$/);
        if (pureImag) {
            let valStr = pureImag[1];
            if (!valStr || valStr === "+") valStr = "1";
            else if (valStr === "-") valStr = "-1";
            const val = Number(valStr);
            if (Number.isFinite(val)) {
                roots.push({ re: 0, im: val });
                continue;
            }
        }
        const fullComplex = clean.match(/^([+-]?\d*\.?\d+)([+-]\d*\.?\d*|\+|-)?j$/);
        if (fullComplex) {
            const re = Number(fullComplex[1]);
            let imStr = fullComplex[2];
            if (imStr === "+") imStr = "1";
            else if (imStr === "-") imStr = "-1";
            const im = Number(imStr);
            if (Number.isFinite(re) && Number.isFinite(im)) {
                roots.push({ re, im });
                continue;
            }
        }
        return null;
    }
    return roots;
}

/**
 * Formats a comma-separated string of roots into factored polynomial notation (e.g. "(s-1)(s-2)", "(s+1)(s+2)", "s(s+2)").
 *
 * @param {string} input - Comma-separated roots.
 * @returns {string|null} Factored representation string, or null if invalid/empty.
 */
export function formatFactoredFromRoots(input) {
    if (!input || input.trim() === "") return null;
    const roots = parseRoots(input);
    if (!roots || roots.length === 0) return null;

    return roots.map(r => {
        if (r.im === 0) {
            const c = cleanNumber(r.re);
            if (c === 0) return "s";
            if (c > 0) return `(s-${c})`;
            return `(s+${Math.abs(c)})`;
        }
        const re = cleanNumber(r.re);
        const im = cleanNumber(r.im);
        const rePart = re === 0 ? "" : (re > 0 ? `-${re}` : `+${Math.abs(re)}`);
        const imPart = im > 0 ? `-${im}j` : `+${Math.abs(im)}j`;
        return `(s${rePart}${imPart})`;
    }).join("");
}

/**
 * Multiplies out an array of factored roots (x - r_i) into standard polynomial coefficients.
 * Supports both real and complex conjugate roots.
 *
 * @param {Array<{re: number, im: number}>} roots - Array of complex roots.
 * @returns {number[]} Array of real polynomial coefficients from highest to lowest degree.
 */
export function rootsToPolynomial(roots) {
    if (!roots || roots.length === 0) return [1];
    let poly = [{ re: 1, im: 0 }];
    for (const r of roots) {
        const next = new Array(poly.length + 1).fill(null).map(() => ({ re: 0, im: 0 }));
        for (let i = 0; i < poly.length; i++) {
            next[i].re += poly[i].re;
            next[i].im += poly[i].im;
            const multRe = r.re * poly[i].re - r.im * poly[i].im;
            const multIm = r.re * poly[i].im + r.im * poly[i].re;
            next[i + 1].re -= multRe;
            next[i + 1].im -= multIm;
        }
        poly = next;
    }
    return poly.map(c => Math.abs(c.im) < 1e-8 ? Number(c.re.toFixed(6)) : cleanNumber(c.re));
}

/**
 * Computes root locus asymptote parameters (count, real-axis centroid, and angles) from open-loop poles and zeros.
 * Handles both standard positive gain (odd multiples of 180° / (n - m)) and negative leading gain ratio
 * (even multiples of 180° / (n - m)).
 *
 * @param {Array<{re: number, im: number}>} [poles=[]] - Open-loop poles.
 * @param {Array<{re: number, im: number}>} [zeros=[]] - Open-loop zeros.
 * @param {number[]|null} [numerator=null] - Numerator coefficients (highest power first).
 * @param {number[]|null} [denominator=null] - Denominator coefficients (highest power first).
 * @returns {{count: number, centroid: number|null, anglesDeg: number[], anglesRad: number[], isNegativeGain: boolean}} Asymptote specification object.
 */
export function computeAsymptotes(poles = [], zeros = [], numerator = null, denominator = null) {
    const n = poles ? poles.length : 0;
    const m = zeros ? zeros.length : 0;
    const count = n - m;

    if (count <= 0) {
        return {
            count: 0,
            centroid: null,
            anglesDeg: [],
            anglesRad: [],
            isNegativeGain: false
        };
    }

    const sumPoles = poles.reduce((acc, p) => acc + p.re, 0);
    const sumZeros = zeros.reduce((acc, z) => acc + z.re, 0);
    const centroid = cleanNumber((sumPoles - sumZeros) / count);

    const cleanNum = numerator ? cleanCoefficients(numerator) : [];
    const cleanDen = denominator ? cleanCoefficients(denominator) : [];
    const isNegativeGain = (
        cleanNum.length > 0 &&
        cleanDen.length > 0 &&
        (cleanNum[0] / cleanDen[0]) < 0
    );

    const anglesDeg = [];
    const anglesRad = [];
    for (let k = 0; k < count; k++) {
        const deg = isNegativeGain
            ? (360 * k) / count
            : (180 * (2 * k + 1)) / count;
        anglesDeg.push(cleanNumber(deg % 360));
        anglesRad.push((deg * Math.PI) / 180);
    }

    return {
        count,
        centroid,
        anglesDeg,
        anglesRad,
        isNegativeGain
    };
}

/**
 * Calculates responsive x-axis and y-axis view ranges for Plotly, centering around poles, zeros, and reference lines.
 *
 * @param {Array<{re: number, im: number}>} [poles=[]] - Open-loop poles.
 * @param {Array<{re: number, im: number}>} [zeros=[]] - Open-loop zeros.
 * @param {{sigmas?: number[], omegas?: number[], zetas?: number[], centroid?: number|null}|null} [refLines=null] - Active reference line parameters.
 * @returns {{xaxis: [number, number], yaxis: [number, number]}} Calculated axis ranges.
 */
export function getViewport(poles, zeros, refLines = null) {
    const points = [];
    if (poles && poles.length > 0) {
        for (const p of poles) points.push({ x: cleanNumber(p.re), y: cleanNumber(p.im) });
    }
    if (zeros && zeros.length > 0) {
        for (const z of zeros) points.push({ x: cleanNumber(z.re), y: cleanNumber(z.im) });
    }

    if (refLines?.sigmas && refLines.sigmas.length > 0) {
        for (const s of refLines.sigmas) {
            if (Number.isFinite(s)) points.push({ x: cleanNumber(s), y: 0 });
        }
    }

    if (refLines?.omegas && refLines.omegas.length > 0) {
        for (const w of refLines.omegas) {
            if (Number.isFinite(w) && w > 0) {
                points.push({ x: 0, y: cleanNumber(w) });
                points.push({ x: 0, y: cleanNumber(-w) });
            }
        }
    }

    if (Number.isFinite(refLines?.centroid)) {
        points.push({ x: cleanNumber(refLines.centroid), y: 0 });
    }

    if (points.length === 0) {
        return { xaxis: [-5, 5], yaxis: [-5, 5] };
    }

    const xs = points.map(p => p.x);
    const ys = points.map(p => p.y);

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const xCenter = (minX + maxX) / 2;
    const yCenter = (minY + maxY) / 2;

    const xSpan = maxX - minX;
    const ySpan = maxY - minY;

    const minSpan = 3.0;
    const maxSpan = Math.max(xSpan, ySpan, minSpan);

    const padding = Math.max(maxSpan * 0.35, 1.0);
    let radius = (maxSpan / 2) + padding;

    // In control systems, keeping the imaginary axis (sigma = 0) in view
    // if it is reasonably close to the poles/zeros is very helpful.
    if (Math.abs(xCenter) <= radius * 1.5) {
        const distToZero = Math.abs(xCenter);
        if (distToZero + 0.5 > radius) {
            radius = distToZero + 0.8;
        }
    }

    return {
        xaxis: [Number((xCenter - radius).toFixed(2)), Number((xCenter + radius).toFixed(2))],
        yaxis: [Number((yCenter - radius).toFixed(2)), Number((yCenter + radius).toFixed(2))]
    };
}

