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
        id: 1,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "【必看】网站解压详细说明及注意事项",
        date: "2999-12-31",
        tags: [],
        content: "解压说明\n",
        link: ""
    },
    {
        id: 2,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/cbjq.webp",
        title: "[安卓]尘白禁区单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "尘白禁区单机版 安卓直装    最新版本暖风拂境\n未和谐版本\n包含之前所有版本 全皮肤 纯本地运行 免联网 全角色 武器 外观直接开放\n内置管理工具 无限资源 live2D\n免root 下载解压即玩，免虚拟机\n亲测有效（手机预留最低40G空间）",
        link: "https://pan.xunlei.com/s/VP8QddhzEMNYQrWk__bWs4PgA1?pwd=fd77#"
    },
    {
        id: 3,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/jczx.webp",
        title: "[安卓]交错战线单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "交错战线单机版 安卓直装 \n未和谐版本全皮肤 纯本地运行\n\n<img src='https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/jczx1.webp'>\n\n 免联网 全角色直接开放\n内置管理工具 无限资源 live2D\n下载解压即玩\n亲测有效（手机预留最低15G空间）",
        link: "https://pan.xunlei.com/s/VP8TlTtEa3Wl3drVSt0va95RA1?pwd=7fkb#"
    },
    {
        id: 4,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/fshx.webp",
        title: "[安卓]绯色回响内购单机版",
        date: "2026-12-10",
        tags: ["安卓", "手游", "二游"],
        content: "绯色回响内购单机版安卓直装 资源一键端\n未和谐版本 全皮肤 纯本地运行\n\n<img src='https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/fshx1.webp'>\n\n需下载大约8G资源\n保留原版主线剧情 阵营搭配 Live2D展现以及好感度互动剧情\n亲测有效",
        link: "https://pan.xunlei.com/s/VP8_CXsHhGgqo85b4YRwhWl9A1?pwd=siwq#"
    },
    {
        id: 5,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "[PC]魔法少女的魔女审判",
        date: "2026-12-11",
        tags: ["电脑", "SLG"],
        content: `我们之中混入了一位魔女\n
怀揣着对崭新高中生活的满心憧憬，艾玛沉入了甜美的梦乡\n然而，当她次日睁开双眼，却发现自己置身于昏暗阴冷的牢房之中\n她毫无头绪，全然不知自己为何会被关押至此\n更令人绝望的是，这座监牢竟坐落于一座与世隔绝的孤岛之上——\n艾玛陷入了彻底的混乱。而陷入混乱的，远不止她一人……\n\n一只会说话的猫头鹰向聚集于此的13位少女宣告\n经认定，各位极有可能是【魔女】——你们的存在，将会对人类社会的安定构成威胁\n“请各位以囚犯的身份，在此地生活下去\n曾经理所当然的日常，就此轰然崩塌\n\n艾玛开始了她的囚犯生涯\n\n在这段日子里，她与同样身为预备魔女的少女们渐渐熟络，彼此间也萌生了情谊—\n可就在某一天，其中一位少女忽然惨遭杀害\n\n猫头鹰再度向囚犯少女们发出宣告。\n\n“现在，【魔女审判】即将开始。”\n\n少女们必须最终投票选出一位【魔女】\n并将其亲手送上处刑台……\n一场残酷至极的死亡游戏，就此拉开帷幕——`,
        link: "https://pan.xunlei.com/s/VP8dYwpm4srKtaqXQwmUS2hBA1?pwd=6ixx#"
    },
    {
        id: 6,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "[安卓]千年之旅单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8iq8qI1ckOInfqKxml2kdAA1?pwd=z92z#"
    },
    {
        id: 7,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "[安卓]战双帕弥什v4.9.0单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8iYl1RMeverSxxMdKdVYUXA1?pwd=36gn#"
    },
    {
        id: 8,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "[安卓]解神者单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8irV8ENcaBB94dkVMAwmzgA1?pwd=rud4#"
    },
    {
        id: 9,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "[安卓]碧蓝航线辅助直装",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游", "辅助"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8itDGjD1zHCjhIbFEO4to-A1?pwd=s85s#"
    },
    {
        id: 10,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏9",
        date: "2026-12-09",
        tags: ["柚子社"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 11,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏10",
        date: "2026-12-09",
        tags: ["同人"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 12,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏11",
        date: "2026-12-09",
        tags: ["NTR"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 13,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏12",
        date:  "2026-12-09",
        tags: ["asmr"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 14,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏13",
        date: "2026-12-09",
        tags: ["海豹社"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 15,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏14",
        date: "2026-12-09",
        tags: ["竹子社"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 16,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏15",
        date: "2026-12-09",
        tags: ["二游"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 17,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏16",
        date: "2026-12-09",
        tags: ["动作"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 18,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏17",
        date: "2026-12-09",
        tags: ["角色扮演"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 19,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏18",
        date: "2026-12-09",
        tags: ["SLG"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 20,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏19",
        date: "2026-12-09",
        tags: ["RPG"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 21,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏20",
        date: "2026-12-09",
        tags: ["视觉小说"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 22,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏21",
        date: "2026-12-09",
        tags: ["单机"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 23,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏22",
        date: "2026-12-09",
        tags: ["ACT"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    },
    {
        id: 24,
        img: "https://cdn.jsdelivr.net/gh/zl95271314/zldjftnf@main/images/wzlsy.webp",
        title: "测试游戏23",
        date: "2026-12-09",
        tags: ["NTR"],
        content: "介绍",
        link: "https://pan.baidu.com/"
    }
];
