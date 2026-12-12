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

    const cachedView = localStorage.getItem(`v_${gameId}`);
    const cachedDl = localStorage.getItem(`d_${gameId}`);
    const lastViewTime = localStorage.getItem(`view_ts_${gameId}`) || 0;
    const now = Date.now();
    const VIEW_COOLDOWN = 10 * 60 * 1000; // 浏览：10分钟

    if (cachedView !== null) viewEl.textContent = cachedView;
    if (cachedDl !== null && dlEl) dlEl.textContent = cachedDl;

    const t = Date.now();
    const needHitView = (now - Number(lastViewTime)) > VIEW_COOLDOWN;

    fetch(`${API_BASE}/get/${NAMESPACE}/game_views_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => {
            if (data.value !== undefined) {
                viewEl.textContent = data.value;
                localStorage.setItem(`v_${gameId}`, data.value);
            }
        })
        .catch(() => {
            if (cachedView === null) viewEl.textContent = "0";
        });

    if (needHitView) {
        fetch(`${API_BASE}/hit/${NAMESPACE}/game_views_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => {
            if (data.value !== undefined) {
                viewEl.textContent = data.value;
                localStorage.setItem(`v_${gameId}`, data.value);
                localStorage.setItem(`view_ts_${gameId}`, now);
            }
        })
        .catch(() => {});
    }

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

    const lastDlTime = localStorage.getItem(`dl_ts_${gameId}`) || 0;
    const now = Date.now();
    const DL_COOLDOWN = 3 * 60 * 1000; // 下载：3分钟
    const needHitDl = (now - Number(lastDlTime)) > DL_COOLDOWN;
    const t = Date.now();

    if (needHitDl) {
        fetch(`${API_BASE}/hit/${NAMESPACE}/game_dls_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => {
            if (data.value !== undefined) {
                dlEl.textContent = data.value;
                localStorage.setItem(`d_${gameId}`, data.value);
                localStorage.setItem(`dl_ts_${gameId}`, now);
            }
        })
        .catch(() => {});
    }
}
