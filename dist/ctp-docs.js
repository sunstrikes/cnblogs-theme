// Either resource can finish first; only inject after both stylesheets failed.
window.CTP.stylesInstalled = window.CTP.stylesLoaded.then(loaded => {
  if (loaded) return;
  const style = document.createElement('style');
  style.textContent = "/*!\nMIT License\n\nCopyright (c) 2021 Catppuccin\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n*/\n@view-transition{navigation: auto;}:root{--ctp-field:2;--ctp-first-canvas:#eff1f5;--ctp-first-chrome:#dce0e8;--ctp-first-ink:#4c4f69;--ctp-first-line:#ccd0da;color-scheme:light;}:root[data-theme=\"mocha\"]{--ctp-first-canvas:#1e1e2e;--ctp-first-chrome:#11111b;--ctp-first-ink:#cdd6f4;--ctp-first-line:#313244;color-scheme:dark;}html,body{background:var(--ctp-first-canvas);color:var(--ctp-first-ink);margin:0;}html:not(.ctp-ready) #home{opacity:0;animation:ctp-reveal 0s linear 2.5s forwards;}@keyframes ctp-reveal{to{opacity:1;}}#top_nav,#header,#sideBar,#sideToolbar,.cnb-toc-btn{display:none !important;}html:not([data-show-ads=\"true\"]) :is(#under_post_card1,#under_post_card2,.under-post-card){display:none !important;}#page_begin_html{display:contents;}.ctp-nav{box-sizing:border-box;height:52px;position:sticky;top:0;z-index:40;color:var(--ctp-first-ink);background:var(--ctp-first-chrome);border-bottom:1px solid var(--ctp-first-line);view-transition-name:ctp-nav;font:14px 'IBM Plex Sans',-apple-system,BlinkMacSystemFont,'PingFang SC','Hiragino Sans GB','Noto Sans SC','Microsoft YaHei',sans-serif;}.ctp-nav-inner{height:100%;max-width:1360px;box-sizing:border-box;margin:auto;padding:0 28px;display:flex;align-items:center;gap:20px;}.ctp-nav a{text-decoration:none;color:inherit;}.ctp-brand{min-width:216px;font-size:16px;font-weight:650;letter-spacing:-.02em;}.ctp-nav-links{display:flex;align-items:center;gap:4px;}.ctp-nav-links a{padding:7px 11px;}.ctp-nav button{background:transparent;color:inherit;border:1px solid var(--ctp-first-line);border-radius:6px;padding:5px 12px;font:inherit;cursor:pointer;}.ctp-theme{margin-left:auto;}.ctp-menu{display:none;}::view-transition-old(ctp-nav),::view-transition-new(ctp-nav),::view-transition-group(ctp-nav){animation:none;opacity:1;}::view-transition-old(root){animation:none;}@media (width < 960px){.ctp-nav-inner{padding:0 16px;gap:8px;}.ctp-brand{min-width:0;flex:1 1 auto;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;}.ctp-nav-links{display:none;}.ctp-nav button{min-height:38px;padding:6px 11px;align-items:center;justify-content:center;}.ctp-theme{margin-left:0;display:inline-flex;}.ctp-menu{display:inline-flex;}}@media (prefers-reduced-motion: reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none !important;}}:root,html[data-theme=\"latte\"]{--ctp-base: #eff1f5;--ctp-mantle: #e6e9ef;--ctp-crust: #dce0e8;--ctp-surface0: #ccd0da;--ctp-surface1: #bcc0cc;--ctp-surface2: #acb0be;--ctp-overlay0: #9ca0b0;--ctp-overlay1: #8c8fa1;--ctp-overlay2: #7c7f93;--ctp-subtext0: #6c6f85;--ctp-subtext1: #5c5f77;--ctp-text: #4c4f69;--ctp-rosewater: #dc8a78;--ctp-flamingo: #dd7878;--ctp-mauve: #8839ef;--ctp-blue: #1e66f5;--ctp-teal: #179299;--ctp-lavender: #7287fd;--ctp-green: #40a02b;--ctp-peach: #fe640b;--ctp-yellow: #df8e1d;--ctp-sky: #04a5e5;--ctp-maroon: #e64553;--ctp-red: #d20f39;--ctp-pink: #ea76cb;--ctp-sapphire: #209fb5;--bg-canvas: var(--ctp-base);--bg-rail: var(--ctp-mantle);--bg-code: var(--ctp-mantle);--bg-chrome: var(--ctp-crust);--bg-code-head: var(--ctp-crust);--bg-subtle: var(--ctp-surface0);--bg-subtle-hover: var(--ctp-surface1);--border-subtle: var(--ctp-surface0);--border-strong: var(--ctp-surface1);--border-rail-track: var(--ctp-surface1);--ink-primary: var(--ctp-text);--ink-secondary: var(--ctp-subtext1);--ink-muted: var(--ctp-subtext0);--ink-code-comment: var(--ctp-overlay2);--ink-line-num: var(--ctp-overlay1);--accent: var(--ctp-mauve);--accent-ink: #6c29c4;--accent-soft: rgba(136,57,239,0.11);--link: var(--ctp-blue);--link-underline: rgba(30,102,245,0.35);--focus-ring: var(--ctp-lavender);--selection-bg: rgba(172,176,190,0.4);--callout-success-bg: rgba(64,160,43,0.08);--callout-info-bg: rgba(30,102,245,0.08);--callout-tip-bg: rgba(23,146,153,0.08);--callout-warn-bg: rgba(223,142,29,0.1);--callout-danger-bg: rgba(210,15,57,0.08);--code-inline-bg: rgba(204,208,218,0.62);--scrollbar-thumb: var(--ctp-surface1);--scrollbar-thumb-hover: var(--ctp-surface2);}html[data-theme=\"mocha\"]{--ctp-base: #1e1e2e;--ctp-mantle: #181825;--ctp-crust: #11111b;--ctp-surface0: #313244;--ctp-surface1: #45475a;--ctp-surface2: #585b70;--ctp-overlay0: #6c7086;--ctp-overlay1: #7f849c;--ctp-overlay2: #9399b2;--ctp-subtext0: #a6adc8;--ctp-subtext1: #bac2de;--ctp-text: #cdd6f4;--ctp-rosewater: #f5e0dc;--ctp-flamingo: #f2cdcd;--ctp-mauve: #cba6f7;--ctp-blue: #89b4fa;--ctp-teal: #94e2d5;--ctp-lavender: #b4befe;--ctp-green: #a6e3a1;--ctp-peach: #fab387;--ctp-yellow: #f9e2af;--ctp-sky: #89dceb;--ctp-maroon: #eba0ac;--ctp-red: #f38ba8;--ctp-pink: #f5c2e7;--ctp-sapphire: #74c7ec;--accent: var(--ctp-mauve);--accent-ink: var(--accent);--accent-soft: rgba(203,166,247,0.12);--link: var(--ctp-blue);--link-underline: rgba(137,180,250,0.35);--focus-ring: var(--ctp-lavender);--selection-bg: rgba(88,91,112,0.5);--callout-success-bg: rgba(166,227,161,0.09);--callout-info-bg: rgba(137,180,250,0.09);--callout-tip-bg: rgba(148,226,213,0.08);--callout-warn-bg: rgba(249,226,175,0.09);--callout-danger-bg: rgba(243,139,168,0.09);--code-inline-bg: var(--ctp-surface0);--scrollbar-thumb: var(--ctp-surface1);--scrollbar-thumb-hover: var(--ctp-surface2);}html[data-accent=\"blue\"]{--accent:var(--ctp-blue);}html[data-accent=\"teal\"]{--accent:#126c71;}html[data-accent=\"lavender\"]{--accent:#4f58aa;}html[data-theme=\"mocha\"][data-accent=\"teal\"]{--accent:var(--ctp-teal);}html[data-theme=\"mocha\"][data-accent=\"lavender\"]{--accent:var(--ctp-lavender);}html:not([data-theme=\"mocha\"])[data-accent=\"blue\"]{--accent-ink:#174da9;}html:not([data-theme=\"mocha\"])[data-accent=\"teal\"]{--accent-ink:#11595d;}html:not([data-theme=\"mocha\"])[data-accent=\"lavender\"]{--accent-ink:#444b98;}:root{--font-sans:'IBM Plex Sans',-apple-system,BlinkMacSystemFont,'PingFang SC','Hiragino Sans GB','Noto Sans SC','Microsoft YaHei',sans-serif;--font-mono:'JetBrains Mono','Maple Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;}*,*::before,*::after{box-sizing:border-box;}:root{scrollbar-color:var(--scrollbar-thumb) transparent;}html,body,#home{color:var(--ink-primary);background:var(--bg-canvas);}body{margin:0 !important;padding:0 !important;font:16px/1.76 var(--font-sans);}button{font:inherit;}a{color:var(--link);}::selection{background:var(--selection-bg);}:focus-visible{outline:2px solid var(--focus-ring);outline-offset:3px;}#home{width:100%;max-width:none;margin:0;padding:0;}#main{display:grid;grid-template-columns:264px minmax(0,1fr);align-items:start;max-width:1360px;min-height:calc(100vh - 52px);margin:0 auto;padding:0;}#main > .clear{display:none;}#mainContent{grid-column:1 / -1;min-width:0;width:auto;margin:0;padding:44px clamp(24px,4.4vw,64px) 96px;float:none;}.ctp-rail ~ #mainContent{grid-column:2;}#mainContent > .forFlow{max-width:880px;margin:0 auto;min-width:0;}#mainContent:has(#post_detail) > .forFlow{max-width:840px;}.ctp-rail{grid-column:1;position:sticky;top:52px;display:flex;flex-direction:column;height:calc(100vh - 52px);padding:26px 18px 18px 22px;background:var(--bg-rail);border-inline:1px solid var(--border-subtle);}.ctp-rail-body{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--scrollbar-thumb) transparent;}.ctp-rail-body[data-fade=\"top\"]{mask-image:linear-gradient(to bottom,transparent,black 18px,black);}.ctp-rail-body[data-fade=\"bottom\"]{mask-image:linear-gradient(to bottom,black,black calc(100% - 18px),transparent);}.ctp-rail-body[data-fade=\"both\"]{mask-image:linear-gradient(to bottom,transparent,black 18px,black calc(100% - 18px),transparent);}:is(.ctp-rail-body,#cnblogs_post_body pre,.ctp-table-scroll,#cnblogs_post_body :is(mjx-container[display=\"true\"],.MathJax_Display,.katex-display)){scrollbar-width:thin;scrollbar-color:var(--scrollbar-thumb) transparent;}:is(.ctp-rail-body,#cnblogs_post_body pre,.ctp-table-scroll,#cnblogs_post_body :is(mjx-container[display=\"true\"],.MathJax_Display,.katex-display))::-webkit-scrollbar{width:6px;height:6px;}:is(.ctp-rail-body,#cnblogs_post_body pre,.ctp-table-scroll,#cnblogs_post_body :is(mjx-container[display=\"true\"],.MathJax_Display,.katex-display))::-webkit-scrollbar-track{background:transparent;}:is(.ctp-rail-body,#cnblogs_post_body pre,.ctp-table-scroll,#cnblogs_post_body :is(mjx-container[display=\"true\"],.MathJax_Display,.katex-display))::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);border-radius:999px;}:is(.ctp-rail-body,#cnblogs_post_body pre,.ctp-table-scroll,#cnblogs_post_body :is(mjx-container[display=\"true\"],.MathJax_Display,.katex-display))::-webkit-scrollbar-thumb:hover{background:var(--scrollbar-thumb-hover);}.ctp-rail-title{margin:0 0 15px;font-size:13px;font-weight:650;color:var(--ink-muted);}.ctp-toc ol{list-style:none;margin:0 0 0 2px;padding:0;border-inline-start:1px solid var(--border-rail-track);}.ctp-toc a{display:block;position:relative;padding:5px 7px 5px 14px;color:var(--ink-secondary);font-size:13.5px;line-height:1.5;text-decoration:none;overflow-wrap:anywhere;}.ctp-toc [data-level=\"3\"] a{padding-inline-start:25px;}.ctp-toc [data-level=\"4\"] a{padding-inline-start:36px;}.ctp-toc a:hover{color:var(--ink-primary);}.ctp-toc a[aria-current=\"location\"]{color:var(--accent-ink);font-weight:650;}.ctp-toc a[aria-current=\"location\"]::before{content:'';width:3px;position:absolute;inset:4px auto 4px -2px;background:var(--accent);border-radius:2px;}#cnblogs_post_body :is(h1,h2,h3,h4),#cnblogs_post_body :is(h1,h2,h3,h4) a[id]{scroll-margin-top:76px;}.ctp-nav-links a:hover,.ctp-nav button:hover{background:var(--bg-subtle);border-radius:5px;}.ctp-nav-links a[aria-current]{color:var(--accent-ink);font-weight:600;}#footer{padding:20px;border-top:1px solid var(--border-subtle);color:var(--ink-muted);font-size:12px;text-align:center;}@media (width < 960px){#main{display:flex;flex-direction:column;align-items:stretch;max-width:100%;}.ctp-rail{display:none;}#mainContent{padding:28px 20px 96px;max-width:100%;}}.ctp-nav .ctp-mobile-toc,.ctp-nav-progress{display:none;}.ctp-drawer{padding:0;color:var(--ink-primary);background:var(--bg-rail);border:1px solid var(--border-subtle);}.ctp-drawer::backdrop{background:rgb(17 17 27 / 38%);}.ctp-drawer[open]{display:flex;flex-direction:column;}.ctp-drawer[data-edge=\"right\"]{inset:0 0 0 auto;margin:0;max-height:none;height:100dvh;max-width:85vw;width:320px;animation:ctp-slide-in .15s ease-out;}.ctp-drawer[data-edge=\"bottom\"]{inset:auto 0 0;margin:0;max-height:70dvh;max-width:none;width:100%;border-radius:14px 14px 0 0;animation:ctp-rise-in .15s ease-out;}.ctp-drawer-head{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid var(--border-subtle);}.ctp-drawer button{padding:6px 12px;background:var(--bg-rail);border:1px solid var(--border-strong);color:var(--ink-primary);border-radius:6px;cursor:pointer;}.ctp-drawer-panel{padding:12px 22px max(22px,env(safe-area-inset-bottom));overflow:auto;display:flex;flex-direction:column;gap:14px;}.ctp-drawer .ctp-nav-links{display:flex;flex-direction:column;align-items:stretch;}.ctp-drawer .ctp-nav-links a{color:var(--ink-primary);text-decoration:none;}@keyframes ctp-slide-in{from{transform:translateX(100%);}}@keyframes ctp-rise-in{from{transform:translateY(100%);}}@media (width < 960px){body:has(.ctp-toc li) .ctp-nav .ctp-mobile-toc:not([hidden]){display:inline-flex;}.ctp-nav-progress:not([hidden]){display:block;position:absolute;inset:auto 0 -1px 0;height:2px;pointer-events:none;background:transparent;overflow:hidden;}.ctp-nav-progress > i{display:block;height:100%;width:0;background:var(--accent);}}@media (prefers-reduced-motion: reduce){.ctp-drawer[open]{animation:none;}}#post_detail .postTitle{margin:0 0 12px;padding:0;border:0;font:650 31px/1.3 var(--font-sans);letter-spacing:-.025em;overflow-wrap:anywhere;text-wrap:balance;}#post_detail .postTitle a{color:var(--ink-primary);text-decoration:none;}.ctp-post-meta,.ctp-reading-stats{display:flex;flex-wrap:wrap;align-items:center;gap:.25em 1.2em;font-variant-numeric:tabular-nums;}.ctp-post-meta{min-height:26px;margin-bottom:32px;color:var(--ink-muted);font:13px/1.65 var(--font-sans);}.ctp-reading-stats a{color:var(--ink-muted);text-decoration:none;}.ctp-reading-stats a:hover{color:var(--accent-ink);text-decoration:underline;text-underline-offset:.18em;}#cnblogs_post_body{margin:0;color:var(--ink-primary);font:16px/1.76 var(--font-sans);overflow-wrap:anywhere;}#cnblogs_post_body :is(h1,h2,h3,h4,h5,h6){color:var(--ink-primary);font-family:var(--font-sans);font-weight:650;line-height:1.35;border:0;padding:0;}#cnblogs_post_body h1{margin:1.85em 0 .65em;font-size:25px;}#cnblogs_post_body h2{margin:2.25em 0 .7em;font-size:22px;}#cnblogs_post_body h3{margin:1.8em 0 .6em;font-size:18px;}#cnblogs_post_body h4{margin:1.55em 0 .45em;font-size:16.5px;letter-spacing:-.01em;}#cnblogs_post_body :is(h5,h6){margin:1.3em 0 .4em;font-size:15px;color:var(--ink-secondary);}#cnblogs_post_body :is(h2,h3,h4){position:relative;}#cnblogs_post_body .ctp-anchor{display:inline-flex;align-items:center;justify-content:center;margin-inline-start:.32em;padding:0 .2em;border:0;background:transparent;color:var(--ink-muted);font:500 .85em/1 var(--font-mono);cursor:pointer;opacity:0;}#cnblogs_post_body .ctp-anchor::before{content:'#';}#cnblogs_post_body .ctp-anchor[data-copied=\"true\"]{color:var(--accent-ink);opacity:1;}#cnblogs_post_body .ctp-anchor[data-copied=\"true\"]::before{content:'✓';}#cnblogs_post_body :is(h2,h3,h4):is(:hover,:focus-within) .ctp-anchor{opacity:1;}#cnblogs_post_body .ctp-anchor:hover{color:var(--accent-ink);}#cnblogs_post_body p{margin:.8em 0;font-size:inherit;line-height:inherit;}#cnblogs_post_body :is(ul,ol){margin:.85em 0;padding-inline-start:1.5em;}#cnblogs_post_body li{margin:.32em 0;}#cnblogs_post_body li > :is(ul,ol){margin:.3em 0;}#cnblogs_post_body li::marker{color:var(--ink-muted);}#cnblogs_post_body hr{border:0;border-top:1px solid var(--border-subtle);margin:2.2em 0;}#cnblogs_post_body kbd{padding:.1em .42em;font:.85em var(--font-mono);color:var(--ink-primary);background:var(--bg-rail);border:1px solid var(--border-strong);border-bottom-width:2px;border-radius:4px;}#cnblogs_post_body a,.ctp-copyright a,#post_next_prev a{color:var(--link);text-decoration:underline;text-decoration-color:var(--link-underline);text-underline-offset:.2em;}#cnblogs_post_body a:hover,.ctp-copyright a:hover{text-decoration-color:currentColor;}#cnblogs_post_body :not(pre) > code{color:var(--ink-primary);background:var(--code-inline-bg);border:0;border-radius:4px;padding:.12em .36em;margin:0 .1em;font:.88em var(--font-mono);}#cnblogs_post_body :is(blockquote,.ctp-callout-success,.ctp-callout-info,.ctp-callout-tip,.ctp-callout-warning,.ctp-callout-danger,.ctp-callout-important,.markdown-alert){padding:.75em 1.15em;margin:1.35em 0;color:var(--ink-primary);border:0;border-inline-start:3px solid var(--callout-stripe,var(--accent));border-radius:0 6px 6px 0;background:var(--callout-bg,var(--bg-rail));}#cnblogs_post_body :is(.ctp-callout-success,.markdown-alert-success){--callout-stripe:var(--ctp-green);--callout-bg:var(--callout-success-bg);}#cnblogs_post_body :is(.ctp-callout-info,.markdown-alert-note){--callout-stripe:var(--ctp-blue);--callout-bg:var(--callout-info-bg);}#cnblogs_post_body :is(.ctp-callout-tip,.markdown-alert-tip){--callout-stripe:var(--ctp-teal);--callout-bg:var(--callout-tip-bg);}#cnblogs_post_body :is(.ctp-callout-warning,.markdown-alert-warning){--callout-stripe:var(--ctp-yellow);--callout-bg:var(--callout-warn-bg);}#cnblogs_post_body :is(.ctp-callout-danger,.markdown-alert-caution){--callout-stripe:var(--ctp-red);--callout-bg:var(--callout-danger-bg);}#cnblogs_post_body :is(.ctp-callout-important,.markdown-alert-important){--callout-stripe:var(--ctp-mauve);--callout-bg:var(--accent-soft);}#cnblogs_post_body .ctp-callout-title{display:block;margin:0 0 .35em;font-size:14px;font-weight:650;color:var(--ink-primary);}#cnblogs_post_body :is(mjx-container,.MathJax,.MathJax_Display,.katex,.katex-display){color:var(--ink-primary);max-width:100%;}#cnblogs_post_body :is(mjx-container[display=\"true\"],.MathJax_Display,.katex-display){overflow-x:auto;}@media (width < 960px){#post_detail .postTitle{font-size:25px;}}#cnblogs_post_body img{max-width:100% !important;height:auto;border-radius:6px;border:1px solid var(--border-subtle);}#cnblogs_post_body img[data-ctp-zoomable=\"1\"]{cursor:zoom-in;}html[data-theme=\"mocha\"] #cnblogs_post_body img:not([data-ctp-light-bg=\"1\"]){filter:brightness(.88);transition:filter .15s ease;}html[data-theme=\"mocha\"] #cnblogs_post_body img:not([data-ctp-light-bg=\"1\"]):hover{filter:none;}html[data-theme=\"mocha\"] #cnblogs_post_body img[data-ctp-light-bg=\"1\"]{background:#dce0e8;padding:8px;}html[data-ctp-lightbox=\"1\"] :is(.medium-zoom-overlay,.medium-zoom-image--opened){display:none !important;}.ctp-lightbox{padding:0;margin:auto;max-width:min(94vw,1240px);max-height:92dvh;background:var(--bg-rail);color:var(--ink-primary);border:1px solid var(--border-strong);border-radius:8px;overflow:hidden;}.ctp-lightbox::backdrop{background:rgb(17 17 27 / 82%);}.ctp-lightbox[open]{display:flex;flex-direction:column;}.ctp-lightbox-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;background:var(--bg-chrome);border-bottom:1px solid var(--border-subtle);font-size:13px;}.ctp-lightbox-caption{flex:1;min-width:0;color:var(--ink-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.ctp-lightbox-actions{display:flex;align-items:center;gap:8px;flex-shrink:0;}.ctp-lightbox-bar button{padding:5px 10px;border:1px solid var(--border-strong);border-radius:5px;background:var(--bg-rail);color:var(--ink-primary);font:13px var(--font-sans);cursor:pointer;}.ctp-lightbox-bar button:hover{background:var(--bg-subtle);}.ctp-lightbox-stage{flex:1;min-height:0;overflow:auto;display:grid;place-items:center;padding:18px;background:var(--bg-canvas);}.ctp-lightbox[data-surface=\"light\"] .ctp-lightbox-stage{background:#eff1f5;}.ctp-lightbox[data-surface=\"dark\"] .ctp-lightbox-stage{background:#181825;}.ctp-lightbox-stage img{max-width:100%;max-height:calc(88dvh - 82px);width:auto;height:auto;object-fit:contain;border-radius:4px;}#cnblogs_post_body pre,#cnblogs_post_body .cnblogs_code,.ctp-table-scroll{max-width:100%;overflow-x:auto;}#cnblogs_post_body pre{white-space:pre;overflow-wrap:normal;}.ctp-table-frame{position:relative;margin:1.25em 0;}.ctp-table-frame::before,.ctp-table-frame::after{content:'';position:absolute;inset:0 auto 0 0;width:28px;pointer-events:none;opacity:0;transition:opacity .15s ease;z-index:3;}.ctp-table-frame::before{background:linear-gradient(to right,var(--bg-canvas),transparent);}.ctp-table-frame::after{inset:0 0 0 auto;background:linear-gradient(to left,var(--bg-canvas),transparent);}.ctp-table-frame[data-overflow-left=\"1\"]::before,.ctp-table-frame[data-overflow-right=\"1\"]::after{opacity:1;}.ctp-table-scroll{margin:1.25em 0;}.ctp-table-frame > .ctp-table-scroll{margin:0;}#cnblogs_post_body .ctp-table-scroll > table{width:max-content;min-width:100%;border-collapse:collapse;margin:0;font-variant-numeric:tabular-nums;}#cnblogs_post_body .ctp-table-scroll :is(th,td){padding:.5em .85em;text-align:start;border:1px solid var(--border-subtle);}#cnblogs_post_body .ctp-table-scroll th{background:var(--bg-rail);font-weight:600;}#cnblogs_post_body .ctp-table-scroll td{background:var(--bg-canvas);}@media (width >= 960px){#cnblogs_post_body .ctp-table-scroll.ctp-table-sticky > table :is(th,td):first-child{position:sticky;left:0;z-index:2;box-shadow:1px 0 0 var(--border-subtle);}}#cnblogs_post_body .ctp-code{position:relative;max-width:100%;margin:1.4em 0;border:1px solid var(--border-subtle);border-radius:6px;background:var(--bg-code);}.ctp-code-head{display:flex;align-items:center;justify-content:space-between;gap:12px;height:36px;padding:0 14px;color:var(--ink-secondary);font:12px/1.4 var(--font-mono);background:var(--bg-code-head);border-radius:5px 5px 0 0;}.ctp-code-meta,.ctp-code-actions{display:inline-flex;align-items:center;gap:10px;}.ctp-code-lines{color:var(--ink-muted);font-variant-numeric:tabular-nums;}.ctp-code button{color:var(--ink-secondary);font:13px var(--font-sans);background:transparent;border:0;cursor:pointer;}.ctp-code-head button{padding:4px 8px;border-radius:4px;}.ctp-code button:hover{color:var(--ink-primary);background:var(--bg-subtle);}.ctp-code-head button[aria-pressed=\"true\"]{color:var(--accent-ink);font-weight:600;}#cnblogs_post_body .ctp-code pre,#cnblogs_post_body .ctp-code pre > code{border:0;border-radius:0;box-shadow:none;margin:0;color:var(--ink-primary) !important;background:var(--bg-code) !important;background-color:var(--bg-code) !important;text-shadow:none !important;transition:none !important;font:14px/1.65 var(--font-mono);white-space:pre;word-break:normal;overflow-wrap:normal;}#cnblogs_post_body .ctp-code.ctp-code-wrapped pre,#cnblogs_post_body .ctp-code.ctp-code-wrapped pre > code{white-space:pre-wrap;overflow-wrap:anywhere;}#cnblogs_post_body .ctp-code pre{padding:14px 16px;overflow:auto;max-height:none;animation:none;transition:none;}#cnblogs_post_body .ctp-code pre > code{display:block;padding:0;overflow:visible;}#cnblogs_post_body .ctp-code :is(.cnb-code-toolbar,.cnb-over-length-code-block-toggler){display:none;}#cnblogs_post_body .ctp-code .line-numbers{padding-inline-start:3.8em;}#cnblogs_post_body .ctp-code .line-numbers-rows > span::before,#cnblogs_post_body .ctp-code .hljs-ln-numbers{color:var(--ink-line-num);}#cnblogs_post_body .ctp-code-folded pre{max-height:calc(28px + var(--visible-lines) * 1.65em);overflow-y:hidden;}.ctp-code-fold{position:relative;display:block;width:100%;padding:7px 12px;border-top:1px solid var(--border-subtle);}.ctp-code-folded .ctp-code-fold::before{content:'';position:absolute;inset:-22px 0 100%;background:linear-gradient(transparent,var(--bg-code));pointer-events:none;}.ctp-copyright{margin:36px 0 24px;padding:12px 18px;border-inline-start:2px solid var(--border-strong);background:var(--bg-rail);color:var(--ink-secondary);font:14px/1.75 var(--font-sans);overflow-wrap:anywhere;}#BlogCollection,#BlogPostCategory,#EntryTag,#post_detail .postDesc{display:none !important;}html:not([data-show-ads=\"true\"]) :is(#under_post_card1,#under_post_card2,.under-post-card){display:none !important;}#blog_post_info:not(:empty){display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 16px;padding:16px 0;border-top:1px solid var(--border-subtle);}#green_channel{width:auto !important;padding:0 !important;margin:0 !important;border:0 !important;background:transparent !important;display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:13px;}#green_channel a{display:inline-flex;align-items:center;padding:6px 12px !important;margin:0 !important;border:1px solid var(--border-strong) !important;border-radius:6px !important;background:var(--bg-rail) !important;background-image:none !important;box-shadow:none !important;color:var(--ink-primary) !important;text-shadow:none !important;font:13px/1.4 var(--font-sans) !important;text-decoration:none !important;}#green_channel a:hover{background:var(--bg-subtle) !important;border-color:var(--accent) !important;color:var(--accent-ink) !important;}#author_profile{float:none !important;width:auto !important;margin:0 !important;padding:0 !important;display:flex;align-items:center;gap:10px;color:var(--ink-secondary);font-size:13px;}#author_profile_info{display:flex;align-items:center;gap:10px;}#author_profile .author_avatar{width:34px;height:34px;padding:0;border-radius:50%;border:1px solid var(--border-subtle);background:var(--bg-subtle);object-fit:cover;}#author_profile a{color:var(--ink-primary);text-decoration:none;}#author_profile a:hover{color:var(--accent-ink);}#div_digg{float:none !important;width:auto !important;margin:0 !important;display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;text-align:start !important;}#div_digg :is(.diggit,.buryit){float:none !important;width:auto !important;height:auto !important;min-width:68px;margin:0 !important;padding:6px 12px !important;display:inline-flex;align-items:center;justify-content:center;gap:6px;background:var(--bg-rail) !important;background-image:none !important;border:1px solid var(--border-strong) !important;border-radius:6px !important;color:var(--ink-primary) !important;font:13px/1.4 var(--font-sans) !important;cursor:pointer;}#div_digg :is(.diggit,.buryit):hover{background:var(--bg-subtle) !important;border-color:var(--accent) !important;}#div_digg :is(.diggnum,.burynum){font:600 13px/1 var(--font-mono);font-variant-numeric:tabular-nums;color:var(--accent-ink) !important;}#div_digg :is(.diggword,.buryword){color:var(--ink-secondary) !important;}#div_digg .clear{display:none;}#digg_tips{width:100%;margin:0;color:var(--ink-muted) !important;font-size:12px;}.current-collection{flex:1 0 100%;width:100% !important;max-width:100% !important;margin:16px 0 8px !important;padding:0 !important;background:var(--bg-rail) !important;border:1px solid var(--border-subtle) !important;border-radius:6px !important;color:var(--ink-primary) !important;box-shadow:none !important;overflow:hidden;}.current-collection-title{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px !important;margin:0 !important;background:var(--bg-chrome) !important;border-bottom:1px solid var(--border-subtle) !important;color:var(--ink-primary) !important;font-size:14px !important;font-weight:600;}.current-collection-title a{color:var(--ink-primary) !important;text-decoration:none !important;}.current-collection-title a:hover{color:var(--accent-ink) !important;}.current-collection-title svg,.current-collection-footer svg{color:var(--ink-secondary) !important;fill:currentColor;}.current-collection-links{padding:4px 0 !important;margin:0 !important;background:var(--bg-rail) !important;}.current-collection-item{display:flex !important;align-items:baseline;gap:8px;position:relative;padding:7px 16px !important;margin:0 !important;background:transparent !important;color:var(--ink-secondary) !important;text-decoration:none !important;font-size:13.5px !important;line-height:1.5;border-bottom:1px solid color-mix(in srgb,var(--border-subtle) 55%,transparent);}.current-collection-item:last-child{border-bottom:0;}.current-collection-item:hover{background:var(--bg-subtle) !important;color:var(--ink-primary) !important;}.current-collection-item.current{background:var(--accent-soft) !important;color:var(--accent-ink) !important;font-weight:650;}.current-collection-item.current::before{content:'';position:absolute;inset:4px auto 4px 0;width:3px;background:var(--accent);border-radius:0 2px 2px 0;}.current-collection-item-serial{flex-shrink:0;color:var(--ink-muted) !important;font:12px var(--font-mono);font-variant-numeric:tabular-nums;}.current-collection-item.current .current-collection-item-serial{color:var(--accent-ink) !important;}.current-collection-item-title,.current-collection-item-title.no-shrink{flex:1 1 auto !important;min-width:0 !important;white-space:normal !important;overflow:visible !important;text-overflow:clip !important;overflow-wrap:anywhere;}.current-collection-publish-date{flex-shrink:0;color:var(--ink-muted) !important;font-size:12px;font-variant-numeric:tabular-nums;}.current-collection-footer{padding:8px 16px !important;background:var(--bg-rail) !important;border-top:1px solid var(--border-subtle) !important;color:var(--ink-secondary) !important;font-size:13px;text-align:center;cursor:pointer;}.current-collection-footer:hover{background:var(--bg-subtle) !important;color:var(--ink-primary) !important;}#post_next_prev:not(:empty){padding:18px 0;border-block:1px solid var(--border-subtle);color:var(--ink-secondary);}#blog-comments-placeholder,#comment_form{color:var(--ink-primary);overflow-wrap:anywhere;}#blog-comments-placeholder .feedbackItem,#comment_form .login_tips{padding:13px 16px;background:var(--bg-rail);border-bottom:1px solid var(--border-subtle);color:var(--ink-primary);}#blog-comments-placeholder :is(.feedbackListSubtitle,.comment_vote){color:var(--ink-secondary);font-size:13px;}#blog-comments-placeholder a,#comment_form a{color:var(--link);text-decoration:underline;}#comment_form :is(.comment_textarea,textarea,input:not([type]),input[type=\"text\"],select){max-width:100%;background:var(--bg-rail);border:1px solid var(--border-strong);color:var(--ink-primary);font:inherit;}#comment_form textarea{width:100%;min-height:7em;padding:8px;resize:vertical;}#comment_form :is(.commentbox_title,.commentbox_footer){border-color:var(--border-subtle);}#comment_form :is(.commentbox_tab,.commentbox_tab.active){color:var(--ink-secondary);}#comment_form :is(button,input[type=\"submit\"],#btn_comment_submit){padding:6px 12px;border:1px solid var(--border-strong);border-radius:4px;background:var(--bg-rail);color:var(--ink-primary);cursor:pointer;}.ctp-progress{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px;padding-top:16px;color:var(--ink-secondary);font:12px var(--font-mono);font-variant-numeric:tabular-nums;}.ctp-top{justify-self:start;padding:4px 0;border:0;background:transparent;color:var(--ink-secondary);font:13px var(--font-sans);cursor:pointer;}.ctp-top:hover{color:var(--accent-ink);}.ctp-progress progress{grid-column:1/-1;width:100%;height:3px;appearance:none;border:0;color:var(--accent);background:var(--border-rail-track);}.ctp-progress progress::-webkit-progress-bar{background:var(--border-rail-track);}.ctp-progress progress::-webkit-progress-value{background:var(--accent);}.ctp-progress progress::-moz-progress-bar{background:var(--accent);}.ctp-mobile-top{display:none;}@media (width < 960px){.ctp-mobile-top:not([hidden]){display:inline-flex;align-items:center;position:fixed;z-index:32;right:16px;bottom:max(16px,env(safe-area-inset-bottom));padding:6px 11px;background:color-mix(in srgb,var(--bg-rail) 88%,transparent);backdrop-filter:blur(8px);border:1px solid var(--border-strong);border-radius:6px;color:var(--ink-primary);font-size:13px;cursor:pointer;}}.ctp-resume{position:fixed;z-index:35;inset:auto auto 20px 50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;width:max-content;max-width:calc(100% - 28px);padding:8px 14px;border:1px solid var(--border-strong);border-radius:6px;color:var(--ink-primary);background:var(--bg-rail);font:13px/1.5 var(--font-sans);}.ctp-resume button{padding:4px 1px;color:var(--link);background:transparent;border:0;text-decoration:underline;cursor:pointer;}@media (width < 960px){.ctp-resume{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 56px);}}@media (prefers-reduced-motion: reduce){html[data-theme=\"mocha\"] #cnblogs_post_body img,.ctp-table-frame::before,.ctp-table-frame::after{transition:none;}}@media print{:root,:root[data-theme]{color-scheme:light;--bg-canvas:white;--bg-code:white;--bg-rail:white;--bg-subtle:white;--ink-primary:#111;--ink-secondary:#333;--ink-muted:#444;--link:#111;--link-underline:#555;--border-subtle:#ccc;--border-strong:#aaa;}html,body,#home,#mainContent{background:white !important;color:#111 !important;}#home{opacity:1 !important;}.ctp-nav,.ctp-nav-progress,.ctp-rail,.ctp-drawer[open],.ctp-drawer::backdrop,.ctp-lightbox,.ctp-mobile-top,.ctp-mobile-toc,.ctp-resume,.ctp-code-head,.ctp-code-fold,.ctp-anchor,#comment_form,#blog-comments-placeholder,#blog_post_info_block,#under_post_card1,#under_post_card2,#footer{display:none !important;}#main{display:block;min-height:0;max-width:none;}#mainContent,#mainContent > .forFlow{max-width:none !important;margin:0;padding:0;}#cnblogs_post_body{color:#111;font-size:11pt;}#cnblogs_post_body img{filter:none !important;background:transparent !important;}#cnblogs_post_body :is(h1,h2,h3,h4){break-after:avoid;}#cnblogs_post_body p{orphans:3;widows:3;}#cnblogs_post_body pre,#cnblogs_post_body .ctp-code pre > code,#cnblogs_post_body .ctp-code pre *{color:#111 !important;white-space:pre-wrap;overflow-wrap:anywhere;}#cnblogs_post_body .ctp-code pre,.ctp-table-scroll{max-height:none !important;overflow:visible;}#cnblogs_post_body .ctp-table-scroll > table{width:100%;}}#cnblogs_post_body .ctp-code code :is(.token.keyword,.token.important,.token.prolog,.token.doctype,.token.atrule,.hljs-keyword,.hljs-variable,.hljs-name,.hljs-selector-attr){color:var(--ctp-mauve);}#cnblogs_post_body .ctp-code code :is(.token.builtin,.token.entity,.token.deleted,.hljs-built_in,.hljs-doctag,.hljs-emphasis,.hljs-strong,.hljs-deletion){color:var(--ctp-red);}#cnblogs_post_body .ctp-code code :is(.token.class-name,.token.symbol,.token.attr-name,.token.namespace,.hljs-type,.hljs-selector-tag){color:var(--ctp-yellow);}#cnblogs_post_body .ctp-code code :is(.token.function,.token.property,.token.tag,.token.selector,.hljs-title,.hljs-section,.hljs-attr,.hljs-selector-id){color:var(--ctp-blue);}#cnblogs_post_body .ctp-code code :is(.token.boolean,.token.number,.token.constant,.hljs-literal,.hljs-number,.hljs-meta){color:var(--ctp-peach);}#cnblogs_post_body .ctp-code code :is(.token.string,.token.char,.token.url,.token.attr-value,.token.inserted,.hljs-string,.hljs-attribute,.hljs-code,.hljs-quote,.hljs-addition){color:var(--ctp-green);}#cnblogs_post_body .ctp-code code :is(.token.regex,.hljs-regexp){color:var(--ctp-pink);}#cnblogs_post_body .ctp-code code :is(.token.operator,.hljs-operator){color:var(--ctp-sky);}#cnblogs_post_body .ctp-code code :is(.token.variable,.hljs-params){color:var(--ctp-text);}#cnblogs_post_body .ctp-code code :is(.token.punctuation,.token.comment,.hljs-comment){color:var(--ctp-overlay2);}#cnblogs_post_body .ctp-code code :is(.token.cdata,.hljs-property,.hljs-tag,.hljs-bullet,.hljs-formula,.hljs-selector-class,.hljs-selector-pseudo){color:var(--ctp-teal);}#cnblogs_post_body .ctp-code code :is(.hljs-punctuation){color:var(--ctp-subtext1);}#cnblogs_post_body .ctp-code code :is(.hljs-subst){color:var(--ctp-subtext0);}#cnblogs_post_body .ctp-code code :is(.hljs-symbol,.hljs-template-tag,.hljs-template-variable){color:var(--ctp-flamingo);}#cnblogs_post_body .ctp-code code :is(.hljs-link){color:var(--ctp-sapphire);}#cnblogs_post_body .ctp-code code :is(.hljs-variable.language_){color:var(--ctp-mauve);}#cnblogs_post_body .ctp-code code :is(.hljs-title.class_){color:var(--ctp-yellow);}#cnblogs_post_body .ctp-code code :is(.hljs-title.function_){color:var(--ctp-blue);}#cnblogs_post_body .ctp-code code :is(.hljs-variable.constant_){color:var(--ctp-peach);}#cnblogs_post_body .ctp-code code :is(.hljs-char.escape_){color:var(--ctp-green);}#cnblogs_post_body .ctp-code code :is(.token.bold,.token.important,.hljs-strong){font-weight:bold;}#cnblogs_post_body .ctp-code code :is(.token.italic,.hljs-emphasis,.hljs-quote,.hljs-link){font-style:italic;}#cnblogs_post_body .ctp-code code .hljs-addition{background-color:color-mix(in srgb,var(--ctp-green) 15%,transparent);}#cnblogs_post_body .ctp-code code .hljs-deletion{background-color:color-mix(in srgb,var(--ctp-red) 15%,transparent);}#cnblogs_post_body .ctp-code code :where(.token.function-variable,.token.function-call){color:var(--ctp-blue);}#cnblogs_post_body .ctp-code code :where(.token.parameter){color:var(--ctp-maroon);}#cnblogs_post_body .ctp-code code :where(.token.macro){color:var(--ctp-red);}#cnblogs_post_body .ctp-code code :where(.token.escape){color:var(--ctp-pink);}.ctp-post-row,.entrylistItem,#myposts .PostList{padding:24px 0;border-bottom:1px solid var(--border-subtle);scroll-margin-top:72px;}:is(.ctp-post-row .postTitle,.entrylistPosttitle,.postTitl2) a{color:var(--ink-primary);font-size:20px;font-weight:650;line-height:1.38;letter-spacing:-.01em;text-decoration:none;}:is(.ctp-post-row .postTitle,.entrylistPosttitle,.postTitl2) a:hover{color:var(--accent-ink);}.ctp-post-row .postCon,.entrylistPostSummary{margin:8px 0 12px;font-size:14.5px;color:var(--ink-secondary);line-height:1.68;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}:is(.ctp-post-row,.entrylistItem) .c_b_p_desc_readmore{display:none;}.ctp-post-row .postDesc,.entrylistItemPostDesc,.postDesc2{font-size:13px;color:var(--ink-muted);font-variant-numeric:tabular-nums;}.ctp-post-row .postDesc span,.entrylistItemPostDesc span,.postDesc2 span{display:inline-block;margin-inline-start:.6em;}.ctp-post-row .postDesc a,.entrylistItemPostDesc a,.postDesc2 a{color:inherit;text-decoration:none;}.ctp-post-row .postDesc a:hover,.entrylistItemPostDesc a:hover,.postDesc2 a:hover{color:var(--ink-primary);text-decoration:underline;text-underline-offset:.18em;}#homepage_top_pager,#mainContent > .forFlow > .pager,.topicListHeader .pager,.PostListTitle + .pager,.pager:empty{display:none !important;}.topicListFooter{padding:22px 0 8px;}#nav_next_page,.topicListFooter .pager,#myposts .pager:last-of-type{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:13.5px;color:var(--ink-muted);font-variant-numeric:tabular-nums;}:is(#nav_next_page,.pager) a{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:5px 12px !important;border:1px solid var(--border-subtle) !important;border-radius:6px !important;background:var(--bg-rail) !important;color:var(--ink-secondary) !important;text-decoration:none !important;}:is(#nav_next_page,.pager) a:hover{background:var(--bg-subtle) !important;border-color:var(--border-strong) !important;color:var(--ink-primary) !important;}.pager .current,.pager span.current{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:5px 12px;border:1px solid transparent;border-radius:6px;background:var(--accent-soft);color:var(--accent-ink);font-weight:600;}.ctp-page-index{margin-left:2px;border-left:1px solid var(--border-rail-track);}.ctp-page-index a{display:block;padding:5px 7px 5px 14px;color:var(--ink-secondary);font-size:13.5px;line-height:1.5;text-decoration:none;overflow-wrap:anywhere;}.ctp-page-index a:hover{color:var(--accent-ink);}.ctp-notice{padding-bottom:18px;margin-bottom:20px;border-bottom:1px solid var(--border-subtle);font-size:13.5px;line-height:1.65;color:var(--ink-secondary);overflow-wrap:anywhere;}.ctp-notice h2{margin:0 0 6px;color:var(--ink-primary);font-size:14.5px;font-weight:650;}.ctp-notice p{margin:0;}.ctp-notice-stats{margin-top:8px !important;color:var(--ink-muted);font-size:12.5px;font-variant-numeric:tabular-nums;}.ctp-notice img{max-width:100%;height:auto;}.ctp-search{margin:0 0 20px;display:flex;flex-direction:column;gap:6px;}.ctp-search-row{display:flex;align-items:center;gap:6px;}.ctp-search input{flex:1;min-width:0;padding:7px 10px;border:1px solid var(--border-strong);border-radius:6px;background:var(--bg-canvas);color:var(--ink-primary);font:13.5px/1.4 var(--font-sans);}.ctp-search input::placeholder{color:var(--ink-muted);}.ctp-search-clear{padding:5px 8px;border:1px solid var(--border-subtle);border-radius:5px;background:var(--bg-subtle);color:var(--ink-secondary);font-size:12px;cursor:pointer;}.ctp-search-clear:hover{color:var(--ink-primary);background:var(--bg-subtle-hover);}.ctp-search-status{margin:0;color:var(--ink-muted);font-size:12px;line-height:1.5;font-variant-numeric:tabular-nums;}.ctp-rail-group{margin-bottom:22px;}.ctp-rail-tags{display:flex;flex-wrap:wrap;gap:6px;}.ctp-rail-tags a{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:5px;background:var(--bg-subtle);color:var(--ink-secondary);font-size:12.5px;line-height:1.45;text-decoration:none;}.ctp-rail-tags a:hover{background:var(--bg-subtle-hover);color:var(--ink-primary);}.ctp-rail-tags small{color:var(--ink-muted);font-size:11.5px;font-variant-numeric:tabular-nums;}.ctp-category-bar{display:flex;flex-wrap:wrap;gap:8px;padding-bottom:20px;margin-bottom:8px;border-bottom:1px solid var(--border-subtle);}.ctp-category-bar a{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:6px;color:var(--ink-secondary);background:var(--bg-subtle);font-size:13.5px;text-decoration:none;}.ctp-category-bar a:hover{background:var(--bg-subtle-hover);}.ctp-category-bar a[aria-current]{color:var(--accent-ink);font-weight:600;background:var(--accent-soft);}.ctp-category-bar small{font-size:12px;font-variant-numeric:tabular-nums;}.ctp-post-taxonomy,.ctp-post-taxonomy nav{display:inline-flex;align-items:center;flex-wrap:wrap;gap:7px;}.ctp-post-taxonomy{gap:14px;font-size:13px;}.ctp-post-categories a{color:var(--ink-secondary);text-underline-offset:.18em;}.ctp-post-tags a{padding:2px 9px;border-radius:5px;background:var(--bg-subtle);color:var(--ink-secondary);text-decoration:none;}.category-block-title,#taglist_title,.entrylistTitle,.PostListTitle{margin:0 0 24px;font-size:26px;font-weight:650;line-height:1.35;}.entry-list-title-dropdown-prompt{display:none !important;}#taglist_title_wrap{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 24px;}#taglist_title{text-align:start !important;margin:0 !important;}#taglist_title_wrap small{float:none !important;margin:0 !important;font-size:13px;color:var(--ink-muted);display:inline-flex;align-items:center;gap:6px;}#taglist_title_wrap small a{padding:3px 9px;border:1px solid var(--border-subtle);border-radius:5px;background:transparent;color:var(--ink-secondary);text-decoration:none;}#taglist_title_wrap small a:hover{background:var(--bg-subtle);color:var(--ink-primary);}#taglist_title_wrap small a[aria-current=\"true\"]{border-color:transparent;background:var(--accent-soft);color:var(--accent-ink);font-weight:600;}.entrylistTitle a{color:inherit;text-decoration:none;}.category-link-list,#MyTag1_dtTagList{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));width:100%;column-gap:24px;}#MyTag1_dtTagList :is(tbody,tr){display:contents;}.category-list-item,#MyTag1_dtTagList td[data-use-count]{display:flex;align-items:baseline;gap:8px;border-bottom:1px solid var(--border-subtle);padding:16px 0;overflow-wrap:anywhere;}#MyTag1_dtTagList td:not([data-use-count]){display:none;}.category-list-item a,#MyTag1_dtTagList a{color:var(--ink-primary);text-decoration:none;}.category-list-item a:hover,#MyTag1_dtTagList a:hover{color:var(--accent-ink);}#MyTag1_dtTagList .small{font-size:13px;color:var(--ink-muted);}.ctp-month{scroll-margin-top:70px;margin:0 0 32px;}.ctp-month > h2{font-size:19px;margin:0;font-weight:650;color:var(--ink-secondary);}.ctp-month h3,.ctp-month .entrylistItemPostDesc{margin:0;}.ctp-month-status{color:var(--ink-muted);font-size:14px;}.ctp-month-entries button{cursor:pointer;margin-right:12px;background:var(--bg-subtle);color:var(--ink-primary);border:0;border-radius:5px;padding:4px 12px;}.ctp-page-index a[aria-current]{border-left:3px solid var(--accent);margin-left:-2px;padding-left:13px;color:var(--accent-ink);font-weight:650;}\n";
  document.head.append(style);
});

