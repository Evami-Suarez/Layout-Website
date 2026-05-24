/* =========================================================
   LAYOUT HUB — App Controller
   ========================================================= */

(function () {
  'use strict';

  /* ── State ──────────────────────────────────────────── */
  let activeCategory = 'all';
  let activeGlobalStack = 'html-tailwind';
  let activeDrawerStack = 'html-tailwind';
  let activeViewport = 'desktop';
  let currentLayoutData = null;
  let toastTimer = null;
  let searchQuery = '';

  /* ── DOM refs ───────────────────────────────────────── */
  const cardsGrid           = document.getElementById('cards-grid');
  const emptyState          = document.getElementById('empty-state');
  const layoutCount         = document.getElementById('layout-count');
  const contentTitle        = document.getElementById('content-title');
  const contentDescription  = document.getElementById('content-description');
  const globalSearch        = document.getElementById('global-search');

  // Drawer elements
  const drawerBackdrop      = document.getElementById('drawer-backdrop');
  const drawerCloseBtn      = document.getElementById('drawer-close-btn');
  const drawerTitle         = document.getElementById('drawer-title');
  const drawerSubtitle      = document.getElementById('drawer-subtitle');
  const drawerDescription   = document.getElementById('drawer-description');
  const drawerTagsContainer = document.getElementById('drawer-tags-container');
  const previewIframe       = document.getElementById('preview-iframe');
  const previewViewport     = document.getElementById('preview-viewport-wrapper');
  const codeDisplay         = document.getElementById('code-display-block');
  const codeFileName        = document.getElementById('code-file-name');
  const copyCodeBtn         = document.getElementById('copy-code-btn');

  // Toast
  const toastEl             = document.getElementById('toast-notification');
  const toastMessage        = document.getElementById('toast-message');

  /* ── Category metadata ──────────────────────────────── */
  const categoryMeta = {
    all:        { title: 'All Layouts',       desc: 'Browse and copy ready-to-use UI layouts for your preferred tech stack.' },
    navigation: { title: 'Navigation',        desc: 'Sticky headers, navbars, and responsive menu systems.' },
    hero:       { title: 'Hero Sections',     desc: 'Landing page heroes, split screens, and full-width banners.' },
    grids:      { title: 'Grids & Cards',     desc: 'Bento boxes, card grids, feature galleries, and masonry patterns.' },
    dashboards: { title: 'Dashboards',        desc: 'Admin shells, sidebar layouts, and data-rich dashboard panels.' },
    footers:    { title: 'Footers',           desc: 'Multi-column site footers with newsletter forms and social links.' },
  };

  /* ── Stack → file name mapping ──────────────────────── */
  const stackFileName = {
    'html-tailwind':  'layout.html',
    'react-tailwind': 'Layout.jsx',
    'bootstrap':      'layout.html',
    'react-mui':      'Layout.jsx',
    'react-shadcn':   'Layout.jsx',
  };

  /* ── Mockup Graphic HTML per type ───────────────────── */
  function getMockupHTML(type) {
    switch (type) {
      case 'header':
        return `
          <div class="layout-mockup-graphic mockup-header-layout">
            <div class="mockup-navbar">
              <div class="mockup-logo"></div>
              <div class="mockup-navlinks">
                <div class="mockup-link"></div>
                <div class="mockup-link"></div>
                <div class="mockup-link"></div>
                <div class="mockup-link" style="width:20px; background: #6366f1; border-radius:8px;"></div>
              </div>
            </div>
            <div class="mockup-hero-body">
              <div class="mockup-title"></div>
              <div class="mockup-desc"></div>
              <div class="mockup-desc" style="width:20%;"></div>
            </div>
            <div class="mockup-hero-body" style="height:30px; background: rgba(255,255,255,0.01);">
              <div class="mockup-title" style="width:80%;"></div>
              <div class="mockup-desc" style="width:60%;"></div>
            </div>
          </div>`;

      case 'hero':
        return `
          <div class="layout-mockup-graphic" style="display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:8px;">
            <div style="display:flex; flex-direction:column; gap:6px; padding:4px;">
              <div style="height:4px; width:40%; background:#6366f1; border-radius:4px;"></div>
              <div style="height:6px; width:90%; background:rgba(255,255,255,0.25); border-radius:2px;"></div>
              <div style="height:6px; width:70%; background:rgba(255,255,255,0.25); border-radius:2px;"></div>
              <div style="height:4px; width:85%; background:rgba(255,255,255,0.1); border-radius:2px;"></div>
              <div style="height:4px; width:60%; background:rgba(255,255,255,0.1); border-radius:2px;"></div>
              <div style="display:flex; gap:4px; margin-top:4px;">
                <div style="height:10px; width:28px; background:#6366f1; border-radius:4px;"></div>
                <div style="height:10px; width:28px; background:rgba(255,255,255,0.08); border-radius:4px; border:1px solid rgba(255,255,255,0.1);"></div>
              </div>
            </div>
            <div style="background:rgba(13,148,136,0.2); border-radius:6px; border:1px solid rgba(255,255,255,0.06); display:flex; align-items:center; justify-content:center;">
              <div style="width:60%; height:60%; background:rgba(0,0,0,0.3); border-radius:4px; border:1px solid rgba(255,255,255,0.08);"></div>
            </div>
          </div>`;

      case 'bento':
        return `
          <div class="layout-mockup-graphic mockup-bento-layout">
            <div class="mockup-bento-box b1" style="background:rgba(13,148,136,0.25); border:1px solid rgba(13,148,136,0.5);"></div>
            <div class="mockup-bento-box b2"></div>
            <div class="mockup-bento-box"></div>
            <div class="mockup-bento-box b5"></div>
            <div class="mockup-bento-box"></div>
          </div>`;

      case 'sidebar':
        return `
          <div class="layout-mockup-graphic mockup-sidebar-layout">
            <div class="mockup-side-bar">
              <div class="mockup-side-item" style="background:#6366f1; border-radius:2px;"></div>
              <div class="mockup-side-item"></div>
              <div class="mockup-side-item"></div>
              <div class="mockup-side-item"></div>
            </div>
            <div class="mockup-side-content">
              <div class="mockup-dashboard-header"></div>
              <div class="mockup-dashboard-cards">
                <div class="mockup-dashboard-card"></div>
                <div class="mockup-dashboard-card"></div>
                <div class="mockup-dashboard-card"></div>
                <div class="mockup-dashboard-card"></div>
              </div>
              <div class="mockup-dashboard-table"></div>
            </div>
          </div>`;

      case 'footer':
        return `
          <div class="layout-mockup-graphic mockup-footers-layout">
            <div style="flex:1; display:flex; gap:6px; padding:4px;">
              <div style="width:28%; display:flex; flex-direction:column; gap:4px; padding-top:4px;">
                <div style="height:5px; width:12px; background:#6366f1; border-radius:2px;"></div>
                <div style="height:2px; width:80%; background:rgba(255,255,255,0.08);"></div>
                <div style="height:2px; width:65%; background:rgba(255,255,255,0.08);"></div>
                <div style="height:2px; width:70%; background:rgba(255,255,255,0.08);"></div>
              </div>
              <div style="flex:1; display:grid; grid-template-columns:1fr 1fr; gap:4px; padding-top:4px;">
                <div style="display:flex; flex-direction:column; gap:3px;">
                  <div style="height:3px; width:70%; background:rgba(255,255,255,0.2);"></div>
                  <div style="height:2px; width:60%; background:rgba(255,255,255,0.08);"></div>
                  <div style="height:2px; width:55%; background:rgba(255,255,255,0.08);"></div>
                  <div style="height:2px; width:65%; background:rgba(255,255,255,0.08);"></div>
                </div>
                <div style="display:flex; flex-direction:column; gap:3px;">
                  <div style="height:3px; width:70%; background:rgba(255,255,255,0.2);"></div>
                  <div style="height:2px; width:60%; background:rgba(255,255,255,0.08);"></div>
                  <div style="height:2px; width:65%; background:rgba(255,255,255,0.08);"></div>
                </div>
              </div>
            </div>
            <div class="mockup-footers-content">
              <div class="mockup-footers-cols">
                <div class="mockup-footers-col"><div class="mockup-footers-line"></div><div class="mockup-footers-line"></div></div>
                <div class="mockup-footers-col"><div class="mockup-footers-line"></div></div>
              </div>
            </div>
          </div>`;

      default:
        return `<div class="layout-mockup-graphic" style="display:flex; align-items:center; justify-content:center;"><i class="fa-solid fa-layer-group" style="font-size:2rem; color: var(--text-muted);"></i></div>`;
    }
  }

  /* ── Build Preview HTML (wrapped in Tailwind CDN) ────── */
  function buildPreviewHTML(code, stack, layout = currentLayoutData) {
    const isReact = stack.startsWith('react');
    const isTailwind = stack === 'html-tailwind' || stack === 'react-tailwind' || stack === 'react-shadcn';
    const isBootstrap = stack === 'bootstrap';

    let headLinks = '';
    if (isTailwind) {
      headLinks = `<script src="https://cdn.tailwindcss.com"><\/script>`;
    }
    if (isBootstrap) {
      headLinks = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css">`;
    }

    let bodyContent = code;

    // For React components, we need to show a simplified HTML approximation
    if (isReact) {
      // Strip JSX and show a rendered approximation using cleaned HTML
      bodyContent = buildReactPreviewFallback(code, stack, layout);
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${headLinks}
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: transparent; color: #f8fafc; font-family: system-ui, sans-serif; }
    ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
    @media (max-width: 768px) {
      .rf-header { flex-direction: column; gap: 1rem; padding: 1rem !important; text-align: center; }
      .rf-hide-m { display: none !important; }
      .rf-hero { grid-template-columns: 1fr !important; padding: 2rem 1.5rem !important; gap: 2rem !important; }
      .rf-bento { grid-template-columns: 1fr !important; auto-rows: auto !important; }
      .rf-bento > div { grid-column: span 1 !important; grid-row: span 1 !important; }
      .rf-sidebar-layout { flex-direction: column !important; }
      .rf-sidebar { width: 100% !important; border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.05) !important; flex-direction: row !important; }
      .rf-stats-grid { grid-template-columns: 1fr !important; padding: 1rem !important; }
      .rf-footer-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
      .rf-footer-wrap { padding: 2rem 1.5rem !important; }
    }
  </style>
</head>
<body>
  ${bodyContent}
  ${isBootstrap ? `<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"><\/script>` : ''}
</body>
</html>`;
  }

  /* ── React fallback preview for JSX stacks ───────────── */
  function buildReactPreviewFallback(code, stack, layout = currentLayoutData) {
    // Generate a clean visual approximation based on layout type
    if (!layout) return '<div style="padding:20px; color: #94a3b8;">Preview not available for React components. Copy the code and use it in your React project.</div>';

    const type = layout.mockupType;

    const placeholders = {
      header: `<header class="rf-header" style="position:sticky;top:0;z-index:50;width:100%;background:rgba(15,23,42,0.85);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,0.06);padding:1rem 2rem;display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <div style="width:32px;height:32px;background:#6366f1;border-radius:8px;display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;font-size:1rem;">L</div>
          <span style="color:white;font-weight:600;font-size:1.1rem;">LayoutFlow</span>
        </div>
        <nav class="rf-hide-m" style="display:flex;gap:1.5rem;">
          <a style="color:#818cf8;font-weight:600;font-size:0.9rem;text-decoration:none;">Home</a>
          <a style="color:#94a3b8;font-size:0.9rem;text-decoration:none;">Features</a>
          <a style="color:#94a3b8;font-size:0.9rem;text-decoration:none;">Pricing</a>
          <a style="color:#94a3b8;font-size:0.9rem;text-decoration:none;">Docs</a>
        </nav>
        <div style="display:flex;gap:1rem;align-items:center;">
          <div class="rf-hide-m" style="position:relative;">
            <input placeholder="Search..." style="background:#1e293b;border:1px solid rgba(255,255,255,0.08);color:white;border-radius:20px;padding:0.4rem 0.8rem 0.4rem 2rem;font-size:0.8rem;outline:none;width:160px;" />
          </div>
          <button style="background:#6366f1;color:white;font-size:0.8rem;font-weight:600;padding:0.5rem 1.25rem;border-radius:20px;border:none;cursor:pointer;">Get Started</button>
        </div>
      </header>
      <div style="padding:4rem 2rem;text-align:center;background:radial-gradient(ellipse at 50% 0%,rgba(13,148,136,0.15),transparent 70%);">
        <h1 style="font-size:2.5rem;font-weight:800;color:white;margin-bottom:1rem;">Beautiful sticky navbar</h1>
        <p style="color:#94a3b8;font-size:1.1rem;">Scroll to see it stick to the top of the viewport.</p>
      </div>`,

      hero: `<section class="rf-hero" style="min-height:100vh;background:#020617;display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center;padding:4rem 3rem;">
        <div style="display:flex;flex-direction:column;gap:1.5rem;">
          <span style="display:inline-block;background:rgba(13,148,136,0.1);color:#2dd4bf;border:1px solid rgba(13,148,136,0.2);padding:0.3rem 0.8rem;border-radius:20px;font-size:0.75rem;font-weight:600;width:fit-content;">⚡ Version 2.0 Launching</span>
          <h1 style="font-size:3.5rem;font-weight:800;color:white;line-height:1.1;">Build beautiful sites <span style="color:#2dd4bf;">10x faster</span></h1>
          <p style="color:#94a3b8;font-size:1.1rem;line-height:1.6;">Stop starting from absolute scratch. Browse through dozens of responsive design layouts, copy snippets instantly, and glue them into your production environment.</p>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;">
            <button style="background:#6366f1;color:white;font-weight:600;padding:0.75rem 1.5rem;border-radius:8px;border:none;cursor:pointer;font-size:0.95rem;box-shadow:0 4px 14px rgba(99,102,241,0.35);">Browse Library</button>
            <button style="background:rgba(255,255,255,0.05);color:#cbd5e1;border:1px solid rgba(255,255,255,0.08);font-weight:600;padding:0.75rem 1.5rem;border-radius:8px;cursor:pointer;font-size:0.95rem;">Read documentation</button>
          </div>
          <div style="border-top:1px solid rgba(255,255,255,0.05);padding-top:1.5rem;display:flex;gap:3rem;">
            <div><p style="font-size:1.75rem;font-weight:700;color:white;margin:0;">45k+</p><p style="font-size:0.75rem;color:#64748b;margin:0;">Active Developers</p></div>
            <div><p style="font-size:1.75rem;font-weight:700;color:white;margin:0;">99.8%</p><p style="font-size:0.75rem;color:#64748b;margin:0;">Satisfaction Rate</p></div>
          </div>
        </div>
        <div style="background:#18181b;border-radius:16px;border:1px solid rgba(255,255,255,0.05);aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;">
          <div style="background:#09090b;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:1.5rem;width:75%;box-shadow:0 20px 50px rgba(0,0,0,0.5);">
            <div style="display:flex;gap:0.5rem;margin-bottom:0.75rem;"><div style="width:10px;height:10px;border-radius:50%;background:#ef4444;"></div><div style="width:10px;height:10px;border-radius:50%;background:#eab308;"></div><div style="width:10px;height:10px;border-radius:50%;background:#22c55e;"></div></div>
            <div style="height:12px;background:rgba(255,255,255,0.04);border-radius:4px;margin-bottom:0.75rem;"></div>
            <div style="display:grid;grid-template-columns:1fr 2fr;gap:0.5rem;"><div style="height:50px;background:rgba(255,255,255,0.03);border-radius:4px;"></div><div style="height:50px;background:rgba(255,255,255,0.03);border-radius:4px;"></div></div>
          </div>
        </div>
      </section>`,

      bento: `<div style="background:#09090b;padding:3rem 2rem;">
        <div class="rf-bento" style="max-width:900px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;auto-rows:180px;">
          <div style="grid-column:span 2;grid-row:span 2;background:#18181b;border-radius:16px;padding:2rem;display:flex;flex-direction:column;justify-content:space-between;border:1px solid rgba(13,148,136,0.3);">
            <div>
              <span style="background:rgba(255,255,255,0.15);color:white;font-size:0.7rem;font-weight:700;padding:0.3rem 0.6rem;border-radius:20px;">Integrations</span>
              <h3 style="color:white;font-weight:700;font-size:1.3rem;margin-top:1rem;line-height:1.3;">Connect anything, sync everywhere</h3>
              <p style="color:rgba(255,255,255,0.7);font-size:0.8rem;margin-top:0.5rem;">Connect your designs directly to active development API pipes.</p>
            </div>
            <div style="background:rgba(0,0,0,0.2);border-radius:8px;padding:0.75rem;font-family:monospace;font-size:0.75rem;color:rgba(255,255,255,0.9);">npm install @layoutflow/core</div>
          </div>
          <div style="background:#0b1329;border:1px solid rgba(255,255,255,0.05);border-radius:16px;padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="width:32px;height:32px;background:rgba(16,185,129,0.1);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1rem;">⚡</div>
            <div><h4 style="color:white;font-weight:600;font-size:0.9rem;margin:0;">Ultra Fast</h4><p style="color:#64748b;font-size:0.75rem;margin-top:0.25rem;">Lightweight bundles loading in 20ms.</p></div>
          </div>
          <div style="background:#0b1329;border:1px solid rgba(255,255,255,0.05);border-radius:16px;padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="width:32px;height:32px;background:rgba(99,102,241,0.1);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1rem;">🔒</div>
            <div><h4 style="color:white;font-weight:600;font-size:0.9rem;margin:0;">Fully Secure</h4><p style="color:#64748b;font-size:0.75rem;margin-top:0.25rem;">Client side sandboxing for clean outputs.</p></div>
          </div>
          <div style="grid-column:span 2;background:#0b1329;border:1px solid rgba(255,255,255,0.05);border-radius:16px;padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#64748b;font-size:0.75rem;">Layout Metrics</span><span style="color:#10b981;background:rgba(16,185,129,0.08);font-size:0.7rem;font-weight:700;padding:0.15rem 0.5rem;border-radius:10px;">+22% gain</span></div>
            <div><h4 style="color:white;font-weight:600;font-size:1rem;margin:0;">Performance Lift</h4><p style="color:#64748b;font-size:0.8rem;margin-top:0.25rem;">Smarter DOM updates leading to rendering efficiency boosts.</p></div>
          </div>
        </div>
      </div>`,

      sidebar: `<div class="rf-sidebar-layout" style="display:flex;min-height:100vh;background:#020617;">
        <aside class="rf-sidebar" style="width:220px;border-right:1px solid rgba(255,255,255,0.05);background:#09090b;display:flex;flex-direction:column;justify-content:space-between;padding:0;">
          <div>
            <div style="padding:1.25rem 1rem;border-bottom:1px solid rgba(255,255,255,0.05);display:flex;align-items:center;gap:0.5rem;">
              <div style="width:24px;height:24px;background:#6366f1;border-radius:6px;display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;font-size:0.8rem;">D</div>
              <span style="color:white;font-weight:600;font-size:0.9rem;">DashFlow</span>
            </div>
            <nav style="padding:0.75rem;">
              <div style="padding:0.6rem 0.75rem;border-radius:8px;background:rgba(99,102,241,0.1);color:#818cf8;font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.6rem;margin-bottom:0.3rem;">📊 Overview</div>
              <div style="padding:0.6rem 0.75rem;border-radius:8px;color:#64748b;font-size:0.8rem;display:flex;align-items:center;gap:0.6rem;margin-bottom:0.3rem;">📈 Analytics</div>
              <div style="padding:0.6rem 0.75rem;border-radius:8px;color:#64748b;font-size:0.8rem;display:flex;align-items:center;gap:0.6rem;">⚙️ Settings</div>
            </nav>
          </div>
          <div style="padding:1rem;border-top:1px solid rgba(255,255,255,0.05);display:flex;align-items:center;gap:0.6rem;">
            <div style="width:28px;height:28px;border-radius:50%;background:rgba(99,102,241,0.15);color:#818cf8;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:bold;">U</div>
            <div>
              <p style="color:white;font-size:0.75rem;font-weight:600;margin:0;">Alex Miller</p>
              <p style="color:#64748b;font-size:0.65rem;margin:0;">alex@dashflow.io</p>
            </div>
          </div>
        </aside>
        <div style="flex:1;display:flex;flex-direction:column;">
          <header style="height:60px;border-bottom:1px solid rgba(255,255,255,0.05);background:rgba(255,255,255,0.01);padding:0 2rem;display:flex;align-items:center;justify-content:space-between;">
            <span style="color:white;font-weight:600;font-size:1rem;">System Status</span>
            <div style="display:flex;align-items:center;gap:0.5rem;"><div style="width:8px;height:8px;border-radius:50%;background:#10b981;"></div><span style="color:#64748b;font-size:0.75rem;">All systems operational</span></div>
          </header>
          <main class="rf-stats-grid" style="flex:1;padding:2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-content:start;">
            <div style="background:#0b1329;border:1px solid rgba(255,255,255,0.05);border-radius:12px;padding:1.25rem;"><p style="color:#64748b;font-size:0.75rem;margin:0 0 0.5rem;">Monthly Revenue</p><p style="color:white;font-size:1.75rem;font-weight:700;margin:0;">$48,259</p></div>
            <div style="background:#0b1329;border:1px solid rgba(255,255,255,0.05);border-radius:12px;padding:1.25rem;"><p style="color:#64748b;font-size:0.75rem;margin:0 0 0.5rem;">New Developers</p><p style="color:white;font-size:1.75rem;font-weight:700;margin:0;">+1,849</p></div>
            <div style="background:#0b1329;border:1px solid rgba(255,255,255,0.05);border-radius:12px;padding:1.25rem;"><p style="color:#64748b;font-size:0.75rem;margin:0 0 0.5rem;">Active Clusters</p><p style="color:white;font-size:1.75rem;font-weight:700;margin:0;">42 / 42</p></div>
          </main>
        </div>
      </div>`,

      footer: `<div style="min-height:100vh;background:#020617;display:flex;flex-direction:column;justify-content:flex-end;">
        <footer class="rf-footer-wrap" style="width:100%;background:#020617;border-top:1px solid rgba(255,255,255,0.05);padding:4rem 3rem 2rem;">
          <div style="max-width:1000px;margin:0 auto;">
            <div class="rf-footer-grid" style="display:grid;grid-template-columns:2fr 1fr 1fr 2fr;gap:3rem;margin-bottom:3rem;">
              <div>
                <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem;">
                  <div style="width:28px;height:28px;background:#6366f1;border-radius:6px;display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;font-size:0.85rem;">L</div>
                  <span style="color:white;font-weight:600;">LayoutFlow</span>
                </div>
                <p style="color:#64748b;font-size:0.8rem;line-height:1.7;margin-bottom:1rem;">Providing modern layout blocks and UI styling assets to expedite front-end developer timelines.</p>
              </div>
              <div>
                <h5 style="color:white;font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem;">Product</h5>
                <div style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.8rem;color:#64748b;">
                  <a style="color:#64748b;text-decoration:none;">Components</a>
                  <a style="color:#64748b;text-decoration:none;">Templates</a>
                  <a style="color:#64748b;text-decoration:none;">Pricing</a>
                </div>
              </div>
              <div>
                <h5 style="color:white;font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem;">Resources</h5>
                <div style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.8rem;color:#64748b;">
                  <a style="color:#64748b;text-decoration:none;">Documentation</a>
                  <a style="color:#64748b;text-decoration:none;">Changelog</a>
                  <a style="color:#64748b;text-decoration:none;">Community</a>
                </div>
              </div>
              <div>
                <h5 style="color:white;font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.75rem;">Subscribe to newsletter</h5>
                <p style="color:#64748b;font-size:0.75rem;margin-bottom:0.75rem;">The latest components, releases, and guides, straight to your inbox.</p>
                <div style="display:flex;gap:0.5rem;">
                  <input placeholder="you@email.com" style="flex:1;background:#0b1329;border:1px solid rgba(255,255,255,0.05);color:white;border-radius:6px;padding:0.5rem 0.75rem;font-size:0.75rem;outline:none;" />
                  <button style="background:#6366f1;color:white;font-size:0.75rem;font-weight:600;padding:0.5rem 0.75rem;border-radius:6px;border:none;cursor:pointer;white-space:nowrap;">Subscribe</button>
                </div>
              </div>
            </div>
            <div class="rf-header" style="border-top:1px solid rgba(255,255,255,0.04);padding-top:1.5rem;display:flex;justify-content:space-between;align-items:center;">
              <p style="color:#374151;font-size:0.75rem;margin:0;">© 2026 LayoutFlow Inc. All rights reserved.</p>
              <div style="display:flex;gap:1.5rem;font-size:0.75rem;color:#374151;">
                <a style="color:#374151;text-decoration:none;">Privacy Policy</a>
                <a style="color:#374151;text-decoration:none;">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </div>`,
    };

    return placeholders[type] || `<div style="padding:2rem; color: #94a3b8; text-align:center; font-size: 0.9rem;">Copy the code snippet to use this layout in your React project.</div>`;
  }

  /* ── Render Cards ───────────────────────────────────── */
  function renderCards() {
    const filtered = window.LAYOUTS_DATA.filter(layout => {
      const matchCat = activeCategory === 'all' || layout.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = !q ||
        layout.title.toLowerCase().includes(q) ||
        layout.description.toLowerCase().includes(q) ||
        layout.tags.some(t => t.toLowerCase().includes(q)) ||
        layout.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    cardsGrid.innerHTML = '';

    // Update heading
    const meta = categoryMeta[activeCategory] || categoryMeta.all;
    contentTitle.textContent = meta.title;
    contentDescription.textContent = meta.desc;
    layoutCount.textContent = `${filtered.length} layout${filtered.length !== 1 ? 's' : ''}`;

    if (filtered.length === 0) {
      emptyState.style.display = 'flex';
      return;
    }

    emptyState.style.display = 'none';

    filtered.forEach(layout => {
      const card = document.createElement('div');
      card.className = 'layout-card';
      card.setAttribute('data-id', layout.id);

      card.innerHTML = `
        <div class="card-preview-area" style="padding:0; background: var(--bg-tertiary);">
          <div class="card-preview-iframe-wrapper" style="width: 100%; height: 100%; position: relative; overflow: hidden; pointer-events: none; display: flex; justify-content: center;">
            <iframe class="mini-preview-iframe" style="width: 1200px; height: 720px; border: none; transform: scale(0.25); transform-origin: center center; pointer-events: none; background-color: transparent; position: absolute; top: 50%; left: 50%; margin-top: -360px; margin-left: -600px;" sandbox="allow-scripts allow-same-origin"></iframe>
          </div>
        </div>
        <div class="card-content-area">
          <div class="card-tag-row">
            <span class="card-category-badge">${layout.category}</span>
            ${layout.tags.slice(0, 2).map(t => `<span class="card-tech-badge">${t}</span>`).join('')}
          </div>
          <h3 class="card-title">${layout.title}</h3>
          <p class="card-desc">${layout.description}</p>
        </div>
        <div class="card-actions-row">
          <button class="btn btn-secondary" data-action="preview" data-id="${layout.id}" id="preview-btn-${layout.id}">
            <i class="fa-regular fa-eye"></i>
            Preview & Code
          </button>
          <button class="btn btn-primary" data-action="quickcopy" data-id="${layout.id}" id="copy-btn-${layout.id}">
            <i class="fa-regular fa-copy"></i>
            Copy Layout
          </button>
        </div>`;

      cardsGrid.appendChild(card);

      const iframe = card.querySelector('.mini-preview-iframe');
      const code = layout.code[activeGlobalStack] || Object.values(layout.code)[0];
      const html = buildPreviewHTML(code, activeGlobalStack, layout);
      iframe.srcdoc = html;
    });
  }

  /* ── Quick Copy from card button ────────────────────── */
  function quickCopyLayout(layoutId) {
    const layout = window.LAYOUTS_DATA.find(l => l.id === layoutId);
    if (!layout) return;
    const code = layout.code[activeGlobalStack] || Object.values(layout.code)[0];
    copyToClipboard(code, 'Layout code copied!');
  }

  /* ── Open Drawer ────────────────────────────────────── */
  function openDrawer(layoutId) {
    const layout = window.LAYOUTS_DATA.find(l => l.id === layoutId);
    if (!layout) return;
    currentLayoutData = layout;
    activeDrawerStack = activeGlobalStack;

    // Populate drawer meta
    drawerTitle.textContent = layout.title;
    drawerSubtitle.textContent = layout.description.slice(0, 80) + (layout.description.length > 80 ? '...' : '');
    drawerDescription.textContent = layout.description;

    // Tags
    drawerTagsContainer.innerHTML = layout.tags.map(t =>
      `<span style="font-size:0.75rem; background:var(--bg-tertiary); border:1px solid var(--border-color); color:var(--text-secondary); padding:0.2rem 0.6rem; border-radius:20px; font-weight:500;">${t}</span>`
    ).join('');

    // Sync tab selection
    syncDrawerTabs(activeDrawerStack);
    updateCodeDisplay(layout);

    // Inject iframe preview
    injectPreview(layout, activeDrawerStack);

    // Open backdrop
    drawerBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ── Close Drawer ───────────────────────────────────── */
  function closeDrawer() {
    drawerBackdrop.classList.remove('open');
    document.body.style.overflow = '';
    currentLayoutData = null;

    // Clear iframe to stop any loading
    setTimeout(() => {
      previewIframe.srcdoc = '';
    }, 400);
  }

  /* ── Inject iframe Preview ──────────────────────────── */
  function injectPreview(layout, stack) {
    const code = layout.code[stack] || Object.values(layout.code)[0];
    const html = buildPreviewHTML(code, stack);
    previewIframe.srcdoc = html;
  }

  /* ── Sync drawer code display ───────────────────────── */
  function updateCodeDisplay(layout) {
    const code = layout.code[activeDrawerStack] || Object.values(layout.code)[0];
    codeDisplay.textContent = code;
    codeFileName.textContent = stackFileName[activeDrawerStack] || 'layout.html';
  }

  /* ── Sync drawer tab active state ───────────────────── */
  function syncDrawerTabs(stack) {
    document.querySelectorAll('.tech-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.stack === stack);
    });
  }

  /* ── Clipboard ──────────────────────────────────────── */
  function copyToClipboard(text, message = 'Copied to clipboard!') {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast(message));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(message);
    }
  }

  /* ── Toast ──────────────────────────────────────────── */
  function showToast(msg) {
    toastMessage.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* ── Event Listeners ────────────────────────────────── */

  // Category sidebar
  document.getElementById('category-list').addEventListener('click', e => {
    const item = e.target.closest('.category-item');
    if (!item) return;
    activeCategory = item.dataset.category;
    document.querySelectorAll('.category-item').forEach(el => el.classList.remove('active'));
    item.classList.add('active');
    renderCards();
  });

  document.getElementById('category-list').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const item = e.target.closest('.category-item');
      if (item) item.click();
    }
  });

  // ── Helper: sync ALL pill containers to chosen stack ──
  function syncAllPills(stack) {
    document.querySelectorAll('.global-tech-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.stack === stack);
    });
  }

  // Global tech stack pills (desktop pill row)
  document.getElementById('global-tech-selector').addEventListener('click', e => {
    const pill = e.target.closest('.global-tech-pill');
    if (!pill) return;
    activeGlobalStack = pill.dataset.stack;
    syncAllPills(activeGlobalStack);
    renderCards();
  });

  // Mobile tech stack bar
  const mobileStackBar = document.getElementById('mobile-stack-bar');
  if (mobileStackBar) {
    mobileStackBar.addEventListener('click', e => {
      const pill = e.target.closest('.global-tech-pill');
      if (!pill) return;
      activeGlobalStack = pill.dataset.stack;
      syncAllPills(activeGlobalStack);
      renderCards();
    });
  }


  // Search
  globalSearch.addEventListener('input', e => {
    searchQuery = e.target.value;
    renderCards();
  });

  // Card action buttons (event delegation)
  cardsGrid.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    if (btn.dataset.action === 'preview') {
      openDrawer(btn.dataset.id);
    } else if (btn.dataset.action === 'quickcopy') {
      quickCopyLayout(btn.dataset.id);
      // Button feedback
      const icon = btn.querySelector('i');
      const origHtml = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
      btn.classList.add('btn-success');
      btn.classList.remove('btn-primary');
      setTimeout(() => {
        btn.innerHTML = origHtml;
        btn.classList.remove('btn-success');
        btn.classList.add('btn-primary');
      }, 2000);
    }
  });

  // Drawer close
  drawerCloseBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', e => {
    if (e.target === drawerBackdrop) closeDrawer();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  // Drawer tech tabs
  document.getElementById('drawer-tech-tabs').addEventListener('click', e => {
    const tab = e.target.closest('.tech-tab');
    if (!tab || !currentLayoutData) return;
    activeDrawerStack = tab.dataset.stack;
    syncDrawerTabs(activeDrawerStack);
    updateCodeDisplay(currentLayoutData);
    injectPreview(currentLayoutData, activeDrawerStack);
  });

  // Copy code button in drawer
  copyCodeBtn.addEventListener('click', () => {
    if (!currentLayoutData) return;
    const code = currentLayoutData.code[activeDrawerStack] || Object.values(currentLayoutData.code)[0];
    copyToClipboard(code, '✓ Code copied to clipboard!');

    // Visual feedback on button
    const origHtml = copyCodeBtn.innerHTML;
    copyCodeBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
    copyCodeBtn.style.color = 'var(--success)';
    copyCodeBtn.style.borderColor = 'var(--success)';
    setTimeout(() => {
      copyCodeBtn.innerHTML = origHtml;
      copyCodeBtn.style.color = '';
      copyCodeBtn.style.borderColor = '';
    }, 2200);
  });

  // Viewport toggle buttons
  document.getElementById('viewport-toggle').addEventListener('click', e => {
    const btn = e.target.closest('.viewport-btn');
    if (!btn) return;
    activeViewport = btn.dataset.viewport;
    document.querySelectorAll('.viewport-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update wrapper class for CSS responsive sizing
    previewViewport.className = `preview-viewport-wrapper ${activeViewport}`;
  });

  /* ── Theme Toggle ────────────────────────────────────── */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeToggleIcon = document.getElementById('theme-toggle-icon');
  const htmlEl = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'light') {
      htmlEl.setAttribute('data-theme', 'light');
      themeToggleIcon.className = 'fa-solid fa-sun';
    } else {
      htmlEl.removeAttribute('data-theme');
      themeToggleIcon.className = 'fa-solid fa-moon';
    }
    localStorage.setItem('lh-theme', theme);
  }

  // Restore saved theme
  const savedTheme = localStorage.getItem('lh-theme') || 'dark';
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
  });

  /* ── Initial Render ─────────────────────────────────── */
  renderCards();

})();
