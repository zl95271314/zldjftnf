// ==========================================
// 这是一个专门存放游戏数据的文件（games.js）
// 以后加新游戏，只改这个文件就行了！
// ==========================================

function getToday() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
}

const games = [
    {
        id: 24,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "【必看】网站解压详细说明及注意事项",
        date: "2999-12-31",
        tags: [],
        content: "解压说明\n",
        link: ""
    },
    {
        id: 1,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/cbjq.webp",
        title: "[安卓]尘白禁区单机版",
        date: getToday(),
        tags: ["手游", "单机"],
        content: "尘白禁区单机版 安卓直装    最新版本暖风拂境\n未和谐版本\n包含之前所有版本 全皮肤 纯本地运行 免联网 全角色 武器 外观直接开放\n内置管理工具 无限资源 live2D\n免root 下载解压即玩，免虚拟机\n亲测有效（手机预留最低40G空间）",
        link: "https://pan.xunlei.com/s/VP8QddhzEMNYQrWk__bWs4PgA1?pwd=fd77#"
    },
    {
        id: 2,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/jczx.webp",
        title: "[安卓]交错战线单机版",
        date: getToday(),
        tags: ["手游", "单机"],
        content: "交错战线单机版 安卓直装 \n未和谐版本全皮肤 纯本地运行\n\n<img src='https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/jczx1.webp'>\n\n 免联网 全角色直接开放\n内置管理工具 无限资源 live2D\n下载解压即玩\n亲测有效（手机预留最低15G空间）",
        link: "https://pan.xunlei.com/s/VP8TlTtEa3Wl3drVSt0va95RA1?pwd=7fkb#"
    },
    { id: 3, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/fshx.webp", title: "[安卓]绯色回响内购单机版", date: getToday(), tags: ["手游","单机"], content: "绯色回响内购单机版安卓直装\n未和谐版本 全皮肤 纯本地运行\n\n<img src='https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/fshx1.webp'>\n\n需下载大约8G资源\n保留原版主线剧情 阵营搭配 Live2D展现以及好感度互动剧情\n亲测有效", link: "https://pan.xunlei.com/s/VP8_CXsHhGgqo85b4YRwhWl9A1?pwd=siwq#" },
    { id: 4, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏4", date: getToday(), tags: ["SLG"], content: "介绍", link: "https://pan.quark.cn/" },
    { id: 5, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏5", date: getToday(), tags: ["RPG"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 6, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏6", date: getToday(), tags: ["视觉小说"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 7, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏7", date: getToday(), tags: ["单机"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 8, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏8", date: getToday(), tags: ["ACT"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 9, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏9", date: getToday(), tags: ["柚子社"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 10, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏10", date: getToday(), tags: ["同人"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 11, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏11", date: getToday(), tags: ["NTR"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 12, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏12", date: getToday(), tags: ["asmr"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 13, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏13", date: getToday(), tags: ["海豹社"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 14, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏14", date: getToday(), tags: ["竹子社"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 15, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏15", date: getToday(), tags: ["二游"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 16, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏16", date: getToday(), tags: ["动作"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 17, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏17", date: getToday(), tags: ["角色扮演"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 18, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏18", date: getToday(), tags: ["SLG"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 19, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏19", date: getToday(), tags: ["RPG"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 20, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏20", date: getToday(), tags: ["视觉小说"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 21, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏21", date: getToday(), tags: ["单机"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 22, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏22", date: getToday(), tags: ["ACT"], content: "介绍", link: "https://pan.baidu.com/" },
    { id: 23, img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp", title: "测试游戏23", date: getToday(), tags: ["NTR"], content: "介绍", link: "https://pan.baidu.com/" }
];