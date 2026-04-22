// data.js

// 1. 角色数据库 (图鉴和结果都会读取这里)
const heroines = {
    // --- Kanon ---
    ayu: {
        name: "月宫亚由",
        game: "Kanon",
        desc: "在被白雪覆盖的街道上，你会听到那声响亮的‘呜咕’。为了寻回遗失的约定，你会陪她跑遍每一个角落。",
        image: "./chara/ayu.png"
    },
    nayuki: {
        name: "水濑名雪",
        game: "Kanon",
        desc: "即使是嗜睡的青梅竹马，也会有坚强的一面。早晨的叫醒服务，是你和她最简单的幸福契约。",
        image: "./chara/nayuki.png"
    },
    makoto: {
        name: "泽渡真琴",
        game: "Kanon",
        desc: "哪怕记忆会随冬日消融，你也会陪她走完那段最纯真也最残酷的时光。",
        image: "./chara/makoto.png"
    },
    shiori: {
        name: "美坂汐里",
        game: "Kanon",
        desc: "在冬日的喷泉广场，她穿着披肩等待着你。你会用全部的温柔，去对抗那场注定降临的永恒之雪。",
        image: "./chara/shiori.png"
    },
    mai: {
        name: "川澄舞",
        game: "Kanon",
        desc: "深夜的寂静校园里，你是她唯一的战友。在冰冷的剑尖之下，藏着一颗最需要被拥抱的心。",
        image: "./chara/mai.png"
    },
    sayuri: {
        name: "仓田佐佑理",
        game: "Kanon",
        desc: "优雅的大小姐背后是令人心碎的往事。你会成为她在这个世界上，最温暖的避风港。",
        image: "./chara/sayuri.png"
    },

    // --- AIR ---
    misuzu: {
        name: "神尾观铃",
        game: "AIR",
        desc: "翼人在夏日的尽头起舞。你会成为守护她的那道风，陪她在通往终点的沙滩上完成最后的一步。",
        image: "./chara/misuzu.png"
    },
    kano: {
        name: "雾岛佳乃",
        game: "AIR",
        desc: "缠绕在手腕上的黄色丝带，是她对魔法的向往。你会陪她一起，追逐那些不曾消散的幻影。",
        image: "./chara/kano.png"
    },
    minagi: {
        name: "远野美凪",
        game: "AIR",
        desc: "在旧车站的夕阳里，她总是静静地拿着米券。你将走进她编织的梦境，在那片星空下找回失去的色彩。",
        image: "./chara/minagi.png"
    },

    // --- CLANNAD ---
    nagisa: {
        name: "古河渚",
        game: "CLANNAD",
        desc: "你们最适合组建一个温暖的大家族！在长长的坡道上，你会紧紧握住她的手。",
        image: "./chara/nagisa.png"
    },
    kyou: {
        name: "藤林杏",
        game: "CLANNAD",
        desc: "傲娇大姐姐是你的绝配！你们的生活绝不会无聊，你懂得包容她的逞强。",
        image: "./chara/kyou.png"
    },
    tomoyo: {
        name: "坂上智代",
        game: "CLANNAD",
        desc: "她是走向巅峰的强者，你是仰望繁星的凡人。但即使身处不同的世界，你们也会在雪中再次重逢。",
        image: "./chara/tomoyo.png"
    },
    kotomi: {
        name: "一之濑琴美",
        game: "CLANNAD",
        desc: "在满是旧报纸的房间里，她剪下了名为‘回忆’的碎片。你会和她一起，等待修复好的小提琴。",
        image: "./chara/kotomi.png"
    },
    fuko: {
        name: "伊吹风子",
        game: "CLANNAD",
        desc: "即便是渐渐被遗忘的幻影，也会拼命送上海星的祝福。你会牵起她的手，让全校都看到她的努力。",
        image: "./chara/fuko.png"
    },
    ryou: {
        name: "藤林椋",
        game: "CLANNAD",
        desc: "性格温婉的她是占卜少女，也是姐姐最珍视的半身。相比于杏的坚强，她那份如水般的坚持更需要你用一生去守护。",
        image: "./chara/ryou.png"
    },
    misae: {
        name: "相乐美佐枝",
        game: "CLANNAD",
        desc: "在男生宿舍的管理员室里，她依然守着当年的那个约定。你会陪她一起，在这场漫长的时光中等待那只猫咪带来的奇迹。",
        image: "./chara/misae.png"
    },
    yukine: {
        name: "宫泽有纪宁",
        game: "CLANNAD",
        desc: "被所有人依赖着的‘资料室女神’，总是用咖啡和微笑化解争端。你会成为那个让她可以放下所有包袱、在怀中安心哭泣的人。",
        image: "./chara/yukine.png"
    },

    // --- Little Busters! ---
    rin: {
        name: "枣铃",
        game: "Little Busters!",
        desc: "胆小爱猫的少女，也会为了同伴变得坚强。你是她永远的同伴，更是最终的归宿。",
        image: "./chara/rin.png"
    },
    komari: {
        name: "神北小毬",
        game: "Little Busters!",
        desc: "永远挂着‘软绵绵’笑容的她，心中藏着悲伤的秘密。你会为她建一座糖果屋，驱散所有的噩梦。",
        image: "./chara/komari.png"
    },
    saya: {
        name: "朱鹭户沙耶",
        game: "Little Busters!",
        desc: "在永无止境的迷宫战斗中，她是那个爱恶作剧的间谍少女。哪怕时空重置千百次，你也会在光芒中找到她。",
        image: "./chara/saya.png"
    },
    haruka: {
        name: "三枝叶留佳",
        game: "Little Busters!",
        desc: "喧闹的恶作剧背后，是支离破碎的家族伤痕。在阴雨连绵的庭院里，你会紧紧抱住这个早已伤痕累累却还在努力微笑的少女。",
        image: "./chara/haruka.png"
    },
    kanata: {
        name: "二木佳奈多",
        game: "Little Busters!",
        desc: "她是冷酷无情的风纪委员长，也是为了守护妹妹而自愿穿上荆棘外壳的‘反派’。你会为她摘下面具，带她逃离那个令人窒息的家。",
        image: "./chara/kanata.png"
    },
    kud: {
        name: "能美·库特莉亚芙卡",
        game: "Little Busters!",
        desc: "怀揣星空梦想的异国少女，在名为‘责任’与‘自我’的深渊中徘徊。你会陪她一起高喊，直到她能在那片湛蓝中自由飞翔。",
        image: "./chara/kud.png"
    },
    kurugaya: {
        name: "来谷唯湖",
        game: "Little Busters!",
        desc: "被大家依赖的‘大姐头’，却在循环的仲夏夜里寻找着那份无法言说的恋情。当梦境崩塌时，你会是她在这个世界上存在的唯一凭证。",
        image: "./chara/kurugaya.png"
    },
    mio: {
        name: "西园美鱼",
        game: "Little Busters!",
        desc: "阳光下没有影子的读书少女，与消失的‘空想少女’交替着存在。你会越过文学与孤独的海边，找回那个真正属于你的她。",
        image: "./chara/mio.png"
    },
    sasami: {
        name: "笹濑川佐佐美",
        game: "Little Busters!",
        desc: "她是自尊心极强的垒球部王牌，也是在猫的世界里迷路的孤独小孩。你会在那场光怪陆离的梦境里，看到她最柔软的一面。",
        image: "./chara/sasami.png"
    },

    // --- Rewrite ---
    kotori: {
        name: "神户小鸟",
        game: "Rewrite",
        desc: "在秘密的基地里，她独自守护着森林。你会和她一起改写那崩坏的命运，在救济中活下去。",
        image: "./chara/kotori.png"
    },
    lucia: {
        name: "此花露西娅",
        game: "Rewrite",
        desc: "被毒素包裹的冰山班长，其实比谁都渴望触碰。摘掉手套的那一刻，你会紧紧握住那双温暖的手。",
        image: "./chara/lucia.png"
    },
    kagari: {
        name: "篝",
        game: "Rewrite",
        desc: "她是星球的意志，也是那个爱喝咖啡的奇怪少女。在无数次推演的尽头，你会与她在那轮明月下相拥。",
        image: "./chara/kagari.png"
    },
    akane: {
        name: "千里朱音",
        game: "Rewrite",
        desc: "被称为‘圣女’的她，肩负着终结世界或拯救人类的残酷重担。哪怕前方是末日的荒野，你也会陪着这位傲慢而悲伤的‘魔女’走下去。",
        image: "./chara/akane.png"
    },
    shizuru: {
        name: "中津静流",
        game: "Rewrite",
        desc: "戴着眼罩、不善言辞的她，只会在日记本里记录下关于你的点滴。即便是被全世界遗忘，她也会在金木樨的香气中静静守护着你。",
        image: "./chara/shizuru.png"
    },
    chihaya: {
        name: "凤千早",
        game: "Rewrite",
        desc: "有些天然呆的最强契约者，在命运的洪流中笨拙地前行。你会成为她的‘力量’，和她一起打破那既定的毁灭螺旋。",
        image: "./chara/chihaya.png"
    },

    // --- Summer Pockets ---
    shiroha: {
        name: "鸣濑白羽",
        game: "Summer Pockets",
        desc: "在夏日的蝉鸣与孤岛上，她因诅咒而抗拒幸福。你会打破那无限轮回的暑假，为她写下不曾褪色的回忆。",
        image: "./chara/shiroha.png"
    },
    kamome: {
        name: "久岛鸥",
        game: "Summer Pockets",
        desc: "拖着沉重行李箱的少女，在寻找并不存在的宝藏。你会成为她的舵手，在大海上展开那双梦幻的翅膀。",
        image: "./chara/kamome.png"
    },
    ao: {
        name: "空门苍",
        game: "Summer Pockets",
        desc: "在漫山的蝴蝶光芒中，她为了寻找姐姐的记忆而陷入沉睡。你会成为那个唤醒她的声音，在现实的暑假里与她相伴。",
        image: "./chara/ao.png"
    },
    tsumugi: {
        name: "䌷·文德斯",
        game: "Summer Pockets",
        desc: "在灯塔上守望的少女，其实是一场已经持续了太久的夏日奇迹。你会陪她唱完那首寻找自我的歌，直到夏天的终焉。",
        image: "./chara/tsumugi.png"
    },
    miki: {
        name: "野村美希",
        game: "Summer Pockets",
        desc: "拿着水枪守护岛屿治安的少女，有着出人意料的成熟与体贴。在那座秘密基地里，你会和她一起编织属于平凡夏日的浪漫。",
        image: "./chara/miki.png"
    },
    shizuku: {
        name: "水织静久",
        game: "Summer Pockets",
        desc: "温柔包容的大姐姐，心中却藏着对‘失去’的恐惧。在那场关于记忆的闹剧后，你会发现她最真挚的爱意。",
        image: "./chara/shizuku.png"
    },
    umi: {
        name: "加藤羽未",
        game: "Summer Pockets",
        desc: "她跨越了无数次暑假，只为了再次见到‘爸爸和妈妈’。那个炒饭的味道，是你和她之间永远无法切断的血脉羁绊。",
        image: "./chara/umi.png"
    },
    shiki: {
        name: "神山识",
        game: "Summer Pockets",
        desc: "自称是‘鬼’的少女，背负着拯救岛屿历史的使命。你会穿越回那段遥远的时光，为她那个充满泪水的结局画下一个完美的句号。",
        image: "./chara/shiki.png"
    },

    // --- planetarian ---
    yumemi: {
        name: "星野梦美",
        game: "planetarian",
        desc: "‘欢迎光临星象馆！这里有无论何时都不会消失的，美丽的无穷光辉。’在废墟与连绵不断的雨中，你会成为她等候了三十年的那位珍贵客人，陪她看尽最后的星空。",
        image: "./chara/yumemi.png"
    },

    // --- Harmonia ---
    shiona: {
        name: "汐音",
        game: "Harmonia",
        desc: "在情感枯竭的末日废土上，她在教堂里用最纯净的歌声抚慰着受伤的灵魂。你会成为那个倾听她心声的人，在荒芜的世界中与她共同寻找人类遗落的情感。",
        image: "./chara/shiona.png"
    },
    tipi: {
        name: "提比",
        game: "Harmonia",
        desc: "总是在图书馆里哭泣的蓝发少女，用泪水浇灌着残存的纯真与悲伤。你会握住她冰冷的手，在这座失去记忆的城镇里，给予她最温暖的依靠。",
        image: "./chara/tipi.png"
    },

    // --- LOOPERS ---
    mia: {
        name: "妙",
        game: "LOOPERS",
        desc: "陷入时间循环的寻宝团团长，在无尽的‘今天’里隐藏着不敢面对未来的怯懦。你会紧紧抓住她的手，一起打破这永无止境的结界，勇敢地迈向明天。",
        image: "./chara/mia.png"
    },

    // --- 星之终途 ---
    philia: {
        name: "菲莉娅",
        game: "星之终途",
        desc: "想要成为人类的仿生人少女，在充满危险与铁锈的旅途中不断学习着什么是‘心’。你会作为引路人，拼尽全力护送她抵达那片传说中能降下奇迹的星海。",
        image: "./chara/philia.png"
    },

    // --- Lunaria -Virtualized Moonchild- ---
    runa: {
        name: "琉娜",
        game: "Lunaria",
        desc: "存在于月球服务器上的虚拟少女，在漫长的岁月中独自守望着地球的微光。你会在数据与现实的交错中，跨越三十八万公里的遥远距离去拥抱她的孤独。",
        image: "./chara/runa.png"
    },

    // --- 虹彩都市 ---
    moka: {
        name: "一华百花",
        game: "虹彩都市",
        desc: "她是那抹没有实体却无比鲜活的电子幽灵。哪怕只是数据构成的虚幻残影，你也会陪着她，在冰冷的现实中重新种下那片只属于你们的记忆花海。",
        image: "./chara/moka.png"
    },

    // --- Angel Beats! ---
    kanade: { 
        name: "立华奏", 
        game: "Angel Beats!", 
        desc: "在死后世界的纷争中，她是那个孤独吃着超辣麻婆豆腐的‘天使’。当她终于可以说出那句迟来的感谢时，她胸膛里跳动着的声音，是你们之间最残忍也最温柔的奇迹。", 
        image: "./chara/kanade.png" 
    },
    yuri: { 
        name: "仲村由理", 
        game: "Angel Beats!", 
        desc: "她用强硬的作风和枪林弹雨，掩饰着内心的脆弱与对命运的愤怒。当你终于替她卸下那份沉重的自责时，她释然的眼泪与笑容，值得你倾尽全副温柔去守护。", 
        image: "./chara/yuri.png" 
    },

    // --- Charlotte ---
    nao: { 
        name: "友利奈绪", 
        game: "Charlotte", 
        desc: "总是拿着DV机记录日常的学生会长，看似特立独行却有着最坚定的温柔。哪怕你掠夺了全世界的绝望并失去所有记忆，她也会紧紧握住你的手，告诉你‘我是你的恋人’。", 
        image: "./chara/nao.png" 
    }
};

