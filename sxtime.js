
(function(){
  try{
    var id = sessionStorage.getItem("sx_visit_id"); if(!id) return;
    var PROJECT = "sxgura-web", KEY = "AIzaSyApiO7_x468L0k0u7vheUW_luEWJ41VRUQ";
    var label = String(window.SX_SECTION || location.pathname.split("/").pop() || "index.html").replace(/[.\/\[\]*`~\\]/g, "_").replace(/\s+/g, " ").trim().slice(0, 48) || "pagina";
    try{ sessionStorage.setItem("sx_nav_rep", "1"); }catch(e){}
    var acc = 0, last = Date.now(), busy = false;
    function tick(){ var n = Date.now(); if(!document.hidden) acc += Math.min(5, (n - last) / 1000); last = n; }
    function flush(){
      tick(); var s = Math.floor(acc); if(s < 1 || busy) return; acc -= s; busy = true;
      var name = "projects/" + PROJECT + "/databases/(default)/documents/visitas/" + id;
      fetch("https://firestore.googleapis.com/v1/projects/" + PROJECT + "/databases/(default)/documents:commit?key=" + KEY, {
        method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ writes: [{ transform: { document: name, fieldTransforms: [{ fieldPath: "tiempos.`" + label + "`", increment: { integerValue: String(s) } }] } }] })
      }).then(function(r){ if(!r.ok) acc += s; }).catch(function(){ acc += s; }).then(function(){ busy = false; });
    }
    setInterval(tick, 1000); setInterval(flush, 8000);
    document.addEventListener("visibilitychange", function(){ if(document.hidden) flush(); else last = Date.now(); });
    window.addEventListener("pagehide", flush);
  }catch(e){}
})();
