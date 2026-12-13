// ========== 51LA 网站整体访问统计 SDK ==========
// 逻辑：同一设备同一天只加载、上报一次51LA，避免重复消耗PV
(function () {
    // 用本地日期（不是 UTC），否则国内每天早上 8 点就会误判成“新的一天”
    function localDay() {
        const d = new Date();
        return d.getFullYear() + "-" +
            String(d.getMonth() + 1).padStart(2, "0") + "-" +
            String(d.getDate()).padStart(2, "0");
    }
    const today = localDay();

    let reported = null;
    try { reported = localStorage.getItem("la_reported_day"); } catch (e) {}
    if (reported === today) return;   // 今天已经报过，直接退出，不加载51LA脚本

    const script = document.createElement("script");
    script.charset = "UTF-8";
    script.id = "LA_COLLECT";
    script.src = "//sdk.51.la/js-sdk-pro.min.js";
    script.onload = function () {
        if (window.LA) {
            LA.init({ id: "3S6iHqnssPQHSAou", ck: "3S6iHqnssPQHSAou" });
            try { localStorage.setItem("la_reported_day", today); } catch (e) {}
        }
    };
    document.head.appendChild(script);
})();


// ========== abacus 单游戏浏览 / 下载统计 ==========
const API_BASE = "https://abacus.jasoncameron.dev";
const NAMESPACE = "zl95271314";

const VIEW_COOLDOWN = 10 * 60 * 1000; // 浏览冷却：10 分钟内重复打开同一游戏不涨
const DL_COOLDOWN = 3 * 60 * 1000;    // 下载冷却：3 分钟内重复点击不涨

// 每次打开详情页自增，用来丢掉“上一个游戏”迟到的回包，避免数字串台
let statSeq = 0;

function cacheGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}
function cacheSet(key, value) {
    try { localStorage.setItem(key, String(value)); } catch (e) {}
}
function setText(el, value) {
    if (el) el.textContent = value;
}

/**
 * 请求 abacus，统一返回三种状态，避免“key 不存在”被当成没响应：
 *   { status: "ok", value: 数字 }  正常拿到数
 *   { status: "missing" }          key 还不存在（等于 0）
 *   { status: "fail" }             网络 / 服务异常，用户看到的是缓存值
 */
function requestCount(mode, key) {
    const url = `${API_BASE}/${mode}/${NAMESPACE}/${key}?t=${Date.now()}`;
    return fetch(url, { cache: "no-store" })
        .then(res => res.json())
        .then(data => {
            if (data && typeof data.value === "number") return { status: "ok", value: data.value };
if (data && data.error) return { status: "missing" };  // 典型返回：{"error":"Key not found"}
            return { status: "fail" };
        })
        .catch(() => ({ status: "fail" }));
}

/**
 * 详情页被打开时调用：显示该游戏的浏览数、下载数
 * @param {number|string} gameId 游戏唯一ID
 */
function trackView(gameId) {
    const viewEl = document.getElementById("stat-views");
    const dlEl = document.getElementById("stat-downloads");
    if (!viewEl) return;

    const mySeq = ++statSeq;              // 本次打开的唯一序号
    const kv = `v_${gameId}`;
    const kd = `d_${gameId}`;
    const cachedView = cacheGet(kv);
    const cachedDl = cacheGet(kd);
    const lastView = Number(cacheGet(`view_ts_${gameId}`) || 0);
    const now = Date.now();
    const needHit = (now - lastView) > VIEW_COOLDOWN;

    // 先把两个数字清成「…」，不再沿用上一个游戏留下的数
    setText(viewEl, cachedView !== null ? cachedView : "…");
    setText(dlEl, cachedDl !== null ? cachedDl : "…");

    // 浏览：到冷却时间就 hit（一次请求顺便拿到最新值），否则只 get
    requestCount(needHit ? "hit" : "get", `game_views_${gameId}`).then(r => {
if (mySeq !== statSeq) return;    // 已经切到别的游戏了，丢弃这次结果
        let value;
        if (r.status === "ok") value = r.value;
        else if (r.status === "missing") value = 0;
        else value = cachedView !== null ? Number(cachedView) : "—";

        setText(viewEl, value);
        if (typeof value === "number") cacheSet(kv, value);
        if (needHit && r.status === "ok") cacheSet(`view_ts_${gameId}`, now);
    });

    // 下载：详情页只读，不计数
    requestCount("get", `game_dls_${gameId}`).then(r => {
        if (mySeq !== statSeq) return;
        let value;
        if (r.status === "ok") value = r.value;
        else if (r.status === "missing") value = 0;   // key 还没建，就老老实实显示 0
        else value = cachedDl !== null ? Number(cachedDl) : "—";

        setText(dlEl, value);
        if (typeof value === "number") cacheSet(kd, value);
    });
}

/**
 * 点下载时调用：只给“当前详情页这个游戏”的下载数 +1
 * @param {number|string} gameId 游戏唯一ID
 */
function trackDownload(gameId) {
    const dlEl = document.getElementById("stat-downloads");
    if (!dlEl) return;

    const mySeq = statSeq;               // 绑定到当前详情页，切换后不误写
    const kd = `d_${gameId}`;
    const lastDl = Number(cacheGet(`dl_ts_${gameId}`) || 0);
    const now = Date.now();
    if (now - lastDl <= DL_COOLDOWN) return;  // 冷却中，不重复计数

    requestCount("hit", `game_dls_${gameId}`).then(r => {
        if (mySeq !== statSeq) return;
        if (r.status === "ok") {
            setText(dlEl, r.value);
            cacheSet(kd, r.value);
            cacheSet(`dl_ts_${gameId}`, now);
        }
    });
}