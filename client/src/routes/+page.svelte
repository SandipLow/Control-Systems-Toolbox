<script>
    
    const tools = [
        {
            id: "root-locus",
            title: "Root Locus Plotter",
            badge: "Available Now",
            badgeType: "available",
            route: "/root-locus",
            ctaText: "Launch Tool",
            icon: "locus",
            desc: "Compute Evans root locus trajectories as feedback gain K varies from 0 to K_max. Features multithreaded calculation, branch continuity tracking, and dynamic damping (ζ), natural frequency (ω), and settling time (σ) grids.",
            tags: ["Evans Locus", "Branch Tracking", "Design Grids (ζ, ω, σ)", "Web Worker", "Plotly"]
        },
        {
            id: "nyquist",
            title: "Nyquist Stability Analyzer",
            badge: "In Development",
            badgeType: "in-dev",
            route: "/nyquist",
            ctaText: "Preview Specs",
            icon: "nyquist",
            desc: "Plot polar frequency contours to assess closed-loop stability using Cauchy's argument principle and encirclement of the critical (-1, 0j) point. Accurately determines gain and phase margins.",
            tags: ["Polar Contour", "Critical Point (-1, 0j)", "Encirclement Count", "Gain/Phase Margin"]
        },
        {
            id: "bode",
            title: "Bode Plot Analyzer",
            badge: "In Development",
            badgeType: "in-dev",
            route: "/bode",
            ctaText: "Preview Specs",
            icon: "bode",
            desc: "Interactive logarithmic magnitude (dB) and phase (degrees) frequency response diagrams. Automatically calculates crossover frequencies and stability margins.",
            tags: ["Magnitude (dB)", "Phase Curve", "Gain Crossover", "Phase Crossover"]
        },
        {
            id: "time-domain",
            title: "Time Domain Response",
            badge: "Planned",
            badgeType: "planned",
            route: null,
            ctaText: "Roadmap",
            icon: "time",
            desc: "Simulate step, impulse, and ramp responses. Automatically inspect transient characteristics including rise time (Tr), peak overshoot (Mp), settling time (Ts), and steady-state error.",
            tags: ["Step Response", "Impulse Response", "Overshoot (Mp)", "Settling Time (Ts)"]
        },
        {
            id: "pole-zero",
            title: "Pole-Zero Map & Stability",
            badge: "Planned",
            badgeType: "planned",
            route: null,
            ctaText: "Roadmap",
            icon: "polezero",
            desc: "Visual S-plane representation of open-loop and closed-loop poles and zeros with Routh-Hurwitz stability criterion evaluation and real-time damping angle overlays.",
            tags: ["S-Plane", "Routh-Hurwitz", "LHP/RHP Stability", "Damping Lines"]
        },
        {
            id: "pid-tuner",
            title: "PID Controller Designer",
            badge: "Planned",
            badgeType: "planned",
            route: null,
            ctaText: "Roadmap",
            icon: "pid",
            desc: "Interactive feedback control loop simulator. Tune P, PI, PD, and PID gains using interactive sliders or heuristic methods (Ziegler-Nichols) with real-time closed-loop response.",
            tags: ["PID Tuning", "Ziegler-Nichols", "Closed-Loop Feedback", "Disturbance Rejection"]
        }
    ];

    const architectureFeatures = [
        {
            title: "Browser-Native & Fast",
            icon: "bolt",
            desc: "Calculations run locally on client hardware using dedicated Web Workers. No latency, no server round-trips, and zero telemetry."
        },
        {
            title: "Dual Transfer Function Input",
            icon: "formula",
            desc: "Input transfer functions as standard polynomial coefficients or directly as poles and zeros in factored form with live mathematical preview."
        },
        {
            title: "Continuous Branch Tracking",
            icon: "bezier",
            desc: "Advanced velocity-predictive branch matching prevents numerical root-swapping and trajectory jumps, rendering clean, continuous locus curves."
        },
        {
            title: "Transient Specification Grids",
            icon: "grid",
            desc: "Overlay customizable constant damping ratio (ζ), natural frequency (ω), and settling time (σ) lines directly onto root locus plots."
        }
    ];
</script>

