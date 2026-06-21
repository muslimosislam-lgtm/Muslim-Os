/* MuslimOs — pages/dessin (Éditeur adapté au thème jour/nuit) */
function pgDessin() {
  if (typeof hasAccess === 'function' && !hasAccess('dessin')) {
    if (typeof showPaywall === 'function') showPaywall('dessin', function() { if (typeof goBack === 'function') goBack(); });
    return;
  }
  var m = typeof getMain === 'function' ? getMain() : document.getElementById('main');
  if (!m) return;

  var drawings = LS('mlo_drawings', []);
  var p = document.createElement('div');

  // ═══════════════ ÉDITEUR ═══════════════
  if (S.selectedDrawing !== null && S.selectedDrawing !== undefined) {
    var drawingId = S.selectedDrawing;
    var savedDrawing = drawings.find(function(d) { return d.id === drawingId; });

    var canvas, ctx, W = 1200, H = 800;
    var historyStack = [], redoStack = [];
    var state = { color: 'var(--gold)', size: 4, tool: 'pen', zoom: 1, panX: 0, panY: 0, lastX: 0, lastY: 0 };
    var isDrawing = false, startX = 0, startY = 0, snapshot = null;

    var oldEd = document.getElementById('dessin-editor');
    if (oldEd) oldEd.remove();

    var ed = document.createElement('div');
    ed.id = 'dessin-editor';
    ed.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:var(--bg0);display:flex;flex-direction:column;overflow:hidden;opacity:0;transition:opacity 0.3s ease;';
    document.body.appendChild(ed);
    requestAnimationFrame(function() {
      ed.style.opacity = '1';
    });

    // Header
    var hdr = document.createElement('div');
    hdr.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 16px;background:var(--bg1);border-bottom:1px solid var(--border);flex-shrink:0;';
    var backBtn = document.createElement('button');
    backBtn.textContent = '← Retour';
    backBtn.style.cssText = 'background:transparent;border:1px solid var(--border);color:var(--fg2);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px;flex-shrink:0;';
    backBtn.addEventListener('click', function() {
      ed.style.opacity = '0';
      setTimeout(function() {
        saveDrawing();
        ed.remove();
        S.selectedDrawing = null;
        pgDessin();
      }, 300);
    });
    var titleInp = document.createElement('input');
    titleInp.type = 'text'; titleInp.value = savedDrawing ? savedDrawing.title : 'Nouveau dessin';
    titleInp.style.cssText = 'flex:1;min-width:0;background:var(--bg0);border:1px solid var(--border);color:var(--fg0);padding:6px 10px;border-radius:6px;font-size:14px;outline:none;';
    var saveBtn = document.createElement('button');
    saveBtn.textContent = '💾 Sauvegarder';
    saveBtn.style.cssText = 'background:var(--gold);color:#000;border:none;padding:6px 14px;border-radius:6px;font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0;';
    saveBtn.addEventListener('click', function() { saveDrawing(); if (typeof toast === 'function') toast('Dessin sauvegardé'); });
    var exportBtn = document.createElement('button');
    exportBtn.textContent = '⬇ PNG';
    exportBtn.style.cssText = 'background:transparent;border:1px solid var(--border);color:var(--fg2);padding:6px 14px;border-radius:6px;font-size:13px;cursor:pointer;flex-shrink:0;';
    exportBtn.addEventListener('click', function() {
      var a = document.createElement('a');
      a.download = (titleInp.value.trim() || 'dessin') + '.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    });
    hdr.appendChild(backBtn); hdr.appendChild(titleInp); hdr.appendChild(exportBtn); hdr.appendChild(saveBtn);
    ed.appendChild(hdr);

    // Toolbar
    var toolbarWrap = document.createElement('div');
    toolbarWrap.style.cssText = 'flex-shrink:0;width:100%;overflow-x:auto;overflow-y:hidden;';
    var toolbar = document.createElement('div');
    toolbar.style.cssText = 'display:flex;align-items:center;gap:6px;padding:8px 16px;background:var(--bg1);border-bottom:1px solid var(--border);white-space:nowrap;min-width:fit-content;';

    var toolBtns = {};
    var tools = [
      { id:'pen', icon:'✏️' }, { id:'brush', icon:'🖌' }, { id:'eraser', icon:'◻️' },
      { id:'line', icon:'╱' }, { id:'rect', icon:'▭' }, { id:'circle', icon:'○' },
      { id:'pan', icon:'✋' }, { id:'bucket', icon:'🪣' }
    ];
    tools.forEach(function(t) {
      var btn = document.createElement('button');
      btn.textContent = t.icon;
      btn.title = t.id.charAt(0).toUpperCase() + t.id.slice(1);
      btn.style.cssText = 'width:36px;height:36px;border-radius:8px;border:2px solid transparent;background:var(--bg2);color:var(--fg0);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
      btn.addEventListener('click', function() {
        state.tool = t.id;
        for (var k in toolBtns) { toolBtns[k].style.borderColor = 'transparent'; toolBtns[k].style.background = 'var(--bg2)'; }
        btn.style.borderColor = 'var(--gold)'; btn.style.background = 'var(--gold-bg)';
        canvas.style.cursor = t.id === 'pan' ? 'grab' : 'crosshair';
      });
      toolBtns[t.id] = btn;
      toolbar.appendChild(btn);
      if (t.id === 'pen') { btn.style.borderColor = 'var(--gold)'; btn.style.background = 'var(--gold-bg)'; }
    });

    var sep = function() { var d = document.createElement('div'); d.style.cssText = 'width:1px;height:28px;background:var(--border);flex-shrink:0;'; return d; };
    toolbar.appendChild(sep());

    var sizeSlider = document.createElement('input');
    sizeSlider.type = 'range'; sizeSlider.min = '1'; sizeSlider.max = '30'; sizeSlider.value = '4';
    sizeSlider.style.cssText = 'width:80px;accent-color:var(--gold);flex-shrink:0;';
    var sizeLabel = document.createElement('span');
    sizeLabel.textContent = '4px'; sizeLabel.style.cssText = 'color:var(--fg2);font-size:11px;min-width:30px;flex-shrink:0;';
    sizeSlider.addEventListener('input', function() { state.size = parseInt(this.value); sizeLabel.textContent = this.value + 'px'; });
    toolbar.appendChild(sizeSlider); toolbar.appendChild(sizeLabel);
    toolbar.appendChild(sep());

    var colors = ['var(--gold)','var(--fg0)','#34d399','#f87171','#f0a060','#d478a0','var(--fg2)','var(--bg0)'];
    colors.forEach(function(c) {
      var cb = document.createElement('button');
      cb.style.cssText = 'width:28px;height:28px;border-radius:50%;background:'+c+';border:2px solid transparent;cursor:pointer;flex-shrink:0;';
      cb.addEventListener('click', function() {
        state.color = c;
        toolbar.querySelectorAll('[data-color]').forEach(function(b){ b.style.borderColor = 'transparent'; });
        cb.style.borderColor = 'var(--fg0)';
        if (state.tool === 'eraser') { state.tool = 'pen'; toolBtns['pen'].click(); }
      });
      cb.setAttribute('data-color','1');
      if (c === state.color) cb.style.borderColor = 'var(--fg0)';
      toolbar.appendChild(cb);
    });
    var customColor = document.createElement('input');
    customColor.type = 'color'; customColor.value = '#c8940c';
    customColor.style.cssText = 'width:28px;height:28px;border-radius:50%;border:none;background:none;cursor:pointer;padding:0;flex-shrink:0;';
    customColor.addEventListener('input', function() { state.color = this.value; });
    toolbar.appendChild(customColor);
    toolbar.appendChild(sep());

    var zoomOut = document.createElement('button'); zoomOut.textContent = '−'; zoomOut.style.cssText = 'width:32px;height:32px;border-radius:6px;background:var(--bg2);border:1px solid var(--border);color:var(--fg0);cursor:pointer;flex-shrink:0;';
    var zoomLabel = document.createElement('span'); zoomLabel.textContent = '100%'; zoomLabel.style.cssText = 'color:var(--fg2);font-size:11px;min-width:40px;text-align:center;flex-shrink:0;';
    var zoomIn = document.createElement('button'); zoomIn.textContent = '+'; zoomIn.style.cssText = 'width:32px;height:32px;border-radius:6px;background:var(--bg2);border:1px solid var(--border);color:var(--fg0);cursor:pointer;flex-shrink:0;';
    zoomIn.addEventListener('click', function() { applyZoom(0.25); });
    zoomOut.addEventListener('click', function() { applyZoom(-0.25); });
    function applyZoom(delta) {
      var oldZoom = state.zoom;
      state.zoom = Math.max(0.25, Math.min(3, state.zoom + delta));
      var zoomRatio = state.zoom / oldZoom;
      var container = canvasContainer;
      var rect = container.getBoundingClientRect();
      var cx = rect.width / 2;
      var cy = rect.height / 2;
      state.panX = cx - zoomRatio * (cx - state.panX);
      state.panY = cy - zoomRatio * (cy - state.panY);
      updateZoom();
    }
    function updateZoom() {
      zoomLabel.textContent = Math.round(state.zoom * 100) + '%';
      canvasWrap.style.transform = 'scale(' + state.zoom + ') translate(' + state.panX + 'px,' + state.panY + 'px)';
    }
    var undoBtn = document.createElement('button'); undoBtn.textContent = '↩'; undoBtn.style.cssText = 'width:32px;height:32px;border-radius:6px;background:var(--bg2);border:1px solid var(--border);color:var(--fg0);cursor:pointer;flex-shrink:0;';
    var redoBtn = document.createElement('button'); redoBtn.textContent = '↪'; redoBtn.style.cssText = 'width:32px;height:32px;border-radius:6px;background:var(--bg2);border:1px solid var(--border);color:var(--fg0);cursor:pointer;flex-shrink:0;';
    toolbar.appendChild(zoomOut); toolbar.appendChild(zoomLabel); toolbar.appendChild(zoomIn);
    toolbar.appendChild(undoBtn); toolbar.appendChild(redoBtn);

    toolbarWrap.appendChild(toolbar);
    ed.appendChild(toolbarWrap);

    // Zone de dessin
    var canvasContainer = document.createElement('div');
    canvasContainer.style.cssText = 'flex:1;overflow:auto;display:flex;align-items:center;justify-content:center;background:repeating-conic-gradient(var(--bg2) 0% 25%,transparent 0% 50%) 0 0/16px 16px;';
    var canvasWrap = document.createElement('div');
    canvasWrap.style.cssText = 'display:inline-block;transform:scale(1) translate(0,0);transform-origin:0 0;';
    canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    canvas.style.cssText = 'display:block;background:#ffffff;cursor:crosshair;box-shadow:0 4px 20px rgba(0,0,0,.3);';
    ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    if (savedDrawing && savedDrawing.imageData) {
      var img = new Image();
      img.onload = function() { ctx.drawImage(img, 0, 0); };
      img.src = savedDrawing.imageData;
    }

    function pushState() { historyStack.push(canvas.toDataURL()); if (historyStack.length > 30) historyStack.shift(); redoStack = []; }
    pushState();

    undoBtn.addEventListener('click', function() {
      if (historyStack.length > 1) {
        redoStack.push(historyStack.pop());
        var img = new Image();
        img.onload = function() { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.drawImage(img, 0, 0); };
        img.src = historyStack[historyStack.length - 1];
      }
    });
    redoBtn.addEventListener('click', function() {
      if (redoStack.length) {
        var img = new Image();
        img.onload = function() { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.drawImage(img, 0, 0); };
        var data = redoStack.pop();
        historyStack.push(data);
        img.src = data;
      }
    });

    function getPos(e) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: ((e.touches ? e.touches[0].clientX : e.clientX) - rect.left) * (canvas.width / rect.width),
        y: ((e.touches ? e.touches[0].clientY : e.clientY) - rect.top) * (canvas.height / rect.height)
      };
    }

    function startDraw(e) {
      if (state.tool === 'pan') {
        isDrawing = true;
        state.lastX = e.touches ? e.touches[0].clientX : e.clientX;
        state.lastY = e.touches ? e.touches[0].clientY : e.clientY;
        canvas.style.cursor = 'grabbing';
        return;
      }
      if (state.tool === 'bucket') {
        var pos = getPos(e);
        var bx = Math.round(pos.x), by = Math.round(pos.y);
        var imageData = ctx.getImageData(0, 0, W, H);
        var data = imageData.data;
        var idx = (by * W + bx) * 4;
        var tR = data[idx], tG = data[idx+1], tB = data[idx+2];
        var fillColor = hexToRgb(state.color);
        if (fillColor && !(tR === fillColor.r && tG === fillColor.g && tB === fillColor.b)) {
          var stack = [[bx, by]];
          var visited = new Uint8Array(W * H);
          while (stack.length) {
            var p = stack.pop();
            var px = p[0], py = p[1];
            if (px < 0 || py < 0 || px >= W || py >= H) continue;
            var pi = py * W + px;
            if (visited[pi]) continue;
            visited[pi] = 1;
            var i4 = pi * 4;
            if (data[i4] !== tR || data[i4+1] !== tG || data[i4+2] !== tB) continue;
            data[i4] = fillColor.r; data[i4+1] = fillColor.g; data[i4+2] = fillColor.b;
            stack.push([px+1, py], [px-1, py], [px, py+1], [px, py-1]);
          }
          ctx.putImageData(imageData, 0, 0);
          pushState();
        }
        return;
      }
      isDrawing = true;
      var pos = getPos(e);
      startX = pos.x; startY = pos.y;
      if (['line','rect','circle'].indexOf(state.tool) >= 0) {
        snapshot = ctx.getImageData(0, 0, W, H);
      } else {
        ctx.beginPath(); ctx.moveTo(pos.x, pos.y);
      }
    }

    function doDraw(e) {
      if (!isDrawing) return;
      if (state.tool === 'pan') {
        var dx = (e.touches ? e.touches[0].clientX : e.clientX) - state.lastX;
        var dy = (e.touches ? e.touches[0].clientY : e.clientY) - state.lastY;
        state.panX += dx / state.zoom;
        state.panY += dy / state.zoom;
        state.lastX = e.touches ? e.touches[0].clientX : e.clientX;
        state.lastY = e.touches ? e.touches[0].clientY : e.clientY;
        updateZoom();
        return;
      }
      var pos = getPos(e);
      ctx.lineWidth = state.tool === 'brush' ? state.size * 2 : state.size;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.globalAlpha = state.tool === 'brush' ? 0.6 : 1;
      ctx.strokeStyle = state.tool === 'eraser' ? '#ffffff' : state.color;
      ctx.fillStyle = state.color;
      if (state.tool === 'line') {
        ctx.putImageData(snapshot, 0, 0);
        ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(pos.x, pos.y); ctx.stroke();
      } else if (state.tool === 'rect') {
        ctx.putImageData(snapshot, 0, 0);
        ctx.strokeRect(startX, startY, pos.x - startX, pos.y - startY);
      } else if (state.tool === 'circle') {
        ctx.putImageData(snapshot, 0, 0);
        var rad = Math.sqrt(Math.pow(pos.x - startX, 2) + Math.pow(pos.y - startY, 2));
        ctx.beginPath(); ctx.arc(startX, startY, rad, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(pos.x, pos.y); ctx.stroke();
        startX = pos.x; startY = pos.y;
      }
      ctx.globalAlpha = 1;
    }

    function endDraw() {
      if (!isDrawing) return;
      isDrawing = false;
      canvas.style.cursor = state.tool === 'pan' ? 'grab' : 'crosshair';
      pushState();
    }

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', doDraw);
    canvas.addEventListener('mouseup', endDraw);
    canvas.addEventListener('mouseleave', endDraw);
    canvas.addEventListener('touchstart', function(e) { e.preventDefault(); startDraw(e); }, { passive: false });
    canvas.addEventListener('touchmove', function(e) { e.preventDefault(); doDraw(e); }, { passive: false });
    canvas.addEventListener('touchend', endDraw);

    canvasContainer.addEventListener('wheel', function(e) {
      e.preventDefault();
      var rect = canvasContainer.getBoundingClientRect();
      var mouseX = e.clientX - rect.left;
      var mouseY = e.clientY - rect.top;
      var delta = e.deltaY > 0 ? -0.1 : 0.1;
      var oldZoom = state.zoom;
      state.zoom = Math.max(0.25, Math.min(3, state.zoom + delta));
      var zoomRatio = state.zoom / oldZoom;
      state.panX = mouseX - zoomRatio * (mouseX - state.panX);
      state.panY = mouseY - zoomRatio * (mouseY - state.panY);
      updateZoom();
    }, { passive: false });

    document.addEventListener('paste', function(e) {
      if (!e.clipboardData || !e.clipboardData.items) return;
      for (var i = 0; i < e.clipboardData.items.length; i++) {
        if (e.clipboardData.items[i].type.indexOf('image') >= 0) {
          var file = e.clipboardData.items[i].getAsFile();
          var reader = new FileReader();
          reader.onload = function(ev) {
            var img = new Image();
            img.onload = function() {
              pushState();
              var scale = Math.min(W / img.width, H / img.height, 1);
              ctx.drawImage(img, (W - img.width * scale) / 2, (H - img.height * scale) / 2, img.width * scale, img.height * scale);
            };
            img.src = ev.target.result;
          };
          reader.readAsDataURL(file);
          break;
        }
      }
    });

    function saveDrawing() {
      var thumb = canvas.toDataURL('image/jpeg', 0.3);
      var full = canvas.toDataURL('image/png');
      var title = titleInp.value.trim() || 'Dessin ' + new Date().toLocaleDateString('fr-FR');
      var existing = drawings.findIndex(function(d) { return d.id === drawingId; });
      var entry = { id: drawingId, title: title, imageData: full, thumb: thumb, date: savedDrawing ? savedDrawing.date : new Date().toISOString(), updated: Date.now() };
      if (existing >= 0) drawings[existing] = entry;
      else drawings.push(entry);
      SS('mlo_drawings', drawings);
    }

    canvasWrap.appendChild(canvas);
    canvasContainer.appendChild(canvasWrap);
    ed.appendChild(canvasContainer);
    p.style.display = 'none';

  } else {
    // ═══════════════ LISTE DES DESSINS ═══════════════
    p.style.cssText = 'display:flex;flex-direction:column;height:100%;background:var(--bg0);';

    var header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:14px 18px;background:var(--bg1);border-bottom:1px solid var(--border);';
    var title = document.createElement('h1');
    title.textContent = 'Dessins';
    title.style.cssText = 'font-size:18px;font-weight:700;color:var(--fg0);';
    var newDrawBtn = document.createElement('button');
    newDrawBtn.textContent = '+ Nouveau';
    newDrawBtn.style.cssText = 'background:var(--gold);color:#000;border:none;padding:8px 18px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;';
    newDrawBtn.addEventListener('click', function() { S.selectedDrawing = 'draw_' + Date.now(); pgDessin(); });
    header.appendChild(title);
    header.appendChild(newDrawBtn);
    p.appendChild(header);

    var grid = document.createElement('div');
    grid.style.cssText = 'flex:1;overflow-y:auto;padding:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;align-content:start;';
    p.appendChild(grid);

    if (!drawings.length) {
      grid.innerHTML = '<div style="text-align:center;color:var(--fg3);padding:60px 20px;grid-column:1/-1;">Aucun dessin. Créez votre premier dessin !</div>';
    } else {
      drawings.slice().sort(function(a,b){ return (b.updated||0)-(a.updated||0); }).forEach(function(d){
        var card = document.createElement('div');
        card.style.cssText = 'border-radius:12px;overflow:hidden;border:1px solid var(--border);background:var(--bg1);cursor:pointer;transition:all .15s;position:relative;';
        card.addEventListener('mouseenter', function(){ this.style.borderColor = 'var(--gold)'; this.style.transform = 'translateY(-2px)'; });
        card.addEventListener('mouseleave', function(){ this.style.borderColor = 'var(--border)'; this.style.transform = ''; });
        if (d.thumb) {
          var thumb = document.createElement('img'); thumb.src = d.thumb;
          thumb.style.cssText = 'width:100%;height:120px;object-fit:cover;display:block;';
          card.appendChild(thumb);
        } else {
          var ph = document.createElement('div');
          ph.style.cssText = 'width:100%;height:120px;background:var(--bg2);display:flex;align-items:center;justify-content:center;font-size:2rem;';
          ph.textContent = '🎨'; card.appendChild(ph);
        }
        var info = document.createElement('div');
        info.style.cssText = 'padding:10px 12px;';
        info.innerHTML = '<div style="font-size:13px;font-weight:600;color:var(--fg0);margin-bottom:4px;">' + (d.title||'Dessin') + '</div><div style="font-size:11px;color:var(--fg3);">' + new Date(d.updated||d.date).toLocaleDateString('fr-FR') + '</div>';
        card.appendChild(info);
        var delBtn = document.createElement('button');
        delBtn.textContent = '✕';
        delBtn.style.cssText = 'position:absolute;top:8px;right:8px;width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.6);border:none;color:#fff;cursor:pointer;font-size:11px;display:none;align-items:center;justify-content:center;';
        card.addEventListener('mouseenter', function(){ delBtn.style.display = 'flex'; });
        card.addEventListener('mouseleave', function(){ delBtn.style.display = 'none'; });
        delBtn.addEventListener('click', function(e){
          e.stopPropagation();
          if (typeof customConfirm === 'function') {
            customConfirm('Supprimer ce dessin ?', function(){
              drawings = drawings.filter(function(dr){ return dr.id !== d.id; });
              SS('mlo_drawings', drawings);
              pgDessin();
            });
          } else if (confirm('Supprimer ce dessin ?')) {
            drawings = drawings.filter(function(dr){ return dr.id !== d.id; });
            SS('mlo_drawings', drawings);
            pgDessin();
          }
        });
        card.appendChild(delBtn);
        card.addEventListener('click', function(){ S.selectedDrawing = d.id; pgDessin(); });
        grid.appendChild(card);
      });
    }
  }
  // ══ STYLES MOBILES DESSIN ══
  var dessinMobileStyle = document.createElement('style');
  dessinMobileStyle.textContent = `
    @media (max-width: 859px) {
      #dessin-editor .toolbar button {
        width: 44px !important;
        height: 44px !important;
        min-width: 44px !important;
        min-height: 44px !important;
      }
      #dessin-editor .toolbar .color-btn,
      #dessin-editor .toolbar input[type="color"] {
        width: 32px !important;
        height: 32px !important;
      }
    }
  `;
  document.head.appendChild(dessinMobileStyle);
  
  m.innerHTML = ''; m.appendChild(p);
}

function hexToRgb(hex) {
  var r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? { r: parseInt(r[1],16), g: parseInt(r[2],16), b: parseInt(r[3],16) } : null;
}