// 2. 题库 (采用优雅的字符串标签计分法)
const questions = [
    {
        question: "如果你发现自己陷入了某种无限循环或不可抗力的悲剧命运中，你会怎么做？",
        options: [
            { text: "把每一天都当作新冒险，哪怕是绝境也要寻找破局的宝藏", scores: "kamome:3, mia:3, saya:3, chihaya:2, rin:1, yuri:3" },
            { text: "安静地待在原点，坚信并等待那个注定会出现的人", scores: "yumemi:3, shiori:3, runa:3, tipi:2, misae:2" },
            { text: "默默承受一切，为了保护大家而在暗中独自战斗", scores: "mai:3, shiki:3, akane:3, kagari:3, kanata:2" },
            { text: "拼死守护最平凡的日常，只要能和重要的人在一起就好", scores: "shiroha:3, umi:3, kotori:3, nagisa:2, fuko:2" }
        ]
    },
    {
        question: "放学后的黄昏，或者漫长的假日里，你最希望在哪种场景下度过？",
        options: [
            { text: "在安静的书房，喝着红茶听她念书", scores: "yukine:3, kotomi:3, mio:3, shiona:2, ryou:2" },
            { text: "在操场上和大家一起练习，尽情挥洒汗水", scores: "rin:3, sasami:3, kud:2, miki:3, kyou:2, yuri:3" },
            { text: "在学生会陪她一起处理学校的各种麻烦事", scores: "tomoyo:3, misae:3, sayuri:2, philia:2, shizuku:2" },
            { text: "去树林里的秘密基地，或者没有人的旧校舍探险", scores: "kotori:3, kamome:3, ao:3, tsumugi:3, moka:3" }
        ]
    },
    {
        question: "如果她要为你准备一份特别的食物，你最期待的是？",
        options: [
            { text: "在寒风中递给你的，热腾腾的中华料理", scores: "makoto:3, ayu:3, misuzu:3, shizuru:2" },
            { text: "口味超重，但令人欲罢不能的极端菜品", scores: "lucia:3, haruka:2, kanata:2, kyou:1, kanade:3" },
            { text: "有点焦味、味道不可名状，但充满爱意的家常菜", scores: "umi:3, shizuku:3, nayuki:3, ryou:3, nagisa:2" },
            { text: "甜甜的糖果、果汁，或是充满童话色彩的小零食", scores: "komari:3, kano:3, chihaya:2, sasami:2, minagi:2" }
        ]
    },
    {
        question: "当你遇到巨大挫折或者情绪低落时，你最渴望她如何陪伴你？",
        options: [
            { text: "用开朗的笑容和有些笨拙的恶作剧，强行把你从悲伤中拉出来", scores: "haruka:3, komari:3, kud:3, fuko:2, mia:2" },
            { text: "什么都不问，静静地待在你身边，用温柔的声音治愈你", scores: "shiona:3, tipi:3, misuzu:3, shiori:3, yumemi:2" },
            { text: "一边傲娇地骂着你“笨蛋”，一边雷厉风行地帮你摆平麻烦", scores: "kyou:3, kanata:3, lucia:2, tomoyo:2, saya:2, yuri:2" },
            { text: "把你抱在怀里，像大姐姐一样无条件包容你的一切脆弱", scores: "kurugaya:3, shizuku:3, sayuri:3, yukine:2" }
        ]
    },
    {
        question: "以下哪一种带有独特魔力的信物，最能触动你的内心？",
        options: [
            { text: "毛绒玩具、可爱的动物，或是遥不可及的星空", scores: "kano:3, misuzu:2, komari:2, kud:2, runa:3" },
            { text: "写满空想的日记、旧报纸剪报，或是充满回忆的数字网络数据", scores: "mio:3, kotomi:3, shizuru:3, moka:3, philia:2, nao:3" },
            { text: "锋利的太刀等为了保护某人而准备的武器", scores: "mai:3, saya:3, shiki:3, miki:2, tomoyo:1, yuri:3" },
            { text: "漫山的蝴蝶光芒、盛开的花海，或是永不退潮的海洋", scores: "ao:3, tsumugi:3, shiroha:3, kagari:3, minagi:2" }
        ]
    },
    {
        question: "如果面对注定要到来的她与你的“离别”，你会作何选择？",
        options: [
            { text: "微笑着完成她最后的心愿，陪她走到终点，让她没有遗憾", scores: "misuzu:3, makoto:3, yumemi:3, ayu:2, runa:2, kanade:3, yuri:3" },
            { text: "哪怕与世界为敌也要改写那可悲的命运", scores: "shiroha:3, kagari:3, akane:3, kotori:3, mia:3" },
            { text: "带着她逃离这一切，踏上没有目的地的流浪之旅", scores: "philia:3, kamome:3, chihaya:3, kanata:2, moka:2" },
            { text: "把她的记忆永远刻在心里，然后连同她的份一起坚强活下去", scores: "nagisa:3, shizuru:3, shiori:3, mai:2, umi:3" }
        ]
    },
    {
        question: "在轻松的周末日常中，你最容易被哪种略带反差的特质吸引？",
        options: [
            { text: "平时总是一副没睡醒的样子，但其实运动神经超好，还会做美味的甜点", scores: "nayuki:3, sasami:2, chihaya:2, ryou:2, shizuku:2" },
            { text: "看似冷淡孤傲、特立独行，私下里却是个狂热的音乐迷或游戏玩家", scores: "nao:3, akane:3, kurugaya:2, kyou:2, lucia:2" },
            { text: "总是面无表情地履行职责，却唯独对某种超辣的食物或奇怪的爱好情有独钟", scores: "kanade:3, fuko:3, shiki:2, kanata:2, miki:2" },
            { text: "像个大姐姐一样照顾所有人，偶尔却会露出想要恶作剧或者依赖你的反差一面", scores: "kurugaya:3, misae:3, sayuri:3, yukine:3, shizuru:2" }
        ]
    },
    {
        question: "如果你们要一起去参加一场校园祭或者小镇的庆典，你们会怎么度过？",
        options: [
            { text: "带上一台DV机或者相机，将沿途所有琐碎但真实的笑脸都记录下来", scores: "nao:3, mio:3, moka:3, philia:3, kamome:2" },
            { text: "什么都不做，只是静静地待在屋顶或者人少的地方，看着夜空中的星星", scores: "minagi:3, yumemi:3, runa:3, shiori:2, shiona:2" },
            { text: "充满干劲地拉着你逛遍所有的小吃摊，享受最纯粹的热闹与快乐", scores: "ayu:3, nagisa:3, komari:3, rin:2, kano:2" },
            { text: "一边抱怨着人太多太麻烦，一边却寸步不离地紧紧跟在你身边", scores: "kyou:3, saya:3, lucia:3, yuri:2, tomoyo:2" }
        ]
    },
    {
        question: "在一段深刻的羁绊中，你认为表达‘爱’最有力的方式是什么？",
        options: [
            { text: "即使自己满身伤痕，也要把你从绝望的泥潭中拉出来", scores: "nao:3, yuri:3, akane:3, mai:3, shiroha:2" },
            { text: "在漫长的岁月里独自忍受孤独，只为了兑现当初的一个小小的诺言", scores: "kanade:3, shizuru:3, yumemi:3, misae:3, umi:3" },
            { text: "无论世界重启多少次，无论失去多少记忆，我都会再次找到你", scores: "mia:3, saya:3, kagari:3, moka:3, philia:2" },
            { text: "哪怕明天依然充满未知，我也愿意牵着你的手，笑着迎接每一个早晨", scores: "nayuki:3, nagisa:3, kotori:3, komari:3, chihaya:2" }
        ]
    },
    {
        question: "当命运的试炼终于结束，一切归于平静之时，你希望她用什么姿态留在你身边？",
        options: [
            { text: "不再被沉重的使命束缚，终于可以像个普通女孩一样笨拙地向你撒娇", scores: "kanade:3, akane:3, kanata:3, lucia:3, shiki:3" },
            { text: "收起平时捉弄你的游刃有余，在你怀里卸下防备，露出最脆弱的一面", scores: "kurugaya:3, haruka:3, kyou:3, sayuri:3, ao:2" },
            { text: "从梦境和空想中醒来，用真实的双脚站立，微笑着感谢你带她看见的世界", scores: "minagi:3, fuko:3, tsumugi:3, mio:3, tipi:3" },
            { text: "不需要轰轰烈烈，只要每天早晨能互道一声‘早安’，就是最大的奇迹", scores: "nayuki:3, nagisa:3, shiori:3, ayu:3, ryou:2" }
        ]
    },
    {
        question: "在 Key 社的世界里，奇迹总是伴随着代价。如果你需要面对超自然的力量，你希望你们的故事是怎样的展开？",
        options: [
            { text: "重塑时空，哪怕陷入无限的轮回与迷宫，也要改变她必死的命运", scores: "mia:3, kagari:3, shiki:3, shiroha:3, saya:3" },
            { text: "在永恒的星海或无尽的数据流中，跨越物理的距离去守护那微亮的光芒", scores: "runa:3, moka:3, yumemi:3, philia:3, kud:3" },
            { text: "打破束缚着她的古老诅咒或悲伤梦境，带她回到有你存在的真实明天", scores: "misuzu:3, kamome:3, minagi:3, kano:3, ao:3" },
            { text: "在灵魂的彼岸或末日的废墟上，用尽全力帮她完成最后的救赎与释然", scores: "kanade:3, yuri:3, shiona:3, tipi:3, akane:3" }
        ]
    },
    {
        question: "抛开沉重的主线，在欢乐的日常篇章里，你最享受哪种互动模式？",
        options: [
            { text: "面对突如其来的‘武力镇压’，一边吐槽一边熟练地陪她打闹", scores: "kyou:3, tomoyo:3, yuri:3, lucia:3, sasami:3" },
            { text: "陪她进行无厘头的恶作剧", scores: "haruka:3, makoto:3, nayuki:3, nagisa:2, ayu:3, kanade:2" },
            { text: "陪她在安静的角落里，做着旁人无法理解的奇怪研究", scores: "kotomi:3, ryou:3, mio:3, yukine:3, shizuku:3" },
            { text: "被卷入骚动中，无奈却又乐在其中地成为大家最可靠的同伴", scores: "rin:3, kurugaya:3, miki:3, kanata:3, misae:3" }
        ]
    },
    {
        question: "当剧情走向高潮，她展现出内心最深处的脆弱时，你会如何成为她的英雄？",
        options: [
            { text: "当她因为破碎的家庭或过去的伤痕而哭泣时，告诉她‘以后我就是你的家人’", scores: "sayuri:3, shizuru:3, umi:3, tsumugi:3, fuko:3" },
            { text: "当她怀疑自己是否配得上幸福时，紧紧抱住她肯定她的存在", scores: "philia:3, moka:3, shiona:3, tipi:3, chihaya:3" },
            { text: "当她为了某种残酷的‘责任’试图推开你、独自赴死时，死皮赖脸地留在她身边", scores: "akane:3, kanata:3, lucia:3, nao:3, kagari:2" },
            { text: "走到那个她一个人孤单等了漫长岁月的地方，笑着对她说‘抱歉，我来接你了’", scores: "yumemi:3, runa:3, kotori:3, shiori:3, mai:3" }
        ]
    },
    {
        question: "一切尘埃落定后，如果闭上眼睛想象你们的完美结局，那会是怎样的场景？",
        options: [
            { text: "在夏日的沙滩上，听着海浪与蝉鸣，分享着冰淇淋和不再褪色的回忆", scores: "misuzu:3, kamome:3, ao:3, shiroha:2, tsumugi:3, miki:2" },
            { text: "在长椅旁，把她冰冷的手放进你的口袋，听她喊一声你的名字", scores: "ayu:3, nayuki:3, makoto:3, shiori:3, mai:3, sayuri:2" },
            { text: "紧紧牵着手，一起迈向明天", scores: "nagisa:3, kyou:3, tomoyo:3, kotomi:3, fuko:3, ryou:3" },
            { text: "不论是废土、星空还是未知的远方，只要有她在身边，哪里都是我们的归宿", scores: "kotori:3, chihaya:3, mia:3, nao:3, akane:2, yuri:2" }
        ]
    }
];