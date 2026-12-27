/* HKDSE ICT Programming — shared behaviours */
(function(){
  // mobile nav
  var burger=document.querySelector('.burger');
  var links=document.querySelector('.navlinks');
  if(burger&&links){
    burger.addEventListener('click',function(){
      var open=links.classList.toggle('open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
  }

  // active nav link
  var here=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.navlinks a').forEach(function(a){
    if(a.getAttribute('href')===here)a.classList.add('active');
  });

  // compare-block row highlighting: hovering a pseudocode row highlights the twin python row
  document.querySelectorAll('.compare[data-sync]').forEach(function(c){
    var rowsL=c.querySelectorAll('[data-sync="l"] .row'), rowsR=c.querySelectorAll('[data-sync="r"] .row');
    function pair(i,on){
      if(rowsL[i])rowsL[i].classList.toggle('hl',on);
      if(rowsR[i])rowsR[i].classList.toggle('hl',on);
    }
    [ [rowsL,0],[rowsR,1] ].forEach(function(pairset){
      var rows=pairset[0];
      rows.forEach(function(r,i){
        r.addEventListener('mouseenter',function(){pair(i,true);});
        r.addEventListener('mouseleave',function(){pair(i,false);});
      });
    });
  });

  // papers filter bar (topic buttons)
  var bar=document.querySelector('.qfilter');
  if(bar){
    var cards=Array.prototype.slice.call(document.querySelectorAll('.qcard'));
    bar.addEventListener('click',function(e){
      var btn=e.target.closest('.fbtn'); if(!btn)return;
      bar.querySelectorAll('.fbtn').forEach(function(b){b.classList.toggle('on',b===btn);});
      var f=btn.dataset.f, shown=0;
      cards.forEach(function(q){
        var ok=(f==='all'||q.dataset.topic===f);
        q.style.display=ok?'':'none';
        if(ok)shown++;
      });
      var lbl=document.getElementById('filtercount');
      if(lbl)lbl.textContent='showing '+shown+' of '+cards.length;
    });
  }

  // trace-table step-through: reveal next row on click
  document.querySelectorAll('table.trace[data-step]').forEach(function(t){
    var rows=Array.prototype.slice.call(t.querySelectorAll('tbody tr'));
    rows.forEach(function(r,i){ if(i>0)r.style.display='none'; });
    t.querySelector('tbody tr').classList.add('current');
    var btn=document.createElement('button');
    btn.className='pill ghost'; btn.type='button'; btn.textContent='Next step ▸';
    btn.style.marginTop='10px';
    btn.addEventListener('click',function(){
      var hidden=rows.filter(function(r){return r.style.display==='none';});
      if(!hidden.length){btn.disabled=true;btn.textContent='End of trace';return;}
      rows.forEach(function(r){r.classList.remove('current');});
      hidden[0].style.display=''; hidden[0].classList.add('current');
    });
    t.insertAdjacentElement('afterend',btn);
  });
})();

/* mermaid flowchart rendering (pages that load the mermaid CDN script) */
if(window.mermaid){
  mermaid.initialize({
    startOnLoad:true, theme:'base',
    themeVariables:{
      primaryColor:'#ffffff', primaryBorderColor:'#d2d2d7', primaryTextColor:'#1d1d1f',
      lineColor:'#7a7a7a', fontFamily:'"SF Pro Text",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', fontSize:'14px',
      edgeLabelBackground:'#ffffff'
    },
    flowchart:{htmlLabels:true, curve:'linear'}
  });
}
