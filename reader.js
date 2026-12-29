/* STAMP · Read a numbered statement alongside its audit.
   The PDF engine, worker and selected file load only after a reading action. */
(() => {
  'use strict';
  const glyphs = {
    open: 'M6 18 18 6M7 6h11v11',
    down: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    close: 'M5 5l14 14M19 5 5 19',
    prev: 'm15 5-7 7 7 7',
    next: 'm9 5 7 7-7 7',
    less: 'M5 12h14',
    more: 'M5 12h14M12 5v14',
    fit: 'M3 5v14M21 5v14M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="'+glyphs[key]+'"/></svg>';
  const control = (id, label, attrs = '') => {
    const tag = ['open', 'down'].includes(id) ? 'a' : 'button';
    return '<'+tag+' id="pdf-'+id+'" class="pdf-key" aria-label="'+label+'" title="'+label+'" '+attrs+'>'+icon(id)+'</'+tag+'>';
  };
  const modal = document.createElement('dialog');
  modal.className = 'pdf-reader';
  modal.setAttribute('aria-labelledby','pdf-name');
  modal.innerHTML = `
    <div class="pdf-header">
      <div id="pdf-name"></div>
      ${control('open','Open PDF in a new tab','target="_blank" rel="noopener"')}
      ${control('down','Download PDF','download')}
      ${control('close','Close reader','autofocus')}
    </div>
    <div class="pdf-tools">
      <div class="pdf-group" role="group" aria-label="Page navigation">
        ${control('prev','Previous page')}
        <input id="pdf-page" type="text" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="PDF page number">
        <span id="pdf-total"></span>
        ${control('next','Next page')}
      </div>
      <div class="pdf-group" role="group" aria-label="Zoom">
        ${control('less','Zoom out')}
        ${control('fit','Fit width')}
        ${control('more','Zoom in')}
      </div>
      <button id="pdf-switch" class="pdf-key"></button>
    </div>
    <span id="pdf-status" role="status" aria-live="polite"></span>
    <div id="pdf-body" role="region" aria-label="Document page" tabindex="0"></div>`;
  const $ = id => modal.querySelector('#pdf-'+id);
  const pane = $('body'), number = $('page');
  const resolve = path => new URL(window.asset(path), document.baseURI).href;
  const clamp = (n, min, max) => Math.min(max, Math.max(min,n));
  let engine, entry, audit, file, page, count, zoom, issued = 0, drawing;
  let documents = new Map();
  function loadEngine() {
    if (!engine) engine = import(resolve('vendor/pdf.min.mjs')).then(pdf => {
      pdf.GlobalWorkerOptions.workerSrc = resolve('vendor/pdf.worker.min.mjs');
      return pdf;
    }).catch(error => { engine = null; throw error; });
    return engine;
  }
  function dispose() {
    ++issued;
    drawing?.cancel();
    drawing = null;
    for (const job of documents.values()) job.destroy().catch(() => {});
    documents.clear();
    pane.replaceChildren();
  }
  function swap(toAudit) {
    audit = Boolean(toAudit);
    const {paper, result} = entry;
    const name = (audit ? 'Audit ' : 'Paper ') + paper.id + ' · ' + paper.topic;
    $('name').textContent = name;
    $('name').title = paper.title;
    count = audit ? paper.auditPages : paper.pages;
    file = audit ? paper.audit : paper.pdf;
    $('down').href = resolve(file);
    $('down').download = file.split('/').pop();
    $('total').textContent = '/ ' + count;
    const target = audit ? 'Paper' : 'Audit';
    $('switch').textContent = target;
    $('switch').title = 'View ' + target.toLowerCase() + (result ? ' · '+result.kind+' '+result.number : '');
    $('switch').setAttribute('aria-label', $('switch').title);
    render(result ? (audit ? result.audit : result.page) : 1);
  }
  // Search for the full heading so a theorem cited earlier on the page
  // cannot attract the marker. Paper V combines two pairs of audit notes.
  function locate(items, paper, result, audit) {
    let label = (audit && paper.id!=='V' ? '' : result.kind) + result.number + result.title;
    if (paper.id==='V' && audit) {
      if (['3.3','3.4'].includes(result.number)) label = 'Theorem 3.3 and Corollary 3.4 Interpolation criterion';
      if (result.number==='5.4') label = 'Theorem 5.4 Complete bipartite classification';
      if (['6.5','6.6'].includes(result.number)) label = 'Theorem 6.5 and Corollary 6.6 Stratified overlap';
    }
    const clean = s => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9.]/g,'');
    const key = clean(label);
    const words = items.map(clean);
    const candidates = [];
    words.forEach((w,i)=>{
      if (w && (key.startsWith(w) || w.startsWith(key)) && words.slice(i,i+25).join('').startsWith(key)) candidates.push(i);
    });
    return candidates.length===1 ? candidates[0] : -1;
  }

  async function render(n, keepPosition = false) {
    const request = ++issued;
    const obsolete = () => request !== issued || !modal.open;
    let displayed = false;
    drawing?.cancel();
    drawing = null;
    page = clamp(n,1,count);
    number.value = String(page);
    $('prev').disabled = page === 1;
    $('next').disabled = page === count;
    $('less').disabled = zoom <= 0.75;
    $('more').disabled = zoom >= 3;
    $('open').href = resolve(file) + '#page=' + page;
    const description = $('name').textContent + ', page ' + page + ' of ' + count;
    pane.setAttribute('aria-busy','true');
    if (!keepPosition) {
      const note = document.createElement('p');
      note.textContent = 'Opening page…';
      pane.replaceChildren(note);
    }
    try {
      const pdf = await loadEngine();
      if (obsolete()) return;
      if (!documents.has(file)) {
        const loading = pdf.getDocument({url:resolve(file), isEvalSupported:false, useWorkerFetch:false, useWasm:false});
        documents.set(file, loading);
        const key = file;
        loading.promise.catch(() => { if (documents.get(key)===loading) documents.delete(key); });
      }
      const doc = await documents.get(file).promise;
      if (obsolete()) return;
      const source = await doc.getPage(page);
      if (obsolete()) return;
      const natural = source.getViewport({scale:1});
      const width = Math.floor(Math.min(938,pane.clientWidth)*zoom);
      const viewport = source.getViewport({scale:width/natural.width});
      const bitmap = source.getViewport({scale:clamp(width * 1.95,1260,2920)/natural.width});
      const sheet = document.createElement('div');
      sheet.className = 'pdf-sheet';
      sheet.style.width = width + 'px';
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(bitmap.width);
      canvas.height = Math.ceil(bitmap.height);
      canvas.setAttribute('aria-label',description);
      sheet.append(canvas);
      drawing = source.render({canvasContext:canvas.getContext('2d'), viewport:bitmap});
      await drawing.promise;
      if (obsolete()) return;
      drawing = null;
      const old = pane.querySelector('.pdf-sheet');
      // Anchor a visible result across zoom. Respect a reader who has panned away.
      const marker = old?.querySelector('.pdf-target')?.getBoundingClientRect();
      const area = pane.getBoundingClientRect();
      const pinned = marker && marker.left >= area.left && marker.left < area.right &&
                     marker.top >= area.top && marker.top < area.bottom;
      const offset = old ? (pane.scrollTop+pane.clientHeight/2)/old.clientHeight : 0;
      const across = old ? (pane.scrollLeft+pane.clientWidth/2-old.offsetLeft)/old.clientWidth : .5;
      pane.replaceChildren(sheet);
      displayed = true;
      pane.scrollTop = keepPosition ? offset*sheet.clientHeight-pane.clientHeight/2 : 0;
      pane.scrollLeft = across*sheet.clientWidth-pane.clientWidth/2;
      pane.setAttribute('aria-busy','false');
      $('status').textContent = description;
      // Preserve selectable text and the source PDF's reading order.
      const layer = document.createElement('div');
      layer.className = 'pdf-text';
      layer.style.setProperty('--total-scale-factor',viewport.scale);
      sheet.append(layer);
      const text = new pdf.TextLayer({textContentSource:source.streamTextContent(),container:layer,viewport});
      await text.render();
      if (obsolete()) return;
      canvas.setAttribute('aria-hidden','true');
      const {result,paper} = entry;
      if(result && page===(audit?result.audit:result.page)) {
        const spans = [...layer.querySelectorAll('span')].filter(el=>el.textContent.trim());
        const at = locate(spans.map(el=>el.textContent),paper,result,audit);
        if(at<0)return;
        const focus = spans[at];
        focus.classList.add('pdf-target');
        const hit=focus.getBoundingClientRect(), bounds=pane.getBoundingClientRect();
        if (keepPosition && pinned) {
          pane.scrollTop += hit.top - marker.top;
          pane.scrollLeft += hit.left - Math.min(marker.left, bounds.right - hit.width - 8);
        } else if (!keepPosition) {
          pane.scrollTop += hit.top-bounds.top-pane.clientHeight*.22;
          pane.scrollLeft += hit.left-bounds.left-pane.clientWidth*.11;
        }
        $('status').textContent += '. '+result.kind+' '+result.number+' · '+result.title;
      }
    } catch (error) {
      if (obsolete()) return;
      pane.setAttribute('aria-busy','false');
      if (displayed) {
        $('status').textContent = description + '. Use the original PDF for selectable text.';
        return;
      }
      drawing = null;
      const note = document.createElement('p');
      note.textContent = 'This page could not be displayed here. Open or download the original PDF using the controls above.';
      pane.replaceChildren(note);
      $('status').textContent = note.textContent;
    }
  }
  function changeZoom(value) {
    zoom = clamp(value, .75, 3);
    render(page,true);
  }
  function commitPage() {
    const n = Number(number.value);
    if (Number.isInteger(n) && n>0 && n<=count && n!==page) render(n);
    else number.value = String(page);
  }
  number.onfocus = () => number.select();
  number.onchange = commitPage;
  number.onkeydown = e => {
    if (e.key === 'Enter') { commitPage(); pane.focus({preventScroll:true}); }
  };
  $('close').onclick = () => modal.close();
  $('switch').onclick = () => swap(!audit);
  $('prev').onclick = () => render(page-1);
  $('next').onclick = () => render(page+1);
  $('less').onclick = () => changeZoom(zoom-.25);
  $('more').onclick = () => changeZoom(zoom+.25);
  $('fit').onclick = () => changeZoom(1);
  modal.addEventListener('keydown',event => {
    event.stopPropagation();
    if (event.target===number || event.metaKey || event.ctrlKey || event.altKey) return;
    // Arrow keys pan an enlarged sheet while the document region has focus.
    if (event.target===pane && pane.scrollWidth>pane.clientWidth &&
        (event.key==='ArrowLeft' || event.key==='ArrowRight')) return;
    const keys = {ArrowLeft:'prev', ArrowRight:'next', '+':'more', '=':'more', '-':'less','0':'fit'};
    if (keys[event.key]) { event.preventDefault(); $(keys[event.key]).click(); }
  });
  modal.onclose = () => {
    if (!modal.open) { dispose(); entry = null; }
  };
  let resize;
  window.addEventListener('resize',() => {
    clearTimeout(resize);
    if (modal.open) resize = setTimeout(() => { if (modal.open) render(page,true); },140);
  });
  window.openReader = options => {
    if (!modal.isConnected) document.body.append(modal);
    dispose();
    entry = options;
    zoom = 1;
    if (!modal.open) modal.showModal();
    swap(options.audit);
  };
  window.openReader.locate = locate;
})();
