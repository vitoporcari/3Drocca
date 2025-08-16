(function(){
  if (typeof window !== 'undefined') {
    if (window.i18next && !window.i18n) {
      window.i18n = window.i18next;
    }
  }
})();