/* ctp-docs v1.2.1 */
(() => {
  'use strict';
  const api = window.CTP;
  if (!api) return;
  const defaults = {
    notice:{html:''}, categories:{show:true, include:[], max:8}, code:{collapseLines:34},
    copyright:{show:true, license:'CC BY-NC-SA 4.0'}, resume:{show:true},
    ads:{hideRecommendations:true}, lightbox:{show:true}, search:{show:true}, shortcuts:{enabled:true}
  };
  for (const [key, values] of Object.entries(defaults)) api.config[key] = {...values, ...api.config[key]};
  const hooks = [];
  const root = document.documentElement;
  root.dataset.showAds = api.config.ads.hideRecommendations === false ? 'true' : 'false';
  root.dataset.ctpLightbox = api.config.lightbox.show === false ? '0' : '1';
  const sideBudget = 30, archiveBudget = 60;
  let frames = 0, current, styled = false;
  api.stylesInstalled.then(() => { styled = true; });
  function watchRailFade(body) {
    let raf = 0;
    function sync() {
      raf = 0;
      const max = body.scrollHeight - body.clientHeight;
      if (max <= 2) { body.removeAttribute('data-fade'); return; }
      const top = body.scrollTop > 2, bottom = body.scrollTop < max - 2;
      body.dataset.fade = top && bottom ? 'both' : top ? 'top' : bottom ? 'bottom' : 'none';
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(sync); };
    body.addEventListener('scroll', queue, {passive:true});
    window.addEventListener('resize', queue, {passive:true});
    new MutationObserver(queue).observe(body, {childList:true, subtree:true});
    if (typeof ResizeObserver === 'function') new ResizeObserver(queue).observe(body);
    queue();
  }
  function run(fn) {
    try { fn(current); } catch (err) { console.error('ctp-docs page component:', err); }
  }
  api.onPage = fn => { hooks.push(fn); if (current) run(fn); };
  function refresh() {
    const main = document.querySelector('#main');
    const content = main?.querySelector('#mainContent');
    if (!content) return;
    const article = content.querySelector('#cnblogs_post_body');
    const kind = article ? 'post' : content.querySelector('.day .postTitle a[href]') ? 'days' :
      content.querySelector('.category-link-list, #MyTag1_dtTagList') ? 'directory' :
      content.querySelector('.category-crumb-item, #myposts') ? 'results' :
      content.querySelector('.entrylist') ? 'archive' : null;
    // Normally mount with both native containers in place. A missing widget or
    // an unsupported page must not leave the static navigation inert forever.
    const released = root.classList.contains('ctp-ready');
    if ((!kind || !main.querySelector('#leftcontentcontainer')) && frames < sideBudget && !released) return;
    if (current?.content !== content || current.article !== article || current.kind !== kind) {
      let rail = main.querySelector(':scope > .ctp-rail');
      if (!rail) {
        rail = document.createElement('aside');
        rail.className = 'ctp-rail';
        rail.innerHTML = '<div class="ctp-rail-body"></div><div class="ctp-rail-foot"></div>';
        main.prepend(rail);
        watchRailFade(rail.firstElementChild);
      }
      current = { kind, pending:[], main, content, article, rail, railBody:rail.firstElementChild, railFoot:rail.lastElementChild, home:api.home, config:api.config };
      hooks.forEach(run);
    }
  }
  function settle() {
    frames++;
    if (!current || frames === sideBudget) refresh();
    if (root.classList.contains('ctp-ready')) return;
    if (current && styled) {
      const {kind, article, content, main, pending} = current;
      const sidebar = main.querySelector('#leftcontentcontainer #blog-sidecolumn :is(#sidebar_postcategory,#sidebar_postarchive,#sidebar_toptags) li a[href]');
      const pageReady = {post:article?.textContent.trim(), days:content.querySelector('.ctp-post-row'),
        directory:content.querySelector('.category-list-item a, td[data-use-count] a'),
        results:content.querySelector('.entrylistItemTitle, .postTitl2 a'), archive:content.querySelector('.ctp-month .entrylistItem')}[kind];
      if ((sidebar || frames >= sideBudget) && (!pending.some(wait => !wait()) || frames >= sideBudget) &&
          (pageReady || frames >= (kind === 'archive' ? archiveBudget : sideBudget))) {
        root.classList.add('ctp-ready'); return;
      }
    }
    requestAnimationFrame(settle);
  }
  new MutationObserver(refresh).observe(root, {childList:true, subtree:true, attributes:true, attributeFilter:['id']});
  refresh(); requestAnimationFrame(settle);
})();

