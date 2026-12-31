(() => {
  'use strict';
  // Keep the native nodes (including delayed view counters); one .day can hold several posts.
  function splitDays(flow, nextId) {
    for (const group of flow.querySelectorAll('.day:not(.ctp-post-row)')) {
      const titles = group.querySelectorAll(':scope > .postTitle');
      if (!titles.length) continue; // A native group may arrive before its entries.
      for (const title of titles) {
        const anchor = title.querySelector('a[href]');
        if (!anchor) continue;
        const row = document.createElement('article');
        row.className = 'day ctp-post-row';
        row.id = nextId();
        group.before(row);
        for (let node = title; node && !node.matches('.postSeparator');) {
          const next = node.nextElementSibling;
          row.append(node);
          if (next?.matches('.postTitle')) break;
          node = next;
        }
        const desc = row.querySelector('.c_b_p_desc[id]');
        if (desc) row.setAttribute('aria-describedby', desc.id);
      }
      if (!group.querySelector('.postTitle')) group.remove();
    }
  }
  function cleanSummaries(root) {
    for (const box of root.querySelectorAll('.c_b_p_desc, .entrylistPostSummary')) {
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.data.trim()) continue;
        if (/^\s*摘要[：:]\s*/.test(node.data)) node.data = node.data.replace(/^\s*摘要[：:]\s*/, '');
        break;
      }
    }
  }
  function enhancePagers(root) {
    for (const pager of root.querySelectorAll('.pager')) {
      for (const node of Array.from(pager.childNodes)) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        const num = node.data.trim();
        if (/^\d+$/.test(num)) {
          const current = document.createElement('span');
          current.className = 'current'; current.setAttribute('aria-current', 'page');
          current.textContent = num;
          node.replaceWith(current);
        }
      }
    }
  }
  function railIndex(railBody, label) {
    const title = document.createElement('p');
    title.className = 'ctp-rail-title'; title.textContent = label;
    const nav = document.createElement('nav');
    nav.className = 'ctp-page-index'; nav.setAttribute('aria-label', label);
    railBody.append(title, nav);
    let previous;
    return { update(items) {
      const signature = JSON.stringify(items);
      if (signature === previous) return;
      previous = signature;
      nav.replaceChildren(...items.map(({name, href}) => {
        const link = document.createElement('a'); link.href = href; link.textContent = name;
        return link;
      }));
    }, remove() { title.remove(); nav.remove(); } };
  }
  // Only display passive announcement markup. Copying the native subtree wholesale would
  // duplicate IDs, widgets and their event handlers in the new rail.
  function noticeMarkup(html) {
    const template = document.createElement('template'); template.innerHTML = html;
    const safe = document.createDocumentFragment();
    function copy(source, parent) {
      for (const child of source.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) { parent.append(child.textContent); continue; }
        if (child.nodeType !== Node.ELEMENT_NODE || /^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|NOSCRIPT)$/.test(child.tagName)) continue;
        if (child.matches('img')) {
          const src = child.getAttribute('src')?.trim();
          if (!src) continue;
          let url;
          try { url = new URL(src, location.href); } catch (_) { continue; }
          if (!['https:', 'http:'].includes(url.protocol)) continue;
          const img = document.createElement('img');
          img.alt = child.alt; img.loading = 'lazy'; img.src = url.href;
          for (const attr of ['width','height']) {
            const size = child.getAttribute(attr);
            if (size && /^\d+$/.test(size)) img.setAttribute(attr,size);
          }
          parent.append(img); continue;
        }
        if (!/^(P|DIV|SPAN|BR|A|STRONG|EM|B|I|UL|OL|LI|CODE)$/.test(child.tagName)) { copy(child, parent); continue; }
        const clone = document.createElement(child.localName);
        if (child.matches('a[href]')) {
          try {
            const url = new URL(child.getAttribute('href'), location.href);
            if (['http:', 'https:', 'mailto:'].includes(url.protocol)) clone.href = url.href;
          } catch (_) {}
        }
        copy(child, clone); parent.append(clone);
      }
    }
    copy(template.content, safe); return safe;
  }
  function mountNotice(railBody, config) {
    const notice = document.createElement('section'); notice.className = 'ctp-notice';
    let previous;
    function fallbackIntro() {
      const blogTitle = config.siteName || document.querySelector('#Header1_HeaderTitle')?.textContent.trim() || '';
      const subTitle = document.querySelector('#header #blogTitle h2')?.textContent.trim() || '';
      const rawStats = document.querySelector('#header .blogStats')?.textContent.replace(/\s+/g, ' ').trim() || '';
      if (!subTitle && !rawStats) return null;
      const frag = document.createDocumentFragment();
      if (blogTitle) { const h = document.createElement('h2'); h.textContent = blogTitle; frag.append(h); }
      if (subTitle) { const p = document.createElement('p'); p.textContent = subTitle; frag.append(p); }
      if (rawStats) { const s = document.createElement('p'); s.className = 'ctp-notice-stats'; s.textContent = rawStats; frag.append(s); }
      return frag;
    }
    function update() {
      const html = config.notice.html || document.querySelector('#sidebar_news_content')?.innerHTML || '';
      const fallbackKey = !html ? (document.querySelector('#header #blogTitle h2')?.textContent || '') + '|' + (document.querySelector('#header .blogStats')?.textContent || '') : '';
      const signature = html + '::' + fallbackKey;
      if (signature === previous) return;
      previous = signature;
      if (html) {
        const body = noticeMarkup(html);
        if (body.textContent.trim() || body.querySelector('img')) {
          const title = document.createElement('h2'); title.textContent = '公告';
          notice.replaceChildren(title, body); railBody.prepend(notice);
          return;
        }
      }
      const intro = fallbackIntro();
      if (intro) { notice.replaceChildren(intro); railBody.prepend(notice); }
      else notice.remove();
    }
    update();
    if (config.notice.html) return () => notice.remove();
    const observer = new MutationObserver(update);
    observer.observe(document.querySelector('#sideBar') || document.documentElement, {subtree:true, childList:true, characterData:true});
    return () => { observer.disconnect(); notice.remove(); };
  }
  function mountSearch(railBody, content, home, enabled) {
    if (!enabled) return {apply(){}, remove(){}};
    const form = document.createElement('form'); form.className = 'ctp-search'; form.setAttribute('role', 'search');
    const row = document.createElement('div'); row.className = 'ctp-search-row';
    const input = document.createElement('input'); input.type = 'text'; input.setAttribute('role', 'searchbox');
    input.placeholder = '筛选本页 / 回车搜全站';
    input.setAttribute('aria-label', '筛选本页文章或回车搜索全站');
    const clear = document.createElement('button'); clear.type = 'button'; clear.className = 'ctp-search-clear';
    clear.textContent = '清除'; clear.hidden = true;
    const status = document.createElement('p'); status.className = 'ctp-search-status';
    status.setAttribute('role', 'status'); status.hidden = true;
    row.append(input, clear); form.append(row, status); railBody.append(form);
    function apply() {
      const q = input.value.trim().toLowerCase();
      const rows = Array.from(content.querySelectorAll('.ctp-post-row, .entrylistItem, #myposts .PostList'));
      clear.hidden = !q;
      if (!q) {
        rows.forEach(item => { item.hidden = false; });
        status.hidden = true; status.textContent = '';
        return;
      }
      let shown = 0;
      for (const item of rows) {
        const text = (item.querySelector('.postTitle, .entrylistPosttitle, .postTitl2')?.textContent || '') + ' ' +
          (item.querySelector('.postCon, .entrylistPostSummary')?.textContent || '');
        const hit = text.toLowerCase().includes(q);
        item.hidden = !hit;
        if (hit) shown++;
      }
      status.hidden = false;
      status.textContent = shown ? `筛选出 ${shown} / ${rows.length} 篇` : '本页无匹配，按回车搜全站';
    }
    input.addEventListener('input', apply);
    clear.addEventListener('click', () => { input.value = ''; apply(); input.focus(); });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const term = input.value.trim();
      if (!term) return;
      const nativeInput = document.getElementById('q');
      if (nativeInput && typeof window.zzk_go === 'function') {
        nativeInput.value = term; window.zzk_go(); return;
      }
      const slug = home.replace(/^\/|\/$/g, '');
      const query = slug ? `blog:${slug} ${term}` : term;
      window.open('https://zzk.cnblogs.com/s?w=' + encodeURIComponent(query), '_blank', 'noopener');
    });
    return {apply, remove:() => form.remove()};
  }
  function mountDiscoveryRail(railBody) {
    const colBox = document.createElement('section'); colBox.className = 'ctp-rail-group';
    const tagBox = document.createElement('section'); tagBox.className = 'ctp-rail-group';
    let prevCols = '', prevTags = '';
    function update() {
      const cols = window.CTP.taxonomy.parse(document, '#sidebar_categories a[href*="/collections/"]', true);
      const colSig = JSON.stringify(cols);
      if (colSig !== prevCols) {
        prevCols = colSig;
        if (cols.length) {
          const h = document.createElement('p'); h.className = 'ctp-rail-title'; h.textContent = '合集';
          const nav = document.createElement('nav'); nav.className = 'ctp-page-index'; nav.setAttribute('aria-label', '文章合集');
          nav.append(...cols.map(({name, href, count}) => {
            const a = document.createElement('a'); a.href = href;
            a.textContent = count ? `${name} (${count})` : name;
            return a;
          }));
          colBox.replaceChildren(h, nav);
          if (!colBox.isConnected) railBody.append(colBox);
        } else colBox.remove();
      }
      const tags = window.CTP.taxonomy.sidebarTags();
      const tagSig = JSON.stringify(tags);
      if (tagSig !== prevTags) {
        prevTags = tagSig;
        if (tags.length) {
          const h = document.createElement('p'); h.className = 'ctp-rail-title'; h.textContent = '热门标签';
          const nav = document.createElement('nav'); nav.className = 'ctp-rail-tags'; nav.setAttribute('aria-label', '热门标签');
          nav.append(...tags.map(({name, href, count}) => {
            const a = document.createElement('a'); a.href = href; a.textContent = name;
            if (count) { const n = document.createElement('small'); n.textContent = count; a.append(' ', n); }
            return a;
          }));
          tagBox.replaceChildren(h, nav);
          if (!tagBox.isConnected) railBody.append(tagBox);
        } else tagBox.remove();
      }
    }
    const observer = new MutationObserver(update);
    observer.observe(document.querySelector('#sideBar') || document.documentElement, {childList:true, subtree:true, characterData:true});
    update();
    return () => { observer.disconnect(); colBox.remove(); tagBox.remove(); };
  }
  let stop;
  window.CTP.onPage(({content, kind, railBody, config, home}) => {
    stop?.(); stop = null;
    if (!['days','results','directory'].includes(kind)) return;
    if (kind === 'directory') {
      const tags = Boolean(content.querySelector('#MyTag1_dtTagList'));
      const label = tags ? '我的标签' : '随笔分类';
      const index = railIndex(railBody, label);
      function updateDir() {
        const selector = tags ? '#MyTag1_dtTagList td[data-use-count] a[href]' : '.category-link-list .category-list-item a[href]';
        index.update(window.CTP.taxonomy.parse(content, selector, true));
        if (tags) {
          for (const a of content.querySelectorAll('#taglist_title_wrap small a')) {
            if (/[⬇⬆↓↑]/.test(a.textContent)) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          }
        }
      }
      const observer = new MutationObserver(updateDir);
      observer.observe(content, {childList:true, subtree:true, characterData:true}); updateDir();
      stop = () => { observer.disconnect(); index.remove(); };
      return;
    }
    const stopNotice = mountNotice(railBody, config);
    const search = mountSearch(railBody, content, home, config.search?.show !== false);
    const stopDiscovery = mountDiscoveryRail(railBody);
    let number = 0;
    function nextId() {
      let id;
      do { id = 'ctp-entry-' + ++number; } while (document.getElementById(id));
      return id;
    }
    function update() {
      if (kind === 'days') splitDays(content, nextId);
      cleanSummaries(content);
      enhancePagers(content);
      search.apply();
    }
    const observer = new MutationObserver(update);
    observer.observe(content, {childList:true, subtree:true, characterData:true}); update();
    stop = () => { observer.disconnect(); stopNotice(); search.remove(); stopDiscovery(); };
  });
})();
