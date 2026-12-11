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
    
    // 1. 优先读取手机本地缓存，瞬间显示，防止串台
    const cachedView = localStorage.getItem(`v_${gameId}`);
    const cachedDl = localStorage.getItem(`d_${gameId}`);
    
    if (cachedView !== null) viewEl.textContent = cachedView;
    if (cachedDl !== null && dlEl) dlEl.textContent = cachedDl;

    const t = Date.now();
    
    // 2. 请求真实的浏览数据并更新缓存
    fetch(`${API_BASE}/hit/${NAMESPACE}/game_views_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => { 
            if (data.value !== undefined) {
                viewEl.textContent = data.value;
                localStorage.setItem(`v_${gameId}`, data.value); 
            }
        })
        .catch(() => {
            if (cachedView === null) viewEl.textContent = "0"; // 没缓存且网络失败就给0
        });
        
    // 3. 请求真实的下载数据并更新缓存
    if (dlEl) {
        fetch(`${API_BASE}/get/${NAMESPACE}/game_dls_${gameId}?t=${t}`)
            .then(res => res.json())
            .then(data => { 
                if (data.value !== undefined) {
                    dlEl.textContent = data.value;
                    localStorage.setItem(`d_${gameId}`, data.value); 
                }
            })
            .catch(() => {
                if (cachedDl === null) dlEl.textContent = "0";
            });
    }
}

function trackDownload(gameId) {
    const dlEl = document.getElementById("stat-downloads");
    if (!dlEl) return;
    
    const t = Date.now();
    // 请求真实的下载数据并更新缓存
    fetch(`${API_BASE}/hit/${NAMESPACE}/game_dls_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => { 
            if (data.value !== undefined) {
                dlEl.textContent = data.value; 
                localStorage.setItem(`d_${gameId}`, data.value);
            }
        })
        .catch(() => {});
}