(() => {
  'use strict';
  window.CTP.postMeta = title => {
    if (title.nextElementSibling?.matches('.ctp-post-meta')) return title.nextElementSibling;
    const meta = document.createElement('div'); meta.className = 'ctp-post-meta';
    title.after(meta); return meta;
  };
})();

(() => {
  'use strict';
  const {home} = window.CTP;
  function month(href) {
    let url;
    try { url = new URL(href, location.href); } catch (_) { return null; }
    if (url.origin !== location.origin || !url.pathname.startsWith(home)) return null;
    const match = /^p\/archive\/(\d{4})\/(0?[1-9]|1[0-2])\/?$/i.exec(url.pathname.slice(home.length));
    if (!match) return null;
    return {key:`${match[1]}-${match[2].padStart(2,'0')}`, label:`${match[1]}年${Number(match[2])}月`, href:url.href};
  }
  function months() {
    const known = new Map();
    for (const a of document.querySelectorAll('#sidebar_postarchive li a[href]')) {
      const item = month(a.href);
      if (item) known.set(item.key, item);
    }
    return Array.from(known.values());
  }
  function publishedIn(root) {
    const evidence = root.querySelector('#mainContent .dayTitle a[href]');
    if (evidence) {
      let day;
      try { day = new URL(evidence.getAttribute('href'), location.href); } catch (_) {}
      if (day && /\/\d{1,2}\/?$/.test(day.pathname)) {
        const result = month(day.origin + day.pathname.replace(/\/\d{1,2}\/?$/, ''));
        if (result) return result;
      }
    }
    // Split home rows still own their original .postDesc publication date.
    const date = root.querySelector('#post-date, #mainContent .day .postDesc')?.textContent
      .match(/(?:^\s*|posted\s*@\s*)(\d{4})-(\d{2})-\d{2}\b/);
    return date && month(home + `p/archive/${date[1]}/${date[2]}`);
  }
  function watchPublished(notify) {
    const cacheKey = 'ctp:archive-month:' + home;
    let cached, previous;
    try {
      const saved = JSON.parse(sessionStorage.getItem(cacheKey));
      if (Date.now() - saved.at < 3600000) cached = month(saved.href);
    } catch (_) {}
    function choose() {
      const listed = months()[0];
      if (listed) observer.disconnect();
      const item = listed || month(location.href) || publishedIn(document) || cached;
      if (!item || previous === item.key) return;
      previous = item.key;
      try { sessionStorage.setItem(cacheKey, JSON.stringify({href:item.href, at:Date.now()})); } catch (_) {}
      notify(item);
    }
    async function fromHome() {
      if (previous || location.pathname === home) return;
      try {
        const response = await fetch(home, {mode:'same-origin'});
        if (!response.ok || new URL(response.url).origin !== location.origin) return;
        const parsed = document.createElement('template'); parsed.innerHTML = await response.text();
        cached = publishedIn(parsed.content); choose();
      } catch (_) { /* Keep the explicit home fallback. */ }
    }
    const observer = new MutationObserver(choose);
    observer.observe(document.querySelector('#main'), {subtree:true, childList:true, characterData:true});
    choose();
    if (!previous) setTimeout(fromHome, 500);
  }
  async function entries(href, signal) {
    const response = await fetch(href, {signal});
    if (!response.ok) throw Error('Archive unavailable');
    const parsed = document.createElement('template'); parsed.innerHTML = await response.text();
    const list = parsed.content.querySelector('#mainContent .entrylist');
    if (!list) throw Error('Archive list missing');
    const posts = [];
    for (const entry of list.querySelectorAll('.entrylistItem')) {
      const title = entry.querySelector('.entrylistItemTitle[href]');
      if (!title) continue;
      const target = new URL(title.getAttribute('href'), href);
      if (target.origin !== location.origin) continue;
      const summary = entry.querySelector('.entrylistPostSummary');
      summary?.querySelectorAll('.c_b_p_desc_readmore').forEach(a => a.remove());
      const cleanSummary = summary?.textContent.trim().replace(/^\s*摘要[：:]\s*/, '');
      posts.push({title:title.textContent.trim(), href:target.href, summary:cleanSummary,
        meta:entry.querySelector('.entrylistItemPostDesc')?.textContent.trim()});
    }
    return posts;
  }
  // Own scheduling independently of the mounted month sections. A repeated
  // request can promote a queued month without issuing another fetch.
  function monthQueue() {
    const waiting = [], jobs = new Map(), active = new Set();
    function drain() {
      while (active.size < 3 && waiting.length) {
        const job = waiting.shift(), controller = new AbortController();
        active.add(controller); job.started();
        const timer = setTimeout(() => controller.abort(), 10000);
        entries(job.href, controller.signal).then(job.resolve, job.reject).finally(() => {
          clearTimeout(timer); jobs.delete(job.href); active.delete(controller); drain();
        });
      }
    }
    return {
      request(href, priority, started) {
        let job = jobs.get(href);
        if (!job) {
          job = {href, started};
          job.promise = new Promise((resolve,reject) => Object.assign(job, {resolve,reject}));
          jobs.set(href,job); waiting.push(job);
        }
        const i = waiting.indexOf(job);
        if (priority && i > 0) { waiting.splice(i,1); waiting.unshift(job); }
        drain(); return job.promise;
      },
      dispose() {
        for (const job of waiting.splice(0)) { jobs.delete(job.href); job.reject(new Error('Archive closed')); }
        for (const controller of active) controller.abort();
      }
    };
  }
  window.CTP.archive = {month, months, watchPublished, monthQueue};
})();

