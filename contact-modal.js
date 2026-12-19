(function(){
'use strict';

/* ── Shared style tokens ────────────────────────────────── */
var S_INPUT='width:100%;padding:.8rem 1rem;border-radius:.45rem;border:1.5px solid #E2E8EC;background:#fff;font-size:.9rem;color:#0B1620;font-family:\'Inter\',sans-serif;box-sizing:border-box;outline:none;transition:border-color .2s,box-shadow .2s;';
var S_BTN='display:flex;align-items:center;justify-content:center;gap:.5rem;width:100%;padding:.85rem 1.4rem;border-radius:.4rem;font-weight:600;font-size:.85rem;font-family:\'Oswald\',sans-serif;text-transform:uppercase;letter-spacing:.04em;cursor:pointer;border:none;background:#0B1620;color:#fff;transition:background .2s,transform .3s;';
var S_GHOST='background:rgba(255,255,255,.07);color:#fff;border:1.5px solid rgba(255,255,255,.2);font-family:\'Oswald\',sans-serif;font-size:.8rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em;cursor:pointer;border-radius:.4rem;padding:.8rem 1.2rem;width:100%;display:flex;align-items:center;justify-content:center;gap:.5rem;transition:background .2s,border-color .2s;';

/* ── Build and inject modal DOM ─────────────────────────── */
function buildModal(){
  if(document.getElementById('cm-overlay'))return;

  var wrap=document.createElement('div');
  wrap.id='cm-overlay';
  wrap.setAttribute('style','position:fixed;inset:0;z-index:9999;background:rgba(8,16,25,0);pointer-events:none;display:flex;align-items:center;justify-content:center;padding:1.25rem;transition:background .3s ease;');

  wrap.innerHTML=
    '<div id="cm-panel" style="background:#fff;border-radius:.8rem;width:100%;max-width:560px;max-height:90vh;overflow-y:auto;box-shadow:0 32px 80px -12px rgba(0,0,0,.45);transform:translateY(28px) scale(.97);opacity:0;transition:transform .45s cubic-bezier(.16,1,.3,1),opacity .3s ease;position:relative;">'
    +'<div style="display:flex;align-items:flex-start;justify-content:space-between;padding:1.4rem 1.6rem 1rem;border-bottom:1px solid #E2E8EC;">'
      +'<div>'
        +'<div style="font-family:\'Oswald\',sans-serif;font-size:1.3rem;font-weight:700;text-transform:uppercase;letter-spacing:-.01em;color:#0B1620;">Испратете барање</div>'
        +'<div id="cm-subtitle" style="font-family:\'Inter\',sans-serif;font-size:.82rem;color:#13A4D8;margin-top:.3rem;display:none;font-weight:500;"></div>'
      +'</div>'
      +'<button onclick="closeContactModal()" aria-label="Затвори" style="background:none;border:none;cursor:pointer;width:34px;height:34px;border-radius:.4rem;display:flex;align-items:center;justify-content:center;color:#888;flex-shrink:0;transition:background .2s;" onmouseover="this.style.background=\'#f4f4f4\'" onmouseout="this.style.background=\'none\'">'
        +'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6 6 18M6 6l12 12"/></svg>'
      +'</button>'
    +'</div>'

    +'<form id="cm-form" style="padding:1.5rem;">'
      +'<input type="hidden" name="_subject" value="\u041D\u043E\u0432\u043E \u0431\u0430\u0440\u0430\u045A\u0435 \u2014 Skenderovski Marine"/>'
      +'<input type="hidden" name="_template" value="table"/>'
      +'<input type="hidden" name="_captcha" value="false"/>'
      +'<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off"/>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:.85rem;">'
        +'<input id="cm-name" type="text" name="\u0418\u043C\u0435 \u0438 \u043F\u0440\u0435\u0437\u0438\u043C\u0435" placeholder="\u0412\u0430\u0448\u0435\u0442\u043E \u0438\u043C\u0435 \u0438 \u043F\u0440\u0435\u0437\u0438\u043C\u0435" required style="'+S_INPUT+'"/>'
        +'<input id="cm-phone" type="tel" name="\u0422\u0435\u043B\u0435\u0444\u043E\u043D" placeholder="\u0422\u0435\u043B\u0435\u0444\u043E\u043D\u0441\u043A\u0438 \u0431\u0440\u043E\u0458" required style="'+S_INPUT+'"/>'
        +'<input id="cm-email" type="email" name="email" placeholder="\u0415-\u043F\u043E\u0448\u0442\u0430 \u0430\u0434\u0440\u0435\u0441\u0430" required style="'+S_INPUT+';grid-column:span 2;"/>'
        +'<input id="cm-product" type="text" name="\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434" placeholder="\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434 / \u041C\u043E\u0434\u0435\u043B" style="'+S_INPUT+';grid-column:span 2;"/>'
        +'<textarea id="cm-msg" name="\u041F\u043E\u0440\u0430\u043A\u0430" rows="3" placeholder="\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u043D\u0430 \u043F\u043E\u0440\u0430\u043A\u0430 (\u043E\u043F\u0446\u0438\u043E\u043D\u043E)" style="'+S_INPUT+';grid-column:span 2;resize:vertical;"></textarea>'
        +'<div style="grid-column:span 2;display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">'
          +'<button id="cm-submit" type="submit" style="'+S_BTN+';flex:1;min-width:160px;" onmouseover="this.style.background=\'#13283A\'" onmouseout="this.style.background=\'#0B1620\'">\u0418\u0441\u043F\u0440\u0430\u0442\u0438 \u0431\u0430\u0440\u0430\u045A\u0435</button>'
          +'<span id="cm-note" style="font-family:\'Inter\',sans-serif;font-size:.78rem;color:#999;">\u041E\u0434\u0433\u043E\u0432\u0430\u0440\u0430\u043C\u0435 \u0432\u043E \u0440\u043E\u043A \u043E\u0434 24 \u0447\u0430\u0441\u0430</span>'
        +'</div>'
      +'</div>'
    +'</form>'

    +'<div id="cm-success" style="display:none;padding:3rem 2rem;text-align:center;">'
      +'<div style="width:52px;height:52px;border-radius:50%;background:rgba(19,164,216,.12);display:flex;align-items:center;justify-content:center;margin:0 auto 1.1rem;">'
        +'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13A4D8" stroke-width="2.2" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>'
      +'</div>'
      +'<div style="font-family:\'Oswald\',sans-serif;font-size:1.5rem;color:#0B1620;margin-bottom:.75rem;">\u0412\u0438 \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u0438\u043C\u0435!</div>'
      +'<p style="color:#666;font-family:\'Inter\',sans-serif;font-size:.9rem;line-height:1.6;">\u0412\u0430\u0448\u0435\u0442\u043E \u0431\u0430\u0440\u0430\u045A\u0435 \u0435 \u043F\u0440\u0438\u043C\u0435\u043D\u043E. \u041D\u0435\u043A\u043E\u0458 \u043E\u0434 \u043D\u0430\u0448\u0438\u043E\u0442 \u0442\u0438\u043C \u045C\u0435 \u0432\u0435 \u0438\u0441\u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0438\u0440\u0430 \u0432\u043E \u0440\u043E\u043A \u043E\u0434 24 \u0447\u0430\u0441\u0430.</p>'
      +'<button onclick="closeContactModal()" style="margin-top:1.5rem;padding:.75rem 2rem;border-radius:.4rem;background:#0B1620;color:#fff;font-family:\'Oswald\',sans-serif;font-size:.82rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em;cursor:pointer;border:none;">\u0417\u0430\u0442\u0432\u043E\u0440\u0438</button>'
    +'</div>'
    +'</div>';

  document.body.appendChild(wrap);

  /* Close on backdrop click */
  wrap.addEventListener('click',function(e){if(e.target===wrap)closeContactModal();});
  /* Close on ESC */
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeContactModal();});

  /* Focus styles for inputs */
  wrap.querySelectorAll('input,textarea').forEach(function(el){
    el.addEventListener('focus',function(){this.style.borderColor='#13A4D8';this.style.boxShadow='0 0 0 4px rgba(19,164,216,.12)';});
    el.addEventListener('blur',function(){this.style.borderColor='#E2E8EC';this.style.boxShadow='none';});
  });

  /* AJAX form submit */
  document.getElementById('cm-form').addEventListener('submit',function(e){
    e.preventDefault();
    var fd=new FormData(this);
    var btn=document.getElementById('cm-submit');
    var note=document.getElementById('cm-note');
    btn.textContent='\u0418\u0441\u043F\u0440\u0430\u045C\u0430\u045A\u0435...';
    btn.disabled=true;
    if(note)note.textContent='';
    /* FormSubmit often answers slowly even when the mail is delivered,
       so show the thank-you window after a few seconds instead of waiting. */
    var done=false;
    function showThanks(){
      if(done)return;done=true;
      document.getElementById('cm-form').style.display='none';
      document.getElementById('cm-success').style.display='block';
    }
    var thanksTimer=setTimeout(showThanks,4000);
    fetch('https://formsubmit.co/ajax/bojan@skenderovski.com.mk',{
      method:'POST',body:fd,headers:{'Accept':'application/json'},keepalive:true
    }).then(function(){clearTimeout(thanksTimer);showThanks();}).catch(function(){
      if(done)return;
      clearTimeout(thanksTimer);
      btn.textContent='\u0418\u0441\u043F\u0440\u0430\u0442\u0438 \u0431\u0430\u0440\u0430\u045A\u0435';
      btn.disabled=false;
      if(note)note.textContent='\u0413\u0440\u0435\u0448\u043A\u0430 — \u043E\u0431\u0438\u0434\u0435\u0442\u0435 \u0441\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E';
    });
  });
}

