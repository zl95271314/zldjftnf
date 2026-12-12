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

var API_BASE = "https://abacus.jasoncameron.dev";
var NAMESPACE = "zl95271314";
var VIEW_COOLDOWN = 5 * 60 * 1000;
var DOWNLOAD_COOLDOWN = 60 * 1000;

var activeDetailGameId = null;
var viewHitInFlight = {};
var downloadHitInFlight = {};
var cardStatsFetchedAt = {};

function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}

function safeStorageSet(key, value) {
    try { localStorage.setItem(key, String(value)); } catch (e) {}
}

function getCachedStat(key, fallback) {
    var value = safeStorageGet(key);
    return value === null ? fallback : value;
}

function isStatValue(value) {
    return value !== undefined && value !== null && value !== "";
}

function setText(el, value) {
    if (el && isStatValue(value)) el.textContent = value;
}

function updateDetailStatsFor(gameId, views, downloads) {
    if (activeDetailGameId === null || String(activeDetailGameId) !== String(gameId)) return;
    if (isStatValue(views)) setText(document.getElementById("stat-views"), views);
    if (isStatValue(downloads)) setText(document.getElementById("stat-downloads"), downloads);
}

function updateCardStats(gameId, views, downloads) {
    var cards = document.querySelectorAll('.card[data-game-id="' + String(gameId) + '"]');
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        if (isStatValue(views)) setText(card.querySelector(".stat-view-count"), views);
        if (isStatValue(downloads)) setText(card.querySelector(".stat-download-count"), downloads);
    }
}

function applyStats(gameId, views, downloads, forDetail) {
    if (forDetail) updateDetailStatsFor(gameId, views, downloads);
    updateCardStats(gameId, views, downloads);
}

function showCachedDetailStats(gameId) {
    activeDetailGameId = String(gameId);
    updateDetailStatsFor(gameId, getCachedStat("v_" + gameId, "0"), getCachedStat("d_" + gameId, "0"));
}

function fetchCounter(action, key, keepalive) {
    if (typeof fetch !== "function") return Promise.resolve(undefined);
    var url = API_BASE + "/" + action + "/" + NAMESPACE + "/" + encodeURIComponent(key) + "?t=" + Date.now();
    var options = { cache: "no-store" };
    if (keepalive) options.keepalive = true;
    return fetch(url, options)
        .then(function(res) { return res.json(); })
        .then(function(data) {
            if (data && data.value !== undefined) return data.value;
            return undefined;
        })
        .catch(function() { return undefined; });
}

function loadBothCounters(gameId, forDetail) {
    return Promise.all([
        fetchCounter("get", "game_views_" + gameId, false),
        fetchCounter("get", "game_dls_" + gameId, false)
    ]).then(function(results) {
        var views = results[0];
        var downloads = results[1];
        if (isStatValue(views)) {
            safeStorageSet("v_" + gameId, views);
            applyStats(gameId, views, undefined, forDetail);
        }
        if (isStatValue(downloads)) {
            safeStorageSet("d_" + gameId, downloads);
            applyStats(gameId, undefined, downloads, forDetail);
        }
    });
}

function loadGameStats(gameId) {
    activeDetailGameId = String(gameId);
    applyStats(gameId, getCachedStat("v_" + gameId, "0"), getCachedStat("d_" + gameId, "0"), true);
    return loadBothCounters(gameId, true);
}

function trackView(gameId) {
    activeDetailGameId = String(gameId);
    applyStats(gameId, getCachedStat("v_" + gameId, "0"), getCachedStat("d_" + gameId, "0"), true);

    var now = Date.now();
    var last = Number(safeStorageGet("last_view_" + gameId) || 0);
    var canHit = (!last || (now - last >= VIEW_COOLDOWN)) && !viewHitInFlight[gameId];

    var viewRequest;
    if (canHit) {
        viewHitInFlight[gameId] = true;
        viewRequest = fetchCounter("hit", "game_views_" + gameId, true).then(function(value) {
            viewHitInFlight[gameId] = false;
            if (isStatValue(value)) safeStorageSet("last_view_" + gameId, Date.now());
            return value;
        });
    } else {
        viewRequest = fetchCounter("get", "game_views_" + gameId, false);
    }

    return Promise.all([viewRequest, fetchCounter("get", "game_dls_" + gameId, false)])
        .then(function(results) {
            var views = results[0];
            var downloads = results[1];
            if (isStatValue(views)) {
                safeStorageSet("v_" + gameId, views);
                applyStats(gameId, views, undefined, true);
            }
            if (isStatValue(downloads)) {
                safeStorageSet("d_" + gameId, downloads);
                applyStats(gameId, undefined, downloads, true);
            }
        });
}

function trackDownload(gameId) {
    activeDetailGameId = String(gameId);
    applyStats(gameId, undefined, getCachedStat("d_" + gameId, "0"), true);

    var now = Date.now();
    var last = Number(safeStorageGet("last_dl_" + gameId) || 0);
    var canHit = (!last || (now - last >= DOWNLOAD_COOLDOWN)) && !downloadHitInFlight[gameId];

    var request;
    if (canHit) {
        downloadHitInFlight[gameId] = true;
        request = fetchCounter("hit", "game_dls_" + gameId, true).then(function(value) {
            downloadHitInFlight[gameId] = false;
            if (isStatValue(value)) safeStorageSet("last_dl_" + gameId, Date.now());
            return value;
        });
    } else {
        request = fetchCounter("get", "game_dls_" + gameId, false);
    }

    return request.then(function(downloads) {
        if (isStatValue(downloads)) {
            safeStorageSet("d_" + gameId, downloads);
            applyStats(gameId, undefined, downloads, true);
        }
    });
}

function loadCardStats(gameId) {
    var now = Date.now();
    if (cardStatsFetchedAt[gameId] && now - cardStatsFetchedAt[gameId] < 60 * 1000) {
        return Promise.resolve();
    }
    cardStatsFetchedAt[gameId] = now;
    return loadBothCounters(gameId, false);
}

function initCardStats(container) {
    var cards = container.querySelectorAll(".card[data-game-id]");
    for (var i = 0; i < cards.length; i++) {
        (function(card) {
            var gameId = card.getAttribute("data-game-id");
            applyStats(gameId, getCachedStat("v_" + gameId, "0"), getCachedStat("d_" + gameId, "0"), false);

            function load() { loadCardStats(gameId); }

            if (typeof IntersectionObserver === "function") {
                var observer = new IntersectionObserver(function(entries) {
                    for (var j = 0; j < entries.length; j++) {
                        if (entries[j].isIntersecting) {
                            observer.disconnect();
                            load();
                            break;
                        }
                    }
                }, { rootMargin: "200px 0px" });
                observer.observe(card);
            } else {
                setTimeout(load, 0);
            }
        })(cards[i]);
    }
}
