/* iPhone: the Google app's in-app browser (UA token "GSA/") blocks microphone/camera/motion; tell the student to open the page in Safari */
(function(){
  if(!/GSA\//.test(navigator.userAgent))return;
  function add(){
    var d=document.createElement('div');
    d.style.cssText='background:#FFD166;color:#1E1B3A;font:700 15px Heebo,Arial,sans-serif;padding:10px 12px;text-align:center;position:sticky;top:0;z-index:9999;width:100%;box-sizing:border-box;line-height:1.5';
    d.innerHTML='זה נפתח בדפדפן של אפליקציית גוגל, ושם המיקרופון, המצלמה והחיישנים לא עובדים.<br>לחצו על ⋯ ← <b>Copy URL</b>, פתחו את ספארי והדביקו בשורת הכתובת.';
    document.body.insertBefore(d,document.body.firstChild);
  }
  if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();