/* ── Public API ─────────────────────────────────────────── */
window.openContactModal=function(productName){
  buildModal();
  var overlay=document.getElementById('cm-overlay');
  var panel=document.getElementById('cm-panel');
  var prodInput=document.getElementById('cm-product');
  var subtitle=document.getElementById('cm-subtitle');
  var form=document.getElementById('cm-form');
  var success=document.getElementById('cm-success');
  var btn=document.getElementById('cm-submit');
  var note=document.getElementById('cm-note');

  /* Reset form state */
  form.style.display='';
  success.style.display='none';
  if(btn){btn.textContent='\u0418\u0441\u043F\u0440\u0430\u0442\u0438 \u0431\u0430\u0440\u0430\u045A\u0435';btn.disabled=false;}
  if(note)note.textContent='\u041E\u0434\u0433\u043E\u0432\u0430\u0440\u0430\u043C\u0435 \u0432\u043E \u0440\u043E\u043A \u043E\u0434 24 \u0447\u0430\u0441\u0430';

  /* Pre-fill product */
  if(prodInput)prodInput.value=productName||'';
  if(subtitle){
    if(productName){subtitle.textContent=productName;subtitle.style.display='block';}
    else{subtitle.style.display='none';}
  }

  document.body.style.overflow='hidden';
  overlay.style.pointerEvents='all';
  overlay.style.background='rgba(8,16,25,.62)';
  panel.style.transform='translateY(0) scale(1)';
  panel.style.opacity='1';

  /* Focus first empty field after animation */
  setTimeout(function(){
    var first=panel.querySelector('input:not([type="hidden"]):not([name="_honey"])');
    if(first&&!first.value)first.focus();
  },460);
};

