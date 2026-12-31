(() => {
  'use strict';
  let mounted = false, tocButton;
  window.CTP.onPage(({ article, config, home }) => {
    const bar = document.querySelector('.ctp-nav');
    if (!bar) return;
    if (!mounted) {
      mounted = true;
      bar.querySelector('.ctp-theme').addEventListener('click', window.CTP.toggleTheme);
      const menuButton = bar.querySelector('.ctp-menu');
      tocButton = document.createElement('button');
      tocButton.className = 'ctp-mobile-toc'; tocButton.textContent = '目录'; tocButton.type = 'button';
      tocButton.setAttribute('aria-haspopup','dialog');
      menuButton.before(tocButton);
      const dialog = document.createElement('dialog'); dialog.className = 'ctp-drawer';
      const head = document.createElement('div'); head.className = 'ctp-drawer-head';
      const label = document.createElement('strong'); label.id = 'ctp-drawer-label';
      dialog.setAttribute('aria-labelledby',label.id);
      const close = document.createElement('button'); close.type = 'button'; close.textContent = '关闭';
      head.append(label, close);
      const panel = document.createElement('div'); panel.className = 'ctp-drawer-panel';
      dialog.append(head, panel); document.body.append(dialog);
      let restore;
      function show(isToc) {
        if (dialog.open) return;
        // Native close events run on a later task: the other opener can win that race.
        restore?.(); restore = null;
        const sources = isToc ? [document.querySelector('.ctp-rail .ctp-toc')].filter(Boolean) :
          [document.querySelector('.ctp-rail .ctp-search'), bar.querySelector('.ctp-nav-links')].filter(Boolean);
        if (!sources.length) return;
        const slots = sources.map(node => ({node, parent:node.parentNode, sibling:node.nextSibling}));
        restore = () => {
          for (let i = slots.length - 1; i >= 0; i--) {
            const {node, parent, sibling} = slots[i];
            if (parent) parent.insertBefore(node, sibling);
          }
        };
        label.textContent = isToc ? '文章目录' : '站点导航';
        dialog.dataset.edge = isToc ? 'bottom' : 'right';
        panel.replaceChildren(...sources);
        dialog.showModal();
        close.focus();
      }
      menuButton.addEventListener('click', () => show(false));
      tocButton.addEventListener('click', () => show(true));
      close.addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => { if (!dialog.open) { restore?.(); restore = null; } });
      dialog.addEventListener('click', e => { if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
      }});
      matchMedia('(width < 960px)').addEventListener('change', () => { if (dialog.open) dialog.close(); });
      document.addEventListener('keydown', event => {
        if (config.shortcuts?.enabled === false) return;
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
        if (document.querySelector('dialog[open]')) return;
        if (event.target?.closest?.('input,textarea,select,[contenteditable]')) return;
        if (event.key === 't') { event.preventDefault(); window.CTP.toggleTheme(); }
        else if (event.key === '[') { if (window.CTP.jumpSection?.(-1)) event.preventDefault(); }
        else if (event.key === ']') { if (window.CTP.jumpSection?.(1)) event.preventDefault(); }
      });
      // The current calendar month may be empty (Cnblogs returns 404). Prefer the
      // latest published native month once the asynchronous sidebar fills in.
      const archives = [...bar.querySelectorAll('[data-month-template]')];
      if (archives.length) window.CTP.archive.watchPublished(published => {
        for (const a of archives) {
          const raw = a.dataset.monthTemplate.replace('{ym}',published.key.replace('-','/'));
          let url;
          try { url = new URL(raw.startsWith('/') && !raw.startsWith('//') ? home + raw.slice(1) : raw, location.origin + home); }
          catch (_) { continue; }
          if (!['https:', 'http:'].includes(url.protocol)) continue;
          a.href = url.origin === location.origin ? url.pathname + url.search + url.hash : url.href;
          a.textContent = a.dataset.monthLabel;
          if (window.CTP.archive.month(location.href)) a.setAttribute('aria-current','page');
        }
      });
    }
    tocButton.hidden = !article;
  });
})();
