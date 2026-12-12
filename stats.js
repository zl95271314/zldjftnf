// ========== 51LA 网站整体访问统计 SDK ==========
// 逻辑：同一设备同一天只加载、上报一次51LA，避免重复消耗PV
(function() {
    // 获取今天日期，格式 YYYY-MM-DD
    const today = new Date().toISOString().split('T')[0];
    // 读取本地标记，判断今天是否已经上报过
    const reportedDay = localStorage.getItem('la_reported_day');

    // 如果今天已经上报过，直接退出，不加载51LA脚本
    if (reportedDay === today) return;

    // 动态创建51LA的js脚本
    var script = document.createElement('script');
    script.charset = "UTF-8";
    script.id = "LA_COLLECT";
    script.src = "//sdk.51.la/js-sdk-pro.min.js";
    document.head.appendChild(script);
    
    script.onload = function() {
        if (window.LA) {
            // 初始化51LA统计
            LA.init({id: "3S6iHqnssPQHSAou", ck: "3S6iHqnssPQHSAou"});
            // 本地打标记：今日已上报
            localStorage.setItem('la_reported_day', today);
        }
    };
})();

// ========== abacus 游戏单独统计配置 ==========
// 这套用来统计每个游戏单独的浏览、下载数量，和51LA互相独立
const API_BASE = "https://abacus.jasoncameron.dev"; // 统计服务地址
const NAMESPACE = "zl95271314"; // 专属命名空间，隔离别人的数据

/**
 * 游戏浏览统计
 * @param {string} gameId 游戏唯一ID
 */
function trackView(gameId) {
    const viewEl = document.getElementById("stat-views");   // 浏览量显示标签
    const dlEl = document.getElementById("stat-downloads"); // 下载量显示标签
    if (!viewEl) return; // 没有浏览显示元素直接退出

    // 读取本地缓存保存的数量、上次浏览时间
    const cachedView = localStorage.getItem(`v_${gameId}`);
    const cachedDl = localStorage.getItem(`d_${gameId}`);
    const lastViewTime = localStorage.getItem(`view_ts_${gameId}`) || 0;
    const now = Date.now();
    const VIEW_COOLDOWN = 10 * 60 * 1000; // 浏览冷却：10分钟内重复打开不增加次数

    // 先展示缓存数字，防止页面空白
    if (cachedView !== null) viewEl.textContent = cachedView;
    if (cachedDl !== null && dlEl) dlEl.textContent = cachedDl;

    const t = Date.now();
    // 判断是否过了冷却时间，可以新增浏览计数
    const needHitView = (now - Number(lastViewTime)) > VIEW_COOLDOWN;

    // 请求服务器拿到最新浏览数量，更新页面+本地缓存
    fetch(`${API_BASE}/get/${NAMESPACE}/game_views_${gameId}?t=${t}`)
        .then(res => res.json())
        .then(data => {
            if (data.value !== undefined) {
                viewEl.textContent = data.value;
                localStorage.setItem(`v_${gameId}`, data.value);
            }
        })
        .catch(() => {
            // 请求失败，本地也没有记录，就显示0
            if (cachedView === null) viewEl.textContent = "0";
        });

    // 冷却已过期，上报一次浏览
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

    // 同步获取该游戏下载数量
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

/**
 * 游戏下载统计
 * @param {string} gameId 游戏唯一ID
 */
function trackDownload(gameId) {
    const dlEl = document.getElementById("stat-downloads");
    if (!dlEl) return;

    const lastDlTime = localStorage.getItem(`dl_ts_${gameId}`) || 0;
    const now = Date.now();
    const DL_COOLDOWN = 3 * 60 * 1000; // 下载冷却：3分钟内重复点击不涨数
    const needHitDl = (now - Number(lastDlTime)) > DL_COOLDOWN;
    const t = Date.now();

    // 冷却到点，上报下载计数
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