window.closeContactModal=function(){
  var overlay=document.getElementById('cm-overlay');
  var panel=document.getElementById('cm-panel');
  if(!overlay)return;
  document.body.style.overflow='';
  overlay.style.pointerEvents='none';
  overlay.style.background='rgba(8,16,25,0)';
  panel.style.transform='translateY(28px) scale(.97)';
  panel.style.opacity='0';
};

/* ── Helpers ─────────────────────────────────────────────── */
function getPageTitle(){
  var t=document.title||'';
  return t.split('|')[0].split('—')[0].trim();
}

function mkEnvelopeIcon(){
  return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" style="flex-shrink:0;"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 9 6 9-6"/></svg>';
}

/* ── Init ─────────────────────────────────────────────────── */
function init(){

  /* 1 ── Jobe: override openOrder so it opens modal instead of scrolling ── */
  if(typeof window.openOrder==='function'){
    window.openOrder=function(name){
      openContactModal(name||'');
    };
  }

  /* 2 ── Intercept href="#order" links (jobe hero + footer CTA bar) ─────── */
  document.querySelectorAll('a[href="#order"]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      openContactModal();
    });
  });

  /* 3 ── Mercury / Vesta product panel: inject "Побарај понуда" button ───── */
  /*      Patch openProd so we know the current product name                  */
  if(typeof window.openProd==='function'&&document.getElementById('modal-wa')){
    var origOpenProd=window.openProd;
    window.openProd=function(id){
      origOpenProd.call(window,id);
      /* Inject once; update data-prod on each call */
      setTimeout(function(){
        var titleEl=document.getElementById('modal-title');
        var prodName=titleEl?titleEl.textContent.trim():id;
        var existing=document.getElementById('cm-panel-btn');
        if(existing){existing.setAttribute('data-prod',prodName);return;}
        var wa=document.getElementById('modal-wa');
        if(!wa)return;
        var container=wa.parentElement;
        if(!container)return;
        var btn=document.createElement('a');
        btn.id='cm-panel-btn';
        btn.setAttribute('data-prod',prodName);
        btn.setAttribute('href','#');
        btn.setAttribute('style',S_GHOST+'margin-top:.25rem;');
        btn.innerHTML=mkEnvelopeIcon()+'\u041F\u043E\u0431\u0430\u0440\u0430\u0458 \u043F\u043E\u043D\u0443\u0434\u0430';
        btn.addEventListener('mouseover',function(){this.style.background='rgba(255,255,255,.14)';this.style.borderColor='rgba(255,255,255,.45)';});
        btn.addEventListener('mouseout',function(){this.style.background='rgba(255,255,255,.07)';this.style.borderColor='rgba(255,255,255,.2)';});
        btn.addEventListener('click',function(e){
          e.preventDefault();
          openContactModal(this.getAttribute('data-prod'));
        });
        container.appendChild(btn);
      },60);
    };
  }

  /* 4 ── Individual boat pages: inject "Побарај понуда" after email button ─ */
  var emailBtn=document.querySelector('a[href^="mailto:"][class*="btn"]');
  if(emailBtn&&!document.getElementById('cm-boat-btn')){
    var boatBtn=document.createElement('a');
    boatBtn.id='cm-boat-btn';
    boatBtn.setAttribute('href','#');
    boatBtn.setAttribute('style','display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.85rem 1.4rem;border-radius:.4rem;background:rgba(19,164,216,.1);border:1.5px solid rgba(19,164,216,.35);color:#13A4D8;font-family:\'Oswald\',sans-serif;font-size:.82rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em;cursor:pointer;text-decoration:none;width:100%;margin-top:.7rem;box-sizing:border-box;transition:background .2s,border-color .2s;');
    boatBtn.innerHTML=mkEnvelopeIcon()+'\u041F\u043E\u0431\u0430\u0440\u0430\u0458 \u043F\u043E\u043D\u0443\u0434\u0430';
    boatBtn.addEventListener('mouseover',function(){this.style.background='rgba(19,164,216,.18)';this.style.borderColor='rgba(19,164,216,.65)';});
    boatBtn.addEventListener('mouseout',function(){this.style.background='rgba(19,164,216,.1)';this.style.borderColor='rgba(19,164,216,.35)';});
    boatBtn.addEventListener('click',function(e){
      e.preventDefault();
      openContactModal(getPageTitle());
    });
    emailBtn.parentNode.insertBefore(boatBtn,emailBtn.nextSibling);
  }
}

if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
