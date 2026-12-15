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
        img: "wzlsy.webp",
        title: "【必看】网站解压详细说明及注意事项",
        date: "2999-12-31",
        tags: [],
        content: "解压说明\n",
        link: ""
    },
    {
        id: 2,
        img: "cbjq.webp",
        title: "[安卓]尘白禁区单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "简介:\n尘白禁区单机版 安卓直装    最新版本暖风拂境\n未和谐版本\n包含之前所有版本 全皮肤 纯本地运行 免联网 全角色 武器 外观直接开放\n内置管理工具 无限资源 live2D\n免root 下载解压即玩，免虚拟机\n亲测有效（手机预留最低40G空间）",
        link: "https://pan.xunlei.com/s/VP8QddhzEMNYQrWk__bWs4PgA1?pwd=fd77#"
    },
    {
        id: 3,
        img: "jczx.webp",
        title: "[安卓]交错战线单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "简介:\n交错战线单机版 安卓直装 \n未和谐版本全皮肤 纯本地运行\n\n<img src='jczx1.webp'>\n\n 免联网 全角色直接开放\n内置管理工具 无限资源 live2D\n下载解压即玩\n亲测有效（手机预留最低15G空间）",
        link: "https://pan.xunlei.com/s/VP8TlTtEa3Wl3drVSt0va95RA1?pwd=7fkb#"
    },
    {
        id: 4,
        img: "fshx.webp",
        title: "[安卓]绯色回响内购单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "简介:\n绯色回响内购单机版安卓直装 资源一键端\n未和谐版本 全皮肤 纯本地运行\n\n<img src='fshx1.webp'>\n\n需下载大约8G资源\n保留原版主线剧情 阵营搭配 Live2D展现以及好感度互动剧情\n亲测有效",
        link: "https://pan.xunlei.com/s/VP8_CXsHhGgqo85b4YRwhWl9A1?pwd=siwq#"
    },
    {
        id: 5,
        img: "mfsndmnsp.webp",
        title: "[PC]魔法少女的魔女审判",
        date: "2026-12-11",
        tags: ["电脑", "视觉小说"],
        content: `简介：
我们之中混入了一位魔女\n
怀揣着对崭新高中生活的满心憧憬，艾玛沉入了甜美的梦乡\n然而，当她次日睁开双眼，却发现自己置身于昏暗阴冷的牢房之中\n她毫无头绪，全然不知自己为何会被关押至此\n更令人绝望的是，这座监牢竟坐落于一座与世隔绝的孤岛之上——\n艾玛陷入了彻底的混乱。而陷入混乱的，远不止她一人……\n\n一只会说话的猫头鹰向聚集于此的13位少女宣告\n经认定，各位极有可能是【魔女】——你们的存在，将会对人类社会的安定构成威胁\n“请各位以囚犯的身份，在此地生活下去\n曾经理所当然的日常，就此轰然崩塌\n\n艾玛开始了她的囚犯生涯\n\n在这段日子里，她与同样身为预备魔女的少女们渐渐熟络，彼此间也萌生了情谊—\n可就在某一天，其中一位少女忽然惨遭杀害\n\n猫头鹰再度向囚犯少女们发出宣告。\n\n“现在，【魔女审判】即将开始。”\n\n少女们必须最终投票选出一位【魔女】\n并将其亲手送上处刑台……\n一场残酷至极的死亡游戏，就此拉开帷幕——`,
        link: "https://pan.xunlei.com/s/VP8dYwpm4srKtaqXQwmUS2hBA1?pwd=6ixx#"
    },
    {
        id: 6,
        img: "qnzl.webp",
        title: "[安卓]千年之旅单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8iq8qI1ckOInfqKxml2kdAA1?pwd=z92z#"
    },
    {
        id: 7,
        img: "zspns.webp",
        title: "[安卓]战双帕弥什v4.9.0单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8iYl1RMeverSxxMdKdVYUXA1?pwd=36gn#"
    },
    {
        id: 8,
        img: "jsz.webp",
        title: "[安卓]解神者单机版",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8irV8ENcaBB94dkVMAwmzgA1?pwd=rud4#"
    },
    {
        id: 9,
        img: "blhxfz.webp",
        title: "[安卓]碧蓝航线辅助直装",
        date: "2026-12-13",
        tags: ["安卓", "手游", "二游", "辅助"],
        content: "介绍",
        link: "https://pan.xunlei.com/s/VP8itDGjD1zHCjhIbFEO4to-A1?pwd=s85s#"
    },
    {
        id: 10,
        img: "hsqsl.webp",
        title: "[安卓]幻书启世录单机离线版+名著拟人+回合制战斗",
        date: "2026-12-12",
        tags: ["安卓", "手游", "二游"],
        content: `简介:
一款以世界名著与经典典籍拟人化为题材的3D二次元策略手游，玩家将作为馆主，与不同书籍化身的幻书共同探索书境世界，守护阿克夏之火。\n游戏融合回合制战斗、自由走位、角色收集、阵容搭配及角色养成等玩法，配有精致的3D建模与中日双语配音。\n\n包含角色对战、主线剧情、技能特效、角色语音、游戏动画及CG鉴赏等内容\n\n资源大小3.68GB`,
        link: "https://pan.xunlei.com/s/VP8neP-OzAy7db31XN9t7DHvA1?pwd=jg5t#"
    },
    {
        id: 11,
        img: "yqlr.webp",
        title: "[安卓]跃迁旅人单机离线版 二次元策略养成+放置挂机+全角色解锁",
        date: "2026-12-12",
        tags: ["安卓", "手游"],
        content: "简介:\n一款采用高饱和赛博像素与二次元画风的策略养成手游，玩家将作为代理人，带领不同种族的旅人穿梭于破碎星球之间展开冒险。\n游戏融合放置挂机、自动战斗、角色抽卡、职业羁绊、阵容搭配及经营养成等玩法，拥有独特的人外角色设计与独立角色剧情。\n\n解锁金卡角色、技能特效、角色语音、CG动画、剧情、抽卡及战斗经营等内容\n\n资源大小1.63GB",
        link: "https://pan.xunlei.com/s/VP8nePyJCNe6bRJAPXBjC_lTA1?pwd=6i77#"
    },
    {
        id: 12,
        img: "ycyzj.webp",
        title: "[安卓]异次元战姬怀旧单机版",
        date: "2026-12-12",
        tags: ["安卓", "手游", "二游"],
        content: "简介：\n《异次元战姬》怀旧单机版，老牌都市驱魔ACT手游，完整保留原版剧情、天衣觉醒变身系统，四大主角全部可用，连招打击感原汁原味，离线就能游玩，重温当年这款经典二次元动作游戏。\n\n资源大小317.5MB",
        link: "https://pan.xunlei.com/s/VP8rlIxCsxdUlWoTbAJqNqoNA1?pwd=zs6y#"
    },
    {
        id: 13,
        img: "zwfz.webp",
        title: "[安卓]造物法则1+2离线单机版怀旧服",
        date:  "2026-12-09",
        tags: ["安卓", "手游", "二游"],
        content: `简介：
《造物法则》系列是基于同名超人气漫画改编的二次元卡牌策略RPG手游，以日系动漫画风、丰富的剧情和角色养成深受玩家喜爱。本次提供的离线单机版整合了初代与二代作品，让你在无需联网的环境下，重温完整的剧情、角色收集与策略战斗体验。

核心玩法

· 卡牌策略战斗：收集并培养各具特色的角色，组建队伍，利用属性克制与技能搭配进行回合制战斗。

· 角色养成与收集：通过升级、升星、装备强化等方式提升角色战力，解锁专属剧情与互动内容。

· 剧情与探索：体验原汁原味的主线故事，探索随机生成的地牢与多样化的玩法模式。`,
        link: "https://pan.xunlei.com/s/VP8rmlTCD1zHCjhIbFEW0Vs9A1?pwd=2xib#"
    },
    {
        id: 14,
        img: "fsn.webp",
        title: "[安卓+PC]Fate/stay night04版+重制版  安卓吉里吉里模拟器运行",
        date: "2026-12-12",
        tags: ["AVG"],
        content: `简介：
<img src='fsn3.webp'>故事，围绕着一个能实现任何愿望的“圣杯”展开。每隔若干年，被称为“御主”的魔术师们会召唤出历史上英雄的分身——从者，七组人马在冬木市展开厮杀，只有最后一组能获得圣杯。主角卫宫士郎，本是个立志成为“正义的伙伴”的普通高中生，却在偶然中被卷入了这场残酷的战争，并召唤出了强大的剑士从者Saber（真身为传说中的亚瑟王）。但他很快发现，这场战争远非表面那么简单，而他自己的选择，将导向叁条截然不同的命运之路。游戏通过叁条主线（或称“路线”），层层剥开圣杯战争的黑暗真相。叁条道路，叁种抉择这叁条线分别是Fate线、Unlimited Blade Works线（简称UBW线） 和Heaven’s Feel线（简称HF线） 。你可以把它们理解为在同一个起点，因为主角的不同选择，而展开的平行故事。Fate线 · 梦的延续主线女主角：Saber核心主题：理想与救赎剧情概要：这是最接近王道冒险故事的一条线。士郎与Saber在并肩作战中逐渐理解彼此，他发现Saber高洁外表下，隐藏着作为“不懂人心的王”而毁灭国家的悔恨。Saber的愿望是回到过去，重新选王。士郎在见证了Saber的过去与执着后，选择尊重她的信念，两人在灵魂共鸣后迎来了一个略带伤感又充满希望的离别。结局走向：梦的延续：Saber放下执念，安然回到自己的时代长眠。士郎则继续前行。隐藏结局：在满足特定条件后，会解锁一个圆满结局。多年后，士郎与Saber在理想乡“阿瓦隆”重逢，实现了永恒的相伴。UBW线 · 无限剑制主线女主角：远坂凛核心主题：与理想的自己对决剧情概要：这一条线引入了最核心的冲突——一位自称“英灵卫宫”的从者，他其实是来自未来的、堕落后的卫宫士郎。他见证了坚持理想所带来的无尽痛苦和悔恨，因此回到过去，试图杀死年轻的自己，以终结这悲剧的循环。面对未来的自己血淋淋的控诉，年轻的士郎一度动摇，但最终在凛的支持下，喊出了“我的理想没有错”，并坚定地选择了继续走下去，哪怕前方是地狱。这条线以激烈的理念碰撞和畅快淋漓的战斗着称。结局走向：Sunny Day：在与英灵卫宫对决后，士郎坚定了信念。最终，借助凛的魔力，Saber作为使魔留在了现代，叁人开始了新生活，是一个相对明朗圆满的结局。 HF线 · 天之杯主线女主角：间桐樱核心主题：与世界为敌的爱与救赎剧情概要：这是叁条线中最黑暗、最压抑的一条。故事揭示了间桐樱——这个平日里温柔体贴的学妹——背后所承受的地狱般的折磨，以及她与圣杯战争的根源“圣杯”的本质联系。当樱黑化暴走，成为整个城市的威胁时，士郎面临了他人生最残酷的抉择：是继续当“正义的伙伴”，为了多数人牺牲樱？还是放弃理想，背叛全世界，只做樱一个人的伙伴？ 结局走向：HF线的结局非常深刻，同样有多个分支，但核心都是士郎放弃了“拯救所有人”的愿望，赌上一切去拯救那个唯一的人。<img src='fsn1.webp'><img src='fsn2.webp'><img src='fsn4.webp'><img src='fsn5.webp'>`,
        link: "https://pan.xunlei.com/s/VP8sOBZLClspCqMT1HkwQebRA1?pwd=vimr#"
    },
    {
        id: 15,
        img: "fha.webp",
        title: "[安卓+PC]Fate hollow ataraxia 05版+重制版（fsn后日谈）安卓吉里吉里模拟器运行",
        date: "2026-12-12",
        tags: ["AVG"],
        content: `简介：在卫宫士郎以胜利终结第五次圣杯战争的半年后。

曾经被战火席卷的冬木市迎来久违宁静，士郎等人也逐渐了回归安逸的日常。

与此同时，在冬木市的郊外，某位魔术师也在一座人迹罕至的洋房中醒来。

此人名为巴泽特・弗拉加・马克雷密斯。<img src='fha3.webp'>

她是魔术协会派来的封印指定的执行者，也“曾是”第五次圣杯战争中的御主之一。

“来吧，巴泽特・弗拉加・马克雷密斯。让圣杯战争继续吧。这一次，一定要找到你想要的东西。”

对她如此陈言的影子，便是第五次圣杯战争中并不存在的第八职阶英灵：Avenger。

英灵与魔术师——这场本不可能的相遇，宣告着圣杯战争的重续。

志在成为正义的伙伴的卫宫士郎，也再度踏入了圣杯战争的战场。

在“约定的四日轮回”结束后，等待着他们的将是怎样的命运？<img src='fha1.webp'><img src='fha2.webp'>
`,
        link: "https://pan.xunlei.com/s/VP8sPx2BlwCI5jsXSefnlJHMA1?pwd=6hut#"
    },
    {
        id: 16,
        img: "fel.webp",
        title: "[PC]Fate/EXTELLA LINK《命运/创世 连接》 12GB",
        date: "2026-12-12",
        tags: ["RPG", "3D", "动作"],
        content: `简介：围绕新从者“查理曼”展开全新故事
灵子虚构世界“SE.RA.PH”的战火已平息，
在争夺月之圣杯的战斗中重获新生的阿提拉和御主一起在领地散步时，
遇上了一群突然出现的攻性程序。
和平已经到来，攻性程序本不该再出现。就在遭到攻击的御主一行感到疑惑不解时，
素未谋面的从者——查理曼出现在眼前。

“这种时候就是要飒爽斩敌才够帅气啊！”

在查理曼的帮助下，御主渡过了危机，
但本该在身旁的年幼阿提拉却不知所踪——
<img src='fel1.webp'><img src='fel2.webp'>
一骑当千，进化的“高速从者战斗
进化①高速从者战斗更加激烈，更加爽快！
可由弱攻击和强攻击组合的形式发动种类多样的连段攻击。用行云流水般的连续技，一扫阻挡胜利之路的无数敌人吧。

进化②克服各式各样的战况，将胜利收入囊中！
战场瞬息万变。从蜂拥而至的敌人手中救出重要角色，或是打败指定对手等，丰富的任务等你来完成。

《Fate》系列中的从者跨作参战
不只是前作的16位从者，更有全新登场的10位从者参战！
`,
        link: "https://pan.xunlei.com/s/VP8sQ1tjsUwxCaJOEDarYNZLA1?pwd=hqtu#"
    },
    {
        id: 17,
        img: "yj.webp",
        title: "[安卓+PC]月姬 / Tsukihime【00版】 手机端需配置ONS模拟器运行",
        date: "2026-12-12",
        tags: ["AVG"],
        content: `简介：故事讲述拥有“直死之魔眼”的高中生远野志贵，与金发真祖吸血鬼爱尔奎特相遇后，卷入一连串猎奇杀人事件的故事。围绕着“魔眼”、“吸血鬼”与“退魔家族”的宿命纠葛，构建了型月世界观的基石。<img src='yj1.webp'><img src='yj2.webp'>

【版本特色】

· 原汁原味：2000年经典初版，武内崇早期古早画风，最纯粹的阅读体验。
· 硬核文本：没有废话，奈须蘑菇极其硬核的文本和悬疑氛围，绝对的神作剧情。
· 极致轻量：体积小巧，完全不占内存，老旧手机也能流畅运行。

附带所需ONS模拟器
`,
        link: "https://pan.xunlei.com/s/VP8sRXfrMkI9gmJ3VmTX2VwvA1?pwd=cmvn#"
    },
    {
        id: 18,
        img: "mfszy.webp",
        title: "[PC]魔法使之夜",
        date: "2026-12-12",
        tags: ["AVG"],
        content: `简介：―――在那坡道尽头的古宅之中，有两位魔女闲居于此―――<img src='mfszy2.webp'>

时值1980年代后期，这个繁华又充满活力的时代正值黄昏。
来到城市的少年，与生活在现代社会的两位魔女萍水相逢。
<img src='mfszy1.webp'>
少年的日常起居与一般人别无二致，
而她总是昂首挺胸盛气凛然，
少女则是仿佛熟睡一般隐居于此。
形色各异的三人相逢于此，
他们的命运就此开始交织。
截然不同的三人，他们共同生活的故事即将开幕——―
`,
        link: "https://pan.xunlei.com/s/VP8sXPo3FSAvctO1_UQMFoyDA1?pwd=8ji8#"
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