(() => {
  'use strict';
  const {home} = window.CTP;
  const categories = '.category-block-list .category-link-list .category-list-item a[href]';
  // Parse only real same-origin anchors. Collections, albums and month counts
  // can appear under the same native sidebar parent and are not post categories.
  function parse(root, selector, withCount=true) {
    const result = [];
    for (const a of root.querySelectorAll(selector)) {
      let href;
      try { href = new URL(a.getAttribute('href'), location.href); } catch (_) { continue; }
      if (href.origin !== location.origin) continue;
      const match = withCount ? a.textContent.trim().match(/^(.*?)(?:\s*[（(](\d+)[）)])?$/u) : [null, a.textContent.trim()];
      if (match && match[1]) result.push({name:match[1].trim(), href:href.href, count:match[2] || ''});
    }
    return result;
  }
  // One document request per catalog per page; short-lived session cache on later pages.
  const pending = new Map();
  function catalog(path, selector) {
    if (!pending.has(path)) pending.set(path, (async () => {
      const cacheKey = 'ctp:catalog:' + home + path;
      try {
        const cached = JSON.parse(sessionStorage.getItem(cacheKey));
        if (Date.now() - cached.at < 3600000 && Array.isArray(cached.items)) return cached.items;
      } catch (_) {}
      try {
        const response = await fetch(home + path);
        if (!response.ok) return [];
        const parsed = document.createElement('template'); parsed.innerHTML = await response.text();
        const items = parse(parsed.content, selector);
        if (items.length) try { sessionStorage.setItem(cacheKey, JSON.stringify({at:Date.now(), items})); } catch (_) {}
        return items;
      } catch (_) { return []; }
    })());
    return pending.get(path);
  }
  window.CTP.taxonomy = { parse, categories:() => catalog('categories', categories),
    tags:() => catalog('tag/', '#MyTag1_dtTagList td[data-use-count] a[href]'),
    sidebarTags:() => parse(document, '#sidebar_toptags li a[href]:has(.tag-count)'),
    sidebarCategories:() => parse(document, '#sidebar_postcategory li a[href]') };
})();

