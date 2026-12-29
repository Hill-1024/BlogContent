// 友情链接数据配置
// 用于管理友情链接页面的数据

export interface FriendItem {
    id: number;
    title: string;
    imgurl: string;
    desc: string;
    siteurl: string;
    tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
    {
        id: 1,
        title: "Teru",
        imgurl: "https://avatars.githubusercontent.com/u/59642397?v=4",
        desc: "時雨繋ぎ、時暮灯し",
        siteurl: "https://keqing.moe",
        tags: ["A&D", "PLT", "AutoLang"],
    },
    {
        id: 2,
        title: "Rkk",
        imgurl: "https://blog.rkk.moe/images/profile.webp",
        desc: "Ricky 的各种日常捏",
        siteurl: "https://blog.rkk.moe/",
        tags: ["A&D"],
    },
    {
        id: 3,
        title: "GamerNoTitle",
        imgurl: "https://assets.bili33.top/img/AboutMe/logo-mini.png",
        desc: "TECH OTAKUS SAVE THE WORLD",
        siteurl: "https://bili33.top",
        tags: ["A&D"],
    },
    {
        id: 4,
        title: "xihale",
        imgurl: "https://xihale.top/_astro/avatar.DGynp9Uf_ZyoA79.webp",
        desc: "宁肯少些，也要好些",
        siteurl: "https://xihale.top/",
        tags: ["goke", "A&D"],
    },
    {
        id: 5,
        title: "DayDReam",
        imgurl: "https://dr-blog.top/assets/images/images.jpg",
        desc: "TURNING CHAOS INTO ALGORITHMS",
        siteurl: "https://dr-blog.top",
        tags: ["A&D"],
    },
    {
        id: 6,
        title: "今朝酒",
        imgurl: "https://avatars.githubusercontent.com/u/140333531?v=4",
        desc: "你好，我是今朝酒。",
        siteurl: "https://kesazake.top/",
        tags: ["A&D"],
    },
    {
        id: 7,
        title: "L1nSn0w",
        imgurl: "https://avatars.githubusercontent.com/u/99076044?v=4",
        desc: "无限进步",
        siteurl: "https://sn0w.fyi/blog/",
        tags: ["Ech0"],
    },
    {
        id: 8,
        title: "Yulabu",
        imgurl: "https://blog.yulabu.cn/_astro/Personal_img.DHhqemdM.webp",
        desc: "spicy fish!",
        siteurl: "https://blog.yulabu.cn",
        tags: [],
    },
    {
        id: 9,
        title: "锦木祈杰のblog",
        imgurl: "https://oss.qijieya.cn/1/hutao_hai.gif",
        desc: "敬....不完美的明天。",
        siteurl: "https://qijieya.cn/",
        tags: [],
    },
    {
        id: 10,
        title: "KdRefrain",
        imgurl: "https://kdrefrain.top/img/CreatorAvatar.webp",
        desc: "KDR 的秘境图书馆",
        siteurl: "https://kdrefrain.top/",
        tags: [],
    },
    {
        id: 11,
        title: "Keronshans",
        imgurl: "https://keronshans.top/avatar.jpg",
        desc: "这里是一直会打字的小猫...",
        siteurl: "https://keronshans.top/",
        tags: ["ACM"],
    },
    {
        id: 12,
        title: "f4ghkgsr",
        imgurl: "https://f4ghkgsr.xyz/uploads/mvq24lqa-f569kwf2.jpg",
        desc: "一块自己的小天地",
        siteurl: "https://f4ghkgsr.xyz/",
        tags: [],
    },
    {
        id: 13,
        title: "Hermes37",
        imgurl: "https://hermes37.com/avatar.jpg",
        desc: "数学、哲学、文学、心理与爱",
        siteurl: "https://hermes37.com/",
        tags: [],
    },
    {
        id: 14,
        title: "CZY",
        imgurl: "https://czy.ee/media/b85b3b0435c5.jpg",
        desc: "音乐、学习和生活。写一点 Go 和分布式系统，一点算法，也写听过的现场和唱片。",
        siteurl: "https://czy.ee/",
        tags: [],
    },
];

// 获取所有友情链接数据
export function getFriendsList(): FriendItem[] {
    return friendsData;
}

// 获取随机排序的友情链接数据
export function getShuffledFriendsList(): FriendItem[] {
    let shuffled = [...friendsData];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    //shuffled.push({id: 0,title: "Hill",imgurl: "https://blog.hill-q.com/assets/home/avatar.jpg",desc:"Just Foward",siteurl:"https://blog.hill-q.com",tags: []})
    return shuffled;
}