<div class="home-page">
    <!-- Hero Section -->
    <header class="hero">
        <div class="hero-badge">
            <span class="badge-dot"></span>
            <span>Interactive Web-Based Engineering Suite</span>
        </div>

        <h1 class="hero-title">
            Control Systems <span class="gradient-text">Toolbox</span>
        </h1>

        <p class="hero-subtitle">
            A high-performance, browser-native suite for classical control engineering, dynamic stability analysis, and feedback system design.
        </p>

        <div class="hero-actions">
            <a href="/root-locus" class="btn btn-primary">
                <span>Launch Root Locus</span>
                <svg viewBox="0 0 20 20" fill="currentColor" class="btn-icon">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
            </a>
            <a href="#tools-section" class="btn btn-secondary">
                <span>Explore All Tools</span>
                <svg viewBox="0 0 20 20" fill="currentColor" class="btn-icon">
                    <path fill-rule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
            </a>
        </div>

        <!-- Metric / Capability Pills -->
        <div class="hero-pills">
            <div class="pill">
                <span class="pill-dot green"></span>
                <span>Evans Root Locus</span>
            </div>
            <div class="pill">
                <span class="pill-dot blue"></span>
                <span>Web Worker Multithreaded</span>
            </div>
            <div class="pill">
                <span class="pill-dot purple"></span>
                <span>Transient Specs (ζ, ω, σ)</span>
            </div>
            <div class="pill">
                <span class="pill-dot amber"></span>
                <span>Plotly S-Plane Engine</span>
            </div>
        </div>
    </header>

    <!-- Transfer Function Example Showcase Card -->
    <section class="demo-card">
        <div class="demo-content">
            <div class="demo-header">
                <span class="demo-tag">LIVE DEMO SYSTEM</span>
                <h3>Open-Loop Transfer Function Representation</h3>
            </div>
            <div class="demo-math">
                <div class="math-block">
                    <span class="math-label">G(s) =</span>
                    <div class="fraction">
                        <span class="numerator">s - 2</span>
                        <span class="fraction-line"></span>
                        <span class="denominator">(s + 1)(s + 2)(s + 3)</span>
                    </div>
                    <span class="math-eq">=</span>
                    <div class="fraction">
                        <span class="numerator">s - 2</span>
                        <span class="fraction-line"></span>
                        <span class="denominator">s³ + 6s² + 11s + 6</span>
                    </div>
                </div>
            </div>
            <p class="demo-desc">
                Supports both <strong>Factored Roots</strong> (e.g. <code>zeros: 2</code>, <code>poles: -1, -2, -3</code>) and <strong>Polynomial Coefficients</strong> (<code>num: 1, -2</code>, <code>den: 1, 6, 11, 6</code>) with seamless bidirectional switching.
            </p>
        </div>
        <div class="demo-action">
            <a href="/root-locus" class="demo-btn">
                Try in Plotter →
            </a>
        </div>
    </section>

    <!-- Tools Grid Section -->
    <section id="tools-section" class="tools-section">
        <div class="section-header">
            <div>
                <h2 class="section-title">Available &amp; Upcoming Tools</h2>
                <p class="section-desc">Interactive tools designed for analysis, synthesis, and verification of dynamic control systems.</p>
            </div>
        </div>

        <div class="tools-grid">
            {#each tools as tool}
                <div class="tool-card" class:active-card={tool.badgeType === "available"}>
                    <div class="card-top">
                        <div class="tool-icon-wrapper" class:icon-available={tool.badgeType === "available"}>
                            {#if tool.icon === "locus"}
                                <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M3 12h18M12 3v18" stroke="#94a3b8" stroke-width="1.5" />
                                    <circle cx="8" cy="12" r="2.5" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" />
                                    <circle cx="16" cy="12" r="2.5" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" />
                                    <path d="M8 9.5c0-4 4-5.5 8-5.5" stroke="#2563eb" stroke-linecap="round" />
                                    <path d="M8 14.5c0 4 4 5.5 8 5.5" stroke="#2563eb" stroke-linecap="round" />
                                </svg>
                            {:else if tool.icon === "nyquist"}
                                <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M3 12h18M12 3v18" stroke="#94a3b8" stroke-width="1.5" />
                                    <ellipse cx="10" cy="12" rx="7" ry="5.5" stroke="#06b6d4" stroke-dasharray="3 2" />
                                    <circle cx="6" cy="12" r="1.5" fill="#dc2626" />
                                </svg>
                            {:else if tool.icon === "bode"}
                                <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M3 5v14h18" stroke="#94a3b8" stroke-width="1.5" />
                                    <path d="M3 7c4 0 6 2 9 6s5 5 9 5" stroke="#8b5cf6" stroke-linecap="round" />
                                    <path d="M3 16c5 0 8-3 11-4s4-1 7-1" stroke="#a78bfa" stroke-dasharray="2 2" stroke-linecap="round" />
                                </svg>
                            {:else if tool.icon === "time"}
                                <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M3 19V5M3 19h18" stroke="#94a3b8" stroke-width="1.5" />
                                    <path d="M3 19c2-2 4-11 7-11 3 0 3 2 5 2s4-1 6-1" stroke="#10b981" stroke-linecap="round" />
                                    <line x1="3" y1="10" x2="21" y2="10" stroke="#cbd5e1" stroke-dasharray="2 2" />
                                </svg>
                            {:else if tool.icon === "polezero"}
                                <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M3 12h18M12 3v18" stroke="#94a3b8" stroke-width="1.5" />
                                    <path d="M7 10l3 4m0-4l-3 4" stroke="#dc2626" stroke-linecap="round" />
                                    <circle cx="16" cy="12" r="2" stroke="#2563eb" />
                                </svg>
                            {:else}
                                <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="7" y="7" width="10" height="10" rx="2" stroke="#f59e0b" />
                                    <path d="M3 12h4m10 0h4" stroke="#94a3b8" />
                                    <path d="M12 3v4m0 10v4" stroke="#94a3b8" />
                                </svg>
                            {/if}
                        </div>

                        <span class="badge {tool.badgeType}">
                            {#if tool.badgeType === "available"}
                                <span class="pulse-dot"></span>
                            {/if}
                            {tool.badge}
                        </span>
                    </div>

                    <h3 class="card-title">{tool.title}</h3>
                    <p class="card-desc">{tool.desc}</p>

                    <div class="card-tags">
                        {#each tool.tags as tag}
                            <span class="tag">{tag}</span>
                        {/each}
                    </div>

                    <div class="card-footer">
                        {#if tool.route}
                            <a href={tool.route} class="card-link">
                                <span>{tool.ctaText}</span>
                                <svg viewBox="0 0 20 20" fill="currentColor" class="link-arrow">
                                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                                </svg>
                            </a>
                        {:else}
                            <span class="card-link disabled">
                                <span>{tool.ctaText}</span>
                            </span>
                        {/if}
                    </div>
                </div>
            {/each}
        </div>
    </section>

    <!-- Architecture & Features Section -->
    <section class="features-section">
        <div class="section-header">
            <h2 class="section-title">Engineered for Accuracy &amp; Performance</h2>
            <p class="section-desc">Built with modern browser technologies for smooth interactive calculations and zero desktop dependencies.</p>
        </div>

        <div class="features-grid">
            {#each architectureFeatures as feat}
                <div class="feature-item">
                    <div class="feature-icon-box">
                        {#if feat.icon === "bolt"}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="feat-icon">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        {:else if feat.icon === "formula"}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="feat-icon">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                        {:else if feat.icon === "bezier"}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="feat-icon">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                            </svg>
                        {:else}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="feat-icon">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                        {/if}
                    </div>
                    <h3 class="feature-title">{feat.title}</h3>
                    <p class="feature-desc">{feat.desc}</p>
                </div>
            {/each}
        </div>
    </section>
</div>

<style>
    .home-page {
        max-width: 1200px;
        margin: 0 auto;
        padding: 40px 24px 80px;
    }

    /* Hero */
    .hero {
        text-align: center;
        padding: 48px 0 32px;
        max-width: 860px;
        margin: 0 auto;
    }

    .hero-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 14px;
        background: #eff6ff;
        border: 1px solid #bfdbfe;
        border-radius: 9999px;
        font-size: 13px;
        font-weight: 600;
        color: #2563eb;
        margin-bottom: 24px;
    }

    .badge-dot {
        width: 8px;
        height: 8px;
        background: #2563eb;
        border-radius: 50%;
        display: inline-block;
    }

    .hero-title {
        font-size: 48px;
        font-weight: 800;
        letter-spacing: -1.2px;
        line-height: 1.15;
        color: #0f172a;
        margin: 0 0 20px;
    }

    .gradient-text {
        background: linear-gradient(135deg, #2563eb 0%, #06b6d4 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    .hero-subtitle {
        font-size: 19px;
        line-height: 1.6;
        color: #475569;
        margin: 0 0 32px;
        font-weight: 400;
    }

    .hero-actions {
        display: flex;
        justify-content: center;
        gap: 16px;
        flex-wrap: wrap;
        margin-bottom: 36px;
    }

    :global(.btn) {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 14px 24px;
        border-radius: 10px;
        font-size: 15px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.18s ease-in-out;
        cursor: pointer;
    }

    :global(.btn-primary) {
        background: #2563eb;
        color: white;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
    }

    :global(.btn-primary:hover) {
        background: #1d4ed8;
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);
    }

    :global(.btn-secondary) {
        background: white;
        color: #334155;
        border: 1px solid #cbd5e1;
    }

    :global(.btn-secondary:hover) {
        background: #f8fafc;
        border-color: #94a3b8;
        color: #0f172a;
        transform: translateY(-1px);
    }

    .btn-icon {
        width: 18px;
        height: 18px;
        transition: transform 0.15s ease;
    }

    .btn:hover .btn-icon {
        transform: translateX(2px);
    }

    .hero-pills {
        display: flex;
        justify-content: center;
        gap: 12px;
        flex-wrap: wrap;
    }

    .pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 600;
        color: #475569;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    .pill-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
    }

    .pill-dot.green { background: #16a34a; }
    .pill-dot.blue { background: #2563eb; }
    .pill-dot.purple { background: #8b5cf6; }
    .pill-dot.amber { background: #f59e0b; }

    /* Demo Showcase Card */
    .demo-card {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 24px 32px;
        margin: 20px 0 54px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.04);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        flex-wrap: wrap;
    }

    .demo-content {
        flex: 1;
        min-width: 280px;
    }

    .demo-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 12px;
        flex-wrap: wrap;
    }

    .demo-tag {
        font-size: 11px;
        font-weight: 700;
        color: #2563eb;
        background: #eff6ff;
        padding: 3px 8px;
        border-radius: 4px;
        letter-spacing: 0.6px;
    }

    .demo-header h3 {
        margin: 0;
        font-size: 17px;
        font-weight: 700;
        color: #0f172a;
    }

    .demo-math {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 14px 20px;
        margin: 12px 0;
        display: inline-block;
        overflow-x: auto;
        max-width: 100%;
    }

    .math-block {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 15px;
        color: #0f172a;
    }

    .fraction {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        vertical-align: middle;
        padding: 0 4px;
    }

    .numerator {
        padding-bottom: 3px;
        font-weight: 600;
        color: #2563eb;
    }

    .fraction-line {
        width: 100%;
        height: 1.5px;
        background: #475569;
    }

    .denominator {
        padding-top: 3px;
        font-weight: 600;
        color: #dc2626;
    }

    .math-label, .math-eq {
        font-weight: 700;
        color: #334155;
    }

    .demo-desc {
        margin: 0;
        font-size: 13.5px;
        color: #64748b;
        line-height: 1.5;
    }

    .demo-desc code {
        background: #f1f5f9;
        color: #1e293b;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 12px;
    }

    :global(.demo-btn) {
        padding: 12px 20px;
        background: #f8fafc;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        color: #1e293b;
        font-weight: 600;
        font-size: 14px;
        text-decoration: none;
        transition: all 0.15s ease;
        white-space: nowrap;
    }

    :global(.demo-btn:hover) {
        background: #2563eb;
        border-color: #2563eb;
        color: white;
    }

    /* Tools Grid */
    .tools-section {
        margin-bottom: 64px;
    }

    .section-header {
        margin-bottom: 28px;
    }

    .section-title {
        font-size: 26px;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 8px;
        letter-spacing: -0.5px;
    }

    .section-desc {
        font-size: 15px;
        color: #64748b;
        margin: 0;
    }

    .tools-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px;
    }

    .tool-card {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 24px;
        display: flex;
        flex-direction: column;
        transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.03);
    }

    .tool-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 16px -2px rgba(0, 0, 0, 0.06);
        border-color: #cbd5e1;
    }

    .tool-card.active-card {
        border-color: #bfdbfe;
        background: linear-gradient(180deg, #ffffff 0%, #fbfdff 100%);
    }

    .tool-card.active-card:hover {
        border-color: #93c5fd;
        box-shadow: 0 10px 20px -2px rgba(37, 99, 235, 0.08);
    }

    .card-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
    }

    .tool-icon-wrapper {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        background: #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s ease;
    }

    .tool-icon-wrapper.icon-available {
        background: #eff6ff;
        border: 1px solid #dbeafe;
    }

    .tool-icon {
        width: 26px;
        height: 26px;
    }

    .badge {
        font-size: 11px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 9999px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .badge.available {
        background: #dcfce7;
        color: #15803d;
        border: 1px solid #bbf7d0;
    }

    .pulse-dot {
        width: 6px;
        height: 6px;
        background: #16a34a;
        border-radius: 50%;
        animation: pulse 1.5s infinite;
    }

    @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.4; transform: scale(1.2); }
    }

    .badge.in-dev {
        background: #fef3c7;
        color: #b45309;
        border: 1px solid #fde68a;
    }

    .badge.planned {
        background: #f1f5f9;
        color: #64748b;
        border: 1px solid #e2e8f0;
    }

    .card-title {
        font-size: 19px;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 10px;
    }

    .card-desc {
        font-size: 14px;
        line-height: 1.55;
        color: #64748b;
        margin: 0 0 18px;
        flex: 1;
    }

    .card-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 20px;
    }

    .tag {
        font-size: 11px;
        font-weight: 500;
        color: #475569;
        background: #f1f5f9;
        padding: 3px 8px;
        border-radius: 4px;
    }

    .card-footer {
        padding-top: 14px;
        border-top: 1px solid #f1f5f9;
    }

    :global(.card-link) {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        font-weight: 600;
        color: #2563eb;
        text-decoration: none;
        transition: gap 0.15s ease, color 0.15s ease;
    }

    :global(.card-link:hover) {
        color: #1d4ed8;
        gap: 9px;
    }

    .card-link.disabled {
        color: #94a3b8;
        cursor: not-allowed;
    }

    .link-arrow {
        width: 16px;
        height: 16px;
    }

    /* Architecture Features Section */
    .features-section {
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 36px 32px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.03);
    }

    .features-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 24px;
        margin-top: 24px;
    }

    .feature-item {
        display: flex;
        flex-direction: column;
    }

    .feature-icon-box {
        width: 44px;
        height: 44px;
        border-radius: 10px;
        background: #eff6ff;
        border: 1px solid #dbeafe;
        color: #2563eb;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 14px;
    }

    .feat-icon {
        width: 22px;
        height: 22px;
    }

    .feature-title {
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 8px;
    }

    .feature-desc {
        font-size: 13.5px;
        line-height: 1.5;
        color: #64748b;
        margin: 0;
    }

    /* Learning Resource Section */
    .learning-section {
        margin-top: 36px;
    }

    .learning-card {
        background: linear-gradient(135deg, #ffffff 0%, #fffbfb 100%);
        border: 1px solid #fee2e2;
        border-radius: 16px;
        padding: 28px 32px;
        display: flex;
        align-items: center;
        gap: 24px;
        box-shadow: 0 4px 6px -1px rgba(220, 38, 38, 0.05);
        flex-wrap: wrap;
    }

    .learning-icon-box {
        width: 52px;
        height: 52px;
        border-radius: 14px;
        background: #fee2e2;
        color: #dc2626;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .learning-yt-icon {
        width: 28px;
        height: 28px;
    }

    .learning-info {
        flex: 1;
        min-width: 280px;
    }

    .learning-badge {
        font-size: 11px;
        font-weight: 700;
        color: #dc2626;
        letter-spacing: 0.6px;
        display: inline-block;
        margin-bottom: 4px;
    }

    .learning-title {
        font-size: 19px;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 6px;
    }

    .learning-desc {
        font-size: 14px;
        color: #64748b;
        margin: 0;
        line-height: 1.5;
    }

    .learning-action {
        flex-shrink: 0;
    }

    .learning-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 12px 20px;
        background: #dc2626;
        color: white;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.15s ease;
        box-shadow: 0 2px 6px rgba(220, 38, 38, 0.25);
    }

    .learning-btn:hover {
        background: #b91c1c;
        transform: translateY(-1px);
        box-shadow: 0 4px 10px rgba(220, 38, 38, 0.35);
    }

    .learning-ext-icon {
        width: 15px;
        height: 15px;
    }

    @media (max-width: 1024px) {
        .tools-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .features-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 640px) {
        .home-page {
            padding: 24px 16px 60px;
        }

        .hero {
            padding: 24px 0;
        }

        .hero-title {
            font-size: 34px;
        }

        .hero-subtitle {
            font-size: 16px;
        }

        .tools-grid {
            grid-template-columns: 1fr;
        }

        .features-grid {
            grid-template-columns: 1fr;
        }

        .demo-card {
            padding: 20px;
        }
    }
</style>
