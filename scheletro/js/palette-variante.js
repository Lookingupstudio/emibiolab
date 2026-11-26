/* Variante palette chiara (prova 26/11): ?palette=chiara la attiva, ?palette=scura la spegne. Resta attiva navigando. */
(function(){
  var q=location.search.match(/palette=(chiara|scura)/),v=null;
  try{if(q)sessionStorage.setItem('emi-palette',q[1]);v=sessionStorage.getItem('emi-palette');}catch(e){v=q&&q[1];}
  if(v!=='chiara')return;
  document.documentElement.classList.add('palette-chiara');
  var nomi=['tema-test3.css','arte.css','palette.css','intro.css','animazioni.css','workshop-processo.css'];
  [].forEach.call(document.querySelectorAll('link[rel=stylesheet]'),function(l){
    var h=l.getAttribute('href');nomi.forEach(function(n){if(h.indexOf('css/'+n)===0)l.setAttribute('href','css/chiara/'+h.slice(4));});
  });
})();
