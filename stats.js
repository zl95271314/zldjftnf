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

function trackView(gameId) {
    const viewEl = document.getElementById("stat-views");
    const dlEl = document.getElementById("stat-downloads");
    if (!viewEl) return;
    
    fetch(`https://api.counterapi.dev/v1/zl95271314/game_views_${gameId}/up`)
        .then(res => res.json())
        .then(data => { viewEl.textContent = data.value; })
        .catch(() => { viewEl.textContent = "999+"; });
        
    if (dlEl) {
        fetch(`https://api.counterapi.dev/v1/zl95271314/game_dls_${gameId}`)
            .then(res => res.json())
            .then(data => { dlEl.textContent = data.value || 0; })
            .catch(() => { dlEl.textContent = "50+"; });
    }
}

function trackDownload(gameId) {
    const dlEl = document.getElementById("stat-downloads");
    fetch(`https://api.counterapi.dev/v1/zl95271314/game_dls_${gameId}/up`)
        .then(res => res.json())
        .then(data => { if (dlEl) dlEl.textContent = data.value; })
        .catch(() => {});
}