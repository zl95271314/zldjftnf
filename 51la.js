(function() {
    // 本地存储的key，用来记录今天是否已经上报过
    const key = "la_day_reported";
    // 获取当前日期，格式：2026-12-12
    const today = new Date().toISOString().split('T')[0];
    // 读取之前保存的上报日期
    const savedDay = localStorage.getItem(key);

    // 如果今天已经上报过，直接退出，不再加载统计，不消耗PV
    if (savedDay === today) return;

    // 创建script标签，加载51la官方统计SDK
    var script = document.createElement('script');
    script.charset = "UTF-8";
    script.id = "LA_COLLECT";
    script.src = "//sdk.51.la/js-sdk-pro.min.js";
    document.head.appendChild(script);
    
    // SDK加载完成之后，初始化统计
    script.onload = function() {
        if (window.LA) {
            // 填入你的51la id和ck
            LA.init({id: "3S6iHqnssPQHSAou", ck: "3S6iHqnssPQHSAou"});
            // 上报成功，把今天日期存起来，今天不再重复上报
            localStorage.setItem(key, today);
        }
    };
})();
