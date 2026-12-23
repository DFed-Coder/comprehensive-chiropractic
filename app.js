/* ==========================================================================
   Comprehensive Chiropractic & Sports Performance — Interactive App & Spine Nav
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.CCSP_DATA;
  if (!DATA) return;

  /* ------------------------------------------------------------------------
     0. Multi-Tab Page Navigation Controller (Synced with Human Spine Menu)
     ------------------------------------------------------------------------ */
  let activePageTab = 'home';
  let refreshSpineActiveFn = null;

  const TAB_DEFAULT_SECTION = {
    home: 'hero',
    care: 'trending',
    specialties: 'specialties',
    training: 'training',
    studio: 'studio',
    patients: 'team',
    resources: 'resources'
  };

  function getTabForSection(sectionId) {
    const navMatch = DATA.spineNav.find(item => item.id === sectionId);
    if (navMatch && navMatch.tab) return navMatch.tab;
    const el = document.getElementById(sectionId);
    const panel = el?.closest('[data-page-tab]');
    return panel?.dataset.pageTab || 'home';
  }

  function revealPanelElements(panel) {
    if (!panel) return;
    panel.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  function switchPageTab(tabName, options = {}) {
    const { scrollTop = true, highlightSectionId = null } = options;
    const panels = document.querySelectorAll('[data-page-tab]');
    const buttons = document.querySelectorAll('[data-tab-btn]');
    const targetPanel = document.querySelector(`[data-page-tab="${tabName}"]`);
    if (!targetPanel) return;

    activePageTab = tabName;

    panels.forEach(p => {
      const isTarget = p.dataset.pageTab === tabName;
      p.hidden = !isTarget;
      p.classList.toggle('active', isTarget);
    });

    buttons.forEach(btn => {
      const isMatch = btn.dataset.tabBtn === tabName;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
      if (isMatch) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      }
    });

    revealPanelElements(targetPanel);

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (typeof refreshSpineActiveFn === 'function') {
      refreshSpineActiveFn(highlightSectionId || TAB_DEFAULT_SECTION[tabName]);
    }
  }

  function navigateToSection(targetId) {
    const targetTab = getTabForSection(targetId);
    const switching = targetTab !== activePageTab;

    if (switching) {
      switchPageTab(targetTab, { scrollTop: false, highlightSectionId: targetId });
    }

    const doScroll = () => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const isFirstInTab = TAB_DEFAULT_SECTION[targetTab] === targetId;
      if (isFirstInTab) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY - 126;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      if (typeof refreshSpineActiveFn === 'function') {
        refreshSpineActiveFn(targetId);
      }
    };

    if (switching) {
      requestAnimationFrame(() => requestAnimationFrame(doScroll));
    } else {
      doScroll();
    }
  }

  function initTopPageTabs() {
    document.querySelectorAll('[data-tab-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchPageTab(btn.dataset.tabBtn, { scrollTop: true });
      });
    });

    document.querySelectorAll('[data-switch-tab]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        switchPageTab(el.dataset.switchTab, { scrollTop: true });
      });
    });

    // Intercept all internal #section links across the page so they switch tabs seamlessly
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href').slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      navigateToSection(id);
    });
  }

  /* ------------------------------------------------------------------------
     1. Realistic Anterior Human Spine SVG Builder (Inspired by Spine example.webp)
        - Realistic cylindrical bone proportions & warm 3D shading (NO tower box)
        - Zero C1/C2/C3 codes in the middle
        - Large, prominent clickable word labels connected cleanly to each vertebra
        - Sculpted Atlas C1 crown, cupped thoracic processes, broad lumbar
          processes, and authentic winged Sacrum + Coccyx
        - Dramatic hover light-up on both bone and word selection
     ------------------------------------------------------------------------ */
  function buildAnatomicalSpineSVG(uid) {
    const spineX = 314; // Anatomical spine centerline (right side of 390px viewBox)
    const labelRight = 216; // Right edge of large clickable word pills
    const labelWidth = 208; // Generous width for large 15.8px bold topic text
    const items = DATA.spineNav;

    // Realistic human anterior vertebral proportions matching Spine example.webp
    const layout = [
      // Cervical: Atlas crown + slender hourglass bodies & curved side spurs
      { bw: 44, bh: 30, wing: 28, y: 36,  discAfter: true,  kind: 'atlas' },
      { bw: 46, bh: 34, wing: 22, y: 80,  discAfter: true,  kind: 'cervical' },
      { bw: 50, bh: 36, wing: 24, y: 126, discAfter: true,  kind: 'cervical' },
      { bw: 54, bh: 38, wing: 26, y: 174, discAfter: true,  kind: 'cervical' },
      // Thoracic: gradually widening hourglass bodies + cupped dark-socket costal processes
      { bw: 56, bh: 42, wing: 29, y: 226, discAfter: true,  kind: 'thoracic' },
      { bw: 58, bh: 44, wing: 30, y: 282, discAfter: true,  kind: 'thoracic' },
      { bw: 62, bh: 46, wing: 29, y: 340, discAfter: true,  kind: 'thoracic' },
      { bw: 66, bh: 48, wing: 28, y: 400, discAfter: true,  kind: 'thoracic' },
      // Lumbar: taller, wider sturdy weight-bearing hourglass bodies + rounded lateral wings
      { bw: 72, bh: 52, wing: 32, y: 464, discAfter: true,  kind: 'lumbar' },
      { bw: 76, bh: 54, wing: 34, y: 532, discAfter: true,  kind: 'lumbar' },
      { bw: 80, bh: 56, wing: 32, y: 602, discAfter: true,  kind: 'lumbar' },
      // Sacrum: authentic butterfly-winged organic sacral shield tapering into coccyx
      { bw: 132, bh: 56, wing: 14, y: 678, discAfter: false, kind: 'sacrum1' },
      { bw: 102, bh: 48, wing: 6,  y: 732, discAfter: false, kind: 'sacrum2' },
      { bw: 68,  bh: 46, wing: 4,  y: 782, discAfter: false, kind: 'sacrum3' }
    ];

    const boneGradId = `${uid}-bone`;
    const sacrumGradId = `${uid}-sacrum`;
    const activeGradId = `${uid}-active`;
    const hoverGradId = `${uid}-hover`;
    const hoverWarmGradId = `${uid}-hover-warm`;

    // Intervertebral Cartilage Discs (thin, pale pearl-sage cushions like Spine example.webp)
    let discsMarkup = '';
    for (let i = 0; i < layout.length - 1; i++) {
      const a = layout[i];
      const b = layout[i + 1];
      if (!a.discAfter) continue;
      const topY = a.y + a.bh / 2 - 2;
      const botY = b.y - b.bh / 2 + 2;
      const midY = (topY + botY) / 2;
      const dw = Math.min(a.bw, b.bw) * 0.9;
      const dh = Math.max(9, botY - topY + 3);
      discsMarkup += `
        <g class="spine-disc-group" data-disc-after="${i}" data-disc-before="${i + 1}">
          <path class="spine-disc-outer" d="
            M ${spineX - dw / 2} ${midY - dh / 2 + 1.5}
            Q ${spineX} ${midY - dh / 2 - 2.5} ${spineX + dw / 2} ${midY - dh / 2 + 1.5}
            Q ${spineX + dw / 2 + 3} ${midY} ${spineX + dw / 2} ${midY + dh / 2 - 1.5}
            Q ${spineX} ${midY + dh / 2 + 2.5} ${spineX - dw / 2} ${midY + dh / 2 - 1.5}
            Q ${spineX - dw / 2 - 3} ${midY} ${spineX - dw / 2} ${midY - dh / 2 + 1.5} Z" />
          <ellipse class="spine-disc-nucleus" cx="${spineX}" cy="${midY}" rx="${dw * 0.34}" ry="${dh * 0.22}" />
        </g>`;
    }

    // Build each sculpted vertebra + connected large word selection
    const vertebraeMarkup = items.map((item, idx) => {
      const g = layout[idx];
      const x = spineX;
      const y = g.y;
      const hw = g.bw / 2;
      const hh = g.bh / 2;
      const wReach = hw + g.wing;

      let wingsPath = '';
      let bodyPath = '';
      let detailsMarkup = '';
      let fillRef = `url(#${boneGradId})`;

      if (g.kind === 'atlas') {
        // Distinctive Atlas C1 flared crown & pointed lateral processes
        wingsPath = `
          M ${x - hw + 4} ${y - 6}
          C ${x - hw - 10} ${y - 16}, ${x - wReach + 2} ${y - 12}, ${x - wReach} ${y + 6}
          C ${x - wReach + 6} ${y + 13}, ${x - hw - 6} ${y + 12}, ${x - hw + 6} ${y + 9}
          L ${x + hw - 6} ${y + 9}
          C ${x + hw + 6} ${y + 12}, ${x + wReach - 6} ${y + 13}, ${x + wReach} ${y + 6}
          C ${x + wReach - 2} ${y - 12}, ${x + hw + 10} ${y - 16}, ${x + hw - 4} ${y - 6} Z`;
        bodyPath = `
          M ${x - hw - 4} ${y - hh + 4}
          Q ${x - hw * 0.45} ${y - hh - 7} ${x} ${y - hh + 2}
          Q ${x + hw * 0.45} ${y - hh - 7} ${x + hw + 4} ${y - hh + 4}
          C ${x + hw + 6} ${y + 2}, ${x + hw + 2} ${y + hh - 1}, ${x + hw - 6} ${y + hh}
          Q ${x} ${y + hh - 3} ${x - hw + 6} ${y + hh}
          C ${x - hw - 2} ${y + hh - 1}, ${x - hw - 6} ${y + 2}, ${x - hw - 4} ${y - hh + 4} Z`;
      } else if (g.kind === 'cervical') {
        // Hourglass cylindrical cervical body + flared upward/outward transverse spurs
        wingsPath = `
          M ${x - hw + 5} ${y - 8}
          C ${x - hw - 8} ${y - 12}, ${x - wReach} ${y - 4}, ${x - wReach + 1} ${y + 4}
          C ${x - wReach + 4} ${y + 11}, ${x - hw - 5} ${y + 12}, ${x - hw + 5} ${y + 8}
          L ${x + hw - 5} ${y + 8}
          C ${x + hw + 5} ${y + 12}, ${x + wReach - 4} ${y + 11}, ${x + wReach - 1} ${y + 4}
          C ${x + wReach} ${y - 4}, ${x + hw + 8} ${y - 12}, ${x + hw - 5} ${y - 8} Z`;
        bodyPath = `
          M ${x - hw - 2} ${y - hh}
          Q ${x} ${y - hh + 4} ${x + hw + 2} ${y - hh}
          C ${x + hw - 4} ${y - 3}, ${x + hw - 4} ${y + 3}, ${x + hw + 2} ${y + hh}
          Q ${x} ${y + hh - 4} ${x - hw - 2} ${y + hh}
          C ${x - hw + 4} ${y + 3}, ${x - hw + 4} ${y - 3}, ${x - hw - 2} ${y - hh} Z`;
      } else if (g.kind === 'thoracic') {
        // Classic hourglass thoracic body + cupped lateral rib-facet processes with shaded sockets
        wingsPath = `
          M ${x - hw + 4} ${y - 12}
          C ${x - hw - 10} ${y - 14}, ${x - wReach - 1} ${y - 10}, ${x - wReach} ${y - 1}
          C ${x - wReach - 1} ${y + 9}, ${x - hw - 10} ${y + 12}, ${x - hw + 4} ${y + 9}
          L ${x + hw - 4} ${y + 9}
          C ${x + hw + 10} ${y + 12}, ${x + wReach + 1} ${y + 9}, ${x + wReach} ${y - 1}
          C ${x + wReach + 1} ${y - 10}, ${x + hw + 10} ${y - 14}, ${x + hw - 4} ${y - 12} Z`;
        bodyPath = `
          M ${x - hw - 3} ${y - hh}
          Q ${x} ${y - hh + 4.5} ${x + hw + 3} ${y - hh}
          C ${x + hw - 5} ${y - 4}, ${x + hw - 5} ${y + 4}, ${x + hw + 3} ${y + hh}
          Q ${x} ${y + hh - 4.5} ${x - hw - 3} ${y + hh}
          C ${x - hw + 5} ${y + 4}, ${x - hw + 5} ${y - 4}, ${x - hw - 3} ${y - hh} Z`;
        detailsMarkup = `
          <ellipse class="bone-socket" cx="${x - wReach + 5.5}" cy="${y - 0.5}" rx="4.2" ry="6.4" />
          <ellipse class="bone-socket" cx="${x + wReach - 5.5}" cy="${y - 0.5}" rx="4.2" ry="6.4" />`;
      } else if (g.kind === 'lumbar') {
        // Broad, tall weight-bearing lumbar cylinder + smooth rounded horizontal transverse wings
        wingsPath = `
          M ${x - hw + 6} ${y - 11}
          C ${x - hw - 12} ${y - 13}, ${x - wReach} ${y - 9}, ${x - wReach} ${y}
          C ${x - wReach} ${y + 9}, ${x - hw - 12} ${y + 12}, ${x - hw + 6} ${y + 10}
          L ${x + hw - 6} ${y + 10}
          C ${x + hw + 12} ${y + 12}, ${x + wReach} ${y + 9}, ${x + wReach} ${y}
          C ${x + wReach} ${y - 9}, ${x + hw + 12} ${y - 13}, ${x + hw - 6} ${y - 11} Z`;
        bodyPath = `
          M ${x - hw - 4} ${y - hh}
          Q ${x} ${y - hh + 5} ${x + hw + 4} ${y - hh}
          C ${x + hw - 6} ${y - 5}, ${x + hw - 6} ${y + 5}, ${x + hw + 4} ${y + hh}
          Q ${x} ${y + hh - 5} ${x - hw - 4} ${y + hh}
          C ${x - hw + 6} ${y + 5}, ${x - hw + 6} ${y - 5}, ${x - hw - 4} ${y - hh} Z`;
      } else if (g.kind === 'sacrum1') {
        // Iconic wide flared butterfly-winged upper Sacrum matching Spine example.webp
        fillRef = `url(#${sacrumGradId})`;
        bodyPath = `
          M ${x - 36} ${y - hh + 4}
          Q ${x - 58} ${y - hh - 10} ${x - 74} ${y - hh + 12}
          C ${x - 82} ${y - 2}, ${x - 78} ${y + 20}, ${x - 62} ${y + hh + 1}
          Q ${x} ${y + hh + 5} ${x + 62} ${y + hh + 1}
          C ${x + 78} ${y + 20}, ${x + 82} ${y - 2}, ${x + 74} ${y - hh + 12}
          Q ${x + 58} ${y - hh - 10} ${x + 36} ${y - hh + 4}
          Q ${x} ${y - hh + 12} ${x - 36} ${y - hh + 4} Z`;
        detailsMarkup = `
          <ellipse class="bone-socket" cx="${x - 31}" cy="${y + 4}" rx="7.5" ry="5.5" />
          <ellipse class="bone-socket" cx="${x + 31}" cy="${y + 4}" rx="7.5" ry="5.5" />`;
      } else if (g.kind === 'sacrum2') {
        // Mid Sacrum fused section seamlessly continuing the iliac taper
        fillRef = `url(#${sacrumGradId})`;
        bodyPath = `
          M ${x - 62} ${y - hh}
          Q ${x} ${y - hh + 4} ${x + 62} ${y - hh}
          C ${x + 56} ${y + 8}, ${x + 48} ${y + hh - 4}, ${x + 38} ${y + hh}
          Q ${x} ${y + hh + 3} ${x - 38} ${y + hh}
          C ${x - 48} ${y + hh - 4}, ${x - 56} ${y + 8}, ${x - 62} ${y - hh} Z`;
        detailsMarkup = `
          <ellipse class="bone-socket" cx="${x - 24}" cy="${y + 1}" rx="6.2" ry="4.6" />
          <ellipse class="bone-socket" cx="${x + 24}" cy="${y + 1}" rx="6.2" ry="4.6" />`;
      } else {
        // Lower Sacrum apex tapering smoothly into the sculpted Coccyx tailbone
        fillRef = `url(#${sacrumGradId})`;
        bodyPath = `
          M ${x - 38} ${y - hh}
          Q ${x} ${y - hh + 3} ${x + 38} ${y - hh}
          C ${x + 34} ${y + 8}, ${x + 26} ${y + hh - 6}, ${x + 17} ${y + hh}
          Q ${x} ${y + hh + 5} ${x - 17} ${y + hh}
          C ${x - 26} ${y + hh - 6}, ${x - 34} ${y + 8}, ${x - 38} ${y - hh} Z`;
        detailsMarkup = `
          <ellipse class="bone-socket" cx="${x - 15}" cy="${y - 2}" rx="4.4" ry="3.4" />
          <ellipse class="bone-socket" cx="${x + 15}" cy="${y - 2}" rx="4.4" ry="3.4" />`;
      }

      const labelText = item.boneLabel || item.label;
      const pillH = 38;
      const pillX = labelRight - labelWidth;
      const pillY = y - pillH / 2;

      return `
        <g class="spine-vertebra"
           role="button"
           tabindex="0"
           data-idx="${idx}"
           data-target="${item.id}"
           data-region="${item.region}"
           data-sub="${item.sub}"
           aria-label="Jump to ${item.label}">
          <!-- Connecting Anatomical Leader Line -->
          <line class="leader-line" x1="${labelRight}" y1="${y}" x2="${x - 4}" y2="${y}" />

          <!-- Sculpted Anterior Bone Vertebra -->
          <g class="bone-part">
            ${wingsPath ? `<path class="bone-wings" d="${wingsPath}" fill="${fillRef}" stroke="#9C866A" stroke-width="1.2" stroke-linejoin="round" />` : ''}
            <path class="bone-body" d="${bodyPath}" fill="${fillRef}" stroke="#9C866A" stroke-width="1.35" stroke-linejoin="round" />
            <path class="bone-ridge" d="M ${x - hw * 0.42} ${y - hh + 6} Q ${x} ${y - hh + 9} ${x + hw * 0.42} ${y - hh + 6}" />
            ${detailsMarkup}
          </g>

          <!-- Leader Anchor Point on Center of Vertebra -->
          <circle class="leader-dot" cx="${x - 2}" cy="${y}" r="3.4" />

          <!-- Large Easy-to-Read Clickable Word Selection -->
          <rect class="label-pill" x="${pillX}" y="${pillY}" width="${labelWidth}" height="${pillH}" rx="19" />
          <text class="label-text" x="${labelRight - 16}" y="${y + 5.5}" text-anchor="end">${labelText}</text>
        </g>`;
    }).join('');

    // Authentic Tapered Coccyx Tailbone beneath Lower Sacrum
    const coccyxMarkup = `
      <g class="spine-coccyx" aria-hidden="true">
        <path d="M ${spineX - 20} 809 Q ${spineX} 814 ${spineX + 20} 809 C ${spineX + 16} 822, ${spineX + 11} 832, ${spineX + 8} 839 Q ${spineX} 844 ${spineX - 8} 839 C ${spineX - 11} 832, ${spineX - 16} 822, ${spineX - 20} 809 Z"
              fill="url(#${sacrumGradId})" stroke="#9C866A" stroke-width="1.2" />
        <path d="M ${spineX - 9} 839 Q ${spineX} 843 ${spineX + 9} 839 C ${spineX + 6} 851, ${spineX + 3} 860, ${spineX} 864 C ${spineX - 3} 860, ${spineX - 6} 851, ${spineX - 9} 839 Z"
              fill="url(#${sacrumGradId})" stroke="#9C866A" stroke-width="1.15" />
      </g>`;

    return `
      <svg class="anatomical-spine-svg" data-spine-uid="${uid}" viewBox="0 0 398 878" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Anatomical human spine quick navigation">
        <defs>
          <!-- Horizontal Cylindrical 3D Natural Bone Shading (matches Spine example.webp) -->
          <linearGradient id="${boneGradId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#B9A183"/>
            <stop offset="28%" stop-color="#EEE0CB"/>
            <stop offset="52%" stop-color="#F6ECDC"/>
            <stop offset="78%" stop-color="#DECBA9"/>
            <stop offset="100%" stop-color="#AE9575"/>
          </linearGradient>

          <!-- Warm Sculpted Sacrum Shading -->
          <linearGradient id="${sacrumGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#C8B192"/>
            <stop offset="35%" stop-color="#EBDCC6"/>
            <stop offset="68%" stop-color="#D7C1A2"/>
            <stop offset="100%" stop-color="#A88E6E"/>
          </linearGradient>

          <!-- Active Scroll Section Luminous Ice-Cyan Bone -->
          <linearGradient id="${activeGradId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#58CAE0"/>
            <stop offset="35%" stop-color="#D6F8FF"/>
            <stop offset="65%" stop-color="#A2EAF7"/>
            <stop offset="100%" stop-color="#3DB3CB"/>
          </linearGradient>

          <!-- Hover Light-Up Radiant Glowing Cyan Bone -->
          <linearGradient id="${hoverGradId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0FA3C2"/>
            <stop offset="35%" stop-color="#A4F8FF"/>
            <stop offset="58%" stop-color="#48E6FA"/>
            <stop offset="100%" stop-color="#0A7691"/>
          </linearGradient>

          <!-- Hover Light-Up Warm Radiant Amber-Coral Glow for Sacrum -->
          <linearGradient id="${hoverWarmGradId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#C46638"/>
            <stop offset="38%" stop-color="#FFD4BA"/>
            <stop offset="65%" stop-color="#EF9868"/>
            <stop offset="100%" stop-color="#A94F24"/>
          </linearGradient>
        </defs>

        <!-- Intervertebral Cartilage Discs -->
        ${discsMarkup}

        <!-- Articulated Realistic Vertebrae + Large Clickable Word Labels -->
        ${vertebraeMarkup}

        <!-- Sculpted Coccyx Tailbone -->
        ${coccyxMarkup}
      </svg>`;
  }

  /* ------------------------------------------------------------------------
     2. Build & Wire the Interactive Human Spine Quick-Navigate Menu
     ------------------------------------------------------------------------ */
  function initSpineNavigator() {
    const dockStage = document.getElementById('spine-dock-stage');
    const drawerBody = document.getElementById('spine-drawer-body');
    const mobileFabCode = document.getElementById('mobile-fab-code');
    const drawer = document.getElementById('spine-drawer');
    const backdrop = document.getElementById('spine-drawer-backdrop');

    if (!dockStage || !drawerBody) return;

    // Render identical realistic anatomical spine in both Desktop Dock & Drawer
    dockStage.innerHTML = buildAnatomicalSpineSVG('dock');
    drawerBody.innerHTML = buildAnatomicalSpineSVG('drawer');

    const spineSVGs = [
      dockStage.querySelector('.anatomical-spine-svg'),
      drawerBody.querySelector('.anatomical-spine-svg')
    ].filter(Boolean);

    function applyBoneFill(node, mode) {
      const svg = node.closest('.anatomical-spine-svg');
      const uid = svg?.dataset.spineUid || 'dock';
      const isSacral = node.dataset.region === 'Sacral';
      let grad = isSacral ? `url(#${uid}-sacrum)` : `url(#${uid}-bone)`;
      if (mode === 'hover') {
        grad = isSacral ? `url(#${uid}-hover-warm)` : `url(#${uid}-hover)`;
      } else if (mode === 'active') {
        grad = `url(#${uid}-active)`;
      }
      node.querySelectorAll('.bone-body, .bone-wings').forEach(p => {
        p.setAttribute('fill', grad);
      });
    }

    function setAdjacentDiscsLit(svg, idx, lit) {
      svg.querySelectorAll('.spine-disc-group').forEach(disc => {
        const after = Number(disc.dataset.discAfter);
        const before = Number(disc.dataset.discBefore);
        if (after === idx || before === idx) {
          disc.classList.toggle('lit', lit);
        }
      });
    }

    function openDrawer() {
      drawer.classList.add('open');
      backdrop.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    function closeDrawer() {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('[data-open-spine-drawer]').forEach(btn => {
      btn.addEventListener('click', openDrawer);
    });
    document.querySelectorAll('[data-close-spine-drawer]').forEach(btn => {
      btn.addEventListener('click', closeDrawer);
    });
    backdrop.addEventListener('click', closeDrawer);

    // Switch Tab + Smooth Scroll + Vertebral Alignment Wave Ripple
    function jumpToSection(targetId) {
      navigateToSection(targetId);

      spineSVGs.forEach(svg => {
        const nodes = Array.from(svg.querySelectorAll('.spine-vertebra'));
        const activeIdx = nodes.findIndex(n => n.dataset.target === targetId);
        nodes.forEach((node, i) => {
          const dist = Math.abs(i - activeIdx);
          if (dist <= 3) {
            setTimeout(() => {
              node.classList.remove('ripple');
              void node.getBoundingClientRect();
              node.classList.add('ripple');
              setTimeout(() => node.classList.remove('ripple'), 580);
            }, dist * 55);
          }
        });
      });
    }

    // Wire Hover Light-Up, Focus, Click & Keyboard on Every Vertebra & Word
    spineSVGs.forEach((svg, svgIndex) => {
      const isDrawer = svgIndex === 1;
      svg.querySelectorAll('.spine-vertebra').forEach(node => {
        const idx = Number(node.dataset.idx);

        const lightOn = () => {
          applyBoneFill(node, 'hover');
          setAdjacentDiscsLit(svg, idx, true);
        };

        const lightOff = () => {
          const isActive = node.classList.contains('active');
          applyBoneFill(node, isActive ? 'active' : 'rest');
          setAdjacentDiscsLit(svg, idx, false);
        };

        node.addEventListener('mouseenter', lightOn);
        node.addEventListener('focus', lightOn);
        node.addEventListener('mouseleave', lightOff);
        node.addEventListener('blur', lightOff);

        node.addEventListener('click', () => {
          if (isDrawer) closeDrawer();
          jumpToSection(node.dataset.target);
        });

        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (isDrawer) closeDrawer();
            jumpToSection(node.dataset.target);
          }
        });
      });
    });

    // Scroll Active Vertebra Sync (aware of currently active top page tab)
    function updateActiveSpine(forcedId = null) {
      const scrollTop = window.scrollY;

      const header = document.getElementById('site-header');
      if (header) header.classList.toggle('scrolled', scrollTop > 16);
      const dock = document.getElementById('spine-dock');
      if (dock) dock.classList.toggle('scrolled', scrollTop > 36);

      let current = null;
      if (forcedId) {
        current = DATA.spineNav.find(item => item.id === forcedId) || null;
      }

      if (!current) {
        const visibleSections = DATA.spineNav
          .filter(item => item.tab === activePageTab)
          .map(item => ({ ...item, el: document.getElementById(item.id) }))
          .filter(item => item.el);

        const triggerY = scrollTop + window.innerHeight * 0.34;
        current = visibleSections[0] || DATA.spineNav[0];
        for (const sec of visibleSections) {
          if (sec.el.offsetTop <= triggerY) {
            current = sec;
          }
        }
      }
      if (!current) return;

      spineSVGs.forEach(svg => {
        svg.querySelectorAll('.spine-vertebra').forEach(node => {
          const isMatch = node.dataset.target === current.id;
          node.classList.toggle('active', isMatch);
          if (!node.matches(':hover') && document.activeElement !== node) {
            applyBoneFill(node, isMatch ? 'active' : 'rest');
          }
        });
      });

      if (mobileFabCode) mobileFabCode.textContent = current.boneLabel;
    }

    refreshSpineActiveFn = updateActiveSpine;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSpine();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
    updateActiveSpine();
  }

  /* ------------------------------------------------------------------------
     3. Live Eureka Clinic Open/Closed Status (Central Time)
     ------------------------------------------------------------------------ */
  function initClinicStatus() {
    const statusText = document.getElementById('clinic-status-text');
    const statusDot = document.getElementById('clinic-status-dot');
    const hoursRows = document.querySelectorAll('.hours-table tr[data-day]');

    // Clinic Schedule: [open1, close1, open2, close2] in decimal hours
    const schedule = {
      0: null, // Sun
      1: [8.5, 12, 13.5, 17.5], // Mon 8:30-12, 1:30-5:30
      2: [8.0, 12, 13.5, 17.0], // Tue 8:00-12, 1:30-5:00
      3: [8.5, 12, 13.5, 17.5], // Wed 8:30-12, 1:30-5:30
      4: [8.5, 12, 13.5, 17.5], // Thu 8:30-12, 1:30-5:30
      5: [8.0, 12, 13.5, 17.0], // Fri 8:00-12, 1:30-5:00
      6: null  // Sat
    };

    try {
      const now = new Date();
      const ctString = now.toLocaleString('en-US', { timeZone: 'America/Chicago' });
      const ct = new Date(ctString);
      const day = ct.getDay();
      const hr = ct.getHours() + ct.getMinutes() / 60;

      hoursRows.forEach(tr => {
        if (Number(tr.dataset.day) === day) tr.classList.add('today');
      });

      const todayHours = schedule[day];
      let isOpen = false;
      let msg = 'Eureka Clinic Closed · Reopens Mon 8:30 AM';

      if (todayHours) {
        const [o1, c1, o2, c2] = todayHours;
        if (hr >= o1 && hr < c1) {
          isOpen = true;
          msg = 'Open Now in Eureka · Morning Hours until 12:00 PM';
        } else if (hr >= c1 && hr < o2) {
          isOpen = false;
          msg = 'Lunch Break · Reopens Today at 1:30 PM';
        } else if (hr >= o2 && hr < c2) {
          isOpen = true;
          msg = `Open Now in Eureka · Until ${c2 === 17 ? '5:00 PM' : '5:30 PM'}`;
        } else if (hr < o1) {
          isOpen = false;
          msg = `Opens Today at ${o1 === 8 ? '8:00 AM' : '8:30 AM'}`;
        } else {
          isOpen = false;
          msg = day === 5 ? 'Closed for Weekend · Reopens Mon 8:30 AM' : 'Closed for Today · Call (636) 938-9310';
        }
      }

      if (statusText) statusText.textContent = msg;
      if (statusDot) statusDot.classList.toggle('closed', !isOpen);
    } catch {
      if (statusText) statusText.textContent = 'Mon–Fri Eureka Hours · (636) 938-9310';
    }
  }

  /* ------------------------------------------------------------------------
     4. Render Trending Therapies & Deep-Dive Modal
     ------------------------------------------------------------------------ */
  function initTrendingTherapies() {
    const grid = document.getElementById('therapies-grid');
    const modal = document.getElementById('therapy-modal');
    const modalContent = document.getElementById('therapy-modal-content');
    if (!grid || !modal || !modalContent) return;

    grid.innerHTML = DATA.trendingTherapies.map(t => `
      <article class="therapy-card reveal">
        <div>
          <div class="therapy-top-meta">
            <span class="therapy-badge">${t.badge}</span>
            <span class="therapy-tag">${t.tag}</span>
          </div>
          <h3>${t.title}</h3>
          <p>${t.shortDesc}</p>
          <div class="therapy-meta-row">
            <span class="meta-chip">⏱ ${t.duration}</span>
            <span class="meta-chip">${t.nonInvasive}</span>
          </div>
        </div>
        <div class="therapy-card-footer">
          <button type="button" class="text-action-btn" data-open-therapy="${t.id}">
            Explore Protocol <span aria-hidden="true">→</span>
          </button>
          <button type="button" class="btn btn-sm btn-outline" data-book-service="${t.serviceValue}">
            Request
          </button>
        </div>
      </article>
    `).join('');

    function openTherapyModal(id) {
      const t = DATA.trendingTherapies.find(item => item.id === id);
      if (!t) return;
      modalContent.innerHTML = `
        <span class="therapy-badge" style="margin-bottom:12px;display:inline-block;">${t.badge} · ${t.tag}</span>
        <h3 style="font-family:var(--font-serif);font-size:1.85rem;margin-bottom:10px;">${t.title}</h3>
        <p style="color:var(--text-body);margin-bottom:18px;">${t.fullDesc}</p>
        <div class="therapy-meta-row" style="margin-bottom:20px;">
          <span class="meta-chip">⏱ ${t.duration}</span>
          <span class="meta-chip">🩺 ${t.providers}</span>
        </div>
        <h4 style="font-size:.95rem;margin-bottom:8px;">Key Clinical Benefits</h4>
        <ul class="check-list" style="margin-top:8px;">
          ${t.benefits.map(b => `<li>${b}</li>`).join('')}
        </ul>
        <h4 style="font-size:.95rem;margin-bottom:10px;">Commonly Treated Conditions</h4>
        <div class="condition-tags" style="margin-bottom:22px;">
          ${t.conditions.map(c => `<span class="condition-tag">${c}</span>`).join('')}
        </div>
        ${t.quote ? `
          <div class="greek-callout" style="margin-bottom:22px;">
            “${t.quote.text}”<br>
            <strong style="font-size:.82rem;color:var(--accent-dark);">— ${t.quote.author}</strong>
          </div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="btn btn-primary" data-book-from-modal="${t.serviceValue}">
            Request ${t.title} Consultation
          </button>
          <a href="tel:636-938-9310" class="btn btn-outline">Call (636) 938-9310</a>
        </div>
      `;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeTherapyModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    grid.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-therapy]');
      if (openBtn) {
        openTherapyModal(openBtn.dataset.openTherapy);
        return;
      }
      const bookBtn = e.target.closest('[data-book-service]');
      if (bookBtn) {
        prefillAndScrollBooking(bookBtn.dataset.bookService);
      }
    });

    modalContent.addEventListener('click', (e) => {
      const bookBtn = e.target.closest('[data-book-from-modal]');
      if (bookBtn) {
        closeTherapyModal();
        prefillAndScrollBooking(bookBtn.dataset.bookFromModal);
      }
    });

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', closeTherapyModal);
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeTherapyModal();
    });

    // Global Escape Key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeTherapyModal();
        document.getElementById('spine-drawer')?.classList.remove('open');
        document.getElementById('spine-drawer-backdrop')?.classList.remove('open');
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Render 7 Chiropractic Techniques
     ------------------------------------------------------------------------ */
  function initChiropracticTechniques() {
    const list = document.getElementById('techniques-list');
    if (!list) return;
    list.innerHTML = DATA.chiropracticTechniques.map(t => `
      <div class="technique-row reveal">
        <div class="tech-num">${t.num}</div>
        <div>
          <div class="tech-head">
            <h4>${t.name}</h4>
            <span class="tech-cat">${t.category}</span>
          </div>
          <p>${t.desc}</p>
        </div>
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     6. Interactive Conditions We Treat Filter & Matcher
     ------------------------------------------------------------------------ */
  function initConditionsMatcher() {
    const grid = document.getElementById('conditions-grid');
    const pills = document.querySelectorAll('#condition-filters .filter-pill');
    const search = document.getElementById('condition-search');
    if (!grid) return;

    let activeRegion = 'all';
    let query = '';

    function render() {
      const q = query.trim().toLowerCase();
      const filtered = DATA.conditions.filter(c => {
        const regionMatch = activeRegion === 'all' || c.region === activeRegion;
        const textMatch = !q ||
          c.name.toLowerCase().includes(q) ||
          c.therapies.some(th => th.toLowerCase().includes(q));
        return regionMatch && textMatch;
      });

      if (!filtered.length) {
        grid.innerHTML = `
          <div style="grid-column:1/-1;background:var(--bg-surface);border:1px solid var(--border);border-radius:16px;padding:28px;text-align:center;">
            <p style="margin:0 0 12px;font-weight:600;">Don’t see your exact symptom listed?</p>
            <p style="margin:0 0 16px;font-size:.9rem;color:var(--text-body);">Our doctors evaluate a wide range of acute, chronic, and sports-related musculoskeletal issues.</p>
            <a href="tel:636-938-9310" class="btn btn-primary btn-sm">Call (636) 938-9310 to Ask</a>
          </div>`;
        return;
      }

      grid.innerHTML = filtered.map(c => `
        <div class="condition-card">
          <div>
            <h4>${c.name}</h4>
            <div class="condition-tags" style="margin-top:10px;">
              ${c.therapies.map(t => `<span class="condition-tag">${t}</span>`).join('')}
            </div>
          </div>
          <button type="button" class="text-action-btn" style="font-size:.8rem;" data-book-condition="${c.name}">
            Schedule Evaluation <span aria-hidden="true">→</span>
          </button>
        </div>
      `).join('');
    }

    pills.forEach(btn => {
      btn.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        activeRegion = btn.dataset.region;
        render();
      });
    });

    if (search) {
      search.addEventListener('input', (e) => {
        query = e.target.value;
        render();
      });
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-book-condition]');
      if (!btn) return;
      prefillAndScrollBooking('Chiropractic Care', `Evaluation for: ${btn.dataset.bookCondition}`);
    });

    render();
  }

  /* ------------------------------------------------------------------------
     7. Training Plans Switcher & Studio Tabs
     ------------------------------------------------------------------------ */
  function initTrainingAndStudio() {
    const trainingContainer = document.getElementById('training-tab-content');
    const trainingTabs = document.querySelectorAll('#training-tabs .seg-tab');

    function renderTraining(mode) {
      if (!trainingContainer) return;
      if (mode === 'memberships') {
        trainingContainer.innerHTML = `
          <div class="pricing-grid">
            ${DATA.trainingPlans.memberships.map(p => `
              <div class="price-card ${p.highlight ? 'featured' : ''}">
                ${p.badge ? `<span class="price-badge">${p.badge}</span>` : ''}
                <div>
                  <h4 style="margin:0;font-size:1.1rem;">${p.name}</h4>
                  <div class="price-amount">${p.price}<span> ${p.period}</span></div>
                  <p style="font-size:.86rem;opacity:${p.highlight ? '.84' : '1'};color:${p.highlight ? '#CBD9E6' : 'var(--text-body)'};margin:0;">${p.desc}</p>
                  <ul class="check-list">
                    ${p.features.map(f => `<li>${f}</li>`).join('')}
                  </ul>
                </div>
                <button type="button" class="btn ${p.highlight ? 'btn-primary' : 'btn-outline'}" style="width:100%;" data-book-plan="${p.name}">
                  Get Started
                </button>
              </div>
            `).join('')}
          </div>
          <p style="font-size:.8rem;color:var(--text-muted);margin-top:16px;">
            Note: Training plans are registered to one individual (cannot be shared). 24-hour advance notice required for cancellations.
          </p>`;
      } else {
        trainingContainer.innerHTML = `
          <div class="sessions-grid">
            ${DATA.trainingPlans.sessions.map(s => `
              <div class="session-card">
                <div>
                  <div class="session-head">
                    <h4 style="margin:0;font-size:1rem;">${s.name}</h4>
                    <span class="session-price">${s.price}</span>
                  </div>
                  <div style="font-family:var(--font-mono);font-size:.72rem;color:var(--accent);margin:6px 0;">📍 ${s.location}</div>
                  <p style="margin:0;font-size:.85rem;color:var(--text-body);">${s.note}</p>
                </div>
                <button type="button" class="text-action-btn" style="font-size:.82rem;" data-book-plan="${s.name}">
                  Inquire / Book <span aria-hidden="true">→</span>
                </button>
              </div>
            `).join('')}
          </div>`;
      }
    }

    trainingTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        trainingTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderTraining(tab.dataset.tab);
      });
    });

    if (trainingContainer) {
      trainingContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-book-plan]');
        if (!btn) return;
        prefillAndScrollBooking('Sports Performance', `Interested in: ${btn.dataset.bookPlan}`);
      });
      renderTraining('memberships');
    }

    // Studio Tabs
    const studioTabs = document.querySelectorAll('#studio-tabs .seg-tab');
    const studioPanels = document.querySelectorAll('[data-studio-panel]');
    studioTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        studioTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.studioTab;
        studioPanels.forEach(panel => {
          panel.style.display = panel.dataset.studioPanel === target ? 'block' : 'none';
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Render Doctors, Staff & Testimonials
     ------------------------------------------------------------------------ */
  function initTeamAndReviews() {
    const docGrid = document.getElementById('doctors-grid');
    if (docGrid) {
      docGrid.innerHTML = DATA.doctors.map(d => `
        <article class="doctor-card reveal">
          <div class="doc-photo-frame">
            <img src="${d.photo}" alt="${d.name}" style="object-position:${d.photoPos || '50% 15%'};" />
          </div>
          <div class="doc-header">
            <div>
              <h3>${d.name}</h3>
              <div class="doc-role">${d.role}</div>
            </div>
          </div>
          <div class="doc-edu">🎓 ${d.education}</div>
          <div class="cred-tags">
            ${d.credentials.map(c => `<span class="cred-tag">${c}</span>`).join('')}
          </div>
          <p class="doc-bio">${d.bio}</p>
          <p class="doc-community"><strong>Eureka Roots & Life:</strong> ${d.community}</p>
        </article>
      `).join('');
    }

    const staffGrid = document.getElementById('support-team-grid');
    if (staffGrid) {
      staffGrid.innerHTML = DATA.supportTeam.map(m => `
        <div class="team-mini-card reveal">
          ${m.photo ? `
            <div class="team-photo-frame">
              <img src="${m.photo}" alt="${m.name} — ${m.role}" style="object-position:${m.photoPos || '50% 15%'};" />
            </div>` : ''}
          <div class="team-mini-body">
            <div class="team-mini-group">${m.group}</div>
            <h4>${m.name}</h4>
            <div class="team-mini-role">${m.role}</div>
            <p>${m.detail}</p>
            ${m.link ? `<a href="${m.link}" target="_blank" rel="noopener" class="text-action-btn" style="font-size:.78rem;margin-top:10px;">${m.linkLabel} →</a>` : ''}
          </div>
        </div>
      `).join('');
    }

    const reviewsGrid = document.getElementById('reviews-grid');
    if (reviewsGrid) {
      reviewsGrid.innerHTML = DATA.testimonials.map(r => `
        <article class="review-card reveal">
          <div>
            <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p class="review-quote" style="margin-top:10px;">“${r.quote}”</p>
          </div>
          <div>
            <div class="review-author">${r.author}</div>
            <div class="review-tag">${r.tag}</div>
          </div>
        </article>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     9. New Patient Interactive Checklist
     ------------------------------------------------------------------------ */
  function initChecklist() {
    const checks = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    const counter = document.getElementById('checklist-counter');
    if (!checks.length || !counter) return;

    function update() {
      let done = 0;
      checks.forEach(cb => {
        const label = cb.closest('.checklist-item');
        if (cb.checked) {
          done++;
          label?.classList.add('checked');
        } else {
          label?.classList.remove('checked');
        }
      });
      counter.textContent = done === checks.length
        ? 'All 5 items ready for your first visit!'
        : `${done} of ${checks.length} items packed`;
    }

    checks.forEach(cb => cb.addEventListener('change', update));
    update();
  }

  /* ------------------------------------------------------------------------
     10. Wellness Knowledge Hub (FAQs, Searchable 24-Term Glossary, Articles)
     ------------------------------------------------------------------------ */
  function initWellnessHub() {
    const hubTabs = document.querySelectorAll('#hub-tabs .seg-tab');
    const hubPanels = document.querySelectorAll('[data-hub-panel]');
    hubTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        hubTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.hubTab;
        hubPanels.forEach(p => {
          p.style.display = p.dataset.hubPanel === target ? 'block' : 'none';
        });
      });
    });

    // FAQs with sub-category filter
    const faqList = document.getElementById('faq-list');
    const faqPills = document.querySelectorAll('#faq-cat-pills .filter-pill');
    let activeFaqCat = 'all';

    function renderFaqs() {
      if (!faqList) return;
      const items = activeFaqCat === 'all'
        ? DATA.faqs
        : DATA.faqs.filter(f => f.cat === activeFaqCat);

      faqList.innerHTML = items.map((f, idx) => `
        <div class="faq-item ${idx === 0 ? 'open' : ''}">
          <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span>${f.q}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </button>
          <div class="faq-a">
            <div class="faq-a-inner">${f.a}</div>
          </div>
        </div>
      `).join('');
    }

    if (faqList) {
      faqList.addEventListener('click', (e) => {
        const qBtn = e.target.closest('.faq-q');
        if (!qBtn) return;
        const item = qBtn.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        qBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    faqPills.forEach(pill => {
      pill.addEventListener('click', () => {
        faqPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeFaqCat = pill.dataset.faqCat;
        renderFaqs();
      });
    });
    renderFaqs();

    // 24-Term Searchable Glossary
    const glossaryGrid = document.getElementById('glossary-grid');
    const glossarySearch = document.getElementById('glossary-search');
    const glossaryCount = document.getElementById('glossary-count');

    function renderGlossary(q = '') {
      if (!glossaryGrid) return;
      const term = q.trim().toLowerCase();
      const list = DATA.glossary.filter(g =>
        !term || g.term.toLowerCase().includes(term) || g.def.toLowerCase().includes(term)
      );
      if (glossaryCount) glossaryCount.textContent = `Showing ${list.length} of ${DATA.glossary.length} clinical terms`;
      glossaryGrid.innerHTML = list.map(g => `
        <article class="glossary-card">
          <h4>${g.term}</h4>
          <p>${g.def}</p>
        </article>
      `).join('');
    }

    if (glossarySearch) {
      glossarySearch.addEventListener('input', (e) => renderGlossary(e.target.value));
    }
    renderGlossary();

    // Featured Clinical Articles & Library Categories
    const articlesGrid = document.getElementById('articles-grid');
    if (articlesGrid) {
      articlesGrid.innerHTML = DATA.articles.map(a => `
        <article class="article-card">
          <div>
            <div style="display:flex;justify-content:space-between;gap:8px;font-size:.72rem;font-family:var(--font-mono);color:var(--accent);margin-bottom:8px;">
              <span>${a.category}</span>
              <span style="color:var(--text-muted);">${a.date}</span>
            </div>
            <h4 style="font-family:var(--font-serif);font-size:1.18rem;font-weight:500;margin-bottom:8px;">${a.title}</h4>
            <p style="font-size:.86rem;color:var(--text-body);margin:0;">${a.summary}</p>
          </div>
          <div style="font-size:.78rem;color:var(--text-muted);padding-top:10px;border-top:1px solid var(--border);">
            By <strong>${a.author}</strong>
          </div>
        </article>
      `).join('');
    }

    const catBar = document.getElementById('library-categories');
    if (catBar) {
      catBar.innerHTML = DATA.libraryCategories.map(c => `
        <span class="meta-chip">${c.name} (${c.count})</span>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     11. Appointment Request Form & Prefill Helper
     ------------------------------------------------------------------------ */
  function prefillAndScrollBooking(serviceName, noteText = '') {
    navigateToSection('contact');
    if (serviceName) {
      document.querySelectorAll('#booking-form input[name="services"]').forEach(cb => {
        if (cb.value === serviceName) cb.checked = true;
      });
    }
    if (noteText) {
      const notes = document.getElementById('bk-notes');
      if (notes) notes.value = noteText;
    }
    setTimeout(() => document.getElementById('bk-first')?.focus(), 550);
  }

  window.prefillAndScrollBooking = prefillAndScrollBooking;

  function initBookingForm() {
    const form = document.getElementById('booking-form');
    const feedback = document.getElementById('booking-feedback');
    if (!form || !feedback) return;

    // Quick buttons across page
    document.querySelectorAll('[data-jump-book]').forEach(btn => {
      btn.addEventListener('click', () => {
        prefillAndScrollBooking(btn.dataset.jumpBook || '');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const first = form.querySelector('#bk-first').value.trim();
      const phone = form.querySelector('#bk-phone').value.trim();
      const checked = Array.from(form.querySelectorAll('input[name="services"]:checked')).map(i => i.value);

      feedback.style.display = 'block';
      feedback.innerHTML = `
        <div style="background:#EDF7F4;border:1px solid rgba(47,125,109,.35);color:#16473C;padding:18px 20px;border-radius:14px;margin-top:16px;">
          <strong style="display:block;font-size:1rem;margin-bottom:4px;">Thank you, ${first || 'friend'}! Request Ready.</strong>
          <p style="margin:0 0 10px;font-size:.88rem;">
            Our Eureka team will call you at <strong>${phone}</strong> to confirm your appointment${checked.length ? ` for <strong>${checked.join(', ')}</strong>` : ''} and review insurance coverage.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="https://intake.mychirotouch.com/en-US/?clinic=CCP0033" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Complete Online Intake (MyChiroTouch)</a>
            <a href="tel:636-938-9310" class="btn btn-sm btn-outline">Need Same-Day? Call (636) 938-9310</a>
          </div>
        </div>
      `;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     12. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    els.forEach(el => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initTopPageTabs();
    initClinicStatus();
    initTrendingTherapies();
    initChiropracticTechniques();
    initConditionsMatcher();
    initTrainingAndStudio();
    initTeamAndReviews();
    initChecklist();
    initWellnessHub();
    initBookingForm();
    initSpineNavigator();
    initScrollReveals();
  });
})();
