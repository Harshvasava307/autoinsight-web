/**
 * Shared vanilla JavaScript for navigation, centralized GitHub link binding,
 * interactive workflow diagrams, feature/roadmap filtering, architecture inspection,
 * and the documentation portal. Compatible with file:// and static hosting (Vercel).
 */

(function () {
  'use strict';

  var cfg = window.AUTOINSIGHT_CONFIG || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function statusSlug(status) {
    return String(status || 'Planned')
      .toLowerCase()
      .replace(/\s+/g, '-');
  }

  function renderStatusBadge(status) {
    return (
      '<span class="status-badge status-' +
      escapeHtml(statusSlug(status)) +
      '"><span class="status-dot" aria-hidden="true"></span>' +
      escapeHtml(status) +
      '</span>'
    );
  }

  function initGlobalLinksAndMenu() {
    var site = cfg.site || {};
    var githubLinks = document.querySelectorAll('[data-github-link]');
    githubLinks.forEach(function (el) {
      if (site.githubUrl) el.setAttribute('href', site.githubUrl);
      if (site.isGithubPlaceholder) {
        el.setAttribute('title', 'Placeholder URL — configure site.githubUrl in js/config.js');
      }
    });

    var contactLinks = document.querySelectorAll('[data-contact-link]');
    contactLinks.forEach(function (el) {
      if (site.contactUrl) el.setAttribute('href', site.contactUrl);
    });

    var placeholderNotes = document.querySelectorAll('[data-github-placeholder-note]');
    placeholderNotes.forEach(function (el) {
      el.style.display = site.isGithubPlaceholder ? '' : 'none';
    });

    var yearEls = document.querySelectorAll('[data-current-year]');
    var year = new Date().getFullYear();
    yearEls.forEach(function (el) {
      el.textContent = String(year);
    });

    // Mobile drawer toggle
    var menuBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      var iconOpen = menuBtn.querySelector('[data-icon-open]');
      var iconClose = menuBtn.querySelector('[data-icon-close]');

      function setOpen(open) {
        drawer.classList.toggle('open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        if (iconOpen) iconOpen.style.display = open ? 'none' : '';
        if (iconClose) iconClose.style.display = open ? '' : 'none';
      }

      menuBtn.addEventListener('click', function () {
        setOpen(!drawer.classList.contains('open'));
      });

      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          setOpen(false);
        }
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setOpen(false);
        });
      });
    }
  }

  function initWorkflowWidget() {
    var root = document.getElementById('workflow-widget');
    if (!root || !Array.isArray(cfg.workflowSteps)) return;

    var steps = cfg.workflowSteps;
    var activeIndex = 0;

    function render() {
      var current = steps[activeIndex] || steps[0];
      var tabsHtml = steps
        .map(function (item, idx) {
          var isActive = idx === activeIndex;
          return (
            '<button type="button" role="tab" aria-selected="' +
            (isActive ? 'true' : 'false') +
            '" class="workflow-step-btn' +
            (isActive ? ' active' : '') +
            '" data-step-idx="' +
            idx +
            '">' +
            '<span class="workflow-step-num">' +
            escapeHtml(item.step) +
            '</span>' +
            '<span class="workflow-step-title">' +
            escapeHtml(item.title) +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      root.innerHTML =
        '<div class="workflow-wrapper">' +
        '<div class="workflow-steps" role="tablist" aria-label="AutoInsight AI workflow stages">' +
        tabsHtml +
        '</div>' +
        '<div class="workflow-detail-box" role="tabpanel">' +
        '<div style="flex: 1 1 420px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:8px;">' +
        '<strong style="font-size:1.05rem;color:var(--text-primary);">' +
        escapeHtml(current.step + ': ' + current.title) +
        '</strong>' +
        renderStatusBadge(current.status) +
        '</div>' +
        '<p style="font-size:0.95rem;">' +
        escapeHtml(current.summary) +
        '</p>' +
        '</div>' +
        '<div><span class="module-tag">' +
        escapeHtml(current.module) +
        '</span></div>' +
        '</div>' +
        '</div>';

      root.querySelectorAll('[data-step-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeIndex = Number(btn.getAttribute('data-step-idx'));
          render();
        });
      });
    }

    render();
  }

  function initFeaturesPage() {
    var container = document.getElementById('features-sections-root');
    var filtersRoot = document.getElementById('features-filter-pills');
    if (!container || !filtersRoot || !Array.isArray(cfg.featureSections)) return;

    var filters = ['All', 'Available', 'In Development', 'Planned'];
    var activeFilter = 'All';

    function renderFilters() {
      filtersRoot.innerHTML = filters
        .map(function (label) {
          var active = label === activeFilter;
          return (
            '<button type="button" class="filter-pill' +
            (active ? ' active' : '') +
            '" data-feature-filter="' +
            escapeHtml(label) +
            '">' +
            escapeHtml(label) +
            '</button>'
          );
        })
        .join('');

      filtersRoot.querySelectorAll('[data-feature-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeFilter = btn.getAttribute('data-feature-filter');
          renderFilters();
          renderSections();
        });
      });
    }

    function renderSections() {
      var html = cfg.featureSections
        .map(function (section) {
          var items =
            activeFilter === 'All'
              ? section.features
              : section.features.filter(function (f) {
                  return f.status === activeFilter;
                });

          if (!items.length) return '';

          var cards = items
            .map(function (feat) {
              return (
                '<article class="card feature-card">' +
                '<div class="feature-card-top">' +
                '<div class="icon-box" aria-hidden="true">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 15v-3M12 15V9M16 15v-5"></path></svg>' +
                '</div>' +
                renderStatusBadge(feat.status) +
                '</div>' +
                '<div>' +
                '<h3 style="font-size:1.12rem;margin-bottom:8px;">' +
                escapeHtml(feat.title) +
                '</h3>' +
                '<p style="font-size:0.94rem;">' +
                escapeHtml(feat.explanation) +
                '</p>' +
                '</div>' +
                '<div><span class="module-tag">' +
                escapeHtml(feat.moduleRef) +
                '</span></div>' +
                '<div class="feature-usecase"><strong>Practical use case:</strong> ' +
                escapeHtml(feat.useCase) +
                '</div>' +
                '</article>'
              );
            })
            .join('');

          return (
            '<section aria-labelledby="sec-' +
            escapeHtml(section.id) +
            '">' +
            '<div style="margin-bottom:20px;">' +
            '<h2 id="sec-' +
            escapeHtml(section.id) +
            '" style="font-size:1.5rem;margin-bottom:6px;">' +
            escapeHtml(section.category) +
            '</h2>' +
            '<p style="color:var(--text-muted);">' +
            escapeHtml(section.summary) +
            '</p>' +
            '</div>' +
            '<div class="grid-2">' +
            cards +
            '</div>' +
            '</section>'
          );
        })
        .join('');

      container.innerHTML = html;
    }

    renderFilters();
    renderSections();
  }

  function initArchitectureDiagram() {
    var root = document.getElementById('architecture-diagram-root');
    if (!root || !Array.isArray(cfg.architectureLayers)) return;

    var layers = cfg.architectureLayers;
    var selectedId = layers[0].id;

    function render() {
      var selected =
        layers.find(function (l) {
          return l.id === selectedId;
        }) || layers[0];

      var listHtml = layers
        .map(function (layer, index) {
          var active = layer.id === selected.id;
          var arrow =
            index < layers.length - 1
              ? '<div class="arch-connector" aria-hidden="true">' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>' +
                '</div>'
              : '';
          return (
            '<div>' +
            '<button type="button" class="arch-layer-btn' +
            (active ? ' active' : '') +
            '" data-layer-id="' +
            escapeHtml(layer.id) +
            '">' +
            '<div>' +
            '<div style="font-size:11.5px;font-weight:700;color:#2563eb;">LAYER ' +
            escapeHtml(layer.layerNumber) +
            '</div>' +
            '<div style="font-size:1rem;font-weight:700;color:#0f172a;">' +
            escapeHtml(layer.title) +
            '</div>' +
            '</div>' +
            renderStatusBadge('Completed') +
            '</button>' +
            arrow +
            '</div>'
          );
        })
        .join('');

      var modsHtml = selected.modules
        .map(function (mod) {
          return '<span class="module-tag">' + escapeHtml(mod) + '</span>';
        })
        .join('');

      var respHtml = selected.responsibilities
        .map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        })
        .join('');

      root.innerHTML =
        '<div class="grid-2" style="align-items:start;">' +
        '<div class="arch-layer-list">' +
        listHtml +
        '</div>' +
        '<aside class="card" style="position:sticky;top:94px;">' +
        '<div style="font-size:12px;font-weight:700;color:#2563eb;margin-bottom:6px;">LAYER ' +
        escapeHtml(selected.layerNumber) +
        ' DETAILS</div>' +
        '<h3 style="font-size:1.3rem;margin-bottom:10px;">' +
        escapeHtml(selected.title) +
        '</h3>' +
        '<p style="margin-bottom:16px;font-size:0.95rem;">' +
        escapeHtml(selected.summary) +
        '</p>' +
        '<div style="margin-bottom:16px;">' +
        '<div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:8px;">Verified Source Modules</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
        modsHtml +
        '</div>' +
        '</div>' +
        '<div>' +
        '<div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:8px;">Layer Responsibilities</div>' +
        '<ul style="margin:0;padding-left:18px;display:grid;gap:6px;color:var(--text-secondary);font-size:0.92rem;">' +
        respHtml +
        '</ul>' +
        '</div>' +
        '</aside>' +
        '</div>';

      root.querySelectorAll('[data-layer-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedId = btn.getAttribute('data-layer-id');
          render();
        });
      });
    }

    render();
  }

  function initRoadmapPage() {
    var summaryRoot = document.getElementById('roadmap-progress-summary');
    var filtersRoot = document.getElementById('roadmap-filter-pills');
    var timelineRoot = document.getElementById('roadmap-timeline-root');
    if (!Array.isArray(cfg.roadmapStages)) return;

    var stages = cfg.roadmapStages;
    var tracked = stages.filter(function (s) {
      return s.status !== 'Future Possibilities';
    });
    var completed = tracked.filter(function (s) {
      return s.status === 'Completed';
    }).length;
    var inProgress = tracked.filter(function (s) {
      return s.status === 'In Progress';
    }).length;
    var planned = tracked.filter(function (s) {
      return s.status === 'Planned';
    }).length;
    var futureCount = stages.length - tracked.length;
    var percentage = tracked.length ? Math.round((completed / tracked.length) * 100) : 0;

    // Also hydrate Home progress cards if present
    var elComp = document.querySelector('[data-roadmap-completed]');
    var elProg = document.querySelector('[data-roadmap-inprogress]');
    var elPlan = document.querySelector('[data-roadmap-planned]');
    var elPct = document.querySelector('[data-roadmap-percentage]');
    if (elComp) elComp.textContent = String(completed);
    if (elProg) elProg.textContent = String(inProgress);
    if (elPlan) elPlan.textContent = String(planned);
    if (elPct) elPct.textContent = percentage + '%';

    if (summaryRoot) {
      summaryRoot.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;margin-bottom:12px;">' +
        '<div>' +
        '<h2 style="font-size:1.25rem;margin-bottom:4px;">Verified Milestone Overview</h2>' +
        '<p style="font-size:0.92rem;color:var(--text-muted);">Calculated from ' +
        tracked.length +
        ' tracked milestone groups (' +
        completed +
        ' Completed, ' +
        inProgress +
        ' In Progress, ' +
        planned +
        ' Planned; plus ' +
        futureCount +
        ' Future Possibilities entry).</p>' +
        '</div>' +
        '<strong style="font-size:1.35rem;color:var(--accent-primary);">' +
        percentage +
        '% Completed</strong>' +
        '</div>' +
        '<div class="progress-track" role="progressbar" aria-valuenow="' +
        percentage +
        '" aria-valuemin="0" aria-valuemax="100" aria-label="Tracked roadmap completion percentage">' +
        '<div class="progress-fill" style="width:' +
        percentage +
        '%;"></div>' +
        '</div>';
    }

    if (!filtersRoot || !timelineRoot) return;

    var filters = ['All', 'Completed', 'In Progress', 'Planned', 'Future Possibilities'];
    var activeFilter = 'All';

    function renderFilters() {
      filtersRoot.innerHTML = filters
        .map(function (label) {
          var active = label === activeFilter;
          return (
            '<button type="button" class="filter-pill' +
            (active ? ' active' : '') +
            '" data-roadmap-filter="' +
            escapeHtml(label) +
            '">' +
            escapeHtml(label) +
            '</button>'
          );
        })
        .join('');

      filtersRoot.querySelectorAll('[data-roadmap-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeFilter = btn.getAttribute('data-roadmap-filter');
          renderFilters();
          renderTimeline();
        });
      });
    }

    function renderTimeline() {
      var list =
        activeFilter === 'All'
          ? stages
          : stages.filter(function (s) {
              return s.status === activeFilter;
            });

      timelineRoot.innerHTML = list
        .map(function (stage) {
          var checkColor = stage.status === 'Completed' ? '#047857' : '#64748b';
          var delivHtml = stage.deliverables
            .map(function (d) {
              return (
                '<li style="display:flex;align-items:flex-start;gap:8px;font-size:0.9rem;color:var(--text-secondary);">' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="' +
                checkColor +
                '" stroke-width="2" style="flex-shrink:0;margin-top:3px;" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>' +
                '<span>' +
                escapeHtml(d) +
                '</span>' +
                '</li>'
              );
            })
            .join('');

          return (
            '<article class="card timeline-card">' +
            '<div class="timeline-stage-box">' +
            '<div class="timeline-stage-label">Milestone</div>' +
            '<div class="timeline-stage-num">' +
            escapeHtml(stage.stage) +
            '</div>' +
            '</div>' +
            '<div>' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">' +
            '<h3 style="font-size:1.22rem;">' +
            escapeHtml(stage.title) +
            '</h3>' +
            renderStatusBadge(stage.status) +
            '</div>' +
            '<p style="margin-bottom:14px;font-size:0.95rem;">' +
            escapeHtml(stage.description) +
            '</p>' +
            '<ul style="margin:0;padding:0;list-style:none;display:grid;gap:7px;">' +
            delivHtml +
            '</ul>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    renderFilters();
    renderTimeline();
  }

  function initDocumentationPortal() {
    var sidebarRoot = document.getElementById('docs-sidebar-root');
    var contentRoot = document.getElementById('docs-content-root');
    if (!sidebarRoot || !contentRoot || !Array.isArray(cfg.docCategories) || !cfg.docPages) return;

    var activeId = 'introduction';

    function renderSidebar() {
      sidebarRoot.innerHTML = cfg.docCategories
        .map(function (group) {
          var btns = group.items
            .map(function (item) {
              var active = item.id === activeId;
              return (
                '<button type="button" class="docs-nav-btn' +
                (active ? ' active' : '') +
                '" data-doc-id="' +
                escapeHtml(item.id) +
                '">' +
                escapeHtml(item.title) +
                '</button>'
              );
            })
            .join('');
          return '<div class="docs-cat-title">' + escapeHtml(group.category) + '</div>' + btns;
        })
        .join('');

      sidebarRoot.querySelectorAll('[data-doc-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeId = btn.getAttribute('data-doc-id');
          renderSidebar();
          renderArticle();
        });
      });
    }

    function renderArticle() {
      var doc = cfg.docPages[activeId] || cfg.docPages.introduction;
      var blocksHtml = doc.blocks
        .map(function (block, idx) {
          if (block.type === 'p') {
            return '<p style="font-size:0.96rem;line-height:1.72;">' + escapeHtml(block.text) + '</p>';
          }
          if (block.type === 'note') {
            return (
              '<div class="notice-banner">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;margin-top:2px;" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' +
              '<span>' +
              escapeHtml(block.text) +
              '</span></div>'
            );
          }
          if (block.type === 'code') {
            return (
              '<div class="code-block">' +
              '<div class="code-header">' +
              '<span>' +
              escapeHtml(block.label + ' · ' + block.language) +
              '</span>' +
              '<button type="button" class="code-copy-btn" data-copy-idx="' +
              idx +
              '">Copy</button>' +
              '</div>' +
              '<pre class="code-pre"><code>' +
              escapeHtml(block.code) +
              '</code></pre>' +
              '</div>'
            );
          }
          if (block.type === 'list') {
            var lis = block.items
              .map(function (it) {
                return '<li>' + escapeHtml(it) + '</li>';
              })
              .join('');
            return (
              '<div>' +
              (block.title
                ? '<h3 style="font-size:1.05rem;margin-bottom:10px;">' + escapeHtml(block.title) + '</h3>'
                : '') +
              '<ul style="margin:0;padding-left:20px;display:grid;gap:8px;color:var(--text-secondary);font-size:0.95rem;">' +
              lis +
              '</ul></div>'
            );
          }
          if (block.type === 'table') {
            var ths = block.headers
              .map(function (h) {
                return '<th>' + escapeHtml(h) + '</th>';
              })
              .join('');
            var trs = block.rows
              .map(function (row) {
                var tds = row
                  .map(function (cell, cIdx) {
                    return (
                      '<td' +
                      (cIdx === 0 ? ' style="font-weight:600;color:var(--text-primary);"' : '') +
                      '>' +
                      escapeHtml(cell) +
                      '</td>'
                    );
                  })
                  .join('');
                return '<tr>' + tds + '</tr>';
              })
              .join('');
            return (
              '<div class="docs-table-wrap"><table class="docs-table"><thead><tr>' +
              ths +
              '</tr></thead><tbody>' +
              trs +
              '</tbody></table></div>'
            );
          }
          return '';
        })
        .join('');

      contentRoot.innerHTML =
        '<div style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--accent-primary);margin-bottom:6px;">' +
        escapeHtml(doc.category) +
        '</div>' +
        '<h2 style="font-size:1.85rem;margin-bottom:12px;">' +
        escapeHtml(doc.title) +
        '</h2>' +
        '<p style="font-size:1.03rem;color:var(--text-secondary);margin-bottom:24px;">' +
        escapeHtml(doc.lead) +
        '</p>' +
        '<div style="display:grid;gap:18px;">' +
        blocksHtml +
        '</div>';

      contentRoot.querySelectorAll('[data-copy-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var block = doc.blocks[Number(btn.getAttribute('data-copy-idx'))];
          if (!block || !navigator.clipboard) return;
          navigator.clipboard.writeText(block.code).then(function () {
            btn.textContent = 'Copied';
            setTimeout(function () {
              btn.textContent = 'Copy';
            }, 1600);
          });
        });
      });
    }

    renderSidebar();
    renderArticle();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initGlobalLinksAndMenu();
    initWorkflowWidget();
    initFeaturesPage();
    initArchitectureDiagram();
    initRoadmapPage();
    initDocumentationPortal();
  });
})();
