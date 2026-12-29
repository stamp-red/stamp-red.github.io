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

  modal.innerHTML = `
    <div class="pdf-tools">
      <div id="pdf-name"></div>
      <button id="pdf-switch" class="pdf-key"></button>
      <div class="pdf-group pdf-pages" role="group" aria-label="Page navigation">
        ${control('prev','Previous page')}
        <input id="pdf-page" type="text" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="PDF page number">
        <span id="pdf-total"></span>
        ${control('next','Next page')}
      </div>
      <div class="pdf-group pdf-size" role="group" aria-label="Zoom">
        ${control('less','Zoom out')}
        ${control('fit','Fit width')}
        ${control('more','Zoom in')}
      </div>
      <div class="pdf-group pdf-actions">
        <button class="pdf-key" type="button" data-sound aria-label="Ambient sound"><span class="sound-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></button>
        ${control('open','Open original PDF in a new tab','target="_blank" rel="noopener"')}
        ${control('down','Download original PDF','download')}
        ${control('close','Close reader','autofocus')}
      </div>
    </div>
    <span id="pdf-status" role="status" aria-live="polite"></span>
    <div id="pdf-body" role="region" aria-label="Document pages" tabindex="0"></div>`;
  const $ = id => modal.querySelector('#pdf-'+id);
  const pane = $('body'), number = $('page');
  const resolve = path => new URL(window.asset(path), document.baseURI).href;
  const clamp = (n, min, max) => Math.min(max, Math.max(min,n));
  const documents = new Map(), jobs = new Map(), magnification = new Map();
  let engine, entry, audit, file, count, zoom, page, sheets, height, width, bitmapWidth;
  let issued = 0, sourceDoc, pendingTarget, resize, frame, pinned;

  function loadEngine() {
    if (!engine) engine = import(resolve('vendor/pdf.min.mjs')).then(pdf => {
      pdf.GlobalWorkerOptions.workerSrc = resolve('vendor/pdf.worker.min.mjs');
      return pdf;
    }).catch(error => { engine = null; throw error; });
    return engine;
  }

  function release(n, keepCanvas = false) {
    const job = jobs.get(n);
    if (!job) return;
    jobs.delete(n);
    job.task?.cancel();
    job.text?.cancel();
    job.source?.cleanup();
    if (!keepCanvas) {
      const canvas = sheets[n].querySelector('canvas');
      if (canvas) canvas.width = canvas.height = 0;
      sheets[n].replaceChildren();
    }
  }

  function reset() {
    ++issued;
    clearTimeout(resize);
    cancelAnimationFrame(frame);
    for (const n of jobs.keys()) release(n);
    pane.replaceChildren();
    sourceDoc = sheets = pinned = pendingTarget = null;
    page = 0;
  }

  function dispose() {
    reset();
    for (const job of documents.values()) job.destroy().catch(() => {});
    documents.clear();
    entry = null;
  }

  function fail(container) {
    const note = document.createElement('p');
    note.textContent = 'Unable to display this page. Open or download the original PDF above.';
    container.replaceChildren(note);
    if (container === pane) {
      pane.setAttribute('aria-busy','false');
      $('status').textContent = note.textContent;
    }
  }

  async function swap(toAudit) {
    reset();
    const request = issued;
    const obsolete = () => request !== issued || !modal.open;
    audit = Boolean(toAudit);
    const {paper, result} = entry;
    // A direct link into two-column type opens its column on phones. A
    // single-column audit keeps its own width. Remember both user choices.
    zoom = magnification.get(audit) ?? (result && !audit && pane.clientWidth<=520 ? 2 : 1);
    $('name').textContent = (audit ? 'Audit ' : 'Paper ') + paper.id + ' · ' + paper.topic;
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
    pendingTarget = result && (audit ? result.audit : result.page);
    activate(pendingTarget || 1);
    $('status').textContent = 'Opening ' + $('name').textContent;
    try {
      const pdf = await loadEngine();
      if (obsolete()) return;
      if (!documents.has(file)) {
        const key = file;
        const loading = pdf.getDocument({url:resolve(key), isEvalSupported:false, useWorkerFetch:false, useWasm:false});
        documents.set(key, loading);
        loading.promise.catch(() => { if (documents.get(key)===loading) documents.delete(key); });
      }
      const doc = await documents.get(file).promise;
      if (obsolete()) return;
      sourceDoc = doc;
      // The twelve local editions are uniformly US Letter. Empty sheets provide
      // continuous native scrolling without allocating a bitmap for every page.
      sheets = [null];
      for (let n=1; n<=count; ++n) {
        const sheet = document.createElement('div');
        sheet.className = 'pdf-sheet';
        sheet.setAttribute('role','group');
        sheet.setAttribute('aria-label','Page '+n+' of '+count);
        sheet.dataset.page = n;
        sheets.push(sheet);
        pane.append(sheet);
      }
      size();
      jump(page);
    } catch (error) {
      if (!obsolete()) fail(pane);
    }
  }

  function size() {
    // At narrow widths omit only the empty lateral margin of these editions.
    const inset = pane.clientWidth < 740 ? (audit ? 68 : 40) : 0;
    const scale = Math.min(1010/612, pane.clientWidth / (612 - 2*inset))*zoom;
    width = Math.round(scale * (612 - 2*inset));
    height = Math.round(scale * 792);
    bitmapWidth = Math.round(clamp(scale*612*Math.max(1.8,devicePixelRatio),1080,2840));
    pane.style.setProperty('--pdf-width',width+'px');
    pane.style.setProperty('--pdf-height',height+'px');
    pane.style.setProperty('--pdf-inset',-scale*inset+'px');
    pane.style.setProperty('--total-scale-factor',scale);
    pane.style.paddingBottom = Math.max(0,pane.clientHeight-height)+'px';
    $('less').disabled = zoom <= .75;
    $('more').disabled = zoom >= 3;
  }

  function activate(n) {
    if (n !== page) {
      sheets?.[page]?.classList.remove('pdf-active');
      if (document.activeElement !== number) number.value = String(n);
      page = n;
      $('prev').disabled = page === 1;
      $('next').disabled = page === count;
      $('open').href = $('down').href + '#page=' + page;
    }
    sheets?.[page].classList.add('pdf-active');
    pane.setAttribute('aria-busy', String(!jobs.get(page)?.ready));
    if (!jobs.get(page)?.ready) return;
    const {result} = entry;
    const target = sheets[page].querySelector('.pdf-target');
    if (pendingTarget === page) {
      pendingTarget = null;
      if (target) {
        const hit = target.getBoundingClientRect(), bounds = pane.getBoundingClientRect();
        const dy = hit.top-bounds.top-Math.min(height*.2,pane.clientHeight*.20);
        pin(Math.max(sheets[page].offsetTop,pane.scrollTop+dy));
        pane.scrollLeft += hit.left-bounds.left-pane.clientWidth*(pane.clientWidth<=520 ? .059 : .1);
      }
    }
    const note = sheets[page].querySelector('p')?.textContent;
    const description = $('name').textContent + ', page ' + page + ' of ' + count +
      (target ? '. '+result.kind+' '+result.number+' · '+result.title : '') + (note ? '. '+note : '');
    if ($('status').textContent !== description) $('status').textContent = description;
  }

  async function draw(n) {
    const job = {};
    jobs.set(n, job);
    const obsolete = () => jobs.get(n)!==job || !modal.open;
    const sheet = sheets[n];
    try {
      const pdf = await engine;
      if (obsolete()) return;
      const source = await sourceDoc.getPage(n);
      if (obsolete()) return;
      job.source = source;
      const bitmap = source.getViewport({scale:bitmapWidth/612});
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bitmap.width);
      canvas.height = Math.ceil(bitmap.height);
      canvas.setAttribute('aria-label',sheet.getAttribute('aria-label'));
      const ctx = canvas.getContext('2d',{alpha:false});
      job.task = source.render({canvasContext:ctx,viewport:bitmap,background:'#fff'});
      await job.task.promise;
      if (obsolete()) return;
      job.task = null;
      // Invert the finished page once, off the DOM, including figures and
      // anti-aliased glyphs. The original PDF and text layer stay untouched.
      ctx.save();
      ctx.globalCompositeOperation = 'difference';
      ctx.fillStyle = '#fff';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.restore();
      const layer = document.createElement('div');
      layer.className = 'pdf-text';
      const viewport = source.getViewport({scale:height/792});
      job.text = new pdf.TextLayer({textContentSource:source.streamTextContent(),container:layer,viewport});
      try {
        await job.text.render();
        if (obsolete()) return;
        canvas.setAttribute('aria-hidden','true');
        const {result,paper} = entry;
        if (result && n===(audit ? result.audit : result.page)) {
          const spans = [...layer.querySelectorAll('span')].filter(el=>el.textContent.trim());
          const at = locate(spans.map(el=>el.textContent),paper,result,audit);
          spans[at]?.classList.add('pdf-target');
        }
      } catch (err) {
        if (obsolete()) return;
        layer.replaceChildren();
      }
      job.text = null;
      sheet.replaceChildren(canvas,layer);
    } catch (err) {
      if (obsolete()) return;
      fail(sheet);
    }
    job.ready = true;
    if (page===n) activate(n);
    fill();
  }

  function fill() {
    if (!sheets || !modal.open) return;
    const first = Math.max(1,Math.floor(pane.scrollTop/height));
    const last = Math.min(count,Math.ceil((pane.scrollTop+pane.clientHeight)/height)+1);
    for (const n of jobs.keys()) if (n<first || n>last) release(n);
    for (let n=1; n<=count; ++n) {
      if ((n<first || n>last) && sheets[n].firstChild) sheets[n].replaceChildren();
    }
    if (!jobs.has(page)) draw(page);
    if (!jobs.get(page).ready) return;
    // Prioritize visible neighbors, then stage one adjacent page per side.
    let slots = 2;
    for (const job of jobs.values()) if (!job.ready) --slots;
    for (let n=first+1; n<=last && slots>0; ++n) {
      if (!jobs.has(n)) { draw(n); --slots; }
    }
    if (slots>0 && !jobs.has(first)) draw(first);
  }

  function pin(top) {
    pane.scrollTop = top;
    pinned = pane.scrollTop;
  }

  function jump(n) {
    n = clamp(n,1,count);
    if (n!==pendingTarget) pendingTarget=null;
    if (sheets) {
      pin(sheets[n].offsetTop);
      pane.scrollLeft = (width-pane.clientWidth)/2;
    }
    activate(n);
    fill();
  }

  pane.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(()=>{
      if (!sheets || !modal.open) return;
      if (pinned===null || Math.abs(pane.scrollTop-pinned)>1) {
        pinned = pendingTarget = null;
        const y = pane.scrollTop + Math.min(height,pane.clientHeight)*.2;
        const n = clamp(Math.floor(y/height)+1,1,count);
        if (page!==n) activate(n);
      }
      fill();
    });
  }, {passive:true});

  function changeZoom(value) {
    zoom = clamp(value,.75,3);
    magnification.set(audit, zoom);
    if (!sheets) return;
    const mark = sheets[page].querySelector('.pdf-target');
    const hit = mark?.getBoundingClientRect(), area = pane.getBoundingClientRect();
    const keep = hit && hit.left>=area.left && hit.left<area.right && hit.top>=area.top && hit.top<area.bottom;
    const center = Math.min(height,pane.clientHeight)*.2;
    const y = (pane.scrollTop+center)/height;
    const x = (pane.scrollLeft+pane.clientWidth/2-sheets[page].offsetLeft)/width;
    const previous = bitmapWidth;
    size();
    if (previous!==bitmapWidth) for (const n of jobs.keys()) release(n,true);
    pin(clamp(y*height-Math.min(height,pane.clientHeight)*.2,0,(count-1)*height+Math.max(0,height-pane.clientHeight)));
    pane.scrollLeft = x*width-pane.clientWidth/2;
    if (keep) {
      const now = mark.getBoundingClientRect();
      pin(pane.scrollTop+now.top-hit.top);
      pane.scrollLeft += now.left-Math.min(hit.left, area.right-now.width-8);
    }
    activate(page);
    fill();
  }

  function commitPage() {
    const n = Number(number.value);
    if (Number.isInteger(n) && n>0 && n<=count && n!==page) jump(n);
    number.value = String(page);
  }
  number.onfocus = () => number.select();
  number.onchange = commitPage;
  number.onblur = () => { number.value = String(page); };
  number.onkeydown = e => {
    if (e.key==='Enter') { commitPage(); pane.focus({preventScroll:true}); }
  };
  $('close').onclick = () => modal.close();
  $('switch').onclick = () => swap(!audit);
  $('prev').onclick = () => jump(page-1);
  $('next').onclick = () => jump(page+1);
  $('less').onclick = () => changeZoom(zoom-.25);
  $('more').onclick = () => changeZoom(zoom+.25);
  $('fit').onclick = () => changeZoom(1);
  modal.addEventListener('keydown',event => {
    event.stopPropagation();
    if (event.target===number || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target===pane && pane.scrollWidth>pane.clientWidth &&
        (event.key==='ArrowLeft' || event.key==='ArrowRight')) return;
    const keys = {ArrowLeft:'prev', ArrowRight:'next', '+':'more', '=':'more', '-':'less','0':'fit'};
    if (keys[event.key]) { event.preventDefault(); $(keys[event.key]).click(); }
    if (['PageUp','PageDown','ArrowUp','ArrowDown','Home','End'].includes(event.key)) {
      event.preventDefault();
      const step = pane.clientHeight*.88;
      const tools = {PageUp:-step,PageDown:step,ArrowUp:-44,ArrowDown:44,Home:-pane.scrollHeight,End:pane.scrollHeight};
      pane.scrollTop += tools[event.key];
    }
  });
  modal.onclose = () => { if (!modal.open) dispose(); };
  window.addEventListener('resize',() => {
    clearTimeout(resize);
    if (modal.open) resize = setTimeout(() => { if (modal.open) changeZoom(zoom); },120);
  });
  window.openReader = options => {
    if (!modal.isConnected) document.body.append(modal);
    dispose();
    entry = options;
    magnification.clear();
    if (!modal.open) modal.showModal();
    swap(options.audit);
  };
  window.openReader.locate = locate;
})();
