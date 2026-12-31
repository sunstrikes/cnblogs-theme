(() => {
  'use strict';
  let dispose = () => {};
  async function copyUrl(url) {
    try { await navigator.clipboard.writeText(url); return true; } catch (_) {}
    const focus = document.activeElement, field = document.createElement('textarea');
    field.value = url; field.readOnly = true; field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(field); field.select();
    try { return document.execCommand('copy'); } finally { field.remove(); focus?.focus({preventScroll:true}); }
  }
  function headingLabel(heading) {
    if (!heading.querySelector('.ctp-anchor')) return heading.textContent.trim();
    const clone = heading.cloneNode(true);
    clone.querySelectorAll('.ctp-anchor').forEach(node => node.remove());
    return clone.textContent.trim();
  }
  window.CTP.onPage(({ article, railBody }) => {
    dispose();
    dispose = () => {};
    window.CTP.jumpSection = null;
    if (!article) return;
    const title = document.createElement('p');
    title.className = 'ctp-rail-title'; title.textContent = '本文目录';
    const nav = document.createElement('nav');
    nav.className = 'ctp-toc'; nav.setAttribute('aria-label','文章目录');
    const list = document.createElement('ol');
    nav.append(list);
    railBody.replaceChildren(title, nav);
    let headings = [], labels = [], links = [], frame = 0, active = -1, nextId = 1, selected = null;
    function currentIndex() {
      let index = 0;
      for (let i = 1; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top > 88) break;
        index = i;
      }
      return index;
    }
    function spy() {
      frame = 0;
      if (!headings.length) return;
      let index = currentIndex();
      // At the bottom, a late heading may never reach the top reading line.
      // Keep an explicitly selected visible heading until the reader scrolls on.
      if (selected && Math.abs(window.scrollY - selected.y) <= 2) index = selected.index;
      else {
        selected = null;
        if (window.scrollY > 0 && Math.ceil(window.scrollY + innerHeight) >= document.documentElement.scrollHeight) index = headings.length - 1;
      }
      if (index === active) return;
      links[active]?.removeAttribute('aria-current');
      active = index;
      links[index].setAttribute('aria-current','location');
      const y = links[index].getBoundingClientRect().top, box = railBody.getBoundingClientRect();
      if (box.height && (y < box.top || y > box.bottom - 30)) railBody.scrollTop += y - box.top - box.height / 2;
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(spy); };
    function jumpTo(i, push) {
      const heading = headings[i], link = links[i];
      if (!heading || !link) return false;
      nav.closest('dialog')?.close();
      if (push) history.pushState(null,'',link.hash);
      else history.replaceState(null,'',link.hash);
      heading.tabIndex = -1; heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start', behavior:'instant'});
      selected = {index:i, y:window.scrollY}; schedule();
      return true;
    }
    function ensureAnchor(heading, id) {
      if (!/^H[2-4]$/.test(heading.tagName) || heading.querySelector(':scope > .ctp-anchor')) return;
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'ctp-anchor';
      btn.setAttribute('aria-hidden', 'true'); btn.tabIndex = -1; btn.title = '复制章节链接';
      let timer;
      btn.addEventListener('click', async event => {
        event.stopPropagation();
        const hash = '#' + encodeURIComponent(id);
        history.replaceState(null, '', hash);
        await copyUrl(location.origin + location.pathname + location.search + hash);
        btn.dataset.copied = 'true';
        clearTimeout(timer); timer = setTimeout(() => { delete btn.dataset.copied; }, 1600);
      });
      heading.append(btn);
    }
    function rebuild() {
      const next = Array.from(article.querySelectorAll('h1,h2,h3,h4')).filter(h => h.getClientRects().length && headingLabel(h));
      const text = next.map(headingLabel);
      if (next.length === headings.length && next.every((h,i) => h === headings[i] && text[i] === labels[i])) return;
      headings = next; labels = text; active = -1; selected = null;
      list.replaceChildren();
      if (!headings.length) nav.closest('dialog')?.close();
      links = headings.map((heading,i) => {
        let id = heading.id || heading.querySelector(':scope > a[id]')?.id;
        if (!id) {
          do { id = 'ctp-section-' + nextId++; } while (document.getElementById(id));
          heading.id = id;
        }
        ensureAnchor(heading, id);
        const li = document.createElement('li');
        li.dataset.level = heading.tagName.slice(1);
        const link = document.createElement('a');
        link.textContent = text[i]; link.href = '#' + encodeURIComponent(id);
        link.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          jumpTo(i, true);
        });
        li.append(link); list.append(li); return link;
      });
      schedule();
    }
    window.CTP.jumpSection = delta => {
      if (!headings.length) return false;
      const base = active >= 0 ? active : currentIndex();
      const target = Math.max(0, Math.min(headings.length - 1, base + delta));
      return jumpTo(target, false);
    };
    const observer = new MutationObserver(rebuild);
    observer.observe(article,{childList:true, subtree:true, characterData:true});
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    rebuild();
    dispose = () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule); window.removeEventListener('resize',schedule);
      window.CTP.jumpSection = null;
      article.querySelectorAll('.ctp-anchor').forEach(node => node.remove());
      nav.remove(); title.remove();
    };
  });
})();