(() => {
  'use strict';
  const data = window.CTP.archive;
  function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function renderPost(post) {
    const article = node('article','entrylistItem');
    const title = node('h3','entrylistPosttitle');
    const link = node('a','',post.title); link.href = post.href;
    title.append(link); article.append(title);
    if (post.summary) article.append(node('p','entrylistPostSummary',post.summary));
    if (post.meta) article.append(node('p','entrylistItemPostDesc',post.meta));
    return article;
  }
  function timeline(native, current, months, railBody) {
    const timeline = node('div','ctp-timeline');
    const title = node('h1','entrylistTitle','随笔归档');
    native.before(title, timeline);
    const nav = node('nav','ctp-page-index'); nav.setAttribute('aria-label','归档月份');
    railBody.append(node('p','ctp-rail-title','按月浏览'), nav);
    const records = new Map(), queue = data.monthQueue();
    async function queueMonth(r, priority=false) {
      if (r.state === 'ready' || r.state === 'error') return;
      const response = queue.request(r.item.href, priority, () => { r.status.textContent = '正在加载文章…'; });
      if (r.state === 'pending') return;
      r.state = 'pending';
      try {
        const entries = await response;
        r.list.replaceChildren(...entries.map(renderPost));
        if (!entries.length) r.list.append(node('p','','本月暂无文章。'));
        r.state = 'ready';
      } catch (_) {
        r.status.textContent = '本月文章暂未载入。';
        r.state = 'error';
        const retry = node('button','','重试'); retry.type = 'button';
        retry.onclick = () => { retry.remove(); r.state = 'idle'; queueMonth(r,true); };
        const direct = node('a','','打开原始月份'); direct.href = r.item.href;
        r.list.replaceChildren(r.status, retry, direct);
      }
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        observer.unobserve(entry.target); queueMonth(records.get(entry.target));
      }
    });
    for (const item of months) {
      const section = node('section','ctp-month'); const id = 'ctp-month-' + item.key;
      section.id = id; const heading = node('h2','',item.label); heading.id = id + '-name';
      section.setAttribute('aria-labelledby',heading.id); section.append(heading); timeline.append(section);
      const link = node('a','',item.label); link.href = '#' + id; nav.append(link);
      const list = node('div','ctp-month-entries'); section.append(list);
      const status = node('p','ctp-month-status','尚未载入'); status.setAttribute('role','status');
      const record = {section, item, link, list, status, state:'idle'}; records.set(section, record);
      if (item.key === current.key) {
        for (const box of native.querySelectorAll('.c_b_p_desc, .entrylistPostSummary')) {
          const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            if (!walker.currentNode.data.trim()) continue;
            walker.currentNode.data = walker.currentNode.data.replace(/^\s*摘要[：:]\s*/, '');
            break;
          }
        }
        list.append(native); native.querySelector('.entrylistTitle')?.setAttribute('hidden','');
        record.state = 'ready'; link.setAttribute('aria-current','location');
      } else { list.append(status); observer.observe(section); }
      link.addEventListener('click', () => { queueMonth(record,true); });
    }
    // The active month follows the reading line, including when the last section is short.
    let frame;
    function highlight() {
      frame = 0;
      const rows = [...records.values()];
      let first = rows[0];
      for (const r of rows) if (r.section.getBoundingClientRect().top <= 95) first = r;
      if (scrollY > 0 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) first = rows.at(-1);
      for (const r of rows) if (r === first) r.link.setAttribute('aria-current','location'); else r.link.removeAttribute('aria-current');
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(highlight); };
    window.addEventListener('scroll',schedule,{passive:true});
    if (months[0].key !== current.key) document.getElementById('ctp-month-' + current.key)?.scrollIntoView();
    return () => { queue.dispose(); observer.disconnect(); window.removeEventListener('scroll',schedule); cancelAnimationFrame(frame); };
  }
  let stop;
  window.CTP.onPage(({content, railBody}) => {
    stop?.(); stop = null;
    const current = data.month(location.href), native = content.querySelector('.entrylist');
    if (!current || !native) return;
    const observer = new MutationObserver(mount);
    function mount() {
      const months = data.months();
      if (!months.length) return;
      if (!months.some(m => m.key === current.key)) months.unshift(current);
      observer.disconnect(); stop = timeline(native, current, months, railBody);
    }
    observer.observe(document.querySelector('#sideBar') || document.documentElement, {subtree:true, childList:true});
    stop = () => observer.disconnect(); mount();
  });
})();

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

