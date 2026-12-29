export const topics = [
  { name: "城市漫遊者", image: "theme-1" },
  { name: "秘境尋蹤人", image: "theme-3" },
  { name: "品味設計家", image: "theme-5" },
  { name: "美食探險記", image: "theme-8" },
  { name: "美學建築誌", image: "theme-2" },
  { name: "慢活生活行", image: "theme-4" },
  { name: "工藝匠心賞", image: "theme-6" },
  { name: "時尚先鋒派", image: "theme-7" },
] as const;

export type Topic = (typeof topics)[number]["name"];

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  /** 內文段落；設計稿有完整版面的文章由 ArticlePrivateIsland 呈現，這裡留空 */
  body: string[];
  topic: Topic;
  /** ISO 日期 */
  date: string;
  image: string;
  tags: string[];
  membersOnly?: boolean;
}

/** 設計稿唯一有完整內頁的文章 */
export const DESIGNED_ARTICLE = "private-island-camping";

const desktop = (name: string) => `/images/desktop/${name}.webp`;

/** 精選文章與延伸閱讀的圖片，手機版另有裁切 */
export const mobileImage = (image: string) =>
  /\/(home\/articles|article\/read)-/.test(image)
    ? image.replace("/desktop/", "/mobile/")
    : undefined;

export const articles: Article[] = [
  {
    slug: DESIGNED_ARTICLE,
    title: "私人島嶼的露營奇遇記",
    excerpt:
      "遠離塵囂,用全新的眼光重塑生活的舒適本味。徜徉在環山綠野間,在這處隱世私家別墅裡,盡情領略池畔優閒時光,任林間微風撫面,聆聽花鳥嘶啞之音,重拾內心深處的寧靜安詳...",
    body: [],
    topic: "秘境尋蹤人",
    date: "2024-05-01",
    image: desktop("home/articles-1"),
    tags: ["秘境尋蹤", "露營點", "山人"],
    membersOnly: true,
  },
  {
    slug: "michelin-secret-craft",
    title: "窺探米其林三星主廚的絕密手藝",
    excerpt:
      "在這間隱世餐廳,來一場味蕾與靈魂的盛宴。幽微燈火下,透過巨匠大師的獨門料理,領略食材中蘊藏的大自然馨香脈絡。營造只屬於你我的私密小宇宙,沉浸其中,品嘗人生至臻至美的風味...",
    body: [
      "餐廳只有八個位子，主廚站在吧台後面，從切菜到擺盤都在客人眼前完成。開場是一碗清湯，他說這碗湯決定了後面每一道菜的鹹淡。",
      "最讓我記得的是一道烤蔬菜。同一種根莖分成三段，各自用不同的火候處理，入口的甜味完全不一樣。他笑說技術沒有祕密，難的是每天都做得一樣。",
      "離開前他送了我一小包自己做的香料鹽，叮嚀回家先試蛋料理。隔天早上我煎了一顆荷包蛋，總算懂他的意思。",
    ],
    topic: "美食探險記",
    date: "2024-04-28",
    image: desktop("home/articles-2"),
    tags: ["餐桌", "主廚", "米其林"],
    membersOnly: true,
  },
  {
    slug: "weekend-camping",
    title: "週末說走就走露營記",
    excerpt:
      "遠離塵囂,用全新的眼光重塑生活的舒適本味。徜徉在環山綠野間,在這處隱世私家別墅裡,盡情領略池畔優閒時光,任林間微風撫面,聆聽花鳥嘶啞之音,重拾內心深處的寧靜...",
    body: [
      "週五下班才決定要去，車上只有兩張椅子、一盞燈和前一晚剩下的咖哩。營地是臨時打電話問到的，老闆說剩一個靠溪的位子，我們馬上訂了。",
      "到的時候天已經黑了，搭帳花了快一個小時。咖哩熱好那一刻，隔壁帳的小朋友跑來問可不可以交換棉花糖，我們就這樣多了一桌朋友。",
      "這趟學到的事：頭燈放在最外面的袋子，營釘多帶四根，其他忘了都還有辦法。",
    ],
    topic: "慢活生活行",
    date: "2024-04-26",
    image: desktop("article/read-1"),
    tags: ["戶外", "露營控", "凹豆"],
  },
  {
    slug: "urban-camping",
    title: "城市野營日記",
    excerpt:
      "終於!我實現了一個看似瘋狂的想法—在熟悉的城市裡野營一晚。說實話,一開始我也有點懷疑自己,畢竟眾目睽睽之下搭帳篷實在有點怪異。不過漸漸地,這股初時的侷促不...",
    body: [
      "我選了河濱一處開放紮營的草地，離家騎車二十分鐘。傍晚有人遛狗、有人練小號，帳篷一搭好，反倒成了大家聊天的話題。",
      "半夜聽得到橋上的車聲，不算安靜，但抬頭看見對岸的燈火倒映在水面，會覺得這座城市有點陌生，也有點可愛。",
      "想試的人記得先查當地的紮營規定，並把垃圾全部帶走。",
    ],
    topic: "城市漫遊者",
    date: "2024-04-22",
    image: desktop("article/read-2"),
    tags: ["戶外", "露營控", "凹豆"],
  },
  {
    slug: "camping-with-pets",
    title: "和寵物去露營 - 大自然之旅的雙倍體驗",
    excerpt:
      "說實話,一開始我有點擔心帶著我的狗狗露營會不會太麻煩。畢竟要照顧牠的飲食起居,還得注意牠的安全。不過這次經驗讓我徹底改觀了!出發前,我特意為狗狗準備了適當...",
    body: [
      "狗狗的行李比我的還多：摺疊水碗、熟悉的毯子、長一點的牽繩，還有一條擦腳毛巾。毯子最重要，鋪進帳篷後牠轉兩圈就躺下了。",
      "早上五點牠把我叫醒，我們沿著林道走到看得見山谷的地方。平常我一定會睡過這段時間。",
      "出發前先問營區是否接受寵物，也確認最近的動物醫院在哪裡，心裡會踏實很多。",
    ],
    topic: "慢活生活行",
    date: "2024-04-18",
    image: desktop("article/read-3"),
    tags: ["戶外", "露營控", "凹豆"],
  },
  {
    slug: "city-bar-ranking",
    title: "城市酒吧人氣榜,盤點當紅熱門酒吧",
    excerpt:
      "從只有六個座位的威士忌吧，到週末總是排隊的調酒店，編輯部花了兩個月，把讀者最常提到的幾間都坐過一輪。",
    body: [
      "這份名單來自讀者投稿，編輯部再各自走訪。我們看三件事：第一杯酒上桌前的等待、店員怎麼推薦，還有一個人坐吧台自不自在。",
      "想安靜聊天，平日九點前進場；想看吧台最忙的樣子，週六十點後再去。",
      "喝酒不開車，也請記得在兩杯之間喝水。",
    ],
    topic: "城市漫遊者",
    date: "2024-04-15",
    image: desktop("home/hots-1"),
    tags: ["夜貓行程", "barhopping", "全台酒吧"],
  },
  {
    slug: "guest-bartending-may",
    title: "你要的調酒師在這裡！五月全台酒吧客座活動整理",
    excerpt:
      "五月是客座調酒的旺季。這篇教你怎麼讀懂客座酒單、什麼時候訂位，以及第一次參加可以點什麼。",
    body: [
      "客座活動通常只有一到兩晚，酒單也比平常短。看不懂酒名沒關係，直接告訴調酒師你喜歡酸一點還是苦一點就好。",
      "熱門場次多半在活動前一週開放訂位，現場候位則以開店後第一個小時最有機會。",
      "場次時間以各酒吧公告為準，出發前先看一眼社群貼文。",
    ],
    topic: "城市漫遊者",
    date: "2024-04-30",
    image: desktop("home/hots-2"),
    tags: ["夜貓行程", "barhopping", "全台酒吧"],
  },
  {
    slug: "tainan-old-house-liquor",
    title: "台南老宅手工酒藏,尋味百年人文釀意",
    excerpt:
      "推開木門，先聞到的是米香。這間老宅的後院排著一整列陶甕，屋主從祖母的筆記本裡，把釀酒的步驟一條條找回來。",
    body: [
      "屋主原本只是想整修老家，拆天花板時翻出一本泛黃的筆記，裡頭記著蒸米的時間和水量。單位全是「碗」和「一支香」，他花了兩年才換算清楚。",
      "釀好的酒不多，大多留給來參觀的客人試喝。他會先請你聞甕口，再講這一甕是哪個季節下的米。",
      "巷子不好停車，建議從大路口走進來，沿路還有兩間老餅舖。",
    ],
    topic: "工藝匠心賞",
    date: "2024-04-12",
    image: desktop("home/hots-3"),
    tags: ["夜貓行程", "barhopping", "全台酒吧"],
    membersOnly: true,
  },
  {
    slug: "taipei-chicken-paitan",
    title: "台北雞白湯拉麵散步地圖",
    excerpt:
      "同樣叫雞白湯，有的濃得能掛在麵上，有的清爽到可以整碗喝完。我們依濃度排了一條散步路線。",
    body: [
      "先從清爽的開始，舌頭才分得出差別。第一碗看湯頭的雞味，第二碗注意麵體，第三碗再挑戰最濃的。",
      "一天三碗太勉強，可以找朋友分著吃，或拆成兩個週末。多數店家中午和晚上之間會休息，路線要避開那段時間。",
    ],
    topic: "美食探險記",
    date: "2024-04-10",
    image: "/images/mobile/home/hots-3.webp",
    tags: ["雞白湯", "拉麵", "台北美食"],
  },
  {
    slug: "ramen-ordering-guide",
    title: "麵硬、湯濃、油少？拉麵點餐一次看懂",
    excerpt:
      "第一次走進拉麵店，最怕站在食券機前面發呆。這篇把常見的選項整理成一張小抄。",
    body: [
      "麵的硬度影響你有多少時間慢慢吃。麵條細又想拍照，就選硬一點；粗麵照店家建議即可。",
      "湯太鹹可以請店家加清湯，多數店都願意幫忙。加麵的時機抓在碗裡剩三分之一的時候，湯還夠熱。",
    ],
    topic: "美食探險記",
    date: "2024-04-06",
    image: "/images/mobile/home/hots-3.webp",
    tags: ["雞白湯", "拉麵", "台北美食"],
  },
  {
    slug: "late-night-ramen",
    title: "加班後的那碗麵，台北深夜拉麵筆記",
    excerpt:
      "十點後還亮著燈的拉麵店，坐著穿西裝的人、剛下班的廚師，和像我一樣不想直接回家的人。",
    body: [
      "深夜的店比較安靜，師傅也有空多說兩句。有位老闆告訴我，最後一鍋湯最濃，熟客都在等這一刻。",
      "想去之前先確認最後點餐時間，它通常比打烊早半小時。",
    ],
    topic: "美食探險記",
    date: "2024-04-02",
    image: "/images/mobile/home/hots-3.webp",
    tags: ["雞白湯", "拉麵", "台北美食"],
  },
  {
    slug: "maldives-island-guide",
    title: "浪漫馬爾地夫，選島入住攻略",
    excerpt:
      "一座島通常就是一間飯店，選島等於選了整趟旅行的樣子。先想好你要的是浮潛、水屋還是安靜。",
    body: [
      "第一個要看的是交通：離機場近的島搭快艇，遠的要轉水上飛機，而水上飛機只在白天飛。抵達時間太晚，可能得先在機場附近住一晚。",
      "喜歡浮潛就找房間外有珊瑚礁的島，喜歡沙灘散步就避開礁石多的那一側。餐費差異很大，訂房時把用餐方案一起比較。",
    ],
    topic: "秘境尋蹤人",
    date: "2024-03-29",
    image: "/images/mobile/home/hots-4.webp",
    tags: ["熱帶國家", "海邊", "無敵海景"],
  },
  {
    slug: "bali-budget-guide",
    title: "峇里島深度玩法花費懶人包",
    excerpt:
      "把預算分成住宿、包車和吃飯三塊，再決定哪一塊要多花一點，行程就不會越排越貴。",
    body: [
      "島上移動最花時間。我們的做法是南邊住兩晚、烏布住三晚，每個區域只排附近的點，包車只用在換飯店那天。",
      "路邊小店的飯和海景餐廳的甜點都值得吃，一天各選一次，錢包和胃都剛好。",
    ],
    topic: "慢活生活行",
    date: "2024-03-25",
    image: desktop("home/projects-4"),
    tags: ["熱帶國家", "海邊", "無敵海景"],
  },
  {
    slug: "cebu-diving-beginner",
    title: "宿霧潛水新手入門指南",
    excerpt:
      "不會游泳可以潛水嗎？第一次下水要準備什麼？教練最常被問的問題，一次整理給你。",
    body: [
      "體驗潛水全程有教練陪同，會先在淺水練習呼吸和排除面鏡積水。緊張很正常，先把上升、下潛和「有問題」這三個手勢記熟。",
      "感冒或鼻塞時不要下水，潛水後也要預留足夠的時間再搭飛機，細節請依教練和潛水機構的指示。",
    ],
    topic: "秘境尋蹤人",
    date: "2024-03-20",
    image: "/images/mobile/home/hots-4.webp",
    tags: ["熱帶國家", "海邊", "無敵海景"],
  },
  {
    slug: "tokyo-72-hours",
    title: "72小時東京遊走 - 當個時尚東京通",
    excerpt:
      "三天兩夜，不排清單，只選三個街區。每個街區留一整個下午，讓自己有時間迷路。",
    body: [
      "第一天看古著，第二天看選物店，第三天留給一間想慢慢逛的書店。店多半十一點後才開門，早上拿來吃早餐剛好。",
      "行李箱去程只裝一半。回程塞滿的，通常都是出發前沒想過會買的東西。",
    ],
    topic: "時尚先鋒派",
    date: "2024-03-16",
    image: "/images/mobile/home/hots-5.webp",
    tags: ["說走就走", "出國玩", "東亞"],
  },
  {
    slug: "bangkok-48-hours",
    title: "48小時曼谷遊玩全攻略",
    excerpt:
      "週五晚上飛、週日晚上回。兩天的曼谷要玩得開心，關鍵是避開塞車，還有中午待在室內。",
    body: [
      "住在捷運站旁邊，能省下大半的塞車時間。上午看寺廟，中午進商場吹冷氣，傍晚再搭船過河。",
      "夜市選一個就好，空著肚子去。進寺廟記得穿過膝的褲裙，肩膀也要蓋住。",
    ],
    topic: "城市漫遊者",
    date: "2024-03-12",
    image: "/images/mobile/home/hots-5.webp",
    tags: ["說走就走", "出國玩", "東亞"],
  },
  {
    slug: "tokyo-sakura-weekend",
    title: "三天兩夜賞櫻微醺東京",
    excerpt:
      "白天坐在樹下野餐，晚上沿著河走。花期只有一週左右，行程要留一點彈性。",
    body: [
      "機票訂好後，花不一定準時開。我們準備了早開和晚開兩份名單，出發前兩天看預報再決定。",
      "野餐墊、濕紙巾和垃圾袋先在便利商店買齊。公園規定不同，有些地方不能喝酒，入口的告示要先看。",
    ],
    topic: "慢活生活行",
    date: "2024-03-08",
    image: "/images/mobile/home/hots-5.webp",
    tags: ["說走就走", "出國玩", "東亞"],
  },
  {
    slug: "michelin-chef-legends",
    title: "米其林三星主廚的那些絕活傳奇",
    excerpt:
      "有人能用手背測油溫，有人只聽聲音就知道魚熟了沒。廚房裡的絕活，都是從很無聊的練習開始的。",
    body: [
      "一位副主廚說，他入行第一年只做一件事：切蔥。切到主廚點頭為止，沒有人告訴他標準是什麼。",
      "後來他帶新人，也從切蔥開始，只是多了一句說明：蔥的寬度，決定它在湯裡能撐多久。",
    ],
    topic: "美食探險記",
    date: "2024-03-05",
    image: desktop("home/life-1"),
    tags: ["餐桌", "主廚", "米其林"],
  },
  {
    slug: "chengdu-sichuan-flavors",
    title: "探秘成都的地道川味秘技與魅力",
    excerpt:
      "川菜不等於辣。跟著市場裡的攤販走一圈，會先認識十幾種香味，最後才輪到辣椒。",
    body: [
      "清晨的市場，賣花椒的阿姨抓一把讓我聞，青花椒像柑橘皮，紅花椒沉一些。她說買花椒要看顏色，更要相信鼻子。",
      "回到廚房，師傅把豆瓣醬炒到油色轉紅才下別的料。這一步急不得，香味就藏在那幾分鐘裡。",
    ],
    topic: "美食探險記",
    date: "2024-03-01",
    image: desktop("home/life-1"),
    tags: ["餐桌", "旅行味道"],
  },
  {
    slug: "italian-winemaker",
    title: "義大利釀酒師對於酒的堅持執著",
    excerpt:
      "他不肯告訴我今年的酒好不好，只帶我去看土。「答案在這裡，」他踢了踢腳邊的石頭。",
    body: [
      "酒莊不大，一家人從採收做到貼標。收成那幾週，連讀小學的女兒都有工作，負責在推車上寫日期。",
      "我問他為什麼不擴大規模，他說現在的大小，剛好是他一天能走完的距離。",
    ],
    topic: "工藝匠心賞",
    date: "2024-02-26",
    image: desktop("home/life-1"),
    tags: ["餐桌", "旅行味道"],
  },
  {
    slug: "fashion-master-aesthetics",
    title: "解構教主級時裝設計大師的獨特美學",
    excerpt:
      "把西裝的內裡翻到外面，讓縫線變成裝飾。看懂解構時裝，可以從一件外套的反面開始。",
    body: [
      "展場第一件作品只有半件外套，另一半是紙版。策展人說，這是要讓人看見衣服原本怎麼長出來的。",
      "下次逛街不妨翻一翻衣服的內側。收邊、襯布和縫份，往往比標籤更能說明它的來歷。",
    ],
    topic: "時尚先鋒派",
    date: "2024-02-22",
    image: desktop("home/life-2"),
    tags: ["看展", "時裝"],
  },
  {
    slug: "contemporary-photographers",
    title: "當代攝影師鏡頭中的光影離奇",
    excerpt:
      "同一扇窗，他拍了一整年。照片裡沒有人，卻看得出季節、天氣，還有他那天的心情。",
    body: [
      "展間的燈光刻意調暗，照片得靠近才看得清楚。看到第三張時，我才發現牆上的影子一直在移動。",
      "攝影師說他不等奇蹟，只等下午四點。想練習的人，可以從家裡最常被忽略的角落開始。",
    ],
    topic: "美學建築誌",
    date: "2024-02-18",
    image: desktop("home/life-2"),
    tags: ["看展", "攝影"],
  },
  {
    slug: "medieval-summer-exhibition",
    title: "帶你穿縮中世紀，夏季文藝復興展",
    excerpt:
      "從祭壇畫到手抄本，這檔展覽把幾百年的變化放進六個展間。看之前，先記住三個小細節。",
    body: [
      "留意畫裡的手、衣服的皺褶和背景的窗戶。越往後面的展間走，這三個地方會越來越像真的。",
      "語音導覽值得租，全程大約一個半小時。平日下午人最少，可以站在喜歡的畫前面久一點。",
    ],
    topic: "美學建築誌",
    date: "2024-02-14",
    image: desktop("home/life-2"),
    tags: ["看展", "文藝復興"],
  },
  {
    slug: "patagonia-end-of-world",
    title: "遠離喧囂,偶探巴塔哥尼亞終界",
    excerpt:
      "風大到要側著身體走路。站在冰川前面，聽見遠處傳來像打雷的聲音，那是冰裂開了。",
    body: [
      "這裡的天氣一小時變三次，嚮導要我們永遠多帶一件外套。早上出發時下雨，中午就曬到脫帽子。",
      "營地晚上沒有網路，大家圍著爐子交換路線和餅乾。回來之後，最想念的是那種只需要擔心天氣的日子。",
    ],
    topic: "秘境尋蹤人",
    date: "2024-02-10",
    image: desktop("home/life-3"),
    tags: ["出國玩", "健行"],
  },
  {
    slug: "tokyo-minimal-six-wards",
    title: "東京深度六區,帶你細品極簡魅力",
    excerpt:
      "一間只賣白襯衫的店、一間只有四張椅子的咖啡館。這趟東京，我們只找東西很少的地方。",
    body: [
      "東西少，選擇就清楚。白襯衫店的店員只問一句：你穿它的時候多半在做什麼？然後拿出兩件。",
      "六個區分三天走，一天兩區。店面都不大，進門前先看有沒有排隊動線，拍照也先問過。",
    ],
    topic: "品味設計家",
    date: "2024-02-06",
    image: desktop("home/life-3"),
    tags: ["出國玩", "東亞", "選物"],
  },
  {
    slug: "eastern-europe-night-market",
    title: "專賣奇珍異寶的東歐地下夜市",
    excerpt:
      "手電筒是這裡的必需品。攤位擺著舊相機、軍用水壺和沒有人認得的鑰匙，每件都附一個故事。",
    body: [
      "市集在廢棄的地下道裡，每月只開一次。老闆們不太主動招呼，但只要你拿起東西，他就會開始講它的來歷。",
      "我買了一把打不開任何門的鑰匙。攤主說沒關係，它在等一扇門。",
    ],
    topic: "工藝匠心賞",
    date: "2024-02-02",
    image: desktop("home/life-3"),
    tags: ["出國玩", "選物"],
  },
  {
    slug: "family-camping-checklist",
    title: "親子露營要帶什麼？",
    excerpt:
      "帶小孩露營，行李的重點是「少哭一次」。備用襪子、熟悉的點心和一盞小夜燈，比新帳篷管用。",
    body: [
      "先列出小孩一天會做的事，再倒推要帶什麼。襪子至少三雙，濕了就換；點心帶平常吃的，不要在山上嘗試新口味。",
      "讓孩子負責一件小事，例如保管手電筒。他會很認真，你也少找一樣東西。",
    ],
    topic: "慢活生活行",
    date: "2024-01-28",
    image: desktop("home/projects-1"),
    tags: ["戶外", "露營控", "親子"],
  },
  {
    slug: "bedroom-makeover",
    title: "質感房間改造攻略！",
    excerpt:
      "租屋處也能改。從燈光、布料和植物下手，不動牆壁，搬家時還能全部帶走。",
    body: [
      "先把天花板的大燈關掉，換成兩盞立燈，房間馬上不一樣。接著處理面積最大的布料：床單、窗簾和地毯，顏色控制在三種以內。",
      "植物挑一盆耐陰的就夠了，放在每天會看到的地方，才不會忘記澆水。",
    ],
    topic: "品味設計家",
    date: "2024-01-24",
    image: desktop("home/projects-2"),
    tags: ["居家", "選物"],
  },
  {
    slug: "mountain-girl-hiking-notes",
    title: "山女孩的健行筆記",
    excerpt:
      "第一座山我走到一半就想下山。現在背包裡固定放著一本小筆記，記下每次覺得撐不下去的地方。",
    body: [
      "翻回去看，我想放棄多半是因為鞋子磨腳、水帶太少或早餐沒吃。這些都能在出發前解決。",
      "新手可以從兩小時內來回的步道開始，出門前告訴家人路線，並設好回頭時間。",
    ],
    topic: "秘境尋蹤人",
    date: "2024-01-20",
    image: desktop("home/projects-3"),
    tags: ["戶外", "健行"],
  },
  {
    slug: "family-seaside-spots",
    title: "適合溜小孩的海邊景點推薦",
    excerpt:
      "有廁所、有遮蔭、有平緩的沙灘。我們用這三個條件重新看海邊，留下幾種適合小孩的類型。",
    body: [
      "潮間帶適合愛問問題的孩子，退潮前一小時到最剛好。沙灘適合愛挖洞的孩子，記得帶替換衣物和一桶清水。",
      "下水前看警示旗和浪況，大人隨時待在伸手可及的距離。",
    ],
    topic: "慢活生活行",
    date: "2024-01-16",
    image: desktop("home/projects-4"),
    tags: ["海邊", "無敵海景", "親子"],
  },
];

export function getArticle(slug: string): Article {
  const article = articles.find((item) => item.slug === slug);
  if (!article) throw new Error(`找不到文章：${slug}`);
  return article;
}

export const articlePath = (slug: string) => `/articles/${slug}`;
export const tagPath = (tag: string) => ({ path: "/articles", query: { tag } });
export const topicPath = (topic: string) => ({
  path: "/articles",
  query: { topic },
});

export function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${year} / ${month} / ${day}`;
}
