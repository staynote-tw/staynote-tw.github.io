/**
 * 旅人住宿避雷筆記 — 資料與分潤連結設定檔
 * ------------------------------------------------------------
 * 修改指南：
 * 1. 先在下方 config.tripAffiliate 填入你的 Trip.com Allianceid 與 SID。
 * 2. 最穩的做法：直接從 Trip.com 聯盟後台為每間飯店產生專屬連結，
 *    貼進對應飯店的 tripUrl 欄位（不要刪減網址內的參數）。
 * 3. 若某間飯店暫時只填空字串 ""，系統會自動產生 Trip.com 搜尋連結，
 *    並自動掛上你的 Allianceid、sid 與動態來源標記 ouid。
 */

window.TRIP_NOTE_DATA = {
  config: {
    siteTitle: "旅人住宿避雷筆記",
    subtitle:
      "不接業配、不放修圖照，只整理自由行反覆驗證過的「車站好走、推大行李不崩潰、踩雷點先講清楚」住宿清單。",
    version: "v1.2.2 | 2026-12-10",
    threadsHandle: "@your_threads_id",
    tripAffiliate: {
      // Trip.com 聯盟後台編號（已綁定）
      allianceId: "11233174",
      defaultSid: "335082392",
      ouidPrefix: "tripnote",
    },
  },
  cities: [
    {
      id: "tokyo",
      name: "東京",
      enName: "Tokyo",
      tagline: "主力高單價戰區：挑對車站出口與房內動線，比省幾百元更重要",
      strategyNote:
        "脆上詢問度最高且房價單價高，是分潤核心。建議先看「機場進出路線」與「28 吋行李箱能否同時攤開」。",
      guideTips: [
        "看距離不要只看地圖直線距離：優先確認是否有「電梯出口」或地下連通道，帶長輩或推雙人推車差很多。",
        "東京市區商務旅館標準雙人房常見 12–14 平方公尺，若帶兩個 28 吋以上大行李箱，優先選 18 平方公尺以上或可寄放行李的館別。",
        "去成田機場選上野 / 日暮里（Skyliner 直達約 40 分鐘），去羽田選淺草線 / 品川沿線，拖行李轉乘最輕鬆。",
        "入住前在 Trip.com 看清楚房型是「吸菸房還是禁菸房」與「獨立衛浴 / 乾濕分離」標示，避免現場溝通落差。",
      ],
      filters: ["全部", "機場直達", "親子友善", "大行李好攤", "商圈好逛", "高CP值"],
      hotels: [
        {
          id: "tokyo-ueno-mitsui",
          name: "三井花園飯店上野",
          enName: "Mitsui Garden Hotel Ueno",
          area: "上野（JR / 地下鐵 / 京成上野）",
          transit: "JR 上野站淺草口步行約 2 分鐘、京成上野站步行約 6 分鐘",
          verdict: "成田機場 Skyliner 進出的最穩第一站，動線單純不迷路",
          pros: [
            "往返成田機場搭 Skyliner 幾乎不用換車，帶長輩與大件行李體力消耗最小。",
            "周邊阿美橫丁、超商、藥妝與早午餐選擇密集，第一天或最後一天採買補貨最順。",
            "連鎖品質穩定、櫃檯處理寄放行李與備品補給流暢，新手自由行容錯率高。",
          ],
          pitfall:
            "基本雙人房空間在東京屬於標準偏緊湊；若兩人都帶 28 吋硬殼箱，建議選較高坪數房型或善用床底收納。",
          bestFor: "成田機場進出 / 親子與帶長輩 / 首訪東京怕迷路",
          priceRange: "參考價位帶：約 NT$4,800–8,200 / 晚（淡旺季與賞櫻期浮動）",
          tags: ["機場直達", "親子友善", "商圈好逛"],
          searchKeyword: "Mitsui Garden Hotel Ueno Tokyo",
          tripUrl: "https://tw.trip.com/hotels/tokyo-hotel-detail-693895/mitsui-garden-hotel-ueno-tokyo/",
        },
        {
          id: "tokyo-asakusa-tobu",
          name: "淺草東武飯店",
          enName: "Asakusa Tobu Hotel",
          area: "淺草（東武淺草站 / 都營淺草線）",
          transit:
            "東武淺草站正對面、銀座線淺草站 7 號出口約 1 分鐘、都營淺草線 A5 出口約 3 分鐘（拖大行李改走 A2b 電梯口）",
          verdict:
            "淺草地點無可挑剔，但帶 28 吋大行李建議直接鎖定「Corner Twin B 轉角雙床房 B」",
          pros: [
            "轉角雙床房 B 約 28㎡，28 吋行李箱完全攤開後仍保有順暢走道。",
            "廁所、洗手台與浴室三點分離，浴缸尺寸比一般東京商務旅館舒服許多。",
            "都營淺草線直通羽田與成田方向，雷門與仲見世通都在下樓步行範圍。",
          ],
          pitfall:
            "最近的銀座線 7 號出口通道較窄且有樓梯，拖 28 吋大箱別硬走，請改走有電梯的 A2b 出口（多走幾分鐘）；另外一般標準房地面空間偏小，行李需塞床下。",
          bestFor: "第一次東京自由行 / 想住淺草雷門旁 / 重視機場直達與獨立大浴缸",
          priceRange:
            "參考價位帶：一般房約 NT$4,900–6,200 / 晚；轉角雙床房 B 約 NT$5,800–8,800 / 晚（旺季可能破萬）",
          tags: ["機場直達", "大行李好攤", "親子友善"],
          searchKeyword: "Asakusa Tobu Hotel Tokyo",
          tripUrl: "https://tw.trip.com/hotels/tokyo-hotel-detail-56177114/asakusa-tobu-hotel/",
        },
        {
          id: "tokyo-shinjuku-gracery",
          name: "新宿格拉斯麗飯店",
          enName: "Hotel Gracery Shinjuku",
          area: "新宿東口（歌舞伎町地標區）",
          transit: "JR 新宿站東口步行約 5 分鐘、西武新宿站步行約 3 分鐘",
          verdict: "地標哥吉拉飯店，全室獨立衛浴＋採買宵夜無敵，但挑選要看同行對象",
          pros: [
            "標準房即配備日系最受歡迎的獨立浴缸與洗浴分離設計，逛街走一天回來泡澡非常回血。",
            "樓下與周邊藥妝、燒肉、拉麵、唐吉訶德 24 小時營業，買滿直接回飯店放戰利品。",
            "新宿站匯聚 JR、小田急、京王與利木津巴士，隔天要跑河口湖、箱根或川越超方便。",
          ],
          pitfall:
            "位處歌舞伎町核心，夜間街口人潮複雜且偶有喧鬧；帶小小孩的親子家庭或淺眠者建議優先考量上野或東京車站。",
          bestFor: "愛逛街吃宵夜 / 年輕好友與情侶 / 需要新宿轉乘郊區",
          priceRange: "參考價位帶：約 NT$5,200–9,000 / 晚（淡旺季浮動）",
          tags: ["商圈好逛", "大行李好攤"],
          searchKeyword: "Hotel Gracery Shinjuku Tokyo",
          tripUrl: "https://tw.trip.com/hotels/tokyo-hotel-detail-938883/hotel-gracery-shinjuku/",
        },
        {
          id: "tokyo-yaesu-karaksa",
          name: "東京車站唐草飯店",
          enName: "karaksa hotel TOKYO STATION",
          area: "東京站八重洲 / 日本橋",
          transit: "JR 東京站八重洲北口步行約 5 分鐘、日本橋站步行約 4–6 分鐘",
          verdict:
            "新幹線、機場巴士與跨城移動基地，建議訂 Standard Twin 標準雙床房（21.3–22.3㎡）",
          pros: [
            "標準雙床房達 21.3–22.3㎡，大行李箱可完全攤開，館內另提供迎賓飲料與零食。",
            "淋浴、洗手台、廁所三點分開，兩人早上梳洗互不搶浴室。",
            "提供三人、四人及連通房配置，親子家庭或親友同行不必被迫拆開住。",
          ],
          pitfall:
            "早餐偏簡單且用餐區不大，尖峰時段容易擁擠；更重要的是多數房型僅有淋浴間、沒有浴缸，每天一定要泡澡的人請避開。",
          bestFor: "首次東京自由行 / 搭新幹線跑外縣市 / 帶長輩與小孩需要連通房",
          priceRange:
            "參考價位帶：淡季平日約 NT$5,400–7,000 / 晚，週末與旺季約 NT$7,000–9,500+（浮動）",
          tags: ["親子友善", "大行李好攤", "機場直達"],
          searchKeyword: "karaksa hotel TOKYO STATION",
          tripUrl: "https://tw.trip.com/hotels/tokyo-hotel-detail-32532420/karaksa-hotel-tokyo-station/",
        },
        {
          id: "tokyo-vessel-ueno-iriya",
          name: "上野入谷站前船舶飯店",
          enName: "VESSEL INN UENO IRIYA EKIMAE",
          area: "上野北側 / 入谷站前",
          transit:
            "東京 Metro 日比谷線入谷站 3、4 號出口步行約 1–2 分鐘（拖行李請依行車方向選電梯出口）",
          verdict:
            "價格親民＋免費宵夜茶泡飯的上野外圍神店，但大行李務必指定 Twin Room 雙床房",
          pros: [
            "雙床房 19–23㎡，可同時攤開兩個 28 吋行李箱，平價帶中空間表現極佳。",
            "晚間提供免費茶泡飯宵夜，公共空間另有免費迎賓飲品，回飯店很有記憶點。",
            "周邊為單純住宅區夜晚安靜；搭日比谷線一站到上野，去淺草、秋葉原也順。",
          ],
          pitfall:
            "全館基本上只有 1 部電梯，入住、退房與早餐尖峰需排隊；且低價單人/雙人房僅 13–17㎡，誤訂會打不開大行李。",
          bestFor: "預算優先高 CP 值派 / 行程集中上野・淺草・秋葉原 / 喜歡安靜住宅區",
          priceRange:
            "參考價位帶：雙床房淡季約 NT$2,400–3,800 / 晚，週末與旺季約 NT$3,800–5,000+（浮動）",
          tags: ["高CP值", "大行李好攤", "親子友善"],
          searchKeyword: "VESSEL INN UENO IRIYA EKIMAE Tokyo",
          tripUrl: "https://tw.trip.com/hotels/tokyo-hotel-detail-56184061/vessel-inn-ueno-iriya-station/",
        },
      ],
    },
    {
      id: "osaka",
      name: "大阪",
      enName: "Osaka",
      tagline: "新手與親子最大宗：難波掃貨便利 vs. 梅田轉乘京都神戶不淋雨",
      strategyNote:
        "關西自由行必問住宿區。難波適合關西機場南海電鐵直達＋狂買藥妝；梅田適合多天跑京都、神戶或奈良。",
      guideTips: [
        "難波區域分「南海難波」與「JR/地鐵難波」，搭南海電鐵來回關西機場建議選離南海出口 5 分鐘內的飯店。",
        "帶大行李走地下街請善用百貨或地鐵電梯（如高島屋或難波 WALK 電梯口），避開純樓梯出口。",
        "打算跨京都、神戶與環球影城多次換車，住 JR 大阪（梅田）一帶通常比住心齋橋省下大量地鐵轉乘。",
        "環球影城建議至少住 1 晚園前飯店或前一晚提前踩點，否則早上擠 JR 夢咲線加上排隊入園非常耗體力。",
      ],
      filters: ["全部", "機場直達", "親子友善", "購物美食", "環球影城", "大行李好攤"],
      hotels: [
        {
          id: "osaka-gracery-namba",
          name: "格拉斯麗大阪難波飯店",
          enName: "Hotel Gracery Osaka Namba",
          area: "難波 / OCAT 機場巴士旁",
          transit: "四橋線難波站步行約 1 分鐘、南海難波站步行約 7 分鐘",
          verdict: "獨立衛浴＋機場巴士站就在旁邊，兼顧安靜與難波採買機能",
          pros: [
            "緊鄰 OCAT 機場巴士總站，拖著滿手戰利品搭利木津巴士去關西機場幾乎免走遠路。",
            "承襲格拉斯麗系列優點，浴室採獨立洗浴分離設計，洗澡與如廁互不打擾。",
            "隔著馬路進入道頓堀、心齋橋商圈只要幾分鐘，但飯店周邊夜晚比心齋橋主街安靜許多。",
          ],
          pitfall:
            "若搭南海電鐵前往關西機場，需拖行李走過難波地下街約 7–10 分鐘；改搭 OCAT 巴士會輕鬆很多。",
          bestFor: "搭機場巴士或重視衛浴分離 / 喜歡安靜睡覺又能逛難波",
          priceRange: "參考價位帶：約 NT$3,600–6,400 / 晚（淡旺季浮動）",
          tags: ["機場直達", "購物美食", "親子友善"],
          searchKeyword: "Hotel Gracery Osaka Namba",
          tripUrl: "https://tw.trip.com/hotels/osaka-hotel-detail-692238/hotel-gracery-osaka-namba/",
        },
        {
          id: "osaka-namba-oriental",
          name: "難波東方飯店",
          enName: "Namba Oriental Hotel",
          area: "千日前 / 南海難波核心",
          transit: "南海難波站、地鐵難波站步行約 4–5 分鐘",
          verdict: "下樓即商店街與黑門市場生活圈，房間在難波區算寬敞好攤行李",
          pros: [
            "正處難波千日前商店街內，下雨天從車站有遮雨路線可走，樓下餐廳與藥妝店密布。",
            "標準房型坪數在市區同級飯店中表現不錯，帶兩個大行李箱仍有餘裕整理。",
            "中庭設計把喧鬧隔在外面，不少家庭與長輩團回訪率高。",
          ],
          pitfall:
            "館齡相對較久，部分舊標準房裝潢偏傳統；下訂時建議優先挑選「翻新房型」或較新樓層。",
          bestFor: "首次大阪自由行 / 想下樓就吃章魚燒與買藥妝 / 家庭旅遊",
          priceRange: "參考價位帶：約 NT$4,200–7,200 / 晚（淡旺季浮動）",
          tags: ["機場直達", "購物美食", "親子友善", "大行李好攤"],
          searchKeyword: "Namba Oriental Hotel Osaka",
          tripUrl: "https://tw.trip.com/hotels/osaka-hotel-detail-691680/namba-oriental-hotel/",
        },
        {
          id: "osaka-granvia",
          name: "大阪格蘭比亞大飯店",
          enName: "Hotel Granvia Osaka",
          area: "梅田（JR 大阪站共構）",
          transit: "JR 大阪站直結（出站即進飯店電梯，零日曬雨淋）",
          verdict: "關西跨城神級基地：每天跑京都、神戶、姬路或環球影城都不想換飯店首選",
          pros: [
            "直接跟 JR 大阪站共構，雨天或推雙寶、長輩行李完全不淋雨也不用在街上找路。",
            "樓下與周邊就是大丸、LUCUA、阪急百貨與利木津巴士站，逛街吃飯高度集中。",
            "JR 搭車直達京都只要約 30 分鐘、直達環球影城約 11 分鐘，行程彈性極大。",
          ],
          pitfall:
            "JR 大阪站 / 梅田地下城像迷宮一樣複雜，第一次進站務必記住「中央南口 / 大丸百貨方向」才不會迷路；房價也比一般商旅高一階。",
          bestFor: "跨京阪神多日放射狀玩法 / 帶長輩與怕下雨 / 高效率行程",
          priceRange: "參考價位帶：約 NT$4,600–8,200 / 晚（淡旺季浮動）",
          tags: ["親子友善", "購物美食", "機場直達"],
          searchKeyword: "Hotel Granvia Osaka",
          tripUrl: "https://tw.trip.com/hotels/osaka-hotel-detail-690230/hotel-granvia-osaka/",
        },
        {
          id: "osaka-park-front-usj",
          name: "日本環球影城園前飯店",
          enName: "The Park Front Hotel at Universal Studios Japan",
          area: "環球影城正門口",
          transit: "JR 環球城站步行約 1 分鐘、環球影城大門步行約 1 分鐘",
          verdict: "離影城大門最近的一排飯店，早起排隊衝任天堂園區省掉半條命",
          pros: [
            "真正位於影城園區正前方，早上寄放行李後就能直接去排入園，晚上看完遊行散場秒回房間躺平。",
            "樓下與飯店內就有超商、餐廳與 CityWalk，玩累不怕找不到吃的。",
            "高樓層樂園景觀房與三人/四人家庭房選擇多，衛浴空間對親子洗澡很友善。",
          ],
          pitfall:
            "周邊餐飲與房價都屬觀光區定價；建議排「環球影城前後 1–2 晚」入住即可，市區採買日再搬回難波或梅田。",
          bestFor: "有排環球影城行程 / 帶小孩衝早鳥入園 / 不想散場擠電車",
          priceRange: "參考價位帶：約 NT$5,200–11,000 / 晚（依入園淡旺季大幅浮動）",
          tags: ["環球影城", "親子友善"],
          searchKeyword: "The Park Front Hotel at Universal Studios Japan",
          tripUrl: "https://tw.trip.com/hotels/osaka-hotel-detail-934375/the-park-front-hotel-at-universal-studios-japan/",
        },
        {
          id: "osaka-intergate-umeda",
          name: "大阪梅田英特格飯店",
          enName: "Hotel Intergate Osaka Umeda",
          area: "西梅田 / 機場巴士生活圈",
          transit: "四橋線西梅田站 10 號出口步行約 3 分鐘、JR 大阪站櫻橋口步行約 5 分鐘",
          verdict:
            "梅田交通＋免費 Lounge 宵夜＋大浴場三合一，建議訂 Superior Twin 高級雙床房（25㎡）",
          pros: [
            "高級雙床房達 25㎡，床邊空間足以同時攤開兩個大型行李箱。",
            "從下午點心、傍晚飲品到夜間茶泡飯的免費 Lounge 誠意滿滿，館內還附大浴場泡湯。",
            "靠近機場利木津巴士站，搭 JR 往返京都、神戶與環球影城動線極順。",
          ],
          pitfall:
            "同為 25㎡ 的高級雙床房分『僅淋浴間（Shower Booth）』與『獨立浴室含浴缸（Separate Shower and Tub）』兩種，下訂務必核對房型文字；初訪梅田地下街也容易迷路。",
          bestFor: "住梅田跑京阪神 / 愛泡大浴場與吃免費宵夜 / 重視新穎現代質感",
          priceRange:
            "參考價位帶：淡季約 NT$3,500–5,000 / 晚，週末與旺季約 NT$5,000–7,000+（浮動）",
          tags: ["機場直達", "購物美食", "大行李好攤"],
          searchKeyword: "Hotel Intergate Osaka Umeda",
          tripUrl: "https://tw.trip.com/hotels/osaka-hotel-detail-69537613/hotel-intergate-osaka-umeda/",
        },
        {
          id: "osaka-omo7-hoshino",
          name: "OMO7 大阪 by 星野集團",
          enName: "OMO7 Osaka by Hoshino Resorts",
          area: "新今宮 / 新世界（星野集團旗艦）",
          transit:
            "JR 新今宮站東出口、南海新今宮站北出口步行約 2 分鐘；動物園前站 6 號出口約 3 分鐘",
          verdict:
            "基本房 29㎡ 超大空間＋免費環球接駁車，但訂前須先評估新今宮夜間街區氛圍",
          pros: [
            "基本雙床房就有約 29㎡，兩個 28 吋行李箱全開仍寬敞，親子與三人以上同行超舒適。",
            "南海電鐵直達關西機場，往北一站即達難波，交通效率極高。",
            "提供免費環球影城接駁巴士、大片草皮庭園與晚間限定活動，待在飯店本身就像景點。",
          ],
          pitfall:
            "新今宮一帶入夜後的街景與治安觀感評價兩極，晚上回飯店建議一律走車站前大路、勿鑽小巷；另早餐與湯屋多半需額外加價。",
          bestFor: "帶小孩親子家庭 / 三人以上好友 / 要去環球影城＋極度重視大房間",
          priceRange:
            "參考價位帶：淡季約 NT$4,200–6,000 / 晚，週末與旺季約 NT$6,000–8,500+（早餐與湯屋另計）",
          tags: ["機場直達", "親子友善", "環球影城", "大行李好攤"],
          searchKeyword: "OMO7 Osaka by Hoshino Resorts",
          tripUrl: "https://tw.trip.com/hotels/osaka-hotel-detail-70012217/omo7-osaka-by-hoshino-resorts/",
        },
      ],
    },
    {
      id: "taiwan",
      name: "台灣",
      enName: "Taiwan",
      tagline: "精準突擊戰區：專打台北大巨蛋＆高雄巨蛋/世運演唱會搶房，以及連假親子泡湯剛需",
      strategyNote:
        "台灣平日旅宿選擇多較難靠普通貼文爆單，但「演唱會散場走路回飯店」與「連假不踩雷親子泡湯」在脆上決策極快、很好出單。",
      guideTips: [
        "搶演唱會住宿（尤其高雄巨蛋、世運主場館）先看「散場步行或捷運 1–2 站距離」，散場時叫車通常會等 40 分鐘以上。",
        "台灣連假房價落差大，越早透過訂房網鎖定「可免費取消」的早鳥價越安全，決定成行再檢視最新價格。",
        "帶小孩或長輩挑台灣飯店，重點看「是否好停車」「樓下有無百貨/超商」與「房間濕氣/隔音評價」，避開純看網美照踩雷。",
        "演唱會訂房不要只看最低價：務必確認方案是否為『可免費取消』與免費取消截止日，並核對房型是否為『無窗房』。",
      ],
      filters: ["全部", "台北大巨蛋", "高雄演唱會", "高CP值", "親子渡假", "泡湯首選"],
      hotels: [
        {
          id: "tw-taipei-united",
          name: "國聯大飯店",
          enName: "United Hotel Taipei",
          area: "台北大巨蛋正對面 / 國父紀念館站",
          transit:
            "捷運國父紀念館站 1 號出口步行約 1 分鐘；大巨蛋散場過馬路步行約 2–5 分鐘免擠捷運",
          verdict: "台北大巨蛋正對面的「散場最快」首選，完全免排捷運散場人潮",
          pros: [
            "過馬路即達台北大巨蛋，散場四萬人再擠都能直接走回飯店。",
            "房間相對寬敞、部分房型可遠眺台北 101，館內附健身房與三溫暖。",
            "周邊東區餐廳與超商密集，看完演唱會吃宵夜免搭車。",
          ],
          pitfall:
            "飯店本體為老牌建築，雖經整修但部分公共空間與衛浴仍有年代感；大型演唱會日最易秒滿且漲幅快。",
          bestFor: "帶長輩或小孩看大巨蛋 / 散場只想秒回房躺平的人",
          priceRange:
            "參考價位帶：平日約 NT$3,900–4,800 / 晚，假日約 NT$4,800–6,500，熱門演唱會可能 NT$6,500–8,500+",
          tags: ["台北大巨蛋", "親子渡假"],
          searchKeyword: "United Hotel Taipei",
          tripUrl:
            "https://tw.trip.com/hotels/taipei-hotel-detail-700965/united-hotel/?Allianceid=11233174&SID=335082392&trip_sub1=&trip_sub3=D22024284",
        },
        {
          id: "tw-taipei-eslite",
          name: "誠品行旅",
          enName: "eslite hotel Taipei",
          area: "松山文創園區 / 台北大巨蛋旁",
          transit:
            "大巨蛋散場步行回飯店約 8–12 分鐘（散場人多建議抓 12 分鐘）；國父紀念館站約 6–10 分鐘",
          verdict: "不用擠捷運、環境最安靜的 36㎡ 質感型大巨蛋住宿",
          pros: [
            "基本客房約 36㎡，空間遠比一般東區商旅寬敞舒適。",
            "緊鄰松菸與誠品生活，晚上環境安靜好睡、隔天還能順逛松菸。",
            "訂房平台常提供可全額退款方案，適合搶票前先鎖房。",
          ],
          pitfall:
            "房價明顯高於周邊商旅，演唱會與跨年期間漲幅大；且周邊深夜宵夜選擇不如忠孝東路集中。",
          bestFor: "情侶小旅行 / 極度重視睡眠品質與大空間 / 想順逛松菸",
          priceRange:
            "參考價位帶：平日約 NT$5,700–7,800 / 晚，假日約 NT$7,500–9,500，熱門演唱會可能 NT$9,500–12,000+",
          tags: ["台北大巨蛋"],
          searchKeyword: "eslite hotel Taipei",
          tripUrl: "https://tw.trip.com/hotels/taipei-hotel-detail-935105/eslite-hotel/",
        },
        {
          id: "tw-taipei-greenworld-zx",
          name: "洛碁大飯店忠孝館",
          enName: "Green World ZhongXiao",
          area: "台北東區 / 忠孝敦化站",
          transit:
            "忠孝敦化站 3 號出口步行約 1–2 分鐘；大巨蛋散場搭板南線 1 站（約 12–20 分鐘）或直接步行 12–15 分鐘免擠捷運",
          verdict: "東區吃喝機能最強＋30㎡ 大房間的大巨蛋高 CP 值代表",
          pros: [
            "標準房約 30㎡ 行李箱好攤開，且多數房型配有浴缸。",
            "下樓即忠孝敦化商圈，看完演唱會吃宵夜與隔天逛東區超順。",
            "提供三人房與家庭房，3–4 位朋友揪團看演唱會更好分攤房費。",
          ],
          pitfall:
            "低價房型常為『無窗房』，且部分住客反映隔音普通；下訂務必核對房型名稱，不要只挑最便宜點下去。",
          bestFor: "預算有限小資族 / 3–4 人揪團看大巨蛋 / 想逛東區吃宵夜",
          priceRange:
            "參考價位帶：平日約 NT$2,800–4,000 / 晚，假日約 NT$4,000–5,500，熱門演唱會可能 NT$5,500–7,000+",
          tags: ["台北大巨蛋", "高CP值"],
          searchKeyword: "Green World ZhongXiao Taipei",
          tripUrl: "https://tw.trip.com/hotels/taipei-hotel-detail-2139209/green-world-zhongxiao/",
        },
        {
          id: "tw-kaohsiung-marriott",
          name: "高雄萬豪酒店",
          enName: "Kaohsiung Marriott Hotel",
          area: "高雄鼓山（凹子底 / 義享天地共構）",
          transit: "捷運凹子底站步行約 7 分鐘、距高雄巨蛋僅一站捷運",
          verdict: "高雄演唱會高質感＋親子設施強項首選，吃喝停車一次解決",
          pros: [
            "與義享天地百貨共構，看演唱會前吃飯、補妝、買東西完全不用淋雨曬太陽。",
            "客房新穎寬敞、隔音與床鋪支撐度表現穩定，館內還有室內恆溫泳池與兒童遊戲空間。",
            "從巨蛋或世運主場館搭捷運紅線過來只要 1–3 站，避開主戰區塞車潮。",
          ],
          pitfall:
            "遇到韓團或大咖歌手開唱週末，房價漲幅明顯且搶房速度極快，宣布搶票當晚就該先看可取消方案。",
          bestFor: "高雄巨蛋或世運演唱會 / 親子質感週末 / 開車族好停車",
          priceRange: "參考價位帶：約 NT$5,000–9,500 / 晚（演唱會與假日浮動）",
          tags: ["高雄演唱會", "親子渡假"],
          searchKeyword: "Kaohsiung Marriott Hotel",
          tripUrl: "https://tw.trip.com/hotels/kaohsiung-hotel-detail-69532822/kaohsiung-marriott-hotel/",
        },
        {
          id: "tw-h2o-kaohsiung",
          name: "水京棧國際酒店",
          enName: "H2O Hotel Kaohsiung",
          area: "高雄鼓山（巨蛋商圈）",
          transit: "捷運巨蛋站步行約 3 分鐘、步行至高雄巨蛋約 6–8 分鐘",
          verdict: "高雄巨蛋開唱「散場用走的就能回飯店」第一線剛需王",
          pros: [
            "看高雄巨蛋演唱會最痛快的距離：散場不用擠捷運、不用等計程車加價，走幾分鐘直接回房吹冷氣。",
            "高樓層景觀與頂樓透明泳池質感佳，館內備品與早餐水準在高雄評價一直很穩。",
            "周邊明華路、瑞豐夜市吃宵夜選擇極多，聽完安可肚子餓下樓就能解決。",
          ],
          pitfall:
            "房間數不如大型飯店多，大型演唱會公告後常迅速客滿；平日價與演唱會週價差很大，比價要看準日期。",
          bestFor: "高雄巨蛋演唱會必搶 / 雙人輕奢小旅行 / 不想散場塞車",
          priceRange: "參考價位帶：約 NT$4,800–8,800 / 晚（演唱會期浮動）",
          tags: ["高雄演唱會"],
          searchKeyword: "H2O Hotel Kaohsiung",
          tripUrl: "https://tw.trip.com/hotels/kaohsiung-hotel-detail-2220267/h2o-hotel/",
        },
        {
          id: "tw-kaohsiung-waterwoods",
          name: "水木商旅高鐵左營館",
          enName: "Water Woods Inn Kaohsiung",
          area: "高雄左營高鐵 / 世運紅線 1 站",
          transit:
            "距高鐵左營站約 490 公尺、捷運左營站約 630 公尺；世運散場搭紅線 1 站到左營，全程約 20–30 分鐘",
          verdict: "2025 新開幕高 CP 值！外縣市看世運演唱會、隔天早班高鐵回家最省事",
          pros: [
            "2025 年新開幕設備新穎，標準房約 23㎡ 還附陽台，住起來清爽不壓迫。",
            "早餐評價不錯，公共空間另提供免費飲品與小點心。",
            "隔天退房步行就能到高鐵、台鐵與捷運左營站，免再拖行李轉車。",
          ],
          pitfall:
            "世運主場館散場時進站排隊人潮龐大，雖只搭 1 站但等進站時間可能比搭車久；另部分評論提到隔音一般。",
          bestFor: "外縣市搭高鐵看 BIGBANG／IU 世運場 / 預算優先想住新飯店",
          priceRange:
            "參考價位帶：平日約 NT$2,500–3,200 / 晚，假日約 NT$3,200–4,500，世運大場可能 NT$4,500–6,500+",
          tags: ["高雄演唱會", "高CP值"],
          searchKeyword: "Water Woods Inn Kaohsiung",
          tripUrl: "https://tw.trip.com/hotels/kaohsiung-hotel-detail-61942299/water-woods-inn/",
        },
        {
          id: "tw-kaohsiung-r14",
          name: "高雄巨蛋旅店",
          enName: "Hotel R14 Kaohsiung",
          area: "高雄巨蛋站 / 瑞豐夜市旁",
          transit:
            "捷運巨蛋站步行約 3–5 分鐘；世運散場搭紅線 3 站到巨蛋站，全程約 25–35 分鐘",
          verdict: "散場續攤瑞豐夜市＋隔天逛漢神巨蛋，4 人同行分攤超划算",
          pros: [
            "房間寬敞並提供 4 人家庭房，朋友揪團看演唱會分攤房費很友善。",
            "蔬食早餐口碑極佳，樓下與周邊瑞豐夜市、漢神巨蛋與餐廳密集。",
            "平台常有含早餐且可免費取消的方案，適合搶票前先卡位。",
          ],
          pitfall:
            "世運散場比住左營多搭 2 站，車廂與進站擁擠感較明顯；部分住客亦反映隔音偏弱，淺眠者建議自備耳塞。",
          bestFor: "想逛瑞豐夜市＋漢神巨蛋 / 3–4 人好友或家庭看高雄場演唱會",
          priceRange:
            "參考價位帶：平日約 NT$2,900–3,600 / 晚，假日約 NT$3,600–5,000，大型演唱會可能 NT$5,000–7,000+",
          tags: ["高雄演唱會", "高CP值", "親子渡假"],
          searchKeyword: "Hotel R14 Kaohsiung",
          tripUrl: "https://tw.trip.com/hotels/kaohsiung-hotel-detail-2270960/hotel-r14/",
        },
        {
          id: "tw-jiaoxi-wellspring",
          name: "礁溪晶泉丰旅",
          enName: "Wellspring by Silks Jiaoxi",
          area: "宜蘭礁溪溫泉核心區",
          transit: "台鐵礁溪站步行約 3 分鐘、礁溪轉運站步行約 6 分鐘",
          verdict: "免開車就能到的高質感溫泉旅宿，每房獨立湯池不用跟人擠大眾池",
          pros: [
            "每間客房陽台都有獨立半露天溫泉湯池，隱私度高，帶小孩或不想穿泳衣泡湯很加分。",
            "頂樓無邊際溫泉泳池可遠眺龜山島，晚上還有露天電影院與交誼點心時段。",
            "離礁溪車站與夜市美食區都很近，搭葛瑪蘭或首都客運從台北過來 1 小時左右就能入住。",
          ],
          pitfall:
            "車位數量在假日尖峰比較搶手（有時需停配合停車場）；房價屬礁溪中高價位，連假前建議提早鎖房。",
          bestFor: "無車族週末泡湯 / 情侶與親子小家庭 / 冬季避寒放空",
          priceRange: "參考價位帶：約 NT$6,200–11,500 / 晚（依平假日浮動）",
          tags: ["泡湯首選", "親子渡假"],
          searchKeyword: "Wellspring by Silks Jiaoxi",
          tripUrl: "https://tw.trip.com/hotels/yilan-hotel-detail-2189680/wellspring-by-silks-jiaoxi/",
        },
        {
          id: "tw-tainan-silks",
          name: "台南晶英酒店",
          enName: "Silks Place Tainan",
          area: "台南中西區（新光三越旁）",
          transit: "台南高鐵站搭免費高鐵快捷公車（興南客運 H31）可直達周邊",
          verdict: "帶長輩與小孩去台南玩最不易踩雷的安全牌，走去吃小吃超方便",
          pros: [
            "地理位置無可挑剔，步行可達國華街、保安路與藍晒圖，吃飽走回飯店休息超順。",
            "兒童遊戲區（小學堂）、泳池與服務細膩度高，連假帶挑剔長輩出遊最省心。",
            "早餐有台南特色牛肉湯、鹹豆漿等現點品項，一家老小都能吃得開心。",
          ],
          pitfall:
            "國定連假與寒暑假非常搶手，且大廳與早餐尖峰時段人潮多，建議避開 9 點半後才下樓吃早餐。",
          bestFor: "台南吃貨慢旅 / 三代同堂親子家庭 / 連假安全不踩雷首選",
          priceRange: "參考價位帶：約 NT$4,800–8,800 / 晚（依平假日浮動）",
          tags: ["親子渡假"],
          searchKeyword: "Silks Place Tainan",
          tripUrl: "https://tw.trip.com/hotels/tainan-hotel-detail-687498/silks-place-tainan/",
        },
      ],
    },
  ],
};

