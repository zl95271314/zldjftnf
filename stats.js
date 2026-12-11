(function() {
    var script = document.createElement('script');
    script.charset = "UTF-8";
    script.id = "LA_COLLECT";
    script.src = "//sdk.51.la/js-sdk-pro.min.js";
    document.head.appendChild(script);
    
    script.onload = function() {
        if (window.LA) {
            LA.init({id: "3S6iHqnssPQHSAou", ck: "3S6iHqnssPQHSAou"});
        }
    };
})();

const API_BASE = "https://abacus.jasoncameron.dev";
const NAMESPACE = "zl95271314";

function trackView(gameId) {
    const viewEl = document.getElementById("stat-views");
    const dlEl = document.getElementById("stat-downloads");
    if (!viewEl) return;
    
    const t = Date.now();
    
    fetch(`${API_BASE}/hit/${NAMESPACE}/game_views_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => { viewEl.textContent = data.value || 0; })
        .catch(() => { viewEl.textContent = "0"; });
        
    if (dlEl) {
        fetch(`${API_BASE}/get/${NAMESPACE}/game_dls_${gameId}?t=${t}`)
            .then(res => res.json())
            .then(data => { dlEl.textContent = data.value || 0; })
            .catch(() => { dlEl.textContent = "0"; });
    }
}

function trackDownload(gameId) {
    const dlEl = document.getElementById("stat-downloads");
    if (!dlEl) return;
    
    const t = Date.now();
    fetch(`${API_BASE}/hit/${NAMESPACE}/game_dls_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => { dlEl.textContent = data.value || 0; })
        .catch(() => {});
}