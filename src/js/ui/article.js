(() => {
  'use strict';
  const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu;
  const alerts = {
    NOTE:['info','说明'], TIP:['tip','提示'], IMPORTANT:['important','重要'],
    WARNING:['warning','注意'], CAUTION:['danger','警告']
  };
  function formatCount(raw) {
    const num = Number(String(raw || '').replace(/,/g, '').trim());
    return Number.isFinite(num) ? num.toLocaleString('zh-CN') : '';
  }
  function readingStats(article, title) {
    const meta = window.CTP.postMeta(title);
    const stats = document.createElement('div'); stats.className = 'ctp-reading-stats';
    const date = document.querySelector('#post-date')?.textContent.trim().split(/\s+/)[0];
    if (date) {
      const time = document.createElement('time'); time.dateTime = date; time.textContent = date; stats.append(time);
    }
    const count = document.createElement('span'), duration = document.createElement('span');
    const views = document.createElement('span'), comments = document.createElement('span');
    const edit = document.createElement('a');
    views.hidden = true; comments.hidden = true; edit.hidden = true;
    stats.append(count, duration, views, comments, edit); meta.prepend(stats);
    function syncPlatform() {
      const v = formatCount(document.querySelector('#post_view_count')?.textContent);
      const c = formatCount(document.querySelector('#post_comment_count')?.textContent);
      views.hidden = !v; if (v) views.textContent = '阅读 ' + v;
      comments.hidden = !c; if (c) comments.textContent = '评论 ' + c;
      const nativeEdit = Array.from(document.querySelectorAll('#post_detail .postDesc a[href]'))
        .find(a => a.textContent.trim() === '编辑');
      edit.hidden = !nativeEdit;
      if (nativeEdit) { edit.href = nativeEdit.href; edit.textContent = '编辑'; }
    }
    function update() {
      // Count authored text only. Code controls and decorative native line numbers aren't words.
      const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
      let words = 0;
      while (walker.nextNode()) {
        const text = walker.currentNode;
        if (!text.parentElement.closest('script,style,button,.ctp-anchor,.ctp-code-head,.cnb-code-toolbar,.cnb-over-length-code-block-toggler,.line-numbers-rows,.hljs-ln-numbers,[aria-hidden="true"]')) {
          const other = text.data.replace(cjk, () => { words++; return ' '; });
          words += (other.match(/[\p{L}\p{N}]+/gu) || []).length;
        }
      }
      count.textContent = words.toLocaleString('zh-CN') + ' 字';
      duration.textContent = '约 ' + Math.max(1, Math.ceil(words / 400)) + ' 分钟';
      syncPlatform();
    }
    const postDesc = document.querySelector('#post_detail .postDesc');
    const descObserver = postDesc && new MutationObserver(syncPlatform);
    descObserver?.observe(postDesc, {childList:true, subtree:true, characterData:true});
    update();
    return {update, dispose:() => { descObserver?.disconnect(); stats.remove(); }};
  }
  function copyright(article, title, options) {
    if (options.show === false) return;
    const block = document.createElement('aside'); block.className = 'ctp-copyright'; block.setAttribute('aria-label','版权说明');
    const author = document.querySelector('#post_detail .postDesc a');
    const original = title?.querySelector('a[href]');
    const credit = document.createElement('div'); credit.textContent = '著作权归' + (author?.textContent.trim() || '原作者') + '所有';
    const license = document.createElement('div'); license.textContent = '许可：' + options.license;
    block.append(credit,license);
    if (original) {
      const link = document.createElement('a'); link.textContent = original.textContent.trim(); link.href = original.href;
      const source = document.createElement('div'); source.append('原文：',link); block.append(source);
    }
    article.after(block); return block;
  }
  function upgradeAlerts(article) {
    for (const quote of article.querySelectorAll('blockquote:not([data-ctp-alert])')) {
      const first = quote.firstElementChild;
      if (!first || first.tagName !== 'P') continue;
      const text = first.firstChild;
      if (!text || text.nodeType !== Node.TEXT_NODE) continue;
      const m = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]*\n|[ \t]*$)/i.exec(text.data);
      if (!m) continue;
      const key = m[1].toUpperCase();
      const [kind, label] = alerts[key];
      quote.dataset.ctpAlert = key.toLowerCase();
      quote.classList.add('ctp-callout-' + kind);
      text.data = text.data.slice(m[0].length);
      if (!text.data && text.nextSibling?.nodeName === 'BR') text.nextSibling.remove();
      const heading = document.createElement('strong');
      heading.className = 'ctp-callout-title'; heading.textContent = label;
      first.before(heading);
      if (!first.textContent.trim() && !first.children.length) first.remove();
    }
  }
  function normalizeImage(img, lightboxEnabled) {
    if (!img.hasAttribute('loading')) img.loading = 'lazy';
    if (img.hasAttribute('data-src') && !img.hasAttribute('src') && !img.hasAttribute('srcset')) {
      try {
        const url = new URL(img.dataset.src, document.baseURI);
        if (img.dataset.src.trim() && ['http:', 'https:'].includes(url.protocol)) img.src = url.href;
      } catch (_) {}
    }
    const rawZoom = img.style.zoom;
    if (rawZoom && rawZoom !== '1' && rawZoom !== '100%' && rawZoom !== 'normal') {
      const ratio = rawZoom.endsWith('%') ? parseFloat(rawZoom) / 100 : parseFloat(rawZoom);
      if (Number.isFinite(ratio) && ratio > 0.05 && ratio < 1.5 && Math.abs(ratio - 1) > 0.01) {
        img.dataset.ctpZoom = String(ratio);
        img.style.zoom = '';
        const applyScale = () => {
          if (img.naturalWidth > 0) img.style.width = Math.round(img.naturalWidth * ratio) + 'px';
        };
        if (img.complete && img.naturalWidth > 0) applyScale();
        else {
          img.style.width = Math.min(100, Math.round(ratio * 100)) + '%';
          img.addEventListener('load', applyScale, {once:true});
        }
      }
    }
    const src = img.getAttribute('src') || img.getAttribute('data-src') || '';
    const isSvg = /\.svg(?:[?#]|$)/i.test(src);
    if (isSvg || /(?:^|\s)#light(?:\s|$)/i.test(img.alt || '')) img.dataset.ctpLightBg = '1';
    if (lightboxEnabled && !img.closest('a')) img.dataset.ctpZoomable = '1';
  }
  function createLightbox() {
    const dialog = document.createElement('dialog'); dialog.className = 'ctp-lightbox';
    dialog.setAttribute('aria-label', '图片放大预览');
    const bar = document.createElement('div'); bar.className = 'ctp-lightbox-bar';
    const caption = document.createElement('span'); caption.className = 'ctp-lightbox-caption';
    const actions = document.createElement('div'); actions.className = 'ctp-lightbox-actions';
    const toggle = document.createElement('button'); toggle.type = 'button';
    const close = document.createElement('button'); close.type = 'button'; close.textContent = '关闭';
    actions.append(toggle, close); bar.append(caption, actions);
    const stage = document.createElement('div'); stage.className = 'ctp-lightbox-stage';
    const full = document.createElement('img'); stage.append(full);
    dialog.append(bar, stage); document.body.append(dialog);
    let surface = 'dark';
    function setSurface(next) {
      surface = next;
      dialog.dataset.surface = next;
      toggle.textContent = next === 'light' ? '切暗底' : '切浅底';
      toggle.setAttribute('aria-label', next === 'light' ? '切换为暗色背景' : '切换为浅色背景');
    }
    toggle.addEventListener('click', () => setSurface(surface === 'light' ? 'dark' : 'light'));
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target === dialog || e.target === stage) dialog.close();
    });
    return {
      open(img) {
        const src = img.currentSrc || img.src;
        if (!src) return;
        full.src = src;
        const cleanAlt = (img.alt || '').replace(/(?:^|\s)#light(?=\s|$)/gi, '').trim();
        full.alt = cleanAlt;
        caption.textContent = cleanAlt || '图片预览';
        const preferLight = img.dataset.ctpLightBg === '1' || document.documentElement.dataset.theme !== 'mocha';
        setSurface(preferLight ? 'light' : 'dark');
        if (!dialog.open) dialog.showModal();
        close.focus();
      },
      remove() { dialog.remove(); }
    };
  }
  function updateTableState(frame, scroll, table) {
    const max = scroll.scrollWidth - scroll.clientWidth;
    frame.dataset.overflowLeft = max > 2 && scroll.scrollLeft > 2 ? '1' : '0';
    frame.dataset.overflowRight = max > 2 && scroll.scrollLeft < max - 2 ? '1' : '0';
    const firstCell = table.querySelector('tr > :first-child');
    const narrowCol = firstCell && (!firstCell.colSpan || firstCell.colSpan === 1) &&
      firstCell.getBoundingClientRect().width <= scroll.clientWidth * 0.32;
    scroll.classList.toggle('ctp-table-sticky', Boolean(window.innerWidth >= 960 && max > 2 && narrowCol));
  }
  let dispose = () => {};
  window.CTP.onPage(({article, content, config}) => {
    dispose(); dispose = () => {};
    if (!article) return;
    const title = content.querySelector('#post_detail .postTitle');
    const stats = title && readingStats(article, title);
    const rights = copyright(article, title, config.copyright);
    const lightboxEnabled = config.lightbox?.show !== false;
    const lightbox = lightboxEnabled ? createLightbox() : null;
    const tableCleanups = [];
    function onImageClick(event) {
      if (!lightbox) return;
      const img = event.target?.closest?.('img[data-ctp-zoomable="1"]');
      if (!img || !article.contains(img)) return;
      event.preventDefault(); event.stopImmediatePropagation();
      lightbox.open(img);
    }
    if (lightbox) article.addEventListener('click', onImageClick, true);
    function prepare() {
      upgradeAlerts(article);
      for (const img of article.querySelectorAll('img')) normalizeImage(img, lightboxEnabled);
      for (const table of article.querySelectorAll('table')) {
        if (table.closest('.ctp-table-scroll,pre,code,.cnblogs_code,.syntaxhighlighter')) continue;
        const frame = document.createElement('div'); frame.className = 'ctp-table-frame';
        const scroll = document.createElement('div'); scroll.className = 'ctp-table-scroll';
        table.before(frame); scroll.append(table); frame.append(scroll);
        const sync = () => updateTableState(frame, scroll, table);
        scroll.addEventListener('scroll', sync, {passive:true});
        window.addEventListener('resize', sync, {passive:true});
        const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(sync) : null;
        ro?.observe(scroll); ro?.observe(table);
        sync();
        tableCleanups.push(() => {
          scroll.removeEventListener('scroll', sync);
          window.removeEventListener('resize', sync);
          ro?.disconnect();
        });
      }
    }
    prepare();
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; prepare(); stats?.update(); });
    });
    observer.observe(article, {childList:true, characterData:true, subtree:true});
    dispose = () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      if (lightbox) { article.removeEventListener('click', onImageClick, true); lightbox.remove(); }
      tableCleanups.forEach(fn => fn());
      stats?.dispose(); rights?.remove();
    };
  });
})();
