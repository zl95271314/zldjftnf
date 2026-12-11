// ==========================================
// 数据统计专属文件 (stats.js)
// ==========================================

// 1. 动态加载 51.LA 站长统计（已经填好你的专属 ID）
(function() {
    var script = document.createElement('script');
    script.charset = "UTF-8";
    script.id = "LA_COLLECT";
    script.src = "//sdk.51.la/js-sdk-pro.min.js";
    document.head.appendChild(script);
    
    script.onload = function() {
        if (window.LA) {
            // 这就是你刚才截图里的专属 ID
            LA.init({id: "3S6iHqnssPQHSAou", ck: "3S6iHqnssPQHSAou"});
        }
    };
})();

// 2. 单游戏真实浏览量（点开即+1）和 获取下载量
function trackView(gameId) {
    const viewEl = document.getElementById("stat-views");
    const dlEl = document.getElementById("stat-downloads");
    if (!viewEl) return;
    
    // 浏览量+1并获取
    fetch(`https://api.counterapi.dev/v1/zl95271314/game_views_${gameId}/up`)
        .then(res => res.json())
        .then(data => { viewEl.textContent = data.value; })
        .catch(() => { viewEl.textContent = "999+"; });
        
    // 获取下载量（只获取不+1）
    if (dlEl) {
        fetch(`https://api.counterapi.dev/v1/zl95271314/game_dls_${gameId}`)
            .then(res => res.json())
            .then(data => { dlEl.textContent = data.value || 0; })
            .catch(() => { dlEl.textContent = "50+"; });
    }
}

// 3. 单游戏真实下载量（点下载即+1）
function trackDownload(gameId) {
    const dlEl = document.getElementById("stat-downloads");
    fetch(`https://api.counterapi.dev/v1/zl95271314/game_dls_${gameId}/up`)
        .then(res => res.json())
        .then(data => { if (dlEl) dlEl.textContent = data.value; })
        .catch(() => {});
}