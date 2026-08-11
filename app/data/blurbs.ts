// Generated on 2026-08-11 from public movie summaries and audience reactions.

export type MovieBlurb = {
  text: string;
  kind: "观感" | "剧情" | "类型";
  source: string;
  sourceUrl: string | null;
  rating: number | null;
};

export const normalizeMovieTitle = (value: string) => value
  .normalize("NFKC")
  .replace(/[（(][^）)]*[）)]/g, "")
  .replace(/[·•]/g, "")
  .replace(/[：:—–\-+＋/／\s]/g, "")
  .replace(/(?:导演剪辑版|加长版|未删减版|完整版|国语版|中文版|原声中字|日语中字|超清|高清|4K|HDR)/gi, "")
  .toLowerCase()
  .trim();

export const movieBlurbs: Record<string, MovieBlurb> = {
  "506哨所": {
    "text": "506哨所队员感染病毒的隐情。",
    "kind": "剧情",
    "source": "豆瓣公开剧情与热门短评",
    "sourceUrl": "https://movie.douban.com/subject/2364162/",
    "rating": 6.4
  },
  "卡普斯穿越死亡的反面": {
    "text": "悬念层层推进，适合喜欢烧脑反转。",
    "kind": "类型",
    "source": "豆瓣公开剧情与热门短评",
    "sourceUrl": "https://movie.douban.com/subject/34996646/",
    "rating": 0
  },
  "迈克尔杰克逊巨星之路": {
    "text": "迈克尔·杰克逊在音乐之外的人生旅程，从他以杰克逊五人组…",
    "kind": "剧情",
    "source": "豆瓣公开剧情与热门短评",
    "sourceUrl": "https://movie.douban.com/subject/35948919/",
    "rating": 7.4
  },
  "许三观": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "豆瓣公开剧情与热门短评",
    "sourceUrl": "https://movie.douban.com/subject/11540651/",
    "rating": 7.4
  },
  "flipped": {
    "text": "某山渣树怎么好意思说自己是史上最纯。",
    "kind": "观感",
    "source": "豆瓣公开剧情与热门短评",
    "sourceUrl": "https://movie.douban.com/subject/3319755/",
    "rating": 9.1
  },
  "堡垒": {
    "text": "一心要报仇的罪犯，迫使一名退休军官和儿子出手展开对抗。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%B5%82%E6%A5%B5%E5%A0%A1%E5%A3%98",
    "rating": null
  },
  "环太平洋": {
    "text": "未来世界，人类发明大型机器人对抗来自外星并从太平洋深处…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%AF%E5%A4%AA%E5%B9%B3%E6%B4%8B_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "神圣车行": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9C%8D%E5%88%A9%E8%BD%A6%E8%A1%8C",
    "rating": null
  },
  "生命之树": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%94%9F%E5%91%BD%E6%A8%B9_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "托尔雷神": {
    "text": "神界阿斯嘉的王儲索爾在重新點燃一場古老戰役後，被剝奪一…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9B%B7%E7%A5%9E_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "我的吸血怪好友": {
    "text": "悬念层层推进，适合喜欢烧脑反转。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B1%8D%E9%AC%BC_(%E5%B0%8F%E8%AA%AA)",
    "rating": null
  },
  "害虫横行": {
    "text": "变得非常巨大的突变昆虫开始攻击人类的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AE%B3%E8%9F%B2%E6%A9%AB%E8%A1%8C",
    "rating": null
  },
  "世外逃劫": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%91%A8%E6%81%A9%E6%9D%A5",
    "rating": null
  },
  "我是传奇": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%E6%98%AF%E5%82%B3%E5%A5%87",
    "rating": null
  },
  "调音师": {
    "text": "盗音天才的心理游戏，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12v3i65EbN",
    "rating": null
  },
  "怒杀": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "星期二": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "爱乐之城": {
    "text": "两人在洛杉矶追随梦想时坠入爱河。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%A8%82%E4%BE%86%E8%B6%8A%E6%84%9B%E4%BD%A0",
    "rating": null
  },
  "不能错过的只有你2": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "地狱游乐园": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "饿鬼食堂": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "降临": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%99%8D%E4%B8%B4",
    "rating": null
  },
  "科南": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "克雷斯的魔法学院": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "魔笛": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "少女斗恶龙": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B0%91%E5%A5%B3%E9%AC%A5%E6%83%A1%E9%BE%8D",
    "rating": null
  },
  "阿瓦隆": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%98%BF%E7%93%A6%E9%9A%86_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "敦刻尔克": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%95%A6%E5%85%8B%E7%88%BE%E5%85%8B%E5%A4%A7%E8%A1%8C%E5%8B%95",
    "rating": null
  },
  "了不起的埃莉诺": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BA%86%E4%B8%8D%E8%B5%B7%E7%9A%84%E5%9F%83%E8%8E%89%E8%AF%BA",
    "rating": null
  },
  "森林中的餐厅": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "逃离这里": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "信条": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "极度失眠": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "少年派的奇幻漂流": {
    "text": "印度男孩“Pi”（音译“派”）在太平洋上与成年孟加拉虎…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B0%91%E5%B9%B4Pi%E7%9A%84%E5%A5%87%E5%B9%BB%E6%BC%82%E6%B5%81",
    "rating": null
  },
  "恶魔之口": {
    "text": "朋友探索水下洞穴时，与一条饥饿的公牛鲨展开殊死搏斗的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%83%A1%E9%AD%94%E4%B9%8B%E5%8F%A3",
    "rating": null
  },
  "莫斯科2017": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8E%AB%E6%96%AF%E7%A7%912017",
    "rating": null
  },
  "热带疾病": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "消失的人": {
    "text": "居民楼里全员恶人，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Tt3C6PEjB",
    "rating": null
  },
  "余光珍爱": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "鬼牌游戏2": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "幸福终点站": {
    "text": "主角前往美国途中家乡发生政变，政府被推翻，所持证件不被…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B9%B8%E7%A6%8F%E7%BB%88%E7%82%B9%E7%AB%99",
    "rating": null
  },
  "致命三头蛇": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "绿液惊魂": {
    "text": "怪奇男妈妈迎战丧尸，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1RG3F6WEpA",
    "rating": null
  },
  "亲密": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%A6%AA%E5%AF%86_(2009%E5%B9%B4%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "利未记": {
    "text": "两个青少年被宗教团体召唤来的暴力超自然实体折磨，实体会…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%84%9B%E7%9A%84%E9%AD%94%E6%A8%A3",
    "rating": null
  },
  "烈焰狂沙": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "嫌疑人x的献身": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "楚门的世界": {
    "text": "男主角楚门的生活──由真人实境节目建构出来、并播送给全…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%A5%9A%E9%96%80%E7%9A%84%E4%B8%96%E7%95%8C",
    "rating": null
  },
  "鬼妈妈": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%AC%BC%E5%AA%BD%E5%AA%BD",
    "rating": null
  },
  "极地重生": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "飓风营救": {
    "text": "前中央情报局探员布莱恩·米尔斯（Bryan Mills…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8D%B3%E5%88%BB%E6%95%91%E6%8F%B4",
    "rating": null
  },
  "蛇溪": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "深红湾": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "圣咒罪上之罪": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "她个人的地狱": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "血腥鲨港": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "迅猛龙侵袭": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "再见的那一天": {
    "text": "柏林墙倒塌的时代巨变，以及那些敢于改变世界的普通人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ru3L6rEVQ",
    "rating": null
  },
  "执笔索命": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "附身": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%99%84%E8%BA%AB_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "记忆碎片": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%87%B6%E5%BF%83%E4%BA%BA",
    "rating": null
  },
  "绝对杀手": {
    "text": "洁美（席普卡饰）母亲的朋友在万圣节被16岁杀手谋杀后…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AE%8C%E5%85%A8%E6%AE%BA%E6%89%8B",
    "rating": null
  },
  "辣手保姆": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%BE%A3%E6%89%8B%E4%BF%9D%E5%A7%86",
    "rating": null
  },
  "760号犯人": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "海鸥食堂": {
    "text": "性格迥异的人物在芬兰赫尔辛基轻松自在的互动。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B5%B7%E9%B7%97%E9%A3%9F%E5%A0%82",
    "rating": null
  },
  "寒战1994": {
    "text": "一宗富豪绑架案引发金融动荡，并牵涉警队内部权力斗争、黑…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AF%92%E6%88%B01994",
    "rating": null
  },
  "彗星来的那一夜": {
    "text": "主演埃米莉·芭尔多尼必需面对彗星出现后的奇怪经历。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%BD%97%E6%98%9F%E6%9D%A5%E7%9A%84%E9%82%A3%E4%B8%80%E5%A4%9C",
    "rating": null
  },
  "骗子": {
    "text": "犯罪迷局步步收紧，适合偏爱灰度人性。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%A8%99%E5%AD%90_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "尸潮汹涌": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "死灵之书": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "阿弥陀堂讯息": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "北壁": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "二手狮王": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%9B%9B%E5%A4%8F%E7%8D%85%E7%8E%8B",
    "rating": null
  },
  "思悼": {
    "text": "朝鲜王朝思悼世子，一位在27岁时被父亲英祖关进米柜饿死…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%80%9D%E6%82%BC",
    "rating": null
  },
  "宿主": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AE%BF%E4%B8%BB_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "太极旗飘扬": {
    "text": "战争背景下审视选择、尊严与生存。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%AA%E6%A5%B5%E6%97%97%E9%A3%84%E6%8F%9A",
    "rating": null
  },
  "甜蜜之家重生": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "推动摇篮的手": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "物质主义者": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "异形": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%95%B0%E5%BD%A2_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "源代码": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "不能说的秘密": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%8D%E8%83%BD%E8%AA%AA%E7%9A%84%C2%B7%E7%A7%98%E5%AF%86",
    "rating": null
  },
  "法特赫": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "诡异列车": {
    "text": "渴望获得关注的恐怖YouTuber多京（Da Kyun…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%9C%B0%E5%9A%87%E9%90%B5",
    "rating": null
  },
  "后天": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "活死人变装夜": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "极限职业": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9B%9E%E4%B8%8D%E5%8F%AF%E5%A4%B1",
    "rating": null
  },
  "魔鬼名校": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "少年斯派维的奇异旅行": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "搜查瑠公圳": {
    "text": "震动全台湾的碎尸案，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1zGKt68EQ1",
    "rating": null
  },
  "现在去见你": {
    "text": "1年前已去世的妻子在雨季重新出现在丈夫和儿子面前，但失…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8F%BE%E5%9C%A8%EF%BC%8C%E5%BE%88%E6%83%B3%E8%A6%8B%E4%BD%A0_(2018%E5%B9%B4%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "伊甸湖": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BC%8A%E7%94%B8%E6%B9%96",
    "rating": null
  },
  "不再沉默": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B2%89%E9%BB%98_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "恶人传": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "卢旺达饭店": {
    "text": "卢旺达胡图族饭店经理保罗·路斯沙巴吉那如何在种族仇杀中…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8D%A2%E6%97%BA%E8%BE%BE%E9%A5%AD%E5%BA%97",
    "rating": null
  },
  "钱袋": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "妄人妄途": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "无可奈何": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%84%A1%E5%8F%AF%E5%A5%88%E4%BD%95",
    "rating": null
  },
  "血夜行": {
    "text": "女警探被尸体做局，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1LNKJ6AEbt",
    "rating": null
  },
  "致命礼物": {
    "text": "悬念层层推进，适合喜欢烧脑反转。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%87%B4%E5%91%BD%E9%81%8A%E6%88%B2",
    "rating": null
  },
  "傲慢与偏见": {
    "text": "乡绅之女伊丽莎白·贝内特和富有的达西先生的爱情故事，反…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%82%B2%E6%85%A2%E8%88%87%E5%81%8F%E8%A6%8B",
    "rating": null
  },
  "丑女大翻身": {
    "text": "外貌欠佳的女子接受整形后一跃成名的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%86%9C%E5%A5%B3%E5%A4%A7%E7%BF%BB%E8%BA%AB_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "缄默法则": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "老千2神之手": {
    "text": "心性像叔叔高尼、从小就展现不同于常人的巧手和好胜心的咸…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%80%81%E5%8D%83%EF%BC%9A%E7%A5%9E%E4%B9%8B%E6%89%8B",
    "rating": null
  },
  "女巫布莱尔": {
    "text": "现实感沉重，适合愿意直面人性议题。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8E%84%E5%A4%9C%E5%8F%A2%E6%9E%97",
    "rating": null
  },
  "世界末日": {
    "text": "撞擊事件時，在科學上比《彗星撞地球》更加精準真實。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%B5%95%E4%B8%96%E5%A4%A9%E5%8A%AB",
    "rating": null
  },
  "四十次约会": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "在我入睡前": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%88%A5%E7%9B%B8%E4%BF%A1%E4%BB%BB%E4%BD%95%E4%BA%BA_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "国家破产之日": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%9B%BD%E5%AE%B6%E7%A0%B4%E4%BA%A7%E4%B9%8B%E6%97%A5",
    "rating": null
  },
  "战略特勤组": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "断裂": {
    "text": "父亲将受伤的女儿送进一间医院后，发现妻女就此失踪，质疑…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%96%B7%E7%B7%9A_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "蓝调之歌": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "美国队长2冬日战士": {
    "text": "美国队长、黑寡妇及猎鹰联手揭穿隐藏在神盾局的阴谋，同时…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%BE%8E%E5%9C%8B%E9%9A%8A%E9%95%B72%EF%BC%9A%E9%85%B7%E5%AF%92%E6%88%B0%E5%A3%AB",
    "rating": null
  },
  "丧尸乐园2": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%96%AA%E5%B1%8D%E6%A8%82%E5%9C%92%EF%BC%9A%E9%80%A3%E7%92%B0%E5%B1%8D%E6%AE%BA",
    "rating": null
  },
  "猪猪侠大电影之竞速小英雄": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "10间敢死队": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/10%E9%97%B4%E6%95%A2%E6%AD%BB%E9%98%9F",
    "rating": null
  },
  "高度怀疑": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "绝密战境": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "狼嚎": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "特工": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "午夜怨灵": {
    "text": "OMG，你吓到我了，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1S1Nz6kEsx",
    "rating": null
  },
  "一家之主": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%80%E5%AE%B6%E4%B9%8B%E4%B8%BB",
    "rating": null
  },
  "指环王1护戒使者": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "指环王2双塔奇兵": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "指环王3王者无敌": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "艾伦的永恒阳光": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "悲惨世界": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "蝙蝠侠黑暗骑士": {
    "text": "悬念层层推进，适合喜欢烧脑反转。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%BB%91%E6%9A%97%E9%A8%8E%E5%A3%AB",
    "rating": null
  },
  "牯岭街少年杀人事件": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%89%AF%E5%B6%BA%E8%A1%97%E5%B0%91%E5%B9%B4%E6%AE%BA%E4%BA%BA%E4%BA%8B%E4%BB%B6",
    "rating": null
  },
  "焦土之城": {
    "text": "加拿大法裔双胞胎姐弟循着母亲的遗嘱，前往母亲位于中东的…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%83%88%E7%81%AB%E7%84%9A%E8%BA%AB",
    "rating": null
  },
  "林肯": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9E%97%E8%82%AF_(2012%E5%B9%B4%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "木乃伊木乃伊归来": {
    "text": "多部连看，适合系列影迷一次集中补课。",
    "kind": "观感",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "双狼": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "死亡之雪2": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "停下那辆火车!": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "午夜凶铃": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8D%88%E5%A4%9C%E5%87%B6%E9%88%B4",
    "rating": null
  },
  "行骗高手": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "月球叛军火之女": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "拯救地球": {
    "text": "两位阴谋论者绑架大公司的一位CEO，说她是过来消灭地球…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%8B%AF%E6%95%91%E5%9C%B0%E7%90%83",
    "rating": null
  },
  "主谋": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "百元之恋": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%99%BE%E5%85%83%E4%B9%8B%E6%88%80",
    "rating": null
  },
  "变形金刚": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8F%98%E5%BD%A2%E9%87%91%E5%88%9A",
    "rating": null
  },
  "何塞": {
    "text": "西班牙内战时期，人们为了逃离独裁统治而来到了法国。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1YqNq63EyH",
    "rating": null
  },
  "红色通缉令": {
    "text": "红色通缉令是由国际刑警组织发布、象征全球范围的最高通缉。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%B4%85%E8%89%B2%E9%80%9A%E7%B7%9D%E4%BB%A4_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "饥饿站台": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%B5%95%E5%91%BD%E5%A4%A7%E5%B9%B3%E5%8F%B0",
    "rating": null
  },
  "极度恐慌": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "刻在你心底的名字": {
    "text": "游走在友谊和爱慕之间的高中同学的故事，由张哲生和祁家威…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%88%BB%E5%9C%A8%E4%BD%A0%E5%BF%83%E5%BA%95%E7%9A%84%E5%90%8D%E5%AD%97",
    "rating": null
  },
  "莫扎特传": {
    "text": "音乐神童沃尔夫冈·阿玛迪斯·莫扎特传奇的一生。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%98%BF%E7%91%AA%E8%BF%AA%E6%96%AF",
    "rating": null
  },
  "我住在凡尔赛的日子": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "香港奇案": {
    "text": "上集 都是谁在香港混啊，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1gtM764EQY",
    "rating": null
  },
  "短信情缘": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "夺命航班": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "俄罗斯方块": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BF%84%E7%BD%97%E6%96%AF%E6%96%B9%E5%9D%97_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "犯罪都市3": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8A%AF%E7%BD%AA%E9%83%BD%E5%B8%823",
    "rating": null
  },
  "父母姐弟": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%88%B6%E6%AF%8D%E5%A7%90%E5%BC%9F",
    "rating": null
  },
  "幻影凶间": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "婚姻故事": {
    "text": "夫妻决定离婚，原想好聚好散的他们却为了争取儿子的监护权…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A9%9A%E5%A7%BB%E6%95%85%E4%BA%8B",
    "rating": null
  },
  "即兴谋杀": {
    "text": "邓家佳搅动豪门暗流，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1PHNC61E15",
    "rating": null
  },
  "商海通牒": {
    "text": "一家投资银行36小时所发生的事情（以雷曼兄弟破产和20…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AD%96%E5%B1%95%E9%A2%A8%E9%9B%B2",
    "rating": null
  },
  "首尔之春": {
    "text": "犯罪迷局步步收紧，适合偏爱灰度人性。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%A6%96%E7%88%BE%E4%B9%8B%E6%98%A5",
    "rating": null
  },
  "虽然只是弄丢了手机": {
    "text": "悬念层层推进，适合喜欢烧脑反转。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8E%9F%E6%9C%AC%E4%BB%A5%E7%82%BA%E5%8F%AA%E6%98%AF%E6%89%8B%E6%A9%9F%E6%8E%89%E4%BA%86",
    "rating": null
  },
  "唯有追忆": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "小行星城": {
    "text": "一座每年都会举办天文活动的虚构美国沙漠城镇“小行星城”…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B0%8F%E8%A1%8C%E6%98%9F%E5%9F%8E",
    "rating": null
  },
  "奔腾年代": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "大河恋": {
    "text": "严厉的牧师与一个保守、一个叛逆的儿子们在1920年代蒙…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A7%E6%B2%B3%E6%88%80",
    "rating": null
  },
  "地狱犬": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "怪形前传": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "好景当前": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "江湖无难事": {
    "text": "搭档在拍电影的过程中遇到女主角死亡的意外，却依旧用她的…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B1%9F%E6%B9%96%E7%84%A1%E9%9B%A3%E4%BA%8B",
    "rating": null
  },
  "蓝色大门": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%97%8D%E8%89%B2%E5%A4%A7%E9%96%80",
    "rating": null
  },
  "马达加斯加": {
    "text": "来自中央公园动物园的动物，当他们发现自己被困在馬達加斯…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%A9%AC%E8%BE%BE%E5%8A%A0%E6%96%AF%E5%8A%A0_(2005%E5%B9%B4%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "赛车总动员": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B1%BD%E8%BB%8A%E7%B8%BD%E5%8B%95%E5%93%A1",
    "rating": null
  },
  "上帝保佑美国": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "余生三十天": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "与歌同行": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%BC%A6%E9%80%94%E6%9C%89%E4%BD%A0_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "云中漫步": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "独自在夜晚的海边": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8B%AC%E8%87%AA%E5%9C%A8%E5%A4%9C%E6%99%9A%E7%9A%84%E6%B5%B7%E8%BE%B9",
    "rating": null
  },
  "海底总动员海底总动员2多莉去哪儿": {
    "text": "多部连看，适合系列影迷一次集中补课。",
    "kind": "观感",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "坏家伙们": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "极盗行动": {
    "text": "改编自真实抢劫案，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1QNdhB1E8h",
    "rating": null
  },
  "记忆之夜": {
    "text": "振硕（姜河那 饰）的哥哥（金武烈 饰）遭人绑架，回来之…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%A8%98%E6%86%B6%E4%B9%8B%E5%A4%9C",
    "rating": null
  },
  "人类清除计划5": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%84%A1%E9%99%90%E6%AE%BA%E6%88%AE%E6%97%A5",
    "rating": null
  },
  "日班猎人": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "杀戮屋": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "晚秋": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%99%9A%E7%A7%8B",
    "rating": null
  },
  "我很在乎": {
    "text": "裴淳华上演监护黑幕，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV153Me6VENU",
    "rating": null
  },
  "乌里外科手术式打击": {
    "text": "印度对乌里袭击事件的报复行动，维罕·辛格·瑟吉尔少校（…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%81%AB%E7%B7%9A%E4%BA%A4%E6%88%B0%EF%BC%9A%E9%97%9C%E9%8D%B5%E8%A1%8C%E5%8B%95",
    "rating": null
  },
  "午夜凶铃2贞子缠身": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "心灵驿站": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "沿路而下": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "一定要抓住": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "玉子": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%89%E5%AD%90",
    "rating": null
  },
  "拯救列宁格勒": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "卡拉什尼科夫": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "人造怪物": {
    "text": "杀戮机器降临金三角，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ZiM86BECM",
    "rating": null
  },
  "死亡之雪": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "超级马力欧银河大电影": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B6%85%E7%B4%9A%E7%91%AA%E5%88%A9%E6%AD%90%E9%8A%80%E6%B2%B3%E9%9B%BB%E5%BD%B1%E7%89%88",
    "rating": null
  },
  "传说的拳头": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "坏种": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "柳烈的音乐专辑": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "他们已不再变老": {
    "text": "而成为他的首部执导纪录片，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BB%96%E4%BB%AC%E5%B7%B2%E4%B8%8D%E5%86%8D%E5%8F%98%E8%80%81",
    "rating": null
  },
  "天作谜案": {
    "text": "悬念层层推进，适合喜欢烧脑反转。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "脱逃之梦": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "无法触碰的爱": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "小与旧": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "意外逃亡": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "勇敢骑士": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "诈欺游戏最后的舞台": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "真心半解": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "巴尔干边界": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "第十二个人": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "海盗": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "迷雾追凶": {
    "text": "浓雾笼罩下的谜案，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1cHTQ6iEX3",
    "rating": null
  },
  "逆途": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "气球": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B0%A3%E7%90%83_(%E6%B6%88%E6%AD%A7%E7%BE%A9)",
    "rating": null
  },
  "世界的主人": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%96%E7%95%8C%E7%9A%84%E4%B8%BB%E4%BA%BA",
    "rating": null
  },
  "玩具总动员": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%A9%E5%85%B7%E6%80%BB%E5%8A%A8%E5%91%98",
    "rating": null
  },
  "玩具总动员2": {
    "text": "胡迪被一个名叫艾尔的贪婪玩具收藏家偷走，促使巴斯光年和…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%A9%E5%85%B7%E7%B8%BD%E5%8B%95%E5%93%A12",
    "rating": null
  },
  "玩具总动员3": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%A9%E5%85%B7%E7%B8%BD%E5%8B%95%E5%93%A13",
    "rating": null
  },
  "玩具总动员4": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%A9%E5%85%B7%E7%B8%BD%E5%8B%95%E5%93%A14",
    "rating": null
  },
  "我在雨中等你": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "致命潮汐": {
    "text": "昔日同门反成死敌，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DrMv66EAf",
    "rating": null
  },
  "超时空辉夜姬!": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B6%85%E6%99%82%E7%A9%BA%E8%BC%9D%E8%80%80%E5%A7%AC%EF%BC%81",
    "rating": null
  },
  "角头大桥头": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "杰出公民": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9D%B0%E5%87%BA%E5%85%AC%E6%B0%91",
    "rating": null
  },
  "使命召唤": {
    "text": "特工深陷追杀阴谋，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1BKTX6eEYH",
    "rating": null
  },
  "剃刀杀神": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "营救夜莺": {
    "text": "退役的美国陆军特种部队精英士兵深入战区，以解救被俄罗斯…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%87%9F%E6%95%91%E5%A4%9C%E9%B6%AF",
    "rating": null
  },
  "黑暗侵袭2": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "荒野机器人": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8D%92%E9%87%8E%E6%A9%9F%E5%99%A8%E4%BA%BA",
    "rating": null
  },
  "火山对对碰": {
    "text": "离异夫妻冤家路窄，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1dMTD6sEE9",
    "rating": null
  },
  "超能陆战队": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A7%E8%8B%B1%E9%9B%84%E5%A4%A9%E5%9C%98",
    "rating": null
  },
  "魔女嘉莉": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "少年菀得": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "亡命地中海": {
    "text": "导游卷入凶杀迷局，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1otT76aEV6",
    "rating": null
  },
  "义兄弟": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "孤胆特工": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A7%E5%8F%94_(%E9%9F%93%E5%9C%8B%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "怪兽大学": {
    "text": "麦克和萨利两只怪物的故事，他们在大学生活中如何一开始时…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%80%AA%E7%8D%B8%E5%A4%A7%E5%AD%B8",
    "rating": null
  },
  "时空罪恶": {
    "text": "水槽引发的时空轮回，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1dtT76aErU",
    "rating": null
  },
  "驯龙高手三部曲": {
    "text": "多部连看，适合系列影迷一次集中补课。",
    "kind": "观感",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "河狸变身计划": {
    "text": "蜥蜴汤姆在线演我，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1TNT76EEbz",
    "rating": null
  },
  "抢钱夫妻": {
    "text": "道尽人生悲欢喜乐，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1otT76aEpH",
    "rating": null
  },
  "电锯惊魂10": {
    "text": "患病而绝望的约翰·克莱默前往墨西哥进行一次危险的实验手…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A5%AA%E9%AD%82%E9%8B%B8X",
    "rating": null
  },
  "黑色电话2": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%97%87%E9%BB%91%E9%9B%BB%E8%A9%B12",
    "rating": null
  },
  "鲁滨逊漂流记": {
    "text": "人与动物的荒岛友谊，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1nPKZ67EMn",
    "rating": null
  },
  "圣餐娃娃的诅咒": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "玩具熊的五夜惊魂2": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BD%9B%E8%90%8A%E8%BF%AA%E9%A4%90%E9%A4%A8%E4%B9%8B%E4%BA%94%E5%A4%9C%E9%A9%9A%E9%AD%822_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "万米危机": {
    "text": "释小龙高空硬核打戏，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1sNTi6cEHn",
    "rating": null
  },
  "执法记录": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "魔法总动员": {
    "text": "宠物们的家园保卫战，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1nPKZ67EH8",
    "rating": null
  },
  "射雕英雄传之东成西就": {
    "text": "小二，弄两条香肠来，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1S5T56yEXS",
    "rating": null
  },
  "生命中不能承受之情": {
    "text": "同性恋男子被送到集中营后的经历。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%94%9F%E5%91%BD%E4%B8%AD%E4%B8%8D%E8%83%BD%E6%89%BF%E5%8F%97%E4%B9%8B%E6%83%85",
    "rating": null
  },
  "突出部之役冬季战争": {
    "text": "战争背景下审视选择、尊严与生存。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "无声的抵抗": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "侠盗": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "心灵奇旅": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9D%88%E9%AD%82%E5%A5%87%E9%81%87%E8%A8%98",
    "rating": null
  },
  "波斯坦妮卡迪娜拉": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "虎穴狼窝": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "间谍之妻": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%96%93%E8%AB%9C%E4%B9%8B%E5%A6%BB",
    "rating": null
  },
  "年轻母亲之家": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B9%B4%E8%BD%BB%E6%AF%8D%E4%BA%B2%E4%B9%8B%E5%AE%B6",
    "rating": null
  },
  "头脑特工队头脑特工队2": {
    "text": "多部连看，适合系列影迷一次集中补课。",
    "kind": "观感",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "怪兽电力公司": {
    "text": "怪兽电力公司旗下雇佣的两个怪物展开，一个是头号吓人专家…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%80%AA%E5%85%BD%E7%94%B5%E5%8A%9B%E5%85%AC%E5%8F%B8",
    "rating": null
  },
  "破坏者": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%A0%B4%E5%A3%9E",
    "rating": null
  },
  "异星战境": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%95%B0%E6%98%9F%E6%88%B0%E5%A2%83",
    "rating": null
  },
  "料理鼠王": {
    "text": "一只立志想当大厨的老鼠小米，为实现梦想与在巴黎餐馆担任…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%96%99%E7%90%86%E9%BC%A0%E7%8E%8B",
    "rating": null
  },
  "最后的巫师猎人": {
    "text": "不灭猎人对战黑巫师，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1pL7B6tERt",
    "rating": null
  },
  "恐袭波士顿": {
    "text": "终极反恐一触即发，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hC7b67EZd",
    "rating": null
  },
  "奉法而行": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "蝴蝶楼惊魂": {
    "text": "李梦入住诡异凶宅，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DT7h6SExw",
    "rating": null
  },
  "莫斯科陷落": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8E%AB%E6%96%AF%E7%A7%91%E9%99%B7%E8%90%BD",
    "rating": null
  },
  "上帝的战士": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "飞屋环游记": {
    "text": "年迈的老人卡尔（Carl）和童子军小罗（Russell…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A9%E5%A4%96%E5%A5%87%E8%B9%9F",
    "rating": null
  },
  "破碎之地": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "铁甲战神": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "女巫斗恶龙": {
    "text": "异能少女追查真相，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV17s7P6WEjn",
    "rating": null
  },
  "炸药屋": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%82%B8%E8%97%A5%E5%B1%8B",
    "rating": null
  },
  "疯狂原始人": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%96%AF%E7%8B%82%E5%8E%9F%E5%A7%8B%E4%BA%BA",
    "rating": null
  },
  "弗兰肯斯坦": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "隔空投送": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "玛丽女王": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%91%AA%E9%BA%97%E7%8E%8B%E5%90%8E",
    "rating": null
  },
  "猫猫的奇幻漂流": {
    "text": "一只猫、一只狗、一只水豚、一只环尾狐猴与一只蛇鹫，它们…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%96%B5%E7%9A%84%E5%A5%87%E5%B9%BB%E6%BC%82%E6%B5%81",
    "rating": null
  },
  "迷宫之栞": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "时空奇旅": {
    "text": "来自未来的彩虹之子，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1pPjv6LEK6",
    "rating": null
  },
  "死钻倒影": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "寻梦环游记": {
    "text": "名为迈克尔·里韦拉的11岁男孩意外穿越到亡灵的世界，他…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AF%BB%E6%A2%A6%E7%8E%AF%E6%B8%B8%E8%AE%B0",
    "rating": null
  },
  "机器人总动员": {
    "text": "地球上的清扫型机器人瓦力爱上了机器人伊芙后，跟随她进入…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%93%A6%E5%8A%9B_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "激辩风云": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "喜欢上“欠欠”的你": {
    "text": "你花我拦，你在劫难逃，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Aoja6GEkM",
    "rating": null
  },
  "狂暴拉维": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "信念之城": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "蓝月亮": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%97%8D%E6%9C%88%E4%BA%AE",
    "rating": null
  },
  "迷雾": {
    "text": "诡异大雾笼罩小镇，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1zWj36GEUd",
    "rating": null
  },
  "银魂真人版": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "镖人风起大漠": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%95%96%E4%BA%BA%EF%BC%9A%E9%A3%8E%E8%B5%B7%E5%A4%A7%E6%BC%A0",
    "rating": null
  },
  "贵族大盗": {
    "text": "绅士大盗惊险夺宝，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV115Ju6pEEp",
    "rating": null
  },
  "颤栗汪洋2": {
    "text": "碧海沦为夺命炼狱，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV113Ev64Eoo",
    "rating": null
  },
  "蓝海": {
    "text": "海边小镇的少女心事，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV13mEq6rEs3",
    "rating": null
  },
  "杀人者报告": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "杀手螳螂": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "永生守卫2": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%8D%E6%AD%BB%E8%BB%8D%E5%9C%982",
    "rating": null
  },
  "永生战士": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "地狱为何恶劣": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%9C%B0%E7%8B%B1%E4%B8%BA%E4%BD%95%E6%81%B6%E5%8A%A3",
    "rating": null
  },
  "特工蹦擦擦": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "限时拯救": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "异形夺命舰": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%95%B0%E5%BD%A2%EF%BC%9A%E7%BE%85%E7%A9%86%E8%B7%AF%E6%96%AF",
    "rating": null
  },
  "穿裘皮的维纳斯": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%A9%BF%E8%A3%98%E7%9A%AE%E7%9A%84%E7%BB%B4%E7%BA%B3%E6%96%AF_(%E6%B6%88%E6%AD%A7%E4%B9%89)",
    "rating": null
  },
  "骑士的战争": {
    "text": "战争背景下审视选择、尊严与生存。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "人生暂停键": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "日落之前": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%97%A5%E8%90%BD%E5%B7%B4%E9%BB%8E",
    "rating": null
  },
  "入侵之战": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "疯狂的麦克斯4狂暴之路": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%96%AF%E7%8B%82%E7%9A%84%E9%BA%A6%E5%85%8B%E6%96%AF%EF%BC%9A%E7%8B%82%E6%9A%B4%E4%B9%8B%E8%B7%AF",
    "rating": null
  },
  "奇迹梦之队": {
    "text": "喜欢库里的有福了，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1iwEE6bEi9",
    "rating": null
  },
  "战争猛兽": {
    "text": "战争背景下审视选择、尊严与生存。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "赌神2": {
    "text": "，打破1992年周星驰与梅艳芳所创下《审死官》的记录…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B3%AD%E7%A5%9E2",
    "rating": null
  },
  "荣耀之人汤姆布雷迪": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "瑞典救援暗线": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "铁拳怒潮": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "我的妈耶": {
    "text": "妈妈，很高兴认识你，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ALEd6LEg4",
    "rating": null
  },
  "邪恶之城": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "千亿之吻": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "异能": {
    "text": "异能对决一触即发，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1SkEg6FEMY",
    "rating": null
  },
  "长尾豹马修": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%95%BF%E5%B0%BE%E8%B1%B9%E9%A9%AC%E4%BF%AE",
    "rating": null
  },
  "爆炸新闻": {
    "text": "罗杰·艾尔斯性丑闻，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1dyET6cEjR",
    "rating": null
  },
  "明日边缘": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%98%8E%E6%97%A5%E8%BE%B9%E7%BC%98",
    "rating": null
  },
  "边境杀手2边境战士": {
    "text": "双雄联手绝地反击，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1tiEK6mEap",
    "rating": null
  },
  "怪猴": {
    "text": "温子仁监制，大嘴猴版死神来了，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1pPEK6zEo9",
    "rating": null
  },
  "圣母玛利亚": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "替补悍警": {
    "text": "明尼苏达州的虚构小镇诺莫（Normal）所发生的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9B%BF%E8%A1%A5%E6%82%8D%E8%AD%A6",
    "rating": null
  },
  "小鬼封神": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "兄弟": {
    "text": "亲情与伦理的纠葛，适合想被故事温暖的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1sdEc6bEPG",
    "rating": null
  },
  "银星": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "致命ai": {
    "text": "一家人被智能家居AI逐步控制的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%87%B4%E5%91%BDAI",
    "rating": null
  },
  "敢梦有爱": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "解构生活": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%85%BE%E6%9C%9B%E8%BF%B7%E5%9F%8E",
    "rating": null
  },
  "乱反射": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "杀手卡利": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "天使之眼": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "星际穿越": {
    "text": "一队宇航员通过穿越虫洞为人类寻找新家园的高科技冒险故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%98%9F%E9%99%85%E7%A9%BF%E8%B6%8A",
    "rating": null
  },
  "一夜迷情": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%80%E5%A4%9C%E8%BF%B7%E6%83%85",
    "rating": null
  },
  "火星救援": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "死亡挑战行动": {
    "text": "魔术大师的传奇人生，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1HfV16qEvd",
    "rating": null
  },
  "空战英豪": {
    "text": "飞行小队浴血长空，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1BhVB6kEo3",
    "rating": null
  },
  "抓周": {
    "text": "玩具总动员5 x 上美影，双厨狂喜。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1pfEc64EzP",
    "rating": null
  },
  "单身汉": {
    "text": "24小时限时脱单，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1C8V96bEVE",
    "rating": null
  },
  "灵数23": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "时空穿越者": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "相遇之家": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "指控之后": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "迷失东京": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%BF%B7%E5%A4%B1%E4%B8%9C%E4%BA%AC",
    "rating": null
  },
  "索命舞娘": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "野党": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "幽冥部队": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "游龙戏凤": {
    "text": "贵公子邂逅俏女郎，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1SjV96MErY",
    "rating": null
  },
  "深空失忆": {
    "text": "星际远航遭遇危机，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1biV86TE4G",
    "rating": null
  },
  "喧闹村的孩子们番外篇": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "机器人之梦": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "特工迷阵": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "变异天使": {
    "text": "是怪物还是救世主，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ALVp6zEHu",
    "rating": null
  },
  "熊出没年年有熊": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "大陆酒店": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "哆啦a梦大雄的绘画奇遇记": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "热血青年": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%83%AD%E8%A1%80%E9%9D%92%E5%B9%B4",
    "rating": null
  },
  "阿凡达火与烬": {
    "text": "灰烬族登场战争升级，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DuVK6qEtx",
    "rating": null
  },
  "修复体": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "大濛": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "末日逃生2迁移": {
    "text": "末日废土风公路片，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1UWL16EEAk",
    "rating": null
  },
  "移魂都市": {
    "text": "经典科幻悬疑佳作，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1AeL16rEPZ",
    "rating": null
  },
  "巴黎夏日": {
    "text": "与巴黎奥运相遇的轻盈夏日，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV18ncizBEv4",
    "rating": null
  },
  "英烈的岁月": {
    "text": "第二次世界大战期间，一架驻扎在英格兰的美国波音B-17…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8B%B1%E7%83%88%E7%9A%84%E6%AD%B2%E6%9C%88",
    "rating": null
  },
  "还有明天": {
    "text": "迪莉娅在收到一封神秘信件后，打破传统家庭模式，渴望拥有…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%BF%98%E6%9C%89%E6%98%8E%E5%A4%A9_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "小贼、美女和妙探": {
    "text": "毛贼误闯命案迷局，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1W8L165EqB",
    "rating": null
  },
  "百万英镑": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%99%BE%E4%B8%87%E8%8B%B1%E9%95%91",
    "rating": null
  },
  "父辈的天空": {
    "text": "跨时空对话驼峰英雄，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ZkL16NEWk",
    "rating": null
  },
  "影子写手": {
    "text": "捉刀人卷入政坛秘辛，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1GGL16dEec",
    "rating": null
  },
  "哪啊哪啊神去村": {
    "text": "大学考试落榜，整天无所事事的18岁男孩，偶然看到林业招…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%93%AA%E5%95%8A%E5%93%AA%E5%95%8A~%E7%A5%9E%E5%8E%BB%E6%9D%91",
    "rating": null
  },
  "纽约黑帮": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%BA%BD%E7%BA%A6%E9%BB%91%E5%B8%AE",
    "rating": null
  },
  "消失的我": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "惊蛰无声": {
    "text": "犯罪迷局步步收紧，适合偏爱灰度人性。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%83%8A%E8%9B%B0%E6%97%A0%E5%A3%B0",
    "rating": null
  },
  "告白": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%91%8A%E7%99%BD",
    "rating": null
  },
  "好想大声说我爱你": {
    "text": "80后的隐忍暗恋，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hdorBLEhD",
    "rating": null
  },
  "全民追女王": {
    "text": "政坛逐梦邂逅旧爱，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1sp5Z6CEKX",
    "rating": null
  },
  "血战青龙寨": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "战魂终回": {
    "text": "全程高燃真人CS，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Yf5X6CELv",
    "rating": null
  },
  "雕形拳": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "烈血暹士2": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "伦敦路": {
    "text": "小镇连环命案的真相，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hW5C62EYh",
    "rating": null
  },
  "诈欺游戏": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/LIAR_GAME",
    "rating": null
  },
  "乘船而去": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "温蒂妮": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "永生战士2": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "致奥利维亚": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "吹玻璃的人": {
    "text": "姐妹相依，绝境逆袭，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1TEdgBjEEX",
    "rating": null
  },
  "第四名乘客": {
    "text": "拼车同行邂逅良缘，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1mK5M63E2u",
    "rating": null
  },
  "山寨大黄蜂": {
    "text": "机器人对抗外星异种，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV13UdgBdEWR",
    "rating": null
  },
  "圣安地列斯超强地震": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "文字与图像": {
    "text": "失意者的浪漫邂逅，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1QUdgBREhT",
    "rating": null
  },
  "我,许可": {
    "text": "女性成长与母女情感议题，于2026年4月3日在中国内地上映。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%EF%BC%8C%E8%AE%B8%E5%8F%AF",
    "rating": null
  },
  "哀牢山": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "监管": {
    "text": "超级英雄的退休生活，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1QUdgBREkp",
    "rating": null
  },
  "世界的末日": {
    "text": "科学家的末日警告，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hDdgBsEfN",
    "rating": null
  },
  "長江": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "冰封启示录": {
    "text": "冰封之前，开启自救，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hDdgBsE9W",
    "rating": null
  },
  "干涸的河": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "碰撞地球": {
    "text": "地球面临双重威胁，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1QUdgBREQ7",
    "rating": null
  },
  "长夜将尽": {
    "text": "疯批保姆养老送终，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1NU546xEVr",
    "rating": null
  },
  "奇美拉": {
    "text": "游走于现实与虚妄，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1aNdhB1EVw",
    "rating": null
  },
  "人工智能启示录": {
    "text": "电磁脉冲拯救人类，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DDdgBWEqj",
    "rating": null
  },
  "冰之启示录": {
    "text": "极地漩涡吞噬地球，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DDdgBWEoL",
    "rating": null
  },
  "pt218的叛军": {
    "text": "大西洋上的潜艇对决，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DDdgBWECL",
    "rating": null
  },
  "埃德蒙": {
    "text": "大鼻子情圣诞生记，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1kbR4BSEzh",
    "rating": null
  },
  "绝密档案": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "篷车之旅": {
    "text": "两个少年的疯狂之旅，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV13DR4BvEyE",
    "rating": null
  },
  "三日刺杀": {
    "text": "特工父亲的重要任务，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1aNdhB1Eug",
    "rating": null
  },
  "生息之地": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%94%9F%E6%81%AF%E4%B9%8B%E5%9C%B0",
    "rating": null
  },
  "围困": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "银行家": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "阿拉丁历险记": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "蚂蚁": {
    "text": "谎言背后的父子情深，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1QNRsBtErL",
    "rating": null
  },
  "去唱卡拉ok吧!": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "巨蟒": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "三叠纪小队": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "完美的日子": {
    "text": "由日本演员役所广司饰演主角公厕清洁工，如何在看似一成不…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%E7%9A%84%E5%AE%8C%E7%BE%8E%E6%97%A5%E5%B8%B8",
    "rating": null
  },
  "伪钞重案": {
    "text": "你挣钱也不容易的，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1HbR4BSE1b",
    "rating": null
  },
  "蜗牛之家": {
    "text": "老宅深处的黑暗秘密，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1F4RpBiEL6",
    "rating": null
  },
  "异形征服日": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "重返寂静岭": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%87%8D%E8%BF%94%E6%B2%89%E9%BB%98%E4%B9%8B%E4%B8%98",
    "rating": null
  },
  "东北奇妙故事": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "东北奇妙故事之摇篮曲": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "黑水巷": {
    "text": "英国心理惊悚电影，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1BLRqBuEJs",
    "rating": null
  },
  "灰姑娘之舞动奇迹": {
    "text": "误会难阻真爱缘分，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ns9DB2EqJ",
    "rating": null
  },
  "马塞尔帕尼奥尔的华丽人生": {
    "text": "著名动画导演「希尔万·默」的新作。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV17vR1BbETX",
    "rating": null
  },
  "哪吒闹海": {
    "text": "哪吒打败了为害人间的四海龙王，造福世人的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%93%AA%E5%90%92%E9%97%B9%E6%B5%B7",
    "rating": null
  },
  "你是不会当树吗": {
    "text": "于马尔堡大学的古老植物园，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AF%82%E9%9D%9C%E7%9A%84%E6%9C%8B%E5%8F%8B",
    "rating": null
  },
  "完美风暴": {
    "text": "船员直面海上绝境，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1GW9QBTEmE",
    "rating": null
  },
  "狂暴巨兽": {
    "text": "强森大战变异巨兽，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1mn9CBKEjg",
    "rating": null
  },
  "职场心计文学梦": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "机械心": {
    "text": "19世纪的发条情书，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1B6orBxEUH",
    "rating": null
  },
  "剑鱼行动": {
    "text": "顶尖黑客再度出山，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1E6orBxELC",
    "rating": null
  },
  "法式火锅": {
    "text": "厨师和一名美食家之间的浪漫关系，其中美食家的原型是瑞士…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B3%95%E5%BC%8F%E7%81%AB%E9%94%85",
    "rating": null
  },
  "晒后假日": {
    "text": "11岁的苏格兰少女苏菲与父亲去土耳其过暑假，为他庆祝3…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%99%92%E5%90%8E%E5%81%87%E6%97%A5",
    "rating": null
  },
  "星河入梦": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "欲望都市": {
    "text": "居住于纽约市的四位女性所发生的故事，被认为是情景喜剧…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%85%BE%E6%9C%9B%E5%9F%8E%E5%B8%82",
    "rating": null
  },
  "动物王国": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8B%95%E7%89%A9%E7%8E%8B%E5%9C%8B",
    "rating": null
  },
  "海街日记": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B5%B7%E8%A1%97diary",
    "rating": null
  },
  "超时空接触": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B6%85%E6%99%82%E7%A9%BA%E6%8E%A5%E8%A7%B8",
    "rating": null
  },
  "飞驰人生3": {
    "text": "国王和王后回来了，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1fX96B2ETT",
    "rating": null
  },
  "全金属外壳": {
    "text": "美国海军陆战队与越战的战争片，导演为斯坦利·库布里克…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%87%91%E7%94%B2%E9%83%A8%E9%9A%8A",
    "rating": null
  },
  "神偷联盟": {
    "text": "兄弟上演爆笑抢劫，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1AdoYBVEPL",
    "rating": null
  },
  "他年她日": {
    "text": "许光汉再演深情虐恋，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV18LorBkEYd",
    "rating": null
  },
  "皇牌空战": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "极地大冒险3": {
    "text": "拯救圣诞计划启动，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV153oaBsEVe",
    "rating": null
  },
  "姐弟": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "狂暴黑鲨": {
    "text": "黑鲨攻击钻井平台，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1P9oYByEpb",
    "rating": null
  },
  "关于约会的一切": {
    "text": "恋爱版头脑特工队，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV193oaBWEZU",
    "rating": null
  },
  "宇宙护卫队百变流星": {
    "text": "孩子喜欢，胜过一切，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1oio5B5Eeq",
    "rating": null
  },
  "八月迷情": {
    "text": "因音乐诞生的奇迹，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12Yd8BqEo3",
    "rating": null
  },
  "迫在眉梢": {
    "text": "为生命而战的对峙，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1aNdhB1EMt",
    "rating": null
  },
  "机动杀人": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%BA%E5%8A%A8%E6%9D%80%E4%BA%BA",
    "rating": null
  },
  "间接伤害": {
    "text": "消防员的复仇之路，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1aNdhB1Ene",
    "rating": null
  },
  "熊猫计划之部落奇遇记": {
    "text": "成龙开启部落奇遇，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1zWdSBLEZr",
    "rating": null
  },
  "他其实没那么喜欢你": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BB%96%E5%85%B6%E5%AF%A6%E6%B2%92%E9%82%A3%E9%BA%BC%E5%96%9C%E6%AD%A1%E5%A6%B3",
    "rating": null
  },
  "魔法坏女巫2": {
    "text": "主创ID 朱浩伟：震撼音乐与酷炫魔法的双重体验。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1vcoNBjELG",
    "rating": null
  },
  "修女艾达": {
    "text": "信仰与身世的迷途，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1aNdhB1ELp",
    "rating": null
  },
  "巴黎谍影": {
    "text": "临时搭档绝地反击，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ThQvB6EFs",
    "rating": null
  },
  "破绽": {
    "text": "一场精心策划的脱罪，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1HNXeBaEDH",
    "rating": null
  },
  "英雄三元里": {
    "text": "严屹宽带队保家卫国，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1WndhBvESH",
    "rating": null
  },
  "漫漫寻子路": {
    "text": "三百公里的无言父爱，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ztQ4BzEC5",
    "rating": null
  },
  "银色溜冰鞋": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "月光里的男孩": {
    "text": "藏地电影的童年记忆，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV13PNFzEES3",
    "rating": null
  },
  "海绵宝宝深海大冒险": {
    "text": "谁是海绵宝宝最好的朋友呀，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1dGQvBQEgk",
    "rating": null
  },
  "神圣之路": {
    "text": "行车不规范，亲人两行泪，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1G6QsB9EDB",
    "rating": null
  },
  "寻龙诀觅踪": {
    "text": "全新摸金三人组回归，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1W2QEBsERZ",
    "rating": null
  },
  "96分钟列车爆炸案": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "了不起的狐狸爸爸": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BA%86%E4%B8%8D%E8%B5%B7%E7%9A%84%E7%8B%90%E7%8B%B8%E7%88%B8%E7%88%B8",
    "rating": null
  },
  "猎头游戏": {
    "text": "危机四伏的双面人生，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1a6QsBXEYJ",
    "rating": null
  },
  "暗流低语2026年圣丹斯电影节恐怖片": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "百慕大异兽": {
    "text": "海怪苏醒威胁世界，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Q6QsBXERR",
    "rating": null
  },
  "超かぐや姫!": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B6%85%E6%99%82%E7%A9%BA%E8%BC%9D%E8%80%80%E5%A7%AC%EF%BC%81",
    "rating": null
  },
  "恶老板": {
    "text": "组团暗杀老板，速来，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1JLDvBoEtk",
    "rating": null
  },
  "分手派对": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "情人节": {
    "text": "众星云集的浪漫节日，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1M2DtBpEvz",
    "rating": null
  },
  "该死的歌德": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "杰克马": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "山河故人": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B1%B1%E6%B2%B3%E6%95%85%E4%BA%BA",
    "rating": null
  },
  "稻草人": {
    "text": "台湾人的遭遇，是“台湾近代三部曲”之第一部曲（另两部为…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%A8%BB%E8%8D%89%E4%BA%BA_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "里昂黑帮": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "不死身的血族": {
    "text": "世界著名大盗鲁邦三世为夺取地图上的神秘岛屿中沉睡的巨额…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV169DyBQEtW",
    "rating": null
  },
  "父影之下": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "怪化猫唐伞": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "黄土地": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%BB%84%E5%9C%9F%E5%9C%B0_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "撅嘴鱼的旅程": {
    "text": "丧系社恐鱼先生×元气话痨小海龙的组合，从性格到人设的极…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV11zDkBWEzD",
    "rating": null
  },
  "蜗牛回忆录": {
    "text": "的导演15年后的作品，影片还获得第97届奥斯卡金像奖最…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV19yLaziESy",
    "rating": null
  },
  "梅根2.0": {
    "text": "AI芭比变身复仇天使，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1MzDvB3EDz",
    "rating": null
  },
  "辛普森美国制造": {
    "text": "第一集：一场世纪审判，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1zvDpBsEVP",
    "rating": null
  },
  "追恶": {
    "text": "释小龙入拐卖迷局步步惊魂，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1FnDjBrEi3",
    "rating": null
  },
  "比邻星": {
    "text": "距离难挡母女情深，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1dwDeB2EVd",
    "rating": null
  },
  "不可饶恕": {
    "text": "退隐杀手重出江湖，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ANDYBdEcR",
    "rating": null
  },
  "半生緣": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8D%8A%E7%94%9F%E7%B7%A3",
    "rating": null
  },
  "逗鸟外传萌宝满天飞": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%80%81%E5%AD%90%E9%B3%A5_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "双宝斗恶魔": {
    "text": "一场误会引发血案，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ZGDhBGE7T",
    "rating": null
  },
  "新狂蟒之灾": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "弗兰肯斯坦2026奥斯卡提": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "婚礼之后": {
    "text": "麦叔奔赴异国之约，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1wNXeBYEyV",
    "rating": null
  },
  "小情人": {
    "text": "童年玩伴渐行渐远，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ZxDNBqEMW",
    "rating": null
  },
  "隐市英雄": {
    "text": "看乱世蝼蚁挣扎求生卫家国，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1vJDYB5Etv",
    "rating": null
  },
  "冷光中": {
    "text": "艾娃的冷光救赎之路，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ET9LBGEmR",
    "rating": null
  },
  "食神": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%A3%9F%E7%A5%9E",
    "rating": null
  },
  "黑洞频率": {
    "text": "连通过去的无线电，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1HNXeBaEKG",
    "rating": null
  },
  "天堂电影院": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%96%B0%E5%A4%A9%E5%A0%82%E6%A8%82%E5%9C%92",
    "rating": null
  },
  "高山下的花环": {
    "text": "解放军边防连队在中越战争的战前、战中和战后的经历。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%AB%98%E5%B1%B1%E4%B8%8B%E7%9A%84%E8%8A%B1%E7%8E%AF",
    "rating": null
  },
  "黑社会": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "漫长的告别": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "无言的山丘": {
    "text": "矿工阿屘（黄品源饰）爱上了雏妓富美子（陈仙梅饰），谱写…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%84%A1%E8%A8%80%E7%9A%84%E5%B1%B1%E4%B8%98",
    "rating": null
  },
  "喜剧之王": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "疯狂动物城2": {
    "text": "朱迪·霍普斯（Judy Hopps）与尼克·王尔德（N…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8B%95%E7%89%A9%E6%96%B9%E5%9F%8E%E5%B8%822",
    "rating": null
  },
  "花落花开": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8A%B1%E8%90%BD%E8%8A%B1%E9%96%8B",
    "rating": null
  },
  "江边旅馆": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "两个人交换唾液.第98届奥斯卡提名": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "爆弹.2025,日本电影学院奖": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "旅途中的日子洛迦诺国际电影节金豹奖最佳影片": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "搜查瑠公圳,台湾第一分尸案": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "异形大战银河猎人": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "永恒记忆": {
    "text": "光影定格永恒记忆，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1kNXeBaEwf",
    "rating": null
  },
  "致允熙": {
    "text": "在冬季的某天，女儿偶然看到一封寄给母亲的信，因而一起踏…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%87%B4%E5%85%81%E7%86%99",
    "rating": null
  },
  "不明身份": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8B%99%E6%93%8A%E9%99%8C%E7%94%9F%E4%BA%BA",
    "rating": null
  },
  "旅途中的日子": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "盟约": {
    "text": "美军撤退背后的生死救援，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ZRQzBzEst",
    "rating": null
  },
  "春光乍泄": {
    "text": "由张国荣与梁朝伟所饰演的一对男同性恋伴侣的爱情故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%98%A5%E5%85%89%E4%B9%8D%E6%B4%A9",
    "rating": null
  },
  "童年往事": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%AB%A5%E5%B9%B4%E5%BE%80%E4%BA%8B",
    "rating": null
  },
  "诸神之怒": {
    "text": "前作事件的10年后，众神无法继续监禁提坦，因此柏修斯受…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%AF%B8%E7%A5%9E%E4%B9%8B%E6%80%92",
    "rating": null
  },
  "海上花": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B5%B7%E4%B8%8A%E8%8A%B1",
    "rating": null
  },
  "迷失之城": {
    "text": "丧夫隐居的浪漫小说家和作品的封面模特儿在一次图书巡回活…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%B1%E8%90%BD%E8%AC%8E%E5%9F%8E",
    "rating": null
  },
  "为你遗憾": {
    "text": "伤痕之后重拾爱的定义，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV19JQqBRE5m",
    "rating": null
  },
  "麻將": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%BA%BB%E5%B0%87_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "特斯拉": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "惊天魔盗团3": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%87%BA%E7%A5%9E%E5%85%A5%E5%8C%963",
    "rating": null
  },
  "老爷车": {
    "text": "固执老兵守护社区安宁，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12QQmBCERj",
    "rating": null
  },
  "那山那人那狗": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%82%A3%E5%B1%B1%E3%80%81%E9%82%A3%E4%BA%BA%E3%80%81%E9%82%A3%E7%8B%97",
    "rating": null
  },
  "蒸发密令": {
    "text": "关键证人的背后黑幕，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12QQmBCE2N",
    "rating": null
  },
  "火山挚恋": {
    "text": "火山学家莫里斯·克拉夫特和卡蒂亚·克拉夫特的生平经历。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%81%AB%E5%B1%B1%E6%8C%9A%E6%81%8B",
    "rating": null
  },
  "我当你兄弟": {
    "text": "两名帮派分子与他们共同爱上的女人，设法在危险的一夜中生…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%E7%95%B6%E4%BD%A0%E5%85%84%E5%BC%9F",
    "rating": null
  },
  "娱乐游戏": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "不惧风暴": {
    "text": "犯罪迷局步步收紧，适合偏爱灰度人性。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/G%E9%A2%A8%E6%9A%B4",
    "rating": null
  },
  "凯尔经的秘密": {
    "text": "，独树一帜的国宝动画，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1pWJ3zNEEG",
    "rating": null
  },
  "三个小神探与牧羊犬": {
    "text": "揭开喀尔巴阡的悬疑谜案，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1pjwFzbEzP",
    "rating": null
  },
  "糊涂侦探": {
    "text": "特工搭档上演搞笑行动，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1tCQRBAEzm",
    "rating": null
  },
  "亡命天涯": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BA%A1%E5%91%BD%E5%A4%A9%E6%B6%AF",
    "rating": null
  },
  "多米尼克凤凰崛起": {
    "text": "顶级杀神以暴制暴，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1EXAnzEEw6",
    "rating": null
  },
  "同级生": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%90%8C%E7%B4%9A%E7%94%9F_(%E6%BC%AB%E7%95%AB)",
    "rating": null
  },
  "团战之夜": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "攻壳机动队2无罪": {
    "text": "波云诡谲，缤纷绚烂，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1n2QZBZETv",
    "rating": null
  },
  "年轻的妻子": {
    "text": "婚前24小时的“逃跑计划，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1fXAnzEEEa",
    "rating": null
  },
  "忍者神龟": {
    "text": "四龟合体战黑暗势力，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV149AJzfEz4",
    "rating": null
  },
  "眼镜蛇": {
    "text": "从流放者到自立为王，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1BUAEzVErn",
    "rating": null
  },
  "s.a.c.solidstatesociety": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "表情奇幻冒险": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%A1%A8%E6%83%85%E7%AC%A6%E8%99%9F%E9%9B%BB%E5%BD%B1",
    "rating": null
  },
  "老大靠边闪": {
    "text": "老大看病笑料拉满，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1X5w9z8Ef4",
    "rating": null
  },
  "决战以拉谷": {
    "text": "在伤痛之中寻找答案，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1CQcZzoEm1",
    "rating": null
  },
  "灭绝": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%BB%85%E7%B5%95_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "扫恶": {
    "text": "包贝尔×潘斌龙 扫黑除恶破悬案。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Gcw1zTEae",
    "rating": null
  },
  "猎杀游戏": {
    "text": "硬汉格伦·鲍威尔亡命天涯，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ANwqzaEg8",
    "rating": null
  },
  "杀手悲歌": {
    "text": "流浪吉他手卷入追杀，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1yGFMzjEzb",
    "rating": null
  },
  "逃离地球": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "保姆日记": {
    "text": "保姆闯纽约上流圈，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1A9cZzxEDp",
    "rating": null
  },
  "飞行家": {
    "text": "东北“犟种”造飞机共赴飞天梦，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1rgwjzqEsQ",
    "rating": null
  },
  "风云传之双剑合璧": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "强制休假": {
    "text": "笑泪齐飞的南法夏日同居，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV14gwFzYEjK",
    "rating": null
  },
  "汽车旅馆疯劫案": {
    "text": "盲眼歹徒挟持母女，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1rCF3zXEkm",
    "rating": null
  },
  "掩护": {
    "text": "斯科特·阿金斯最新复仇电影，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1wocZzWE6g",
    "rating": null
  },
  "盗非盗": {
    "text": "古墓夺宝九死一生，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1icPXzTEyJ",
    "rating": null
  },
  "法兰西之子": {
    "text": "探亲之旅被卷入危机，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DeFPz1En7",
    "rating": null
  },
  "四季之后": {
    "text": "冬遇春恋夏吻秋别的纯爱神作，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1A9cZzxEou",
    "rating": null
  },
  "搏击俱乐部": {
    "text": "在一名因失眠症纠缠的大公司职员遇上了一个地痞商人泰勒…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%AC%A5%E9%99%A3%E4%BF%B1%E6%A8%82%E9%83%A8",
    "rating": null
  },
  "鸡同鸭讲": {
    "text": "中式烧鸭和西式炸鸡快餐的商战。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9B%9E%E5%90%8C%E9%B4%A8%E8%AC%9B",
    "rating": null
  },
  "神算": {
    "text": "假神棍意外获超能力，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1icPXzTE9L",
    "rating": null
  },
  "爱上平行时空的你": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "伯纳德行动": {
    "text": "集中营里的伪钞风暴，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1icPXzTEiA",
    "rating": null
  },
  "分手信": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%80%E5%BE%8C%E4%B8%80%E5%B0%81%E6%83%85%E6%9B%B8",
    "rating": null
  },
  "二重生命": {
    "text": "被尘封的身世真相，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1EvPDzKEDp",
    "rating": null
  },
  "尚未到头": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "萨米大冒险2": {
    "text": "奇想与冒险并行，适合轻松进入异世界。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "布里斯比熊": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B3%B0%E8%BF%AA%E7%86%8A_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "独臂拳王大破血滴子": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "艋舺": {
    "text": "1980年代台北市“艋舺”地区帮派分子与惨绿少年们的爱恨情仇。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%89%8B%E8%88%BA_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "雏菊": {
    "text": "艺术画家、一个国际刑警和一个职业杀手之间发生的事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9B%9B%E8%8F%8A_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "夹心蛋糕": {
    "text": "毒贩深陷双重危机，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1xFPKzHEAr",
    "rating": null
  },
  "不准掉头": {
    "text": "霉运缠身，越陷越深，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV137PFz1EJj",
    "rating": null
  },
  "惩罚者2战争特区": {
    "text": "骷髅战衣以暴制暴，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1zZAozDEAk",
    "rating": null
  },
  "钢木兰": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "烈火雄心": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B5%B4%E7%81%AB%E8%B5%A4%E5%AD%90%E6%83%85",
    "rating": null
  },
  "末路狂花": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%AB%E8%B7%AF%E7%8B%82%E8%8A%B1",
    "rating": null
  },
  "致命急件": {
    "text": "90分钟限时狂飙，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1BZAozDEET",
    "rating": null
  },
  "大奥": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "进化危机": {
    "text": "外星物种失控蔓延，适合爱科幻与想象的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1fZAozDEcQ",
    "rating": null
  },
  "偷心": {
    "text": "俊男靓女的情爱纠缠，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1BZAozDEx1",
    "rating": null
  },
  "网络惊魂": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%B6%B2%E8%B7%AF%E4%B8%8A%E8%BA%AB",
    "rating": null
  },
  "网络惊魂2.0": {
    "text": "计算机系统分析师，当她在土耳其找到一份新工作时，发现自…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%B6%B2%E8%B7%AF%E9%A9%9A%E9%AD%82",
    "rating": null
  },
  "在溪边": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "遇见世界": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "走火交易": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%A9%E5%91%BD%E9%8E%97%E7%81%AB",
    "rating": null
  },
  "爱的证明": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "金钱怪兽": {
    "text": "金融黑幕浮出水面，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV18EfdB9ESm",
    "rating": null
  },
  "眨眼之间*": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "我的朋友安德烈": {
    "text": "董子健首部导演作品 解锁友情羁绊。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1nnPGzwEua",
    "rating": null
  },
  "局外人": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B1%80%E5%A4%96%E4%BA%BA",
    "rating": null
  },
  "凛冬边缘": {
    "text": "暴风雪中的荷兰弟，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV18ncizBExo",
    "rating": null
  },
  "性梦爱三部曲": {
    "text": "多部连看，适合系列影迷一次集中补课。",
    "kind": "观感",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "震荡效应": {
    "text": "脑神经学医生班内特·奥玛鲁最首发现到运动员容易罹患一种…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9C%87%E7%9B%AA%E6%95%88%E6%87%89",
    "rating": null
  },
  "百货战警2": {
    "text": "商场保安智斗黑帮，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV18ncizBEEk",
    "rating": null
  },
  "书店": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "白头神探智斗灭世狂人": {
    "text": "连姆·尼森携无厘头经典回归，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1gncizzEnB",
    "rating": null
  },
  "不过是上班": {
    "text": "牛马血泪控诉上班N宗罪，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1SJcizuE1R",
    "rating": null
  },
  "发条橙": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%99%BC%E6%A2%9D%E6%A9%98%E5%AD%90_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "救赎之队2008美国男篮奥运梦": {
    "text": "美国国家男子篮球队在2004年雅典奥运会折戟后重振、最…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%95%91%E8%B5%8E%E4%B9%8B%E9%98%9F%EF%BC%9A2008%E7%BE%8E%E5%9B%BD%E7%94%B7%E7%AF%AE%E5%A5%A5%E8%BF%90%E6%A2%A6",
    "rating": null
  },
  "蜡笔小新灼热的春日": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "魔术时刻": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%AD%94%E8%A1%93%E5%85%89",
    "rating": null
  },
  "匿杀": {
    "text": "柯汶利“第三杀”惊悚新作来袭，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1RjArzYEPe",
    "rating": null
  },
  "天空的另一面": {
    "text": "飞跃亚马逊，77岁奶奶的大冒险。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1SBcvzTEQQ",
    "rating": null
  },
  "我母亲的婚礼": {
    "text": "不完美家庭的温情和解，适合偏爱细腻情感的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1RscYzMEn2",
    "rating": null
  },
  "豺狼陷阱": {
    "text": "为捕豺狼，化身豺狼，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1iqFGz1EwV",
    "rating": null
  },
  "巨鳄战狂蟒": {
    "text": "巨兽出逃，危机降临，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1dqFGz1EmR",
    "rating": null
  },
  "链锯人剧场版蕾塞篇": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "青春变形记": {
    "text": "女孩李美莲（美美）正体验着成长的烦恼，但她比别人更特别…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1aPAkzhE7v",
    "rating": null
  },
  "纵横四海": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%B8%B1%E6%A9%AB%E5%9B%9B%E6%B5%B7",
    "rating": null
  },
  "路边野餐": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B7%AF%E9%82%8A%E9%87%8E%E9%A4%90",
    "rating": null
  },
  "硬汉团": {
    "text": "铁血保镖组建团队，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1XDFNzXE8M",
    "rating": null
  },
  "灵异空间": {
    "text": "濒死实验招来阴魂，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Bkcsz9EzH",
    "rating": null
  },
  "戏梦人生": {
    "text": "台湾国宝级布袋戏大师李天禄的早年生涯，从1909年到1…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%B2%E5%A4%A2%E4%BA%BA%E7%94%9F",
    "rating": null
  },
  "幸存的女孩": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "罗曼先生,你好": {
    "text": "律师踏入命运漩涡，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1zkcsz9E3M",
    "rating": null
  },
  "跳大神": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "住货车的女士": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "双狙人": {
    "text": "从敌对到生死与共，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1XXFNzHEPf",
    "rating": null
  },
  "希望与荣耀": {
    "text": "罗南一家的遭遇，以及通过其子比利（塞巴斯蒂安·赖斯-爱…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B8%8C%E6%9C%9B%E8%88%87%E6%A6%AE%E8%80%80",
    "rating": null
  },
  "成长边缘": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%90%E9%95%BF%E8%BE%B9%E7%BC%98",
    "rating": null
  },
  "定制伴郎": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "东京出租车": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E8%A8%88%E7%A8%8B%E8%BB%8A",
    "rating": null
  },
  "寻秦记": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B0%8B%E7%A7%A6%E8%A8%98",
    "rating": null
  },
  "与春同行": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "春天情书": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "刺猬索尼克2": {
    "text": "索尼克组队勇闯险境，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1QXFNzHEr1",
    "rating": null
  },
  "折射": {
    "text": "在冰岛遇见孤独与温暖，适合想被故事温暖的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1kXZ5BxEpq",
    "rating": null
  },
  "追捕野蛮人": {
    "text": "顽劣少年收获温暖，适合想被故事温暖的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1nncxzZE5S",
    "rating": null
  },
  "每当变幻时": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%AF%8F%E7%95%B6%E8%AE%8A%E5%B9%BB%E6%99%82",
    "rating": null
  },
  "像男人一样思考": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "像男人一样思考2": {
    "text": "赴约之旅意外不断，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1emFNzdEdt",
    "rating": null
  },
  "背靠背,脸对脸": {
    "text": "文化馆馆长王双立的官场沉浮和家庭生活，与1992年的《站直啰。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%83%8C%E9%9D%A0%E8%83%8C%EF%BC%8C%E8%84%B8%E5%AF%B9%E8%84%B8",
    "rating": null
  },
  "除夕的故事": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "落叶归根": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%90%BD%E5%8F%B6%E5%BD%92%E6%A0%B9",
    "rating": null
  },
  "阿基拉": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BA%9A%E5%9F%BA%E6%8B%89",
    "rating": null
  },
  "鬼子来了": {
    "text": "一种独特的视角来反映抗日战争期间，河北一名小村农民和日…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%AC%BC%E5%AD%90%E6%9D%A5%E4%BA%86",
    "rating": null
  },
  "爱情来了": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%84%9B%E6%83%85%E4%BE%86%E4%BA%86_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "麦兜当当伴我心": {
    "text": "不开心睡一觉，就让它过去吧，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ywZHBCEpD",
    "rating": null
  },
  "千年女优": {
    "text": "具传奇色彩的女演员藤原千代子曲折的一生，除了保留虚幻和…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8D%83%E5%B9%B4%E5%A5%B3%E5%84%AA",
    "rating": null
  },
  "女孩": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "情感价值": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%83%85%E6%84%9F%E4%BB%B7%E5%80%BC",
    "rating": null
  },
  "cat": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "光,光,光": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "灰猎犬号": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "飞尸": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "利兹与青鸟": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%90%B9%E9%9F%BF%E5%90%A7%EF%BC%81%E4%B8%8A%E4%BD%8E%E9%9F%B3%E8%99%9F",
    "rating": null
  },
  "鲁邦三世thefirst": {
    "text": "大盗鲁邦三世与热爱考古学的少女蕾蒂西亚一起寻找宝藏的故事。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1yu6qBVEvg",
    "rating": null
  },
  "太阳之下": {
    "text": "朝鲜平壤市一个家庭一年的生活，这家人的女儿准备在光明星…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%AA%E9%98%B3%E4%B9%8B%E4%B8%8B",
    "rating": null
  },
  "冰河时代4": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "山中的汤姆先生": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "玛丽和麦克斯": {
    "text": "澳大利亚女孩玛丽与他的美国笔友马克思之间发生的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8E%9B%E4%B8%BD%E5%92%8C%E9%A9%AC%E5%85%8B%E6%80%9D",
    "rating": null
  },
  "变身特工": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "世界": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%96%E7%95%8C_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "任逍遥": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BB%BB%E9%80%8D%E9%81%A5",
    "rating": null
  },
  "风林火山": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "你看起来很好吃": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "孝子贤孙伺候着": {
    "text": "陈母害怕死后被儿子火化，并且其同族有人就是做丧葬产业的…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AD%9D%E5%AD%90%E8%B4%A4%E5%AD%99%E4%BC%BA%E5%80%99%E7%9D%80",
    "rating": null
  },
  "征婚启事": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%BE%B5%E5%A9%9A%E5%95%9F%E4%BA%8B",
    "rating": null
  },
  "美丽新世界": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%BE%8E%E9%BA%97%E6%96%B0%E4%B8%96%E7%95%8C_(%E6%B6%88%E6%AD%A7%E7%BE%A9)",
    "rating": null
  },
  "别拿自己不当干部": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "机动部队杜琪峰": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "阳光灿烂的日子": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%98%B3%E5%85%89%E7%81%BF%E7%83%82%E7%9A%84%E6%97%A5%E5%AD%90",
    "rating": null
  },
  "哭泣的草原": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%82%B2%E5%82%B7%E8%8D%89%E5%8E%9F",
    "rating": null
  },
  "杀戮都市": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%AE%BA%E6%88%AE%E9%83%BD%E5%B8%82",
    "rating": null
  },
  "镜子": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%95%9C%E5%AD%90_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "鲸鱼马戏团": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "群尸玩过界": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "死神的精度": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "隐入尘烟": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "从海底出击": {
    "text": "为平凡人，怀抱着为同袍与国家尽责的信念。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%BE%9E%E6%B5%B7%E5%BA%95%E5%87%BA%E6%93%8A",
    "rating": null
  },
  "继续活下去的5个故事": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "勇敢白鲸卡塔克": {
    "text": "当他的同伴们都变白了的时候，Katak仍然很小，而且是灰色的。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1NjijBVEVj",
    "rating": null
  },
  "悸动": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "大象": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A7%E8%B1%A1_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "放牛班的春天": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%94%BE%E7%89%9B%E7%8F%AD%E7%9A%84%E6%98%A5%E5%A4%A9",
    "rating": null
  },
  "重庆森林": {
    "text": "人们在稠密的现代化大都市香港生活中的孤独内心世界。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%87%8D%E5%BA%86%E6%A3%AE%E6%9E%97",
    "rating": null
  },
  "一一": {
    "text": "情感真挚催泪，适合想看温情故事。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%80%E4%B8%80",
    "rating": null
  },
  "流浪狗复仇联盟": {
    "text": "被遗弃的小狗雷吉和其他流浪狗联手报复前主人的故事。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1YFiNBsE71",
    "rating": null
  },
  "死亡诗社": {
    "text": "一间传统学校的老师用反传统的方法来教学生们诗歌、文学…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%AD%BB%E4%BA%A1%E8%AF%97%E7%A4%BE",
    "rating": null
  },
  "穿靴子的猫": {
    "text": "一只拟人化的猫，使用诡计和欺骗来获得权力和财富，并诱使…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%A9%BF%E9%9D%B4%E5%AD%90%E7%9A%84%E7%8C%AB",
    "rating": null
  },
  "疯狂海盗团": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "神秘魔法部secretmagiccontrolagency": {
    "text": "她制作爱情饼干来强娶国王，再靠榨干他来让自己魔力增大。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1r6v8BgEQY",
    "rating": null
  },
  "无人知晓": {
    "text": "关于四个小孩（明、京子、茂、雪）的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%84%A1%E4%BA%BA%E7%9F%A5%E6%9B%89%E7%9A%84%E5%A4%8F%E6%97%A5%E6%B8%85%E6%99%A8",
    "rating": null
  },
  "坏孩子的天空": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%9D%8F%E5%AD%A9%E5%AD%90%E7%9A%84%E5%A4%A9%E7%A9%BA",
    "rating": null
  },
  "那年夏天,宁静的海": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%82%A3%E5%B9%B4%E5%A4%8F%E5%A4%A9%EF%BC%8C%E5%AE%81%E9%9D%99%E7%9A%84%E6%B5%B7",
    "rating": null
  },
  "街角的商店": {
    "text": "布达佩斯皮毛店的两名店员透过匿名通信不自觉爱上对方的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%A1%97%E8%A7%92%E7%9A%84%E5%95%86%E5%BA%97",
    "rating": null
  },
  "小森林": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "魔法阿媽": {
    "text": "非常台灣本土的一部電影，貼近當時人們生活的劇情，將民俗…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1bqBFBrExu",
    "rating": null
  },
  "不能没有你": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%8D%E8%83%BD%E6%B2%A1%E6%9C%89%E4%BD%A0",
    "rating": null
  },
  "小屁孩日记虎爸的最后通碟": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "冈仁波齐": {
    "text": "十一个藏人在去拉萨朝圣路上所发生的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%86%88%E4%BB%81%E6%B3%A2%E9%BD%90",
    "rating": null
  },
  "恶童": {
    "text": "这座城市中生活的街头小鬼们是“猫”一般的存在，面对如同…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1WZmrBrE3k",
    "rating": null
  },
  "幸福路上": {
    "text": "2018年金马奖最佳动画长片。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV17GmYBgEoD",
    "rating": null
  },
  "艾莉与精怪小队": {
    "text": "艾莉所渴望的不过是一个能给予她爱的家庭，寻找这样一个家…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1NhmKBVENs",
    "rating": null
  },
  "名侦探柯南绀青之拳": {
    "text": "19世纪末与海盗船一同沉入海底、世界上最大的蓝宝石“绀…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1fj2QBxEt6",
    "rating": null
  },
  "漫漫北寻路": {
    "text": "19世纪末，一位俄罗斯姑娘为了追寻作为极地科学和探险家…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Th2oBHENT",
    "rating": null
  },
  "美国精神病人": {
    "text": "年轻有为的华尔街雅痞帕特里克·贝特曼，私底下原来是连环…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%BE%8E%E8%89%B2%E6%AE%BA%E4%BA%BA%E7%8B%82",
    "rating": null
  },
  "印媒播放普京和莫迪的动画两人骑车经过油田,对特朗普进行嘲讽......": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "海力布": {
    "text": "有一天海力布救了山神的女儿，山神为了感谢他送给海力布一…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Uf2EBmEAV",
    "rating": null
  },
  "旅行": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "费城故事": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B4%B9%E5%9F%8E%E6%95%85%E4%BA%8B",
    "rating": null
  },
  "猫和老鼠绿野仙踪": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "阿莱蒂公主": {
    "text": "只会等待的公主已经过时了，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1i8SkBiEAC",
    "rating": null
  },
  "海兽猎人": {
    "text": "在一个海怪肆虐的年代，那些成功铲除海怪的猎人都会受到英…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1itS6BFEGb",
    "rating": null
  },
  "伊菲吉妮娅": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "坠落的审判2023": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "格仔忍者": {
    "text": "被附身的忍者娃娃和一个十几岁的男孩，一起为一个贫穷的被…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1HhSNB3EoK",
    "rating": null
  },
  "光年正传": {
    "text": "系列的衍生动画电影，还记得那句经典台词吗：“飞向宇宙，浩瀚无垠。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1eKSNBtEf1",
    "rating": null
  },
  "变身吉妹": {
    "text": "发生在少女之间明争暗斗、波涛汹涌的高中校园，主人公 露…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV15zScBJEGd",
    "rating": null
  },
  "吹鼓手": {
    "text": "春暖花开，万物复苏，大自然一片生机勃勃。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1TPUoBoET2",
    "rating": null
  },
  "怒海争锋": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%80%92%E6%B5%B7%E7%88%AD%E9%8B%92%EF%BC%9A%E6%A5%B5%E5%9C%B0%E5%BE%81%E4%BC%90",
    "rating": null
  },
  "小叮当与海盗仙子": {
    "text": "Zarina仙尘保管仙子因为好奇心而发明了奇妙而又强大…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DkUfBBEfx",
    "rating": null
  },
  "恐怖分子杨德昌": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "山河故人贾樟柯": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "若虫森林之歌": {
    "text": "其作为森林守护者与人类音乐家卢卡什相恋后，在爱情使命与…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1PCSVBNE7J",
    "rating": null
  },
  "特写": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%89%B9%E5%86%99",
    "rating": null
  },
  "天国王朝": {
    "text": "12世纪第二次十字军东征及耶路撒冷王国陷入危机，伊斯兰…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A9%E5%9B%BD%E7%8E%8B%E6%9C%9D",
    "rating": null
  },
  "猫和老鼠福尔摩斯": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "猫和老鼠胡桃夹子的传奇": {
    "text": "的旋律，美丽的芭蕾舞演员随着音乐翩翩起舞。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV15WC9BUEjn",
    "rating": null
  },
  "猫和老鼠魔法戒指tomandjerrythemagicring": {
    "text": "魔法师让汤姆看管的戒指，被杰瑞当王冠戴在头上，拿不下来了。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1TBC9BuEtB",
    "rating": null
  },
  "猫和老鼠飆风天王": {
    "text": "Tom And Jerry The Fast And…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1nsCDBnEUx",
    "rating": null
  },
  "f1狂飙飞车": {
    "text": "曾因重伤退休的一级方程式（F1）车手时隔三十年重出江湖…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/F1%E9%9B%BB%E5%BD%B1",
    "rating": null
  },
  "空山灵雨": {
    "text": "三宝寺住持传位以及众人争夺玄奘抄写的《大乘起信论》残卷的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%A9%BA%E5%B1%B1%E7%81%B5%E9%9B%A8",
    "rating": null
  },
  "发明家": {
    "text": "达·芬奇的自由思想与教皇良十世发生冲突，于是后者将这位…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1a1CEB2E88",
    "rating": null
  },
  "火焰山": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "切腹": {
    "text": "浪人津云半四郎请求在当地封建领主宅邸内进行切腹的故事…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%88%87%E8%85%B9_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "季节与季节之间": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "美猴王": {
    "text": "一只魅力十足的猴子手持金箍棒过五关斩六将，与上百个妖魔…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DAk9BuEds",
    "rating": null
  },
  "未来机器城": {
    "text": "生活在机器人技术普遍存在的世界的叫做苏小麦的少女和77…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%AA%E6%9D%A5%E6%9C%BA%E5%99%A8%E5%9F%8E",
    "rating": null
  },
  "三天两夜": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "我们都是这样长大的": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%E5%80%91%E9%83%BD%E6%98%AF%E9%80%99%E6%A8%A3%E9%95%B7%E5%A4%A7%E7%9A%84",
    "rating": null
  },
  "耳朵大有福": {
    "text": "东北铁路工人退休之后第一天的生活。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%80%B3%E6%9C%B5%E5%A4%A7%E6%9C%89%E7%A6%8F",
    "rating": null
  },
  "树大招风": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%A8%B9%E5%A4%A7%E6%8B%9B%E9%A2%A8",
    "rating": null
  },
  "杀人回忆": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%AE%BA%E4%BA%BA%E5%9B%9E%E6%86%B6",
    "rating": null
  },
  "我们的世界": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "转转": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%BD%89%E8%BD%89",
    "rating": null
  },
  "木屐树": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "巴里林登": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BA%82%E4%B8%96%E5%85%92%E5%A5%B3_(1975%E5%B9%B4%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "打开心世界": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "宛如阿修罗": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "猫和老鼠海盗寻宝": {
    "text": "汤姆和杰瑞在充满海盗与宝藏的热带岛屿上，两人在寻宝过程…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV18V44zkEnF",
    "rating": null
  },
  "我被爸爸绑架了": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "洪吉童": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "魔法师的大象": {
    "text": "彼得从未放弃寻找生死未卜的妹妹。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1sRxqzhEy7",
    "rating": null
  },
  "爱在日落黄昏时": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%97%A5%E8%90%BD%E5%B7%B4%E9%BB%8E",
    "rating": null
  },
  "看不见的世界": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%9C%8B%E4%B8%8D%E8%A6%8B%E7%9A%84%E4%B8%96%E7%95%8C",
    "rating": null
  },
  "不成问题的问题": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%8D%E6%88%90%E9%97%AE%E9%A2%98%E7%9A%84%E9%97%AE%E9%A2%98",
    "rating": null
  },
  "恐怖份子": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%81%90%E6%80%96%E5%88%86%E5%AD%90_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "桃姐": {
    "text": "生长于大家庭梁家的少爷罗杰（Roger）与自幼照顾自己…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%A1%83%E5%A7%90",
    "rating": null
  },
  "邮差": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "暂告安全2012【": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "同心难改": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%90%8C%E5%BF%83%E9%9B%A3%E6%94%B9",
    "rating": null
  },
  "河畔须臾": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "欢乐时光": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "这时对,那时错": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%BF%99%E6%97%B6%E5%AF%B9%EF%BC%8C%E9%82%A3%E6%97%B6%E9%94%99",
    "rating": null
  },
  "庆州": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "雨停了": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "四角关系": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "小鱼历险记": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "苹果酒与罗西": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "斯克鲁奇圣诞颂歌": {
    "text": "在一个寒冷的平安夜，自私又吝啬的埃比尼泽·斯克鲁奇有一…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1jHhrzMEGE",
    "rating": null
  },
  "温德尔和怀尔德": {
    "text": "的创意鬼才——亨利·塞利克导演的定格动画。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV192a5zFEd2",
    "rating": null
  },
  "乌鸦之日": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "myfather'sdragon": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "蓝色大海": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "敦煌": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%95%A6%E7%85%8C_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "阿童木": {
    "text": "在未来世界，由于痛失爱子，天才科学家天马博士创造出了机…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1VTe7z3Ef4",
    "rating": null
  },
  "咱们裸熊": {
    "text": "三只熊兄弟跟着自己的箱子展开丰富的幻想之旅的故事。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1a3e7zBE5k",
    "rating": null
  },
  "听说": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%81%BD%E8%AA%AA",
    "rating": null
  },
  "看我今天怎么说": {
    "text": "三名情况各异的聋人青年为主线，反映这个群体的生活以及融…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%9C%8B%E6%88%91%E4%BB%8A%E5%A4%A9%E6%80%8E%E9%BA%BC%E8%AA%AA",
    "rating": null
  },
  "威洛比家的孩子": {
    "text": "一座与现代世界格格不入的老式住宅，主人公那一头红得像毛…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hxeGz9E8e",
    "rating": null
  },
  "姨妈希尔达": {
    "text": "画风很可爱，讲述女斗士勇斗转基因的故事。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1LoeGzaErd",
    "rating": null
  },
  "影武者": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%BD%B1%E6%AD%A6%E8%80%85_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "战鸽快飞战鸽总动员": {
    "text": "故事发生在第二次世界大战中，由于无线电通信已经不安全…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1EoY9zSE7x",
    "rating": null
  },
  "星球大战克隆战争": {
    "text": "战争背景下审视选择、尊严与生存。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "我们天上见": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%E4%BB%AC%E5%A4%A9%E4%B8%8A%E8%A7%81",
    "rating": null
  },
  "科学小怪蛋": {
    "text": "伊戈尔与他实验创造出来的伙伴不死兔和傻脑无意知晓了一个…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1JoYyzZEre",
    "rating": null
  },
  "老人z": {
    "text": "科幻喜剧动画电影，以人口老化为主题，编剧： 大友克洋…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV11tYpzMEL2",
    "rating": null
  },
  "血茶与红线": {
    "text": "Blood Tea and Red String 影片…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV14PYWzCEmQ",
    "rating": null
  },
  "穿鞋子的贝壳马赛尔": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "捷克惊魂夜": {
    "text": "【Jedné noci v jednom meste】…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1wMYkz9Ed9",
    "rating": null
  },
  "苏州河": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8B%8F%E5%B7%9E%E6%B2%B3_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "算命": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "香火": {
    "text": "和尚为了修佛像，从而遭遇了很多事情的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%A6%99%E7%81%AB_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "小鸡快跑2鸡块新时代": {
    "text": "金杰从特威迪的农场逃脱后，为整个鸡群找到了一个和平的岛…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1czY1zFEAv",
    "rating": null
  },
  "遗失的环节": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "风云决": {
    "text": "该动画由于其精湛的2D+3D制作水品和题材方面的突破获…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1opYYzHEpz",
    "rating": null
  },
  "黑暗扫描仪": {
    "text": "不久的未来，毒品泛滥已经失去控制，一种极易上瘾的非法药…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1xeYBzJEDb",
    "rating": null
  },
  "静静的嘛呢石": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "牧马人": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%89%A7%E9%A9%AC%E4%BA%BA",
    "rating": null
  },
  "金玉满堂": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%87%91%E7%8E%89%E6%BB%BF%E5%A0%82",
    "rating": null
  },
  "似水流年": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BC%BC%E6%B0%B4%E6%B5%81%E5%B9%B4",
    "rating": null
  },
  "taxidriver导演评论": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "lalaland导演评论": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "盒子怪theboxtrolls": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "寻家历险记": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "无间道2导演评论": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "一一导演评论": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "怪物": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "你的名字": {
    "text": "是由日本导演新海诚执导的动画电影，2016年上映后全球…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1JCE1zxE2g",
    "rating": null
  },
  "面子": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9D%A2%E5%AD%90_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "僵尸少女": {
    "text": "在一个平凡的小镇，13岁小女孩迪克茜经历着无味晦暗的童年。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV11Mb9zmEk8",
    "rating": null
  },
  "废头": {
    "text": "人类和克隆人大战1200年后，人类派遣调查员去了解地下…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ye8KzEEQK",
    "rating": null
  },
  "花束般的恋爱": {
    "text": "山音麦和八谷绢这对情侣由邂逅、交往相恋、渐行渐远、分手…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A5%B9%E5%92%8C%E4%BB%96%E7%9A%84%E6%88%80%E6%84%9B%E8%8A%B1%E6%9C%9F",
    "rating": null
  },
  "吸血鬼猎人d": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%90%B8%E8%A1%80%E9%AC%BC%E7%8C%8E%E4%BA%BAD",
    "rating": null
  },
  "痴男怨女": {
    "text": "雄心勃勃的女学生忙于准备期末考试的故事，她的学业因与一…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%BF%83%E5%8B%95%E7%9A%84%E6%84%9F%E8%A6%BA",
    "rating": null
  },
  "请以你的名字呼唤我": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BB%A5%E4%BD%A0%E7%9A%84%E5%90%8D%E5%AD%97%E5%91%BC%E5%96%9A%E6%88%91",
    "rating": null
  },
  "北极百货店的接待员": {
    "text": "光临北极百货店的客人是各种各样的动物，而客人们有各种各…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1rQgpzGEGJ",
    "rating": null
  },
  "那个夏天剧场版": {
    "text": "拥有褐色眼睛的普通学生伊京，酷似夏天阳光的高中足球选手秀伊。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1X3gWzbEKz",
    "rating": null
  },
  "猫妖小杏": {
    "text": "一个雷雨交加的夜晚，寺庙僧人捡到了一只被遗弃的小猫，并…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1tMg7zTEQi",
    "rating": null
  },
  "神探狗狗": {
    "text": "一只忠实的警犬和他的人类警官主人在工作过程中不幸受伤…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1eYgLzGE8Y",
    "rating": null
  },
  "蓝莓之夜": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%97%8D%E8%8E%93%E4%B9%8B%E5%A4%9C",
    "rating": null
  },
  "电子情书": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E6%83%85%E6%9B%B8",
    "rating": null
  },
  "银河系漫游指南": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%98%9F%E9%9A%9B%E5%BF%AB%E9%96%83%E9%BB%A8",
    "rating": null
  },
  "她": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "喧闹村的孩子们": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "父亲的荣耀": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "母亲的城堡": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "蒙娜丽莎的微笑": {
    "text": "任教于一间著名私立女子文理学院的美术史教授如何透过艺术…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%92%99%E5%A8%9C%E9%BA%97%E8%8E%8E%E7%9A%84%E5%BE%AE%E7%AC%91",
    "rating": null
  },
  "相助": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%9B%B8%E5%8A%A9",
    "rating": null
  },
  "地久天长": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%9C%B0%E4%B9%85%E5%A4%A9%E9%95%B7",
    "rating": null
  },
  "人生": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BA%BA%E7%94%9F",
    "rating": null
  },
  "真幌站前多田便利屋": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "日日是好日": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "在森崎书店的日子": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "过往人生": {
    "text": "两个儿时好友重聚的故事，他们思考着彼此的关系以及自己的…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B9%8B%E5%89%8D%E7%9A%84%E6%88%91%E5%80%91",
    "rating": null
  },
  "红鳉鱼赤めだか": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "南海十三郎": {
    "text": "1930年代粤剧剧作家江誉镠的生平事迹。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8D%97%E6%B5%B7%E5%8D%81%E4%B8%89%E9%83%8E_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "暗戀桃花源": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9A%97%E6%88%80%E6%A1%83%E8%8A%B1%E6%BA%90",
    "rating": null
  },
  "编舟记": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%95%9F%E8%88%AA%E5%90%A7%EF%BC%81%E7%B7%A8%E8%88%9F%E8%A8%88%E7%95%AB",
    "rating": null
  },
  "獨立時代": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8D%A8%E7%AB%8B%E6%99%82%E4%BB%A3",
    "rating": null
  },
  "熱帶魚": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%83%AD%E5%B8%A6%E9%B1%BC_(%E7%94%B5%E5%BD%B1)",
    "rating": null
  },
  "李米的猜想": {
    "text": "女出租车司机在四年里不停地寻找失踪的男友以及由此引发的…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9D%8E%E7%B1%B3%E7%9A%84%E7%8C%9C%E6%83%B3",
    "rating": null
  },
  "南极料理人": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "不求上进的玉子": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%8D%E6%B1%82%E4%B8%8A%E8%BF%9B%E7%9A%84%E7%8E%89%E5%AD%90",
    "rating": null
  },
  "囍宴": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%9B%8D%E5%AE%B4_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "本命年": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%AC%E5%91%BD%E5%B9%B4",
    "rating": null
  },
  "一個字頭的誕生": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%80%E5%80%8B%E5%AD%97%E9%A0%AD%E7%9A%84%E8%AA%95%E7%94%9F",
    "rating": null
  },
  "東京家族": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E5%AE%B6%E6%97%8F_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "陽光普照": {
    "text": "在问题少年陈建和（巫建和）入狱的过程，及哥哥阿豪（许光…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%99%BD%E5%85%89%E6%99%AE%E7%85%A7",
    "rating": null
  },
  "灿烂人生": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%87%A6%E7%88%9B%E4%BA%BA%E7%94%9F",
    "rating": null
  },
  "眼镜めがね": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "花樣年華": {
    "text": "报馆编辑与一名女子之间的婚外情，并逐渐对彼此产生微妙感…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8A%B1%E6%A8%A3%E5%B9%B4%E8%8F%AF",
    "rating": null
  },
  "活着": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B4%BB%E7%9D%80_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "美女与野兽1946": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "南北少林": {
    "text": "少林弟子的情感纠葛，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1EEPaeRE3u",
    "rating": null
  },
  "纽约的一个雨天": {
    "text": "大学生威尔士周末在家乡纽约旅游时，与同在纽约采访著名电…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%BA%BD%E7%BA%A6%E7%9A%84%E4%B8%80%E4%B8%AA%E9%9B%A8%E5%A4%A9",
    "rating": null
  },
  "反贪风暴5": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "封神劫": {
    "text": "李煜之死引发的复仇风云，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1cdPae8Et3",
    "rating": null
  },
  "神通术与小霸王": {
    "text": "神通术下的江东风云变幻，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1noPaefE5D",
    "rating": null
  },
  "天际浩劫": {
    "text": "科幻想象包裹人性议题，适合边看边想。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A9%E9%9A%9B%E6%B5%A9%E5%8A%AB",
    "rating": null
  },
  "天际浩劫3": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "反贪风暴2": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/S%E9%A2%A8%E6%9A%B4",
    "rating": null
  },
  "反贪风暴3": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "反贪风暴4": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/P%E9%A2%A8%E6%9A%B4",
    "rating": null
  },
  "逃学威龙1": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "逃学威龙2": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%80%83%E5%AD%B8%E5%A8%81%E9%BE%8D2",
    "rating": null
  },
  "逃学威龙3": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "新天龙八部之天山童姥": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%96%B0%E5%A4%A9%E9%BE%8D%E5%85%AB%E9%83%A8%E4%B9%8B%E5%A4%A9%E5%B1%B1%E7%AB%A5%E5%A7%A5",
    "rating": null
  },
  "决战中途岛": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "清宫启示录": {
    "text": "康熙末年的皇位之争，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1T6Pae6E69",
    "rating": null
  },
  "未来的回忆": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%AA%E4%BE%86%E7%9A%84%E5%9B%9E%E6%86%B6",
    "rating": null
  },
  "帮规": {
    "text": "少帮主揭秘身世破解阴谋，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1AiPWe3EBz",
    "rating": null
  },
  "黄埔滩头": {
    "text": "小人物在十里洋场的野蛮生长，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1TkPaeuExK",
    "rating": null
  },
  "异星战场": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%95%B0%E6%98%9F%E7%88%AD%E9%9C%B8%E6%88%B0%EF%BC%9A%E5%B0%8A%E5%8D%A1%E7%89%B9%E5%82%B3%E5%A5%87",
    "rating": null
  },
  "鬼画符": {
    "text": "人鬼同行遭遇黑白追杀，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV14tPWe2E5v",
    "rating": null
  },
  "那些年,我们一起追的女孩": {
    "text": "情感细腻克制，适合喜欢慢热爱情。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%82%A3%E4%BA%9B%E5%B9%B4%EF%BC%8C%E6%88%91%E5%80%91%E4%B8%80%E8%B5%B7%E8%BF%BD%E7%9A%84%E5%A5%B3%E5%AD%A9",
    "rating": null
  },
  "泰坦尼克号数字复活": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "御猫三戏锦毛鼠": {
    "text": "同门争锋的江湖闹剧，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1kqPWe6EcE",
    "rating": null
  },
  "财富流感": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "琳达!琳达!琳达!": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "魔剑侠情": {
    "text": "隐居侠士再掀武林风云，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1UNPsenEP2",
    "rating": null
  },
  "请帖": {
    "text": "十万酬金背后的叛国迷局，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1UNPsenEKc",
    "rating": null
  },
  "我的婚内情事": {
    "text": "从小泽尔玛就坚信，如果她表现得像个正派、受人尊敬的年轻…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1yaJ6zHEAh",
    "rating": null
  },
  "大杀四方": {
    "text": "三难民携手侠女战恶霸，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1NGPse2ET1",
    "rating": null
  },
  "秋日何时来": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "日落日出": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "神经大侠": {
    "text": "江湖群豪逐鹿鸳鸯刀，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1QH9zYzENh",
    "rating": null
  },
  "峡谷": {
    "text": "两名精锐干员被指派了守护一座神秘峡谷的两侧，谷底的真面…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%A6%81%E8%B0%B7",
    "rating": null
  },
  "秘密会议": {
    "text": "多马·劳伦斯（拉尔夫·费因斯饰演）组织了一次教宗选举来…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%95%99%E5%AE%97%E9%81%B8%E6%88%B0",
    "rating": null
  },
  "通天小子红枪客": {
    "text": "少爷卷入凶案风波，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV11uPsemERr",
    "rating": null
  },
  "万人斩": {
    "text": "十天缉凶暗藏惊天秘密，适合喜欢悬疑解谜的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12uPsemEz6",
    "rating": null
  },
  "德黑兰禁忌": {
    "text": "强制披戴的头纱下，是三个yilang女性的暗黑命运。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1AfJuzYEZc",
    "rating": null
  },
  "夺棍": {
    "text": "各怀心思的营救之旅，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV199PWeZEhT",
    "rating": null
  },
  "恶爷": {
    "text": "店小二骤变功夫大师，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1R9PWeZEF9",
    "rating": null
  },
  "狼屋": {
    "text": "灵感来源于智利一个作恶多端的异端组织「尊严殖民地」，电…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV178JuzpEBW",
    "rating": null
  },
  "我仍在此": {
    "text": "异见分子鲁本斯·派瓦被当局强迫失踪后，其妻子尤妮丝·派…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%E4%BB%8D%E5%9C%A8%E6%AD%A4",
    "rating": null
  },
  "祝你好运": {
    "text": "Sam是一个运气很糟的女孩，直到她收到一枚幸运硬币。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1qvJ3zoETL",
    "rating": null
  },
  "佛都有火": {
    "text": "的是一位僧人与少林寺的故事，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BD%9B%E9%83%BD%E6%9C%89%E7%81%AB",
    "rating": null
  },
  "街市英雄": {
    "text": "市井三侠对抗清廷爪牙，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1XdPWe4Ema",
    "rating": null
  },
  "天生一对": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "大坏狐狸的故事": {
    "text": "小猪、兔子和鸭子护送人类宝宝回家路上发生的事情，搞笑又温馨。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1riBmYMEmX",
    "rating": null
  },
  "怪物少女妮莫娜": {
    "text": "与众不同的动画电影，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1gpEszJEfK",
    "rating": null
  },
  "空之境界": {
    "text": "剧场版 第四章 伽蓝之洞，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1d8EyzLEGv",
    "rating": null
  },
  "马茹娜的非凡旅程": {
    "text": "一只黑白小狗的“狗生”，它与不同主人的故事，用狗的视角来看人类。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV19NE8zKEdT",
    "rating": null
  },
  "逃亡": {
    "text": "层次丰富，毫不避讳，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1DkEWz2EYe",
    "rating": null
  },
  "油炸绿番茄": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%B2%B9%E7%82%B8%E7%B6%A0%E8%95%83%E8%8C%84",
    "rating": null
  },
  "火星特快": {
    "text": "这部赛博朋克作品通过一种独特的哲学视角揭示了人类与机器…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1MUEvzGE3d",
    "rating": null
  },
  "吉尔莫德尔托罗的匹诺曹": {
    "text": "一个牵线木偶神奇地有了生命，为悲伤的木雕师杰佩托带来慰藉。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1VrEqzREEW",
    "rating": null
  },
  "昆虫总动员1": {
    "text": "人类随意丢弃的糖果，竟引发了昆虫界的史诗大战。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1S4EizLEbU",
    "rating": null
  },
  "昆虫总动员2": {
    "text": "当一只小瓢虫乘飞机到达加勒比,并且遭遇热带雨林的劲敌时…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1KYEizGEvG",
    "rating": null
  },
  "蓦然回首": {
    "text": "在校报上连载四格漫画的小学生藤野，意外得知长期“家里蹲…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1LvEqzfESC",
    "rating": null
  },
  "窗边的小豆豆": {
    "text": "，赞不绝口的动画电影，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV15GVZzqEKo",
    "rating": null
  },
  "春光乍泄字幕典藏版": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "莫斯科不相信眼泪": {
    "text": "情感真挚催泪，适合想看温情故事。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%8E%AB%E6%96%AF%E7%A7%91%E4%B8%8D%E7%9B%B8%E4%BF%A1%E7%9C%BC%E6%B3%AA",
    "rating": null
  },
  "那年圣诞不一样": {
    "text": "童话与现实的温暖错位，运用先进技术手段，创造出细腻逼真…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV155VZzKEj1",
    "rating": null
  },
  "未麻的部屋": {
    "text": "偶像团体“CHAM!”中的成员雾越未麻转型为演员所发生的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%97%8D%E8%89%B2%E6%81%90%E6%87%BC",
    "rating": null
  },
  "allthelongnights": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "火影忍者剧场版10终章": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "圣诞快乐小蝙蝠侠|merrylittlebatman": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "克劳斯圣诞节的秘密": {
    "text": "圣诞老人的由来，也讲述了两个世代为仇的家族如何因为圣诞…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ULVkzJEoB",
    "rating": null
  },
  "天赐灵机": {
    "text": "故事讲的是巴尼一个有社交障碍的中学生，他有一个机器人罗恩。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1uUVBz3E7U",
    "rating": null
  },
  "小武": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%B0%8F%E6%AD%A6",
    "rating": null
  },
  "海洋之歌": {
    "text": "在一个风景如画的海中小岛，小男孩本和怀有身孕的母亲布罗…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12xVczhEMJ",
    "rating": null
  },
  "寄生虫": {
    "text": "贫穷家庭如何渗透进一个富裕家庭生活的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%AF%84%E7%94%9F%E4%B8%8A%E6%B5%81",
    "rating": null
  },
  "可怜的东西": {
    "text": "年轻女子，被才华横溢的无照科学家复活。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8F%AF%E6%86%90%E7%9A%84%E6%9D%B1%E8%A5%BF_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "最好的时光": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%80%E5%A5%BD%E7%9A%84%E6%99%82%E5%85%89",
    "rating": null
  },
  "魔术师": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "生存家族": {
    "text": "主角一家人试着逃出因为不明原因丧失电力而形同废墟的东京。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%94%9F%E5%AD%98%E5%AE%B6%E6%97%8F",
    "rating": null
  },
  "乾隆下扬州": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "唐山五虎": {
    "text": "三徒弟为师父雪耻，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV19XPWebESW",
    "rating": null
  },
  "冷血十三鹰": {
    "text": "正义志士结盟血刃恶霸，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1h1AneCE4S",
    "rating": null
  },
  "螳螂": {
    "text": "为复仇创螳螂拳法，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1JEAteLERP",
    "rating": null
  },
  "决杀令": {
    "text": "武林高手间的正邪对抗，适合想轻松解压的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1D1AneCEvy",
    "rating": null
  },
  "天龙八部": {
    "text": "据金庸同名小说改编，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV149AneMEtq",
    "rating": null
  },
  "方世玉与胡惠乾": {
    "text": "清廷爪牙下的武林悲歌，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1TLAReAEGU",
    "rating": null
  },
  "神打": {
    "text": "以神打之名行侠义之事，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1bDAnegEEB",
    "rating": null
  },
  "恶虎村": {
    "text": "恶霸嫁祸引发的恩怨，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ivAnenEMY",
    "rating": null
  },
  "洪拳与咏春": {
    "text": "清廷高手与少林的对决，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1oYAneQEjN",
    "rating": null
  },
  "盗皇陵": {
    "text": "三方势力入皇陵探宝，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1WvSdYcEDD",
    "rating": null
  },
  "金毛狮王": {
    "text": "血衣帮追杀金毛狮王，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1kYS9Y9EjJ",
    "rating": null
  },
  "硫磺岛的来信": {
    "text": "该战役的《父辈的旗帜》，此片讲述的是日方观点的故事。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BE%86%E8%87%AA%E7%A1%AB%E7%A3%BA%E5%B3%B6%E7%9A%84%E4%BF%A1",
    "rating": null
  },
  "大丽花与红皮书": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "林冲夜奔": {
    "text": "八十万禁军教头的劫难，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1qaAnepE9G",
    "rating": null
  },
  "小毒龙": {
    "text": "毒龙剑下的正邪较量，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV11pS7YREtY",
    "rating": null
  },
  "豪客": {
    "text": "施思、金汉主演动作电影，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1tLS7Y8Ek5",
    "rating": null
  },
  "童子功": {
    "text": "双侠联手破武林恶势，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1auS7YeEji",
    "rating": null
  },
  "偷偷来搞鬼": {
    "text": "技巧高明的坏蛋联盟大胆展开万圣节抢劫计划，要从一栋阴森…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1oz5xzQEsE",
    "rating": null
  },
  "黑店": {
    "text": "江湖传闻引财宝之争，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1CJSiYzEAZ",
    "rating": null
  },
  "来如风": {
    "text": "皇权暗争下的侠影相助，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1oeSiYFEHC",
    "rating": null
  },
  "燕尾蝶": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%87%95%E5%B0%BE%E8%9D%B6",
    "rating": null
  },
  "动物园天启夜": {
    "text": "一颗陨石让一座动物园的动物们都发生了异变，一只狼和一只…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Mv5izKEom",
    "rating": null
  },
  "凤飞飞": {
    "text": "情仇交织的江湖恩怨录，适合静心看人物命运的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ZhSiYwEbT",
    "rating": null
  },
  "鬼太监": {
    "text": "阴谋笼罩下的爱恨纠葛，适合能接受紧张惊悚的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Fx97YtEnV",
    "rating": null
  },
  "金衣大侠": {
    "text": "易容查案的女侠传奇，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1cW97YfEtx",
    "rating": null
  },
  "十二金钱镖": {
    "text": "师门恩怨引江湖纷争，适合想看紧张动作的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Hp97Y8EzR",
    "rating": null
  },
  "运转手之恋": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%BF%90%E8%BD%AC%E6%89%8B%E4%B9%8B%E6%81%8B",
    "rating": null
  },
  "放逐": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "春逝": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "夏虫国": {
    "text": "夏虫国靠着南方大海，这里的人只有三季度的生命，春生秋死…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1JcZDYtEZr",
    "rating": null
  },
  "摇摆少女": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "12只蚊子和5个人": {
    "text": "高个男人被12只蚊子咬得不堪其苦，于是找来一个矮个男人…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1jDZzYsENT",
    "rating": null
  },
  "半夜鸡叫": {
    "text": "旧社会地主周扒皮为了辞退辛苦一年的长工，不让他们拿到应…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV113X8YaE7A",
    "rating": null
  },
  "贫民窟的百万富翁": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B2%A7%E6%B0%91%E7%99%BE%E8%90%AC%E5%AF%8C%E7%BF%81",
    "rating": null
  },
  "三傻大闹宝莱坞": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%89%E5%82%BB%E5%A4%A7%E9%97%B9%E5%AE%9D%E8%8E%B1%E5%9D%9E",
    "rating": null
  },
  "共同警备区110分钟": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "天水围的日与夜": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A9%E6%B0%B4%E5%9C%8D%E7%9A%84%E6%97%A5%E8%88%87%E5%A4%9C",
    "rating": null
  },
  "咕咚来了": {
    "text": "湖边三只小兔被“咕咚”声吓到，以为“咕咚”是怪物而逃跑…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1s8REYqEG1",
    "rating": null
  },
  "花与爱丽丝杀人事件": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "空中杀手": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%A9%BA%E4%B8%AD%E6%9D%80%E6%89%8B",
    "rating": null
  },
  "狐狸打猎人": {
    "text": "狡猾的狐狸利用传说装成怪物把年轻猎人吓得丢枪逃命，老猎…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1mRRWYREFW",
    "rating": null
  },
  "圣诞快乐,劳伦斯先生": {
    "text": "在第二次世界大战期间日军在印尼设置的俘虏营中，所衍生出…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BF%98%E8%99%9C_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "魔弦传说久保与二弦琴": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "小鹅与红房子": {
    "text": "鹅群到沼泽地去生蛋，其中一只小鹅在半路上就生蛋了。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1ELXZYYE8E",
    "rating": null
  },
  "之后": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B9%8B%E5%90%8E",
    "rating": null
  },
  "东京奏鸣曲": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E5%A5%8F%E9%B3%B4%E6%9B%B2",
    "rating": null
  },
  "关于莉莉周的一切": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%85%B3%E4%BA%8E%E8%8E%89%E8%8E%89%E5%91%A8%E7%9A%84%E4%B8%80%E5%88%87",
    "rating": null
  },
  "理查大冒险": {
    "text": "一出生就失去了父母的小麻雀理查德被一个鹳家庭收养，在养…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1pKAHeFE4m",
    "rating": null
  },
  "道熙呀": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "枯叶": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9E%AF%E5%8F%B6",
    "rating": null
  },
  "马戏之王": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A4%A7%E5%A8%9B%E6%A8%82%E5%AE%B6_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "三峡好人": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%89%E5%B3%A1%E5%A5%BD%E4%BA%BA",
    "rating": null
  },
  "怪兽在巴黎": {
    "text": "1910年的巴黎，一只庞然怪物掀起了民众的恐慌情绪。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV14ZNceDEyV",
    "rating": null
  },
  "小飞侠彼得潘": {
    "text": "作为永不长大的孩子，彼得·潘对成人世界的一切感到好奇。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12ZNceDEf6",
    "rating": null
  },
  "丁丁战猴王": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%B8%81%E4%B8%81%E6%88%98%E7%8C%B4%E7%8E%8B",
    "rating": null
  },
  "theassassin": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%9B%99%E9%9D%A2%E5%A5%B3%E8%A0%8D%E6%98%9F",
    "rating": null
  },
  "芙蓉镇164分钟": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "尽管我们的手中空无一物": {
    "text": "/仆らの手には何もないけど多想再看一眼，拼命的再看一眼。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1TGwvezEdV",
    "rating": null
  },
  "枪火": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%8E%97%E7%81%AB",
    "rating": null
  },
  "饮食男女": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%A5%AE%E9%A3%9F%E7%94%B7%E5%A5%B3",
    "rating": null
  },
  "导演markosborne最早只是想拍摄一部音乐视频,后来这部6分钟无对白定格动画直接在圣丹斯电影节拔得头筹并提名奥斯卡。。。。": {
    "text": "导演 Mark Osborne 最早只是想拍摄一部音乐…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1WzweewEyE",
    "rating": null
  },
  "长发妹": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "昆仑侠影": {
    "text": "于雪山取剑远游，途径戈壁土城、青海湖、白桦林、盐滩、雅…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1N7wveKEzX",
    "rating": null
  },
  "站台154分钟": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "悲情城市": {
    "text": "1940年代末，一个台湾家庭卷入从国民政府对台湾人民施…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%82%B2%E6%83%85%E5%9F%8E%E5%B8%82",
    "rating": null
  },
  "猫在巴黎uneviedechat": {
    "text": "一段夜幕下的奇妙旅程，一只小猫的离奇双重生活 …",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1nkfVYZE8N",
    "rating": null
  },
  "黑公鸡": {
    "text": "小朋友在纸上画了一只黑公鸡，不久，大雁给黑公鸡送来一枚…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1GFwvemErs",
    "rating": null
  },
  "歩いても歩いても": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "姥姥的外孙": {
    "text": "出生泰籍华裔潮州人家庭的年轻人M，为了继承百万遗产辞去…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%A7%A5%E5%A7%A5%E7%9A%84%E5%A4%96%E5%AD%99",
    "rating": null
  },
  "小蛋壳": {
    "text": "小鸡破壳而出后，把蛋壳当“废物”一脚踢到角落，小蛋壳不…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1wr6uYMEXi",
    "rating": null
  },
  "老猪选猫": {
    "text": "上海美术电影制片厂于1983年出品。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1f9kZYgEYC",
    "rating": null
  },
  "小鲤鱼跳龙门": {
    "text": "百花奖”最佳美术片奖等奖，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1PYkJY3EXe",
    "rating": null
  },
  "安静永眠": {
    "text": "米迪安正在逃离饱受战争蹂躏的祖国，他将家里自己心爱的东…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1CRBjY9E7E",
    "rating": null
  },
  "怕羞的黄莺": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%80%95%E7%BE%9E%E7%9A%84%E9%BB%84%E8%8E%BA",
    "rating": null
  },
  "森林、小鸟和我": {
    "text": "，1990年，护鸟宣传片，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1USq2Y1E8w",
    "rating": null
  },
  "丁丁在美洲": {
    "text": "自1929年1月10日起在比利时报纸上开始双周连载，这…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV12bqFYCEmt",
    "rating": null
  },
  "修补东西的人": {
    "text": "这部动画的灵感借鉴了创作者Ann Farey自己关于气…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV14xzyYGEoi",
    "rating": null
  },
  "千真万确": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "长大尾巴的兔子": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "桃之夭夭": {
    "text": "每个人，无论身处何境，都有着美好的梦想。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1r1zAY7E59",
    "rating": null
  },
  "谁的本领大": {
    "text": "上海电影专科学校动画专业第一届毕业生集体绘制，指导老师…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1BqB1YfEwZ",
    "rating": null
  },
  "鹿和牛": {
    "text": "难得一见的竹偶动画片，美术设计为刘福民和王永昌，动作设…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1AEm9Y7ELB",
    "rating": null
  },
  "牧笛": {
    "text": "小牧童在放牛时睡着了，梦到自己的牛离开了，寻牛过程中…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1LA1wYUEW2",
    "rating": null
  },
  "白蛇传": {
    "text": "，根据台湾漫画家蔡志忠的漫画改编。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hzDPY8EKT",
    "rating": null
  },
  "小和尚之游方僧": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%A9%9F%E9%9D%88%E5%B0%8F%E5%92%8C%E5%B0%9A",
    "rating": null
  },
  "乐高杀手猪": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "如果所有动物都是圆滚滚": {
    "text": "这个油管上最著名的动画系列，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV14s1PYGEyn",
    "rating": null
  },
  "正义使者": {
    "text": "，讽刺键盘侠，拍得不错，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1xU1NYyE29",
    "rating": null
  },
  "流浪猫的新家": {
    "text": "两个主角，一只名叫汤姆的猫和一只名叫杰利的小家鼠之间的…",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%8C%AB%E5%92%8C%E8%80%81%E9%BC%A0",
    "rating": null
  },
  "小蝌蚪找妈妈": {
    "text": "上海美术电影制片厂1960年制作的中国第一部水墨动画片。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1g31FYiEED",
    "rating": null
  },
  "争执": {
    "text": "茶壶与茶杯的讽喻，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV11wybYgEEV",
    "rating": null
  },
  "水鹿": {
    "text": "，改编自台湾省民间传说，结合了皮影、版画、民间美术、动…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1vu2dYMEco",
    "rating": null
  },
  "差不多": {
    "text": "的画风不同于其它动画，是中国皮影戏的艺术形式与动画相结…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1xF2XY2EB1",
    "rating": null
  },
  "鹬蚌相争": {
    "text": "鹬鸟与河蚌争夺泥鳅，被河蚌夹伤了，鹬鸟展开报复，双方斗…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Yd2WY1Esp",
    "rating": null
  },
  "蚂蚁和大象": {
    "text": "小蚂蚁不小心落入水中，当它请求乌龟先生把它背上岸时，乌…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV19h2FYyE6m",
    "rating": null
  },
  "愚人买鞋": {
    "text": "从前有个书呆子，成天埋在书堆里。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1LM1SYDE1q",
    "rating": null
  },
  "2015抗战胜利70周年,“九三”大阅兵。祝大家国庆假期快乐,祝祖国繁荣昌盛!!": {
    "text": "2015抗战胜利70周年，“九三”大阅兵。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1xr4Pe1Esu",
    "rating": null
  },
  "骄傲的将军": {
    "text": "得胜归来的将军骄傲自满，荒废武艺兵法，最后被敌人活捉的故事。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1p24PeGE9B",
    "rating": null
  },
  "摔香炉": {
    "text": "爷爷和老奶奶摔香炉，废除迷信，崇尚勤劳的故事。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1wsxbe6Erx",
    "rating": null
  },
  "抬驴": {
    "text": "父子出门,子骑驴,人诽之;父骑驴,人亦诽之;父子同驴,…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Cjx4eTEfa",
    "rating": null
  },
  "高女人和矮丈夫": {
    "text": "高个女人嫁给了一个矮个丈夫，新婚燕尔，小两口逛街，感情特别好。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1zmxNeiEmJ",
    "rating": null
  },
  "山水情": {
    "text": "讲一个老琴师在归途中病倒，幸得渔家少年照顾。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1GvszeSEGy",
    "rating": null
  },
  "德国版图进化史": {
    "text": "想象力鲜活，适合喜欢动画奇观的人。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "刺猬背西瓜": {
    "text": "主要说明了办事要灵活变通，不能死守老一套的道理。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1xgtzemEm3",
    "rating": null
  },
  "超级肥皂": {
    "text": "生动地展现现代消费主义陷阱，适合喜欢动画奇想的人。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV11ytWeMEvk",
    "rating": null
  },
  "雪孩子": {
    "text": "冬天的白兔妈妈准备出门去找萝卜时，小白兔吵嚷着也要去…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1CL4yeRECQ",
    "rating": null
  },
  "猪八戒吃西瓜": {
    "text": "唐僧师徒四人去西天取经，途经荒山野地，唐僧派孙悟空去寻…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1u24yeeEsx",
    "rating": null
  },
  "小松鼠理发师": {
    "text": "小松鼠的理发店开张后，为第一位绵羊理出好看的卷发后，绵…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1LwpAeUEX3",
    "rating": null
  },
  "埃博拉的故事": {
    "text": "它是至今人类已知最强病毒之一，和它战争从未停止，201…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1bW421X7aA",
    "rating": null
  },
  "双胞胎": {
    "text": "上美大胖和小胖是一对双胞胎，由于长得几乎一模一样，奶奶…",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1Jb421E7Ga",
    "rating": null
  },
  "有求必应": {
    "text": "该动画片根据中国民间传说改编而成。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1hW421Q7fK",
    "rating": null
  },
  "谢园": {
    "text": "轻松好笑，适合想放空解压的夜晚。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%B0%A2%E5%9B%AD",
    "rating": null
  },
  "末代皇帝": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9C%AB%E4%BB%A3%E7%9A%87%E5%B8%9D",
    "rating": null
  },
  "陆川": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E9%99%86%E5%B7%9D",
    "rating": null
  },
  "僵尸": {
    "text": "阴冷惊悚，适合能接受紧张刺激的人。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%AE%AD%E5%B1%8D",
    "rating": null
  },
  "剑雨": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%8A%8D%E9%9B%A8",
    "rating": null
  },
  "桂纶镁陈柏霖": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "杨德昌侯孝贤": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BE%AF%E5%AD%9D%E8%B3%A2",
    "rating": null
  },
  "侯孝贤": {
    "text": "情感细腻克制，适合喜欢慢热关系。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BE%AF%E5%AD%9D%E8%B3%A2",
    "rating": null
  },
  "杨德昌": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%A5%8A%E5%BE%B7%E6%98%8C",
    "rating": null
  },
  "叶问2宗师传奇": {
    "text": "动作节奏明快，适合想看畅快爽片。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%91%89%E5%95%8F2",
    "rating": null
  },
  "回魂夜": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%9B%9E%E9%AD%82%E5%A4%9C_(%E9%9B%BB%E5%BD%B1)",
    "rating": null
  },
  "张国荣张丰毅巩俐葛优": {
    "text": "人物与命运缓缓展开，适合静心品味。",
    "kind": "类型",
    "source": "片名与类型判断",
    "sourceUrl": null,
    "rating": null
  },
  "恐怖游轮": {
    "text": "游艇遇险后登上诡异邮轮，循环谜局越陷越深。",
    "kind": "剧情",
    "source": "英国文化协会公开剧情",
    "sourceUrl": "https://filmsandfestivals.britishcouncil.org/projects/triangle",
    "rating": null
  },
  "布达佩斯大饭店": {
    "text": "传奇门童卷入遗产与谋杀案，华丽荒诞又伤感。",
    "kind": "剧情",
    "source": "Searchlight官方剧情",
    "sourceUrl": "https://www.searchlightpictures.com/thegrandbudapesthotel/",
    "rating": null
  },
  "独自赴死": {
    "text": "失忆男子穿越丧尸荒野，在陌生女子帮助下寻找爱人。",
    "kind": "剧情",
    "source": "Myriad Pictures官方剧情",
    "sourceUrl": "https://www.myriadpictures.com/ourmovies/die-alone/",
    "rating": null
  },
  "猛尸一家亲": {
    "text": "女子收留受创表弟，却引来步步逼近的超自然威胁。",
    "kind": "剧情",
    "source": "Rotten Tomatoes公开剧情",
    "sourceUrl": "https://www.rottentomatoes.com/m/lockbox_2026",
    "rating": null
  },
  "离群索金": {
    "text": "暴雪封锁的哨所里，孤身女子与追金匪徒斗智求生。",
    "kind": "剧情",
    "source": "Rotten Tomatoes公开剧情",
    "sourceUrl": "https://www.rottentomatoes.com/m/the_isolate_thief",
    "rating": null
  },
  "八十天环游地球": {
    "text": "胆小狨猴与贪财青蛙，为赢赌约踏上环球冒险。",
    "kind": "剧情",
    "source": "Cineuropa公开剧情",
    "sourceUrl": "https://cineuropa.org/en/film/410730/",
    "rating": null
  },
  "宠宠特快": {
    "text": "浣熊小偷与警犬联手，拯救失控列车上的动物乘客。",
    "kind": "剧情",
    "source": "Disney+公开剧情",
    "sourceUrl": "https://www.disneyplus.com/browse/entity-2cb786f2-7ae8-4ac6-851d-8b623f354a07",
    "rating": null
  },
  "错过了,遗憾吗?": {
    "text": "失恋女孩在多段关系中找回自我，也重新理解喜欢。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1X3MC6AExm",
    "rating": null
  },
  "霸王别姬": {
    "text": "两位京剧伶人的爱恨沉浮，被大时代反复撕扯。",
    "kind": "剧情",
    "source": "香港电影资料馆公开剧情",
    "sourceUrl": "https://www.filmarchive.gov.hk/sc/web/hkfa/pe-event-2023-fmc-fs-film01.html",
    "rating": null
  },
  "东邪西毒终极版": {
    "text": "大漠侠客各怀旧伤，诗意独白胜过刀光剑影。",
    "kind": "剧情",
    "source": "香港电影资料馆公开剧情",
    "sourceUrl": "https://www.filmarchive.gov.hk/tc/web/hkfa/pe-event-2017-13-1-4.html",
    "rating": null
  },
  "你的名字。": {
    "text": "少男少女梦中互换身体，跨越时空寻找彼此。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E4%BD%A0%E7%9A%84%E5%90%8D%E5%AD%97%E3%80%82",
    "rating": null
  },
  "八犬传": {
    "text": "八犬士奇幻征战，与作家马琴的创作人生交错。",
    "kind": "剧情",
    "source": "电影官方网站公开剧情",
    "sourceUrl": "https://www.hakkenden.jp/",
    "rating": null
  },
  "灵异拼图": {
    "text": "丧子母亲发现孩子被世界抹去，执意追查真相。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1WAu26FEt9",
    "rating": null
  },
  "幼儿园大作战": {
    "text": "两位父亲争抢精英幼儿园名额，育儿焦虑闹成笑战。",
    "kind": "剧情",
    "source": "Apple TV公开剧情",
    "sourceUrl": "https://tv.apple.com/tw/movie/%E5%B9%BC%E7%A8%9A%E5%9C%92%E7%88%AD%E9%9C%B8%E6%88%B0/umc.cmc.50qpodkv2ei3qdjukogozm6uu",
    "rating": null
  },
  "海墓寻龙": {
    "text": "侠盗结伴闯入深海古墓，夺宝迷局暗藏背叛。",
    "kind": "剧情",
    "source": "B站官方电影账号公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1iKub6PEgB",
    "rating": null
  },
  "爱的暂停键": {
    "text": "婚姻骤然停摆后，一位母亲重新审视自我与亲密。",
    "kind": "剧情",
    "source": "英文维基百科公开剧情",
    "sourceUrl": "https://en.wikipedia.org/wiki/Loveable_(film)",
    "rating": null
  },
  "本杰明巴顿奇事": {
    "text": "逆龄而生的男人穿越一生，在爱与告别中体会时间。",
    "kind": "剧情",
    "source": "Paramount官方剧情",
    "sourceUrl": "https://www.paramountpictures.com/movies/the-curious-case-of-benjamin-button",
    "rating": null
  },
  "爱尔兰人": {
    "text": "暮年杀手回望黑帮岁月，忠诚与悔恨缓慢沉降。",
    "kind": "剧情",
    "source": "Netflix官方剧情",
    "sourceUrl": "https://media.netflix.com/en/only-on-netflix/80175798",
    "rating": null
  },
  "你与我": {
    "text": "校外旅行前的春日里，两位少女在梦境与告白间靠近。",
    "kind": "剧情",
    "source": "韩国电影振兴委员会公开剧情",
    "sourceUrl": "https://www.koreanfilm.or.kr/eng/news/newfilm.jsp?blbdComCd=601011&mode=VIEW&seq=525",
    "rating": null
  },
  "王者归来": {
    "text": "奥德修斯战后归乡，在创伤与责任间重拾王者身份。",
    "kind": "剧情",
    "source": "Bleecker Street官方剧情",
    "sourceUrl": "https://bleeckerstreetmedia.com/the-return",
    "rating": null
  },
  "我的阳光": {
    "text": "冰场上的少年少女结成搭档，朦胧心事随冬雪融化。",
    "kind": "剧情",
    "source": "日本电影数据库公开剧情",
    "sourceUrl": "https://jfdb.jp/en/title/10150",
    "rating": null
  },
  "我生活的两个世界": {
    "text": "聋人家庭长大的青年，在离乡与归来中重新理解母亲。",
    "kind": "剧情",
    "source": "GAGA官方剧情",
    "sourceUrl": "https://www.gaga.co.jp/intls/living-in-two-worlds/",
    "rating": null
  },
  "荆棘天堂": {
    "text": "爱人离世后，青年为共同经营的果园与尊严奋力争夺。",
    "kind": "剧情",
    "source": "GDH官方预告简介",
    "sourceUrl": "https://www.youtube.com/watch?v=hXOgMsyZxxk",
    "rating": null
  },
  "澎堤池": {
    "text": "小镇电台发现语言传播疯狂，密闭空间恐惧不断升级。",
    "kind": "剧情",
    "source": "B站投稿公开简介",
    "sourceUrl": "https://www.bilibili.com/video/BV1kkud6WEbU",
    "rating": null
  },
  "热血高校": {
    "text": "转校生闯入不良少年修罗场，拳拳到肉又热血张扬。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%86%B1%E8%A1%80%E9%AB%98%E6%A0%A1",
    "rating": null
  },
  "热血高校2": {
    "text": "铃兰迎战宿敌凤仙，群像与大规模群架更加酣畅。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E7%86%B1%E8%A1%80%E9%AB%98%E6%A0%A12",
    "rating": null
  },
  "唐人街探案": {
    "text": "落魄警察与天才少年联手，在曼谷笑闹追凶。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%BA%E8%A1%97%E6%8E%A2%E6%A1%88",
    "rating": null
  },
  "唐人街探案2": {
    "text": "纽约悬案牵出全球侦探竞赛，喜剧与推理并行。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%BA%E8%A1%97%E6%8E%A2%E6%A1%882",
    "rating": null
  },
  "我的野蛮女友": {
    "text": "笨拙大学生遇上强势女孩，笑闹背后藏着温柔。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%88%91%E7%9A%84%E9%87%8E%E8%9B%AE%E5%A5%B3%E5%8F%8B",
    "rating": null
  },
  "月球": {
    "text": "月球基地独守三年的工人，逐渐怀疑自己的身份。",
    "kind": "剧情",
    "source": "英文维基百科公开剧情",
    "sourceUrl": "https://en.wikipedia.org/wiki/Moon_(2009_film)",
    "rating": null
  },
  "这个男人来自地球": {
    "text": "一场告别聚会变成思想实验，纯对白也能步步紧逼。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E8%BF%99%E4%B8%AA%E7%94%B7%E4%BA%BA%E6%9D%A5%E8%87%AA%E5%9C%B0%E7%90%83",
    "rating": null
  },
  "蚁人2黄蜂女现身": {
    "text": "蚁人身陷家庭与英雄责任，量子冒险轻松热闹。",
    "kind": "剧情",
    "source": "Marvel官方剧情",
    "sourceUrl": "https://www.marvel.com/movies/ant-man-and-the-wasp",
    "rating": null
  },
  "闪电侠": {
    "text": "闪电侠试图改写过往，却让多个世界陷入碰撞。",
    "kind": "剧情",
    "source": "Warner Bros.官方剧情",
    "sourceUrl": "https://www.warnerbros.com/movies/flash",
    "rating": null
  },
  "银河护卫队": {
    "text": "一群宇宙边缘人被迫组队，嘴炮与热血一样上头。",
    "kind": "剧情",
    "source": "Marvel官方剧情",
    "sourceUrl": "https://www.marvel.com/movies/guardians-of-the-galaxy",
    "rating": null
  },
  "银河护卫队2": {
    "text": "星爵寻找身世答案，团队在亲情考验中继续闹腾。",
    "kind": "剧情",
    "source": "Marvel官方剧情",
    "sourceUrl": "https://www.marvel.com/movies/guardians-of-the-galaxy-vol-2",
    "rating": null
  },
  "银河护卫队3": {
    "text": "护卫队为火箭浣熊背水一战，笑泪与告别都很浓。",
    "kind": "剧情",
    "source": "Marvel官方剧情",
    "sourceUrl": "https://www.marvel.com/movies/guardians-of-the-galaxy-vol-3",
    "rating": null
  },
  "蜘蛛侠平行宇宙": {
    "text": "迈尔斯穿越多重宇宙成长，视觉风格大胆又热血。",
    "kind": "剧情",
    "source": "Sony Pictures官方剧情",
    "sourceUrl": "https://www.sonypictures.com/movies/spidermanintothespiderverse",
    "rating": null
  },
  "查理和巧克力工厂": {
    "text": "贫穷男孩走进奇幻糖果工厂，童趣中带一丝暗黑。",
    "kind": "剧情",
    "source": "中文维基百科公开剧情",
    "sourceUrl": "https://zh.wikipedia.org/wiki/%E6%9F%A5%E7%90%86%E5%92%8C%E5%B7%A7%E5%85%8B%E5%8A%9B%E5%B7%A5%E5%8E%82",
    "rating": null
  },
  "小鬼当家": {
    "text": "小男孩独守大宅智斗笨贼，节日氛围轻松欢乐。",
    "kind": "剧情",
    "source": "英文维基百科公开剧情",
    "sourceUrl": "https://en.wikipedia.org/wiki/Home_Alone",
    "rating": null
  },
  "小鬼当家2": {
    "text": "凯文误闯纽约再遇笨贼，笑料升级也更加温情。",
    "kind": "剧情",
    "source": "英文维基百科公开剧情",
    "sourceUrl": "https://en.wikipedia.org/wiki/Home_Alone_2:_Lost_in_New_York",
    "rating": null
  }
};
