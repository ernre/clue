// Açık veya koyu tema: seçilmişse o, yoksa sisteminki. Sayfa çizilmeden çalışsın diye modül değil, <head> içinde yüklenir.
(() => {
  const koyu = matchMedia('(prefers-color-scheme:dark)');
  let secili = ''; try { secili = localStorage.getItem('defter.tema') || ''; } catch {}
  if (!['light', 'dark'].includes(secili)) secili = '';                      // '' = sistem teması
  const uygula = () => { document.documentElement.dataset.tema = secili || (koyu.matches ? 'dark' : 'light'); };
  koyu.addEventListener('change', uygula); uygula();
  window.tema = {
    get secili() { return secili; },
    sec(t) { secili = t; uygula(); try { t ? localStorage.setItem('defter.tema', t) : localStorage.removeItem('defter.tema'); } catch {} },
  };
})();
