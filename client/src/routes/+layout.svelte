<script>
    let { children } = $props();
</script>

<div class="app-layout">
    <!-- Global Sticky Navbar -->
    <header class="app-navbar">
        <div class="navbar-container">
            <a href="/" class="brand">
                <div class="brand-logo">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="brand-icon">
                        <path d="M4 12h16M12 4v16" stroke="#93c5fd" stroke-width="1.5" />
                        <circle cx="8" cy="12" r="2.5" fill="#3b82f6" />
                        <path d="M15 9l2 3-2 3" stroke="#ef4444" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </div>
                <div class="brand-text">
                    <span class="brand-title">Control Systems <span class="brand-accent">Toolbox</span></span>
                    <span class="brand-version">v1.0 • Web Suite</span>
                </div>
            </a>

            <nav class="nav-links">
                <a href="/" class="nav-link">
                    <span>Home</span>
                </a>
                <a href="/root-locus" class="nav-link nav-highlight">
                    <span>Root Locus</span>
                    <span class="nav-badge-live">Live</span>
                </a>
                <span class="nav-link nav-disabled" title="Coming in future release">
                    <span>Nyquist</span>
                    <span class="nav-badge-soon">Soon</span>
                </span>
                <span class="nav-link nav-disabled" title="Coming in future release">
                    <span>Bode</span>
                    <span class="nav-badge-soon">Soon</span>
                </span>
                <a
                    href="https://www.youtube.com/playlist?list=PLUMWjy5jgHK3-ca6GP6PL0AgcNGHqn33f"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="nav-link nav-yt"
                    title="Control Systems Lectures (Video Series)"
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" class="nav-yt-icon">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    <span>Lectures</span>
                </a>
            </nav>
        </div>
    </header>

    <!-- Main Content -->
    <main class="app-main">
        {@render children()}
    </main>

    <!-- Global Footer -->
    <footer class="app-footer">
        <div class="footer-container">
            <div class="footer-left">
                <div class="footer-brand">
                    <span class="footer-title">Control Systems Toolbox</span>
                    <span class="footer-tagline">Open-source client-side dynamic systems &amp; feedback analysis suite.</span>
                </div>
                <p class="footer-copy">
                    Compute Evans root locus, stability boundaries, and transient metrics directly in your browser with non-blocking Web Workers.
                </p>
            </div>
            <div class="footer-right">
                <div class="footer-meta">
                    <a
                        href="https://www.youtube.com/playlist?list=PLUMWjy5jgHK3-ca6GP6PL0AgcNGHqn33f"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="footer-resource-tag"
                        title="Control Systems Lectures by Brian Douglas"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" class="footer-yt-icon">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                        <span>Video Lectures</span>
                    </a>
                    <span class="tech-badge">SvelteKit</span>
                    <span class="tech-badge">Svelte 5</span>
                    <span class="tech-badge">Plotly.js</span>
                    <span class="tech-badge">Web Workers</span>
                </div>
            </div>
        </div>
    </footer>
</div>

<style>
    :global(body) {
        margin: 0;
        padding: 0;
        background: #f8fafc;
        color: #0f172a;
        font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
    }

    :global(*), :global(*::before), :global(*::after) {
        box-sizing: border-box;
    }

    .app-layout {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
    }

    /* Navbar */
    .app-navbar {
        position: sticky;
        top: 0;
        z-index: 100;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        background: rgba(255, 255, 255, 0.92);
        border-bottom: 1px solid #e2e8f0;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
    }

    .navbar-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        height: 64px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
    }

    .brand {
        display: flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        color: inherit;
        transition: opacity 0.15s ease;
    }

    .brand:hover {
        opacity: 0.9;
    }

    .brand-logo {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
        border: 1px solid #bfdbfe;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 4px rgba(37, 99, 235, 0.1);
    }

    .brand-icon {
        width: 22px;
        height: 22px;
    }

    .brand-text {
        display: flex;
        flex-direction: column;
    }

    .brand-title {
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
        letter-spacing: -0.3px;
        line-height: 1.2;
    }

    .brand-accent {
        color: #2563eb;
    }

    .brand-version {
        font-size: 11px;
        color: #64748b;
        font-weight: 500;
    }

    .nav-links {
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .nav-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        color: #475569;
        text-decoration: none;
        transition: all 0.15s ease;
    }

    .nav-link:hover {
        background: #f1f5f9;
        color: #0f172a;
    }

    .nav-highlight {
        color: #2563eb;
    }

    .nav-highlight:hover {
        background: #eff6ff;
        color: #1d4ed8;
    }

    .nav-disabled {
        opacity: 0.55;
        cursor: not-allowed;
    }

    .nav-disabled:hover {
        background: transparent;
        color: #475569;
    }

    .nav-yt {
        color: #dc2626;
        gap: 6px;
    }

    .nav-yt:hover {
        background: #fef2f2;
        color: #b91c1c;
    }

    .nav-yt-icon {
        width: 16px;
        height: 16px;
        fill: #dc2626;
    }

    .nav-badge-live {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        padding: 2px 6px;
        border-radius: 4px;
        background: #dcfce7;
        color: #15803d;
        border: 1px solid #bbf7d0;
        letter-spacing: 0.4px;
    }

    .nav-badge-soon {
        font-size: 10px;
        font-weight: 600;
        padding: 1px 5px;
        border-radius: 4px;
        background: #f1f5f9;
        color: #64748b;
        border: 1px solid #e2e8f0;
    }

    /* Main Content */
    .app-main {
        flex: 1;
    }

    /* Footer */
    .app-footer {
        background: white;
        border-top: 1px solid #e2e8f0;
        padding: 36px 0;
        margin-top: auto;
    }

    .footer-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 24px;
        flex-wrap: wrap;
    }

    .footer-left {
        max-width: 600px;
    }

    .footer-brand {
        display: flex;
        align-items: baseline;
        gap: 10px;
        margin-bottom: 6px;
        flex-wrap: wrap;
    }

    .footer-title {
        font-size: 15px;
        font-weight: 700;
        color: #0f172a;
    }

    .footer-tagline {
        font-size: 13px;
        color: #64748b;
    }

    .footer-copy {
        font-size: 13px;
        color: #94a3b8;
        margin: 0;
        line-height: 1.5;
    }

    .footer-right {
        display: flex;
        align-items: center;
    }

    .footer-meta {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
    }

    .footer-resource-tag {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        font-weight: 600;
        color: #dc2626;
        background: #fef2f2;
        border: 1px solid #fecaca;
        padding: 4px 9px;
        border-radius: 6px;
        text-decoration: none;
        transition: all 0.15s ease;
    }

    .footer-resource-tag:hover {
        background: #fee2e2;
        color: #b91c1c;
        border-color: #fca5a5;
    }

    .footer-yt-icon {
        width: 13px;
        height: 13px;
        fill: #dc2626;
    }

    .tech-badge {
        font-size: 11px;
        font-weight: 600;
        color: #475569;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        padding: 4px 9px;
        border-radius: 6px;
    }

    @media (max-width: 768px) {
        .navbar-container {
            padding: 0 16px;
        }

        .nav-links {
            display: none;
        }

        .footer-container {
            flex-direction: column;
            align-items: flex-start;
        }
    }
</style>
