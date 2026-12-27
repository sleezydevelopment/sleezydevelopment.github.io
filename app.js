/* Copyright (c) 2026 Sleezy Development. All Rights Reserved. Unauthorized copying or redistribution prohibited. */
/* sleezy-docs/assets/app.js */
(() => {
  'use strict';

  const DATA = window.SLEEZY_DOCS_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const els = {
    sidebar: $('#sidebar'),
    sidebarNav: $('#sidebar-nav'),
    sidebarFilter: $('#sidebar-filter'),
    sidebarBackdrop: $('#sidebar-backdrop'),
    mobileMenuBtn: $('#mobile-menu-btn'),
    collapseAllBtn: $('#collapse-all-btn'),
    breadcrumbs: $('#breadcrumbs'),
    article: $('#article-body'),
    prevNext: $('#prev-next-nav'),
    tocList: $('#toc-list'),
    docMain: $('#doc-content'),
    searchTrigger: $('#search-trigger'),
    searchModal: $('#search-modal'),
    searchBackdrop: $('#search-modal-backdrop'),
    searchInput: $('#search-modal-input'),
    searchResults: $('#search-results'),
  };

  // Flatten all pages in navigation order for Prev/Next and Search
  const topPages = [
    { id: 'welcome', title: 'Welcome', category: 'Getting Started', slug: 'welcome', type: 'guide', summary: 'Sleezy Development official documentation overview, framework compatibility, and quick start guide.' },
    { id: 'faq', title: 'FAQ', category: 'Getting Started', slug: 'faq', type: 'guide', summary: 'Frequently asked questions covering Cfx.re Keymaster, framework auto-detection, updates, and ticket support.' },
    { id: 'keymaster', title: 'Keymaster & Asset Escrow', category: 'Getting Started', slug: 'keymaster', type: 'guide', summary: 'How Cfx.re Asset Escrow works, binary FTP transfer rules, open config.lua access, and entitlement troubleshooting.' },
  ];

  const orderedPages = [...topPages];
  const pageByRoute = new Map();
  topPages.forEach((p) => pageByRoute.set(`/${p.slug}`, p));

  DATA.categories.forEach((cat) => {
    cat.scripts.forEach((script) => {
      const entry = { ...script, category: cat.name, categoryId: cat.id, type: 'script', route: `/docs/${script.slug}` };
      orderedPages.push(entry);
      pageByRoute.set(entry.route, entry);
    });
  });

  const openGroups = new Set(DATA.categories.map((c) => c.id));
  let allCollapsed = false;
  let searchIdx = 0;
  let currentMatches = [];
  let tocObserver = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function currentRoute() {
    const raw = (window.location.hash || '#/welcome').replace(/^#/, '');
    if (!raw || raw === '/' || raw === '/docs') return '/welcome';
    const clean = raw.endsWith('/') && raw.length > 1 ? raw.slice(0, -1) : raw;
    return pageByRoute.has(clean) ? clean : '/welcome';
  }

  function renderCodeBlock(code, lang = 'cfg', title = '') {
    const label = title || lang.toUpperCase();
    return `
      <div class="code-block">
        <div class="code-block-head">
          <span>${escapeHtml(label)}</span>
          <button type="button" class="copy-btn" data-copy>Copy</button>
        </div>
        <pre><code>${escapeHtml(code.trim())}</code></pre>
      </div>
    `;
  }

  function renderHint(kind, title, bodyHtml) {
    return `
      <div class="doc-hint doc-hint-${kind}">
        <div class="doc-hint-title">${escapeHtml(title)}</div>
        <div>${bodyHtml}</div>
      </div>
    `;
  }

  function renderSidebar() {
    const filter = (els.sidebarFilter.value || '').trim().toLowerCase();
    const activeRoute = currentRoute();

    let html = '<div class="sidebar-top-links">';
    topPages.forEach((p) => {
      if (filter && !p.title.toLowerCase().includes(filter) && !p.summary.toLowerCase().includes(filter)) return;
      const route = `/${p.slug}`;
      html += `<a href="#${route}" class="nav-item${activeRoute === route ? ' active' : ''}"><span>${escapeHtml(p.title)}</span></a>`;
    });
    html += '</div>';

    DATA.categories.forEach((cat) => {
      const visibleScripts = cat.scripts.filter((s) => {
        if (!filter) return true;
        const hay = `${s.name} ${s.resource} ${s.summary} ${(s.frameworks || []).join(' ')}`.toLowerCase();
        return hay.includes(filter);
      });
      if (filter && visibleScripts.length === 0) return;

      const isOpen = filter ? true : openGroups.has(cat.id);
      html += `
        <div class="nav-group${isOpen ? ' open' : ''}" data-group="${escapeHtml(cat.id)}">
          <button type="button" class="nav-group-toggle" aria-expanded="${isOpen ? 'true' : 'false'}">
            <span class="nav-group-left">
              <span>${escapeHtml(cat.name)}</span>
              <span class="nav-group-count">${visibleScripts.length}</span>
            </span>
            <svg class="nav-group-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          <div class="nav-group-items">
      `;
      visibleScripts.forEach((s) => {
        const route = `/docs/${s.slug}`;
        const active = activeRoute === route ? ' active' : '';
        const badge = s.badge ? `<span class="nav-badge">${escapeHtml(s.badge)}</span>` : '';
        html += `<a href="#${route}" class="nav-item${active}" title="${escapeHtml(s.name)}"><span class="nav-item-code">${escapeHtml(s.resource)}</span>${badge}</a>`;
      });
      html += '</div></div>';
    });

    els.sidebarNav.innerHTML = html;

    $$('.nav-group-toggle', els.sidebarNav).forEach((btn) => {
      btn.addEventListener('click', () => {
        const grp = btn.closest('.nav-group');
        const id = grp.dataset.group;
        const nextOpen = !grp.classList.contains('open');
        grp.classList.toggle('open', nextOpen);
        btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        if (nextOpen) openGroups.add(id); else openGroups.delete(id);
      });
    });

    $$('.nav-item', els.sidebarNav).forEach((link) => {
      link.addEventListener('click', () => closeMobileDrawer());
    });
  }

  function renderWelcomePage() {
    const totalScripts = DATA.categories.reduce((acc, c) => acc + c.scripts.length, 0);
    const fivemCount = DATA.categories.filter((c) => c.id !== 'redm').reduce((acc, c) => acc + c.scripts.length, 0);
    const redmCount = (DATA.categories.find((c) => c.id === 'redm')?.scripts.length) || 0;

    const categoryRows = DATA.categories.map((cat) => {
      const first = cat.scripts[0];
      return `
        <tr>
          <td><strong>${escapeHtml(cat.name)}</strong></td>
          <td>${escapeHtml(cat.description)}</td>
          <td><a href="#/docs/${escapeHtml(first.slug)}">Browse (${cat.scripts.length})</a></td>
        </tr>
      `;
    }).join('');

    return `
      <h1>Welcome</h1>
      <p>Welcome to the official technical documentation for <strong>Sleezy Development</strong> FiveM and RedM scripts. Here you will find step-by-step installation guides, framework and inventory templates, <code>config.lua</code> references, and troubleshooting solutions for every script in our catalog.</p>

      <div class="stat-grid">
        <div class="stat-card"><div class="stat-value">${totalScripts}</div><div class="stat-label">Documented Scripts</div></div>
        <div class="stat-card"><div class="stat-value">${fivemCount}</div><div class="stat-label">FiveM Resources</div></div>
        <div class="stat-card"><div class="stat-value">${redmCount}</div><div class="stat-label">RedM Resources</div></div>
        <div class="stat-card"><div class="stat-value">100%</div><div class="stat-label">Keymaster Escrow Ready</div></div>
      </div>

      <h2 id="quick-navigation">Quick Navigation</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Category / Resource</th><th>Purpose</th><th>Link</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>FAQ &amp; Common Fixes</strong></td><td>Answers for Keymaster, inventories, updates, and tickets</td><td><a href="#/faq">Read FAQ</a></td></tr>
            <tr><td><strong>Keymaster &amp; Asset Escrow</strong></td><td>Upload integrity, FTP Binary Mode, and open config access</td><td><a href="#/keymaster">View Guide</a></td></tr>
            <tr><td><strong>Sleezy Ice Box Setup</strong></td><td>Complete written installation &amp; configuration guide</td><td><a href="#/docs/sleezy_icebox">Open Guide</a></td></tr>
            ${categoryRows}
          </tbody>
        </table>
      </div>

      <h2 id="framework-compatibility">Framework Compatibility</h2>
      <p>All Sleezy Development scripts include automatic framework and inventory detection (<code>Config.Framework = 'auto'</code>) out of the box:</p>
      <ul>
        <li><strong>FiveM Frameworks:</strong> <code>qbx_core</code> (QBox), <code>qb-core</code> (QBCore), <code>es_extended</code> (ESX Legacy), and <code>Standalone</code> (where supported).</li>
        <li><strong>FiveM Inventories:</strong> <code>ox_inventory</code>, <code>qb-inventory</code>, <code>qs-inventory</code>, and native ESX inventory support with ready-to-paste <code>install/</code> definitions and icons.</li>
        <li><strong>Target &amp; UI Systems:</strong> <code>ox_target</code>, <code>qb-target</code>, and automatic <code>[E]</code> TextUI fallback.</li>
        <li><strong>RedM Frameworks:</strong> <code>VORP Core</code>, <code>RSG Core</code>, and <code>RedEM:RP</code>.</li>
      </ul>

      <h2 id="quick-start">Quick Start &amp; Installation Guide</h2>
      <h3 id="step-1-download">1. Download Your Assets</h3>
      <p>Sign in to <a href="https://portal.cfx.re/" target="_blank" rel="noopener noreferrer">Cfx.re Portal (Keymaster)</a> using the same Cfx.re account used during checkout on <a href="https://sleezy-development.tebex.io/" target="_blank" rel="noopener noreferrer">sleezy-development.tebex.io</a>, open <strong>Assets &rarr; Granted Assets</strong>, and download the latest build.</p>

      <h3 id="step-2-dependencies">2. Verify Server Dependencies</h3>
      <p>Confirm your FXServer is running an up-to-date recommended artifact (<code>7290+</code>) with <strong>OneSync Infinity</strong> enabled, and that core dependencies (<code>ox_lib</code>, <code>oxmysql</code>, your framework, and your inventory) start before any Sleezy Development resource.</p>

      <h3 id="step-3-server-cfg">3. Add to Server Configuration</h3>
      <p>Extract the resource folder directly into <code>resources/[sleezy]/</code> (ensuring <code>fxmanifest.lua</code> is inside the resource root with no double-nested folder) and add it to your <code>server.cfg</code>:</p>
      ${renderCodeBlock(`# Core dependencies (must start first)\nensure oxmysql\nensure ox_lib\nensure qbx_core          # or qb-core / es_extended\nensure ox_inventory      # or qb-inventory / qs-inventory\nensure ox_target         # or qb-target\n\n# Sleezy Development resources\nensure [sleezy]`, 'cfg', 'server.cfg')}

      ${renderHint('info', 'Need Assistance?', `<p>Open a support ticket in our official Discord at <a href="https://discord.com/invite/sleezydevelopment" target="_blank" rel="noopener noreferrer">discord.gg/sleezydevelopment</a> with your <strong>Tebex Transaction ID (<code>tbx-...</code>)</strong>, your framework/inventory stack, and any F8 or server console screenshot.</p>`)}
    `;
  }

  function renderFaqPage() {
    return `
      <h1>Frequently Asked Questions</h1>
      <p>Quick answers for server owners installing, configuring, and updating Sleezy Development scripts.</p>

      <h2 id="asset-delivery">How are scripts delivered after purchase?</h2>
      <p>Every purchase on <a href="https://sleezy-development.tebex.io/" target="_blank" rel="noopener noreferrer">sleezy-development.tebex.io</a> is automatically linked to the Cfx.re account you authenticated with at checkout. Download your files anytime from <a href="https://portal.cfx.re/" target="_blank" rel="noopener noreferrer">portal.cfx.re</a> under <strong>Granted Assets</strong>.</p>

      <h2 id="open-config">What files can I edit in Escrowed scripts?</h2>
      <p>All Sleezy Development scripts protect core client/server logic with official <strong>Cfx.re Asset Escrow</strong> while keeping <code>config.lua</code> (or <code>shared/config.lua</code>), <code>locales/</code>, open framework/inventory bridges, <code>install/</code> item snippets, item icons, and <code>README.md</code> completely editable.</p>

      <h2 id="inventory-items">Why are item icons blank or items missing?</h2>
      <ol>
        <li>Verify you copied every <code>.png</code> icon from <code>install/images/</code> into your inventory's images directory (<code>ox_inventory/web/images/</code>, <code>qb-inventory/html/images/</code>, or <code>qs-inventory/html/images/</code>).</li>
        <li>Confirm the item definitions from <code>install/</code> were pasted cleanly into your inventory's items file (or imported via SQL for ESX).</li>
        <li>Perform a <strong>full server restart</strong> so the inventory resource re-indexes new items and icons.</li>
      </ol>

      <h2 id="updating-scripts">How do I safely update to a newer version?</h2>
      <ol>
        <li>Back up your existing <code>config.lua</code> (and any edited <code>locales/</code> file).</li>
        <li>Download the fresh archive from <strong>Cfx.re Portal</strong> and replace the entire resource folder cleanly (do not mix old and new files).</li>
        <li>Merge your custom settings back into the new <code>config.lua</code>, checking for newly added options listed in <code>#changelogs</code>.</li>
        <li>Restart the server completely.</li>
      </ol>

      <h2 id="support-ticket">How do I get fast ticket support?</h2>
      ${renderHint('success', 'Support Checklist', `<p>Join <a href="https://discord.com/invite/sleezydevelopment" target="_blank" rel="noopener noreferrer">discord.gg/sleezydevelopment</a> and open a ticket with:</p><ul><li>Your <strong>Tebex Transaction ID</strong> (<code>tbx-...</code>)</li><li>Your <strong>Platform, Framework &amp; Inventory</strong> (e.g. <code>FiveM · QBox + ox_inventory</code> or <code>RedM · VORP</code>)</li><li>A clear screenshot of any <strong>F8 client</strong> or <strong>FXServer console</strong> message</li></ul>`)}
    `;
  }

  function renderKeymasterPage() {
    return `
      <h1>Keymaster &amp; Asset Escrow</h1>
      <p>All commercial Sleezy Development scripts use the official <strong>Cfx.re Asset Escrow</strong> system for seamless updates and automatic license verification.</p>

      <h2 id="escrow-errors">Common Escrow Errors &amp; Fixes</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Error Message</th><th>Cause</th><th>Solution</th></tr></thead>
          <tbody>
            <tr><td><code>Failed to verify protected resource</code></td><td>Corrupted <code>.fxap</code> or ASCII FTP transfer</td><td>Re-download the original zip from <code>portal.cfx.re</code> and upload via FTP/SFTP in <strong>Binary Mode</strong>.</td></tr>
            <tr><td><code>You lack the required entitlement</code></td><td>License key belongs to a different Cfx.re account</td><td>Generate your <code>sv_licenseKey</code> under the same Cfx.re account that owns the asset and restart FXServer.</td></tr>
            <tr><td><code>syntax error near '&lt;\\1&gt;'</code></td><td>FXServer artifact is outdated</td><td>Update your FXServer binaries to artifact <code>7290</code> or newer (recommended latest build).</td></tr>
            <tr><td>Resource does not start</td><td>Nested folder inside <code>resources/</code></td><td>Ensure <code>fxmanifest.lua</code> is directly inside <code>resources/[sleezy]/resource_name/</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="ftp-binary-mode">FTP / SFTP Binary Transfer Mode</h2>
      ${renderHint('warning', 'Important for FileZilla / WinSCP Users', `<p>Always switch transfer mode to <strong>Binary</strong> before uploading FiveM/RedM scripts to a remote VPS or game panel. Auto/ASCII transfer modifies line endings inside <code>.fxap</code> and encrypted files, which breaks verification.</p>`)}

      <h2 id="what-is-editable">Accessible Customization Files</h2>
      <ul>
        <li><code>config.lua</code> / <code>shared/config.lua</code> — Framework/inventory auto-detect, coordinates, economy tuning, permissions, timers, and feature toggles.</li>
        <li><code>locales/</code> — Full multi-language translation strings.</li>
        <li><code>bridge/</code> or <code>open.lua</code> / <code>custom.lua</code> — Custom notification, clothing, or framework integration hooks where provided.</li>
        <li><code>install/</code> — Ready-to-paste item tables for <code>ox_inventory</code>, <code>qb-inventory</code>, <code>qs-inventory</code>, SQL schemas, and item PNG icons.</li>
      </ul>
    `;
  }

  function renderScriptPage(script) {
    const isRedm = script.platform === 'RedM';
    const fwList = (script.frameworks || []).join(', ');
    const invList = (script.inventories && script.inventories.length) ? script.inventories.join(', ') : 'None required';
    const depsList = (script.dependencies && script.dependencies.length) ? script.dependencies.map((d) => `<code>${escapeHtml(d)}</code>`).join(', ') : '<code>ox_lib</code>, <code>oxmysql</code>';

    const featureItems = (script.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('');
    const configRows = (script.configKeys || []).map((c) => `
      <tr>
        <td><code>${escapeHtml(c.key)}</code></td>
        <td>${escapeHtml(c.desc)}</td>
      </tr>
    `).join('');

    const commandsSection = (script.commands && script.commands.length) ? `
      <h2 id="commands">Commands &amp; Access</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Command / Input</th><th>Description</th></tr></thead>
          <tbody>
            ${script.commands.map((cmd) => `<tr><td><code>${escapeHtml(cmd.cmd)}</code></td><td>${escapeHtml(cmd.desc)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    // Build tabbed install steps depending on FiveM vs RedM & inventory needs
    let tabsHtml = '';
    if (isRedm) {
      tabsHtml = `
        <div class="doc-tabs-container" data-tabs>
          <div class="doc-tabs-bar" role="tablist">
            <button type="button" class="doc-tab-btn active" data-tab="vorp" role="tab" aria-selected="true">VORP Core</button>
            <button type="button" class="doc-tab-btn" data-tab="rsg" role="tab" aria-selected="false">RSG Core</button>
            <button type="button" class="doc-tab-btn" data-tab="redem" role="tab" aria-selected="false">RedEM:RP</button>
          </div>
          <div class="doc-tab-panel active" data-panel="vorp">
            <p>Import any included <code>install/*.sql</code> file into your database, verify <code>Config.Framework = 'auto'</code> (or <code>'vorp'</code>), and start the resource after <code>vorp_core</code> and <code>vorp_inventory</code>.</p>
            ${renderCodeBlock(`ensure oxmysql\nensure vorp_core\nensure vorp_inventory\nensure ${script.resource}`, 'cfg', 'server.cfg (VORP)')}
          </div>
          <div class="doc-tab-panel" data-panel="rsg">
            <p>Add any item entries from <code>install/</code> into <code>rsg-core/shared/items.lua</code>, copy icons into <code>rsg-inventory/html/images/</code>, and start after <code>rsg-core</code>.</p>
            ${renderCodeBlock(`ensure oxmysql\nensure rsg-core\nensure rsg-inventory\nensure ${script.resource}`, 'cfg', 'server.cfg (RSG)')}
          </div>
          <div class="doc-tab-panel" data-panel="redem">
            <p>Import the SQL schema if included, set <code>Config.Framework = 'redem'</code> in <code>config.lua</code>, and start after <code>redem_roleplay</code>.</p>
            ${renderCodeBlock(`ensure oxmysql\nensure redem_roleplay\nensure ${script.resource}`, 'cfg', 'server.cfg (RedEM:RP)')}
          </div>
        </div>
      `;
    } else if (script.inventories && script.inventories.length > 0 && script.inventories[0] !== 'N/A') {
      tabsHtml = `
        <div class="doc-tabs-container" data-tabs>
          <div class="doc-tabs-bar" role="tablist">
            <button type="button" class="doc-tab-btn active" data-tab="ox" role="tab" aria-selected="true">ox_inventory</button>
            <button type="button" class="doc-tab-btn" data-tab="qb" role="tab" aria-selected="false">qb-inventory</button>
            <button type="button" class="doc-tab-btn" data-tab="qs" role="tab" aria-selected="false">qs-inventory</button>
            <button type="button" class="doc-tab-btn" data-tab="esx" role="tab" aria-selected="false">ESX SQL</button>
          </div>
          <div class="doc-tab-panel active" data-panel="ox">
            <p>Paste the entries from <code>install/ox_inventory_items.lua</code> into <code>ox_inventory/data/items.lua</code> and copy all icons from <code>install/images/</code> into <code>ox_inventory/web/images/</code>.</p>
            ${renderCodeBlock(`ensure oxmysql\nensure ox_lib\nensure qbx_core        # or qb-core / es_extended\nensure ox_inventory\nensure ox_target\nensure ${script.resource}`, 'cfg', 'server.cfg (ox_inventory)')}
          </div>
          <div class="doc-tab-panel" data-panel="qb">
            <p>Paste the entries from <code>install/qb_inventory_items.lua</code> into <code>qb-core/shared/items.lua</code> and copy all icons from <code>install/images/</code> into <code>qb-inventory/html/images/</code>.</p>
            ${renderCodeBlock(`ensure oxmysql\nensure ox_lib\nensure qb-core\nensure qb-inventory\nensure qb-target\nensure ${script.resource}`, 'cfg', 'server.cfg (qb-inventory)')}
          </div>
          <div class="doc-tab-panel" data-panel="qs">
            <p>Paste the entries from <code>install/qs_inventory_items.lua</code> into <code>qs-inventory/shared/items.lua</code> and copy all icons from <code>install/images/</code> into <code>qs-inventory/html/images/</code>.</p>
            ${renderCodeBlock(`ensure oxmysql\nensure ox_lib\nensure qb-core         # or es_extended\nensure qs-inventory\nensure ${script.resource}`, 'cfg', 'server.cfg (qs-inventory)')}
          </div>
          <div class="doc-tab-panel" data-panel="esx">
            <p>Import <code>install/database.sql</code> or <code>install/esx_items.sql</code> into your database using HeidiSQL or phpMyAdmin, then restart the server.</p>
            ${renderCodeBlock(`ensure oxmysql\nensure ox_lib\nensure es_extended\nensure ${script.resource}`, 'cfg', 'server.cfg (ESX)')}
          </div>
        </div>
      `;
    } else {
      tabsHtml = renderCodeBlock(`ensure oxmysql\nensure ox_lib\nensure qbx_core        # or qb-core / es_extended (optional if standalone)\nensure ${script.resource}`, 'cfg', 'server.cfg');
    }

    const extraNotes = (script.notes || []).map((n) => renderHint(n.kind || 'info', n.title, `<p>${escapeHtml(n.body)}</p>`)).join('');

    return `
      <h1><span>${escapeHtml(script.name)}</span></h1>
      <div class="meta-badges">
        <span class="pill pill-emerald">${escapeHtml(script.resource)}</span>
        <span class="pill pill-cyan">v${escapeHtml(script.version)}</span>
        <span class="pill">${escapeHtml(script.platform || 'FiveM')}</span>
        <span class="pill">Cfx.re Asset Escrow</span>
      </div>

      <p>${escapeHtml(script.summary)}</p>

      <h2 id="features">Features</h2>
      <ul>${featureItems}</ul>

      <h2 id="compatibility">Compatibility &amp; Dependencies</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Requirement</th><th>Supported Stack</th></tr></thead>
          <tbody>
            <tr><td><strong>Frameworks</strong></td><td>${escapeHtml(fwList)}</td></tr>
            <tr><td><strong>Inventories</strong></td><td>${escapeHtml(invList)}</td></tr>
            <tr><td><strong>Dependencies</strong></td><td>${depsList}</td></tr>
            <tr><td><strong>Protection</strong></td><td>Cfx.re Asset Escrow (<code>config.lua</code>, locales, bridges, and <code>install/</code> remain fully editable)</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="installation">Quick Installation</h2>
      <ol>
        <li>Download <code>${escapeHtml(script.resource)}</code> from <a href="https://portal.cfx.re/" target="_blank" rel="noopener noreferrer">Cfx.re Portal</a> and extract it to <code>resources/[sleezy]/${escapeHtml(script.resource)}</code>.</li>
        <li>Confirm <code>fxmanifest.lua</code> sits directly inside <code>${escapeHtml(script.resource)}/</code> and keep <code>.fxap</code> untouched (upload in FTP <strong>Binary Mode</strong>).</li>
        <li>Install any included SQL tables, inventory items, and PNG icons from the <code>install/</code> directory.</li>
        <li>Configure coordinates, permissions, and economy values inside <code>${escapeHtml(script.configFile || 'config.lua')}</code> and perform a <strong>full server restart</strong>.</li>
      </ol>
      ${tabsHtml}

      <h2 id="configuration">Configuration Reference</h2>
      <p>Customize behavior directly inside <code>${escapeHtml(script.configFile || 'config.lua')}</code> without touching protected core files:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Config Key</th><th>Purpose</th></tr></thead>
          <tbody>${configRows}</tbody>
        </table>
      </div>

      ${commandsSection}

      <h2 id="troubleshooting">Notes &amp; Troubleshooting</h2>
      ${extraNotes}
      ${renderHint('info', 'Escrow &amp; Support', `<p>If you see <code>Failed to verify protected resource</code>, re-upload the original Cfx.re Portal zip in <strong>Binary Mode</strong>. Need help? Open a ticket at <a href="https://discord.com/invite/sleezydevelopment" target="_blank" rel="noopener noreferrer">discord.gg/sleezydevelopment</a> with your Tebex Transaction ID.</p>`)}
    `;
  }

  function bindInteractiveWidgets() {
    // Copy buttons
    $$('[data-copy]', els.article).forEach((btn) => {
      btn.addEventListener('click', async () => {
        const pre = btn.closest('.code-block')?.querySelector('pre');
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.textContent || '');
          btn.textContent = 'Copied';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = 'Copy';
            btn.classList.remove('copied');
          }, 1600);
        } catch (_) {
          btn.textContent = 'Failed';
        }
      });
    });

    // Tab containers
    $$('[data-tabs]', els.article).forEach((container) => {
      const buttons = $$('.doc-tab-btn', container);
      const panels = $$('.doc-tab-panel', container);
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.tab;
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach((p) => p.classList.toggle('active', p.dataset.panel === id));
        });
      });
    });
  }

  function buildToc() {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    const headings = $$('h2[id], h3[id]', els.article);
    els.tocList.innerHTML = headings.map((h) => {
      const cls = h.tagName === 'H3' ? ' class="toc-h3"' : '';
      return `<li${cls}><a href="#${escapeHtml(h.id)}" data-toc-id="${escapeHtml(h.id)}">${escapeHtml(h.textContent)}</a></li>`;
    }).join('');

    const links = $$('a[data-toc-id]', els.tocList);
    links.forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(a.dataset.tocId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if (headings.length > 0 && 'IntersectionObserver' in window) {
      tocObserver = new IntersectionObserver((entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) return;
        links.forEach((a) => a.classList.toggle('active', a.dataset.tocId === visible.target.id));
      }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
      headings.forEach((h) => tocObserver.observe(h));
      if (links[0]) links[0].classList.add('active');
    }
  }

  function renderPrevNext(route) {
    const idx = orderedPages.findIndex((p) => (p.type === 'guide' ? `/${p.slug}` : p.route) === route);
    const prev = idx > 0 ? orderedPages[idx - 1] : null;
    const next = idx >= 0 && idx < orderedPages.length - 1 ? orderedPages[idx + 1] : null;

    let html = '';
    if (prev) {
      const r = prev.type === 'guide' ? `/${prev.slug}` : prev.route;
      html += `
        <a href="#${r}" class="prev-next-card prev">
          <span class="prev-next-dir">&larr; Previous</span>
          <span class="prev-next-title">${escapeHtml(prev.type === 'script' ? prev.name : prev.title)}</span>
        </a>
      `;
    }
    if (next) {
      const r = next.type === 'guide' ? `/${next.slug}` : next.route;
      html += `
        <a href="#${r}" class="prev-next-card next">
          <span class="prev-next-dir">Next &rarr;</span>
          <span class="prev-next-title">${escapeHtml(next.type === 'script' ? next.name : next.title)}</span>
        </a>
      `;
    }
    els.prevNext.innerHTML = html;
  }

  function renderPage() {
    const route = currentRoute();
    const page = pageByRoute.get(route) || topPages[0];

    if (page.type === 'script') {
      openGroups.add(page.categoryId);
      document.title = `${page.name} | Sleezy Development Documentation`;
      els.breadcrumbs.innerHTML = `
        <a href="#/welcome">Docs</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span>${escapeHtml(page.category)}</span>
        <span aria-hidden="true">&rsaquo;</span>
        <span class="crumb-current">${escapeHtml(page.resource)}</span>
      `;
      els.article.innerHTML = renderScriptPage(page);
    } else {
      document.title = `${page.title} | Sleezy Development Documentation`;
      els.breadcrumbs.innerHTML = `
        <a href="#/welcome">Docs</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span class="crumb-current">${escapeHtml(page.title)}</span>
      `;
      if (page.slug === 'faq') els.article.innerHTML = renderFaqPage();
      else if (page.slug === 'keymaster') els.article.innerHTML = renderKeymasterPage();
      else els.article.innerHTML = renderWelcomePage();
    }

    renderSidebar();
    bindInteractiveWidgets();
    buildToc();
    renderPrevNext(route);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Mobile Drawer
  function openMobileDrawer() {
    els.sidebar.classList.add('open');
    els.sidebarBackdrop.hidden = false;
    els.mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }
  function closeMobileDrawer() {
    els.sidebar.classList.remove('open');
    els.sidebarBackdrop.hidden = true;
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
  els.mobileMenuBtn.addEventListener('click', () => {
    els.sidebar.classList.contains('open') ? closeMobileDrawer() : openMobileDrawer();
  });
  els.sidebarBackdrop.addEventListener('click', closeMobileDrawer);

  // Collapse All / Expand All
  els.collapseAllBtn.addEventListener('click', () => {
    allCollapsed = !allCollapsed;
    if (allCollapsed) {
      openGroups.clear();
      els.collapseAllBtn.textContent = 'Expand All';
    } else {
      DATA.categories.forEach((c) => openGroups.add(c.id));
      els.collapseAllBtn.textContent = 'Collapse All';
    }
    renderSidebar();
  });

  els.sidebarFilter.addEventListener('input', renderSidebar);

  // Search Modal (Ctrl+K / Cmd+K)
  function renderSearchResults() {
    const q = (els.searchInput.value || '').trim().toLowerCase();
    currentMatches = orderedPages.filter((p) => {
      if (!q) return true;
      const hay = [
        p.title || p.name,
        p.resource || '',
        p.category || '',
        p.summary || '',
        (p.frameworks || []).join(' '),
        (p.commands || []).map((c) => c.cmd).join(' '),
        (p.configKeys || []).map((c) => c.key).join(' '),
      ].join(' ').toLowerCase();
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    }).slice(0, 18);

    searchIdx = 0;
    if (currentMatches.length === 0) {
      els.searchResults.innerHTML = `<div class="search-empty">No documentation pages match "${escapeHtml(q)}".</div>`;
      return;
    }

    els.searchResults.innerHTML = currentMatches.map((m, i) => {
      const route = m.type === 'guide' ? `/${m.slug}` : m.route;
      const title = m.type === 'script' ? m.name : m.title;
      const resChip = m.type === 'script' ? `<span class="search-result-res">${escapeHtml(m.resource)}</span>` : '';
      return `
        <a href="#${route}" class="search-result-item${i === 0 ? ' selected' : ''}" data-search-idx="${i}" role="option" aria-selected="${i === 0 ? 'true' : 'false'}">
          <div class="search-result-top">
            <span class="search-result-heading">
              <span class="search-result-title">${escapeHtml(title)}</span>
              ${resChip}
            </span>
            <span class="search-result-cat">${escapeHtml(m.category)}</span>
          </div>
          <span class="search-result-desc">${escapeHtml(m.summary)}</span>
        </a>
      `;
    }).join('');

    $$('.search-result-item', els.searchResults).forEach((el) => {
      el.addEventListener('click', () => closeSearch());
    });
  }

  function openSearch() {
    els.searchModal.hidden = false;
    els.searchInput.value = '';
    renderSearchResults();
    setTimeout(() => els.searchInput.focus(), 10);
  }
  function closeSearch() {
    els.searchModal.hidden = true;
  }

  function updateSearchSelection(nextIdx) {
    const items = $$('.search-result-item', els.searchResults);
    if (!items.length) return;
    searchIdx = (nextIdx + items.length) % items.length;
    items.forEach((el, i) => {
      const sel = i === searchIdx;
      el.classList.toggle('selected', sel);
      el.setAttribute('aria-selected', sel ? 'true' : 'false');
      if (sel) el.scrollIntoView({ block: 'nearest' });
    });
  }

  els.searchTrigger.addEventListener('click', openSearch);
  els.searchBackdrop.addEventListener('click', closeSearch);
  els.searchInput.addEventListener('input', renderSearchResults);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      els.searchModal.hidden ? openSearch() : closeSearch();
      return;
    }
    if (!els.searchModal.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); updateSearchSelection(searchIdx + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); updateSearchSelection(searchIdx - 1); }
      else if (e.key === 'Enter') {
        const chosen = $$('.search-result-item', els.searchResults)[searchIdx];
        if (chosen) {
          e.preventDefault();
          window.location.hash = chosen.getAttribute('href');
          closeSearch();
        }
      }
    }
  });

  window.addEventListener('hashchange', renderPage);
  renderPage();
})();