(() => {
  'use strict';
  function sourceText(code) {
    const rows = code.querySelectorAll('.hljs-ln-code');
    if (rows.length) return Array.from(rows, row => row.textContent).join('\n');
    if (!code.querySelector('.line-numbers-rows,.cnb-code-toolbar,br')) return code.textContent;
    const clone = code.cloneNode(true);
    clone.querySelectorAll('.line-numbers-rows,.cnb-code-toolbar').forEach(e => e.remove());
    clone.querySelectorAll('br').forEach(e => e.replaceWith('\n'));
    return clone.textContent;
  }
  async function copy(source) {
    try { await navigator.clipboard.writeText(source); return true; } catch (_) {}
    const focus = document.activeElement, field = document.createElement('textarea');
    field.value = source; field.readOnly = true; field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(field); field.select();
    try { return document.execCommand('copy'); } finally { field.remove(); focus?.focus({preventScroll:true}); }
  }
  function markPythonMethods(code) {
    if (!/(?:^|\s)(?:lang|language)-(?:py|python)(?:\s|$)/i.test(code.className + ' ' + code.parentElement.className)) return;
    const hljs = code.classList.contains('hljs') || code.classList.contains('highlighter-hljs');
    const role = hljs ? 'hljs-title function_' : 'token function';
    function method(name) {
      const span = document.createElement('span');
      span.className = role; span.textContent = name;
      return span;
    }
    // Prism splits ".softmax(" into three siblings. Never re-tokenize a string or comment.
    if (!hljs) {
      for (const paren of code.querySelectorAll(':scope > .token.punctuation')) {
        if (paren.textContent !== '(') continue;
        const text = paren.previousSibling, dot = text?.previousSibling;
        if (text?.nodeType !== Node.TEXT_NODE || !dot?.matches?.('.token.punctuation') || dot.textContent !== '.') continue;
        const m = /^([ \t]*)([_\p{ID_Start}][_\p{ID_Continue}]*)([ \t]*)$/u.exec(text.data);
        if (m) text.replaceWith(m[1], method(m[2]), m[3]);
      }
      return;
    }
    // Highlight.js leaves dotted calls together in a text node, optionally inside a line-number cell.
    // The platform can assign the engine class before it has tokenized strings/comments.
    if (!code.hasAttribute('data-highlighted') && !code.querySelector('[class*="hljs-"]')) return;
    const rows = code.querySelectorAll('.hljs-ln-code');
    for (const row of rows.length ? rows : [code]) {
      for (const text of Array.from(row.childNodes)) {
        if (text.nodeType !== Node.TEXT_NODE) continue;
        let pos = 0;
        const parts = [];
        for (const m of text.data.matchAll(/(\.[ \t]*)([_\p{ID_Start}][_\p{ID_Continue}]*)(?=[ \t]*\()/gu)) {
          parts.push(text.data.slice(pos, m.index + m[1].length), method(m[2]));
          pos = m.index + m[0].length;
        }
        if (parts.length) text.replaceWith(...parts, text.data.slice(pos));
      }
    }
  }
  function enhance(pre, code, limit) {
    const source = sourceText(code);
    if (!source.trim()) return;
    const shell = document.createElement('div'); shell.className = 'ctp-code';
    const head = document.createElement('div'); head.className = 'ctp-code-head';
    const meta = document.createElement('div'); meta.className = 'ctp-code-meta';
    const lang = document.createElement('span'); lang.className = 'ctp-code-lang';
    const classes = code.className + ' ' + pre.className;
    lang.textContent = /(?:^|\s)(?:language|lang)-([\w+#.-]+)/i.exec(classes)?.[1] || '纯文本';
    const lines = source.replace(/\n$/, '').split('\n').length;
    const count = document.createElement('span'); count.className = 'ctp-code-lines';
    count.textContent = lines + ' 行';
    meta.append(lang, count);
    const actions = document.createElement('div'); actions.className = 'ctp-code-actions';
    const wrap = document.createElement('button'); wrap.type = 'button'; wrap.className = 'ctp-code-wrap';
    wrap.textContent = '换行'; wrap.setAttribute('aria-pressed', 'false'); wrap.setAttribute('aria-label', '切换代码换行');
    wrap.addEventListener('click', () => {
      const wrapped = shell.classList.toggle('ctp-code-wrapped');
      wrap.setAttribute('aria-pressed', String(wrapped));
      wrap.textContent = wrapped ? '不换行' : '换行';
    });
    const button = document.createElement('button'); button.type = 'button'; button.textContent = '复制';
    button.setAttribute('aria-label','复制代码');
    let timer;
    button.addEventListener('click', async () => {
      let ok;
      try { ok = await copy(source); } catch (_) {}
      button.textContent = ok ? '已复制' : '请手动复制';
      clearTimeout(timer); timer = setTimeout(() => { button.textContent = '复制'; }, 1800);
    });
    actions.append(wrap, button);
    head.append(meta, actions); pre.before(shell); shell.append(head, pre);
    if (lines > limit) {
      const fold = document.createElement('button'); fold.type = 'button'; fold.className = 'ctp-code-fold';
      shell.style.setProperty('--visible-lines', Math.min(limit, 14));
      function render(closed, scrollBack = false) {
        shell.classList.toggle('ctp-code-folded', closed);
        fold.setAttribute('aria-expanded', String(!closed));
        fold.textContent = closed ? `展开全部 ${lines} 行` : '收起';
        if (closed && scrollBack) {
          const top = shell.getBoundingClientRect().top;
          if (top < 64) window.scrollTo({
            top: Math.max(0, window.scrollY + top - 72),
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
          });
        }
      }
      fold.addEventListener('click', () => render(fold.getAttribute('aria-expanded') === 'true', true));
      render(true); shell.append(fold);
    }
  }
  let dispose = () => {};
  window.CTP.onPage(({article, config}) => {
    dispose(); dispose = () => {};
    if (!article) return;
    const n = Number(config.code.collapseLines);
    const limit = Number.isFinite(n) && n >= 1 ? Math.floor(n) : 34;
    function update(code) {
      if (!article.contains(code) || code.closest('.cnblogs_code,.syntaxhighlighter')) return;
      if (!code.closest('.ctp-code')) enhance(code.parentElement, code, limit);
      markPythonMethods(code);
    }
    const observer = new MutationObserver(changes => {
      const codes = new Set();
      for (const {target, addedNodes} of changes) {
        const owner = target.closest('pre > code');
        if (owner) { codes.add(owner); continue; }
        for (const node of addedNodes) {
          if (node.matches?.('pre > code')) codes.add(node);
          node.querySelectorAll?.('pre > code').forEach(code => codes.add(code));
        }
      }
      codes.forEach(update);
    });
    observer.observe(article,{childList:true, subtree:true});
    article.querySelectorAll('pre > code').forEach(update);
    dispose = () => observer.disconnect();
  });
})();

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

(() => {
  'use strict';
  let dispose = () => {};
  window.CTP.onPage(({article, railFoot}) => {
    dispose(); dispose = () => {};
    if (!article) return;
    function topButton(className) {
      const b = document.createElement('button'); b.className = className; b.type = 'button';
      b.textContent = '↑ 回到顶部'; b.setAttribute('aria-label', '回到顶部');
      b.addEventListener('click', () => window.scrollTo({top:0, behavior:'instant'})); return b;
    }
    const panel = document.createElement('div'); panel.className = 'ctp-progress';
    const desktop = topButton('ctp-top'), mobile = topButton('ctp-mobile-top'); document.body.append(mobile);
    const number = document.createElement('span');
    const bar = document.createElement('progress'); bar.max = 100; bar.setAttribute('aria-label','文章阅读进度');
    panel.append(desktop, number, bar); railFoot.append(panel);
    const topNav = document.querySelector('.ctp-nav');
    const navBar = topNav && document.createElement('div');
    let navFill;
    if (navBar) {
      navBar.className = 'ctp-nav-progress'; navBar.setAttribute('aria-hidden','true');
      navFill = document.createElement('i'); navBar.append(navFill); topNav.append(navBar);
    }
    let frame = 0;
    function paint() {
      frame = 0;
      const end = article.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const value = window.scrollY <= 0 ? 0 : Math.min(100, Math.round(100 * window.scrollY / Math.max(1,end)));
      if (!bar.hasAttribute('value') || value !== bar.value) {
        bar.value = value; number.textContent = value + '%';
        if (navFill) navFill.style.width = value + '%';
      }
      mobile.hidden = window.scrollY < 200;
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
    const observer = new ResizeObserver(schedule); observer.observe(article);
    window.addEventListener('scroll',schedule,{passive:true}); window.addEventListener('resize',schedule); paint();
    dispose = () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule); window.removeEventListener('resize',schedule);
      navBar?.remove(); panel.remove(); mobile.remove();
    };
  });
})();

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

(() => {
  'use strict';
  let dispose = () => {};
  window.CTP.onPage(({article, config}) => {
    dispose(); dispose = () => {};
    if (!article || config.resume.show === false) return;
    const canonical = document.querySelector('#cb_post_title_url')?.pathname || location.pathname;
    const key = 'ctp-read:' + canonical.replace(/\.html\/?$|\/$/,'');
    let saved = 0, toast, hideTimer, saveTimer, frame;
    try { saved = Number(localStorage.getItem(key)); } catch (_) {}
    function store() {
      clearTimeout(saveTimer);
      try {
        if (window.scrollY >= 160) localStorage.setItem(key, String(Math.round(window.scrollY)));
        else localStorage.removeItem(key);
      } catch (_) {}
    }
    function queueSave() { clearTimeout(saveTimer); saveTimer = setTimeout(store, 220); }
    function whenHidden() { if (document.hidden) store(); }
    function close() { toast?.remove(); clearTimeout(hideTimer); }
    function restore() {
      frame = requestAnimationFrame(() => {
        // An explicit section link always wins over a remembered position.
        if (location.hash || !Number.isFinite(saved) || saved < 160) return;
        window.scrollTo({top:saved, behavior:'instant'});
        if (window.scrollY < 160) return;
        toast = document.createElement('div'); toast.className = 'ctp-resume'; toast.setAttribute('role','status');
        const top = document.createElement('button'); top.type = 'button'; top.textContent = '回到开头';
        const dismiss = document.createElement('button'); dismiss.type = 'button'; dismiss.textContent = '关闭';
        top.addEventListener('click', () => { window.scrollTo({top:0, behavior:'instant'}); store(); close(); });
        dismiss.addEventListener('click', close);
        toast.append('已回到上次阅读的位置', top, dismiss); document.body.append(toast); hideTimer = setTimeout(close,5000);
      });
    }
    if (document.readyState === 'complete') restore(); else window.addEventListener('load',restore,{once:true});
    window.addEventListener('scroll',queueSave,{passive:true}); window.addEventListener('pagehide',store);
    document.addEventListener('visibilitychange',whenHidden);
    dispose = () => {
      window.removeEventListener('load',restore); window.removeEventListener('scroll',queueSave);
      window.removeEventListener('pagehide',store); document.removeEventListener('visibilitychange',whenHidden);
      cancelAnimationFrame(frame); clearTimeout(saveTimer); close();
    };
  });
})();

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

(() => {
  'use strict';
  const data = window.CTP.taxonomy;
  function link(item) {
    const a = document.createElement('a'); a.href = item.href; a.textContent = item.name; return a;
  }
  function categoryBar({content, home, config, pending}) {
    const first = content.querySelector('.day, .entrylistTitle:has(.category-crumb-item)');
    const options = config.categories;
    if (!first || !options.show) return;
    const bar = document.createElement('nav'); bar.className = 'ctp-category-bar'; bar.setAttribute('aria-label', '分类筛选');
    let catalog = [], complete = false, previous;
    pending.push(() => complete || data.sidebarCategories().length > 0);
    function update() {
      if (!first.isConnected) return;
      const all = catalog.length ? catalog : data.sidebarCategories();
      const include = Array.isArray(options.include) ? options.include : [];
      const max = Number.isFinite(options.max) ? Math.max(0, options.max) : 8;
      const selected = (include.length ? include.map(name => all.find(c => c.name === name)).filter(Boolean) : all).slice(0, max);
      const signature = JSON.stringify(selected);
      if (signature === previous) return;
      previous = signature;
      if (!selected.length) { bar.remove(); return; }
      const homeLink = link({name:'全部', href:home});
      if (first.matches('.day')) homeLink.setAttribute('aria-current','page');
      bar.replaceChildren(homeLink);
      for (const cat of selected) {
        const a = link(cat);
        if (a.pathname === location.pathname) a.setAttribute('aria-current','page');
        if (cat.count) { const n = document.createElement('small'); n.textContent = cat.count; a.append(' ', n); }
        bar.append(a);
      }
      first.before(bar);
    }
    const observer = new MutationObserver(update);
    observer.observe(document.querySelector('#sideBar') || document.documentElement, {childList:true, subtree:true});
    update(); data.categories().then(items => { complete = true; catalog = items; update(); });
    return () => observer.disconnect();
  }
  function articleTaxonomy({content, pending}) {
    const title = content.querySelector('#post_detail .postTitle');
    if (!title) return;
    const words = (document.querySelector('meta[name="keywords"]')?.content || '').split(/[,，]/).map(s => s.trim()).filter(Boolean);
    let cats = [], tags = [], previous;
    const groups = document.createElement('div'); groups.className = 'ctp-post-taxonomy';
    function update() {
      if (!title.isConnected) return;
      // Live post accessories are definitive. Keywords can also name collections;
      // when the post slots are absent, link only names with known taxonomy URLs.
      const resolve = (selector, directory, fallbackWords=words) => {
        const native = content.querySelector(selector);
        if (native) return data.parse(native, 'a[href]', false);
        return fallbackWords.map(s => directory.find(item => item.name === s)).filter(Boolean);
      };
      const categories = resolve('#BlogPostCategory', [...cats, ...data.sidebarCategories()]);
      const categoryNames = new Set(categories.map(item => item.name));
      const postTags = resolve('#EntryTag', [...tags, ...data.sidebarTags()],
        words.filter(name => !categoryNames.has(name))).filter(item => !categoryNames.has(item.name));
      const items = [categories, postTags];
      const signature = JSON.stringify(items);
      if (signature === previous) return;
      previous = signature;
      groups.replaceChildren();
      for (const [i, group] of items.entries()) {
        if (!group.length) continue;
        const nav = document.createElement('nav');
        nav.className = i ? 'ctp-post-tags' : 'ctp-post-categories';
        nav.setAttribute('aria-label', i ? '文章标签' : '文章分类');
        nav.append(...group.map(link)); groups.append(nav);
      }
      if (!groups.childElementCount) { groups.remove(); return; }
      window.CTP.postMeta(title).append(groups);
    }
    const observer = new MutationObserver(records => {
      if (records.some(r => r.target.closest?.('#sideBar, #blog_post_info_block') ||
        [...r.addedNodes].some(n => n.nodeType === 1 && (n.matches('#sideBar, #blog_post_info_block') || n.querySelector('#blog_post_info_block'))))) update();
    });
    observer.observe(document.querySelector('#main'), {childList:true, subtree:true});
    update();
    if (words.length) {
      let catsDone = false, tagsDone = false;
      pending.push(() => (catsDone || content.querySelector('#BlogPostCategory')) && (tagsDone || content.querySelector('#EntryTag')));
      data.categories().then(result => { catsDone = true; cats = result; update(); });
      data.tags().then(result => { tagsDone = true; tags = result; update(); });
    }
    return () => observer.disconnect();
  }
  let stop;
  window.CTP.onPage(page => { stop?.(); stop = page.article ? articleTaxonomy(page) : categoryBar(page); });
})();
