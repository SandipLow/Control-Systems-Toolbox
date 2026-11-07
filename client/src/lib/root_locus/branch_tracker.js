/**
 * Manages continuous branch trajectory tracking for root locus calculations across varying gains.
 * Ensures consistent assignment of roots to branches across gain steps and chunk boundaries.
 */
export class BranchTracker {
    /**
     * Creates a new BranchTracker instance.
     *
     * @param {Array<{re: number, im: number}>|null} [initialPoles=null] - Open-loop poles used to initialize branch indices at K=0.
     */
    constructor(initialPoles = null) {
        /** @type {Array<Array<{x: number, y: number}>>} */
        this.branches = [];
        /** @type {Array<{re: number, im: number}>|null} */
        this.prevRoots = null;
        /** @type {Array<{re: number, im: number}>|null} */
        this.prevPrevRoots = null;
        /** @type {Array<{re: number, im: number}>|null} */
        this.initialPoles = initialPoles;
    }

    /**
     * Initializes the branch trajectories with the roots computed at the first gain step (K=0).
     * If open-loop poles are provided, roots are aligned so that Branch i corresponds to Pole i.
     *
     * @param {Array<{re: number, im: number}>} firstStepRoots - Roots evaluated at K=0.
     * @returns {void}
     */
    init(firstStepRoots) {
        let orderedRoots = [...firstStepRoots];
        if (this.initialPoles && this.initialPoles.length === firstStepRoots.length) {
            orderedRoots = this.matchRootsToPrevious(this.initialPoles, null, firstStepRoots);
        }
        this.branches = orderedRoots.map(r => [{ x: r.re, y: r.im }]);
        this.prevRoots = orderedRoots;
        this.prevPrevRoots = null;
    }

    /**
     * Appends roots from a subsequent gain step K_i, matching each root to its closest continuous branch.
     *
     * @param {Array<{re: number, im: number}>} currentRoots - Roots evaluated at gain K_i.
     * @returns {void}
     */
    addStep(currentRoots) {
        if (!currentRoots || currentRoots.length === 0) return;
        if (this.branches.length === 0) {
            this.init(currentRoots);
            return;
        }
        const matched = this.matchRootsToPrevious(this.prevRoots, this.prevPrevRoots, currentRoots);
        for (let b = 0; b < this.branches.length; b++) {
            this.branches[b].push({ x: matched[b].re, y: matched[b].im });
        }
        this.prevPrevRoots = this.prevRoots;
        this.prevRoots = matched;
    }

    /**
     * Returns the tracked branch trajectories.
     *
     * @returns {Array<Array<{x: number, y: number}>>} Array of branches, where each branch is a list of points {x, y}.
     */
    getBranches() {
        return this.branches;
    }

    matchRootsToPrevious(prev, prevPrev, curr) {
        const n = prev.length;
        const predicted = prev.map((p, idx) => {
            if (!prevPrev || !prevPrev[idx]) return p;
            // Damped velocity (alpha = 0.75) to extrapolate expected position without overshoot
            const vx = (p.re - prevPrev[idx].re) * 0.75;
            const vy = (p.im - prevPrev[idx].im) * 0.75;
            return { re: p.re + vx, im: p.im + vy };
        });

        const pairs = [];
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < curr.length; j++) {
                const dx = predicted[i].re - curr[j].re;
                const dy = predicted[i].im - curr[j].im;
                pairs.push({ b: i, c: j, cost: dx * dx + dy * dy });
            }
        }
        pairs.sort((a, b) => a.cost - b.cost);

        const bUsed = new Set();
        const cUsed = new Set();
        const matched = new Array(n);
        for (const pair of pairs) {
            if (!bUsed.has(pair.b) && !cUsed.has(pair.c)) {
                matched[pair.b] = curr[pair.c];
                bUsed.add(pair.b);
                cUsed.add(pair.c);
            }
        }
        for (let i = 0; i < n; i++) {
            if (!matched[i]) {
                for (let j = 0; j < curr.length; j++) {
                    if (!cUsed.has(j)) {
                        matched[i] = curr[j];
                        cUsed.add(j);
                        break;
                    }
                }
            }
        }
        return matched;
    }
}

