// Every visible string is a [繁中, English] pair. Edit the trip here.
export const DEFAULT_START = ''; // 'YYYY-MM-DD', or empty while the date is undecided

export const REGIONS = {
  oslo:      { name: ['奧斯陸', 'Oslo'], sky: '#BFE3F2', deep: '#2B5D8A' },
  flam:      { name: ['弗洛姆', 'Flåm'], sky: '#CDE9D2', deep: '#2F7350' },
  bergen:    { name: ['卑爾根', 'Bergen'], sky: '#FFD9C7', deep: '#B0402C' },
  alesund:   { name: ['奧勒松', 'Ålesund'], sky: '#FFE3A3', deep: '#855600' },
  geiranger: { name: ['蓋朗厄爾', 'Geiranger'], sky: '#BFE8E4', deep: '#1C6E72' },
  lofoten:   { name: ['羅弗敦群島', 'Lofoten'], sky: '#FBD0D6', deep: '#B03A54' },
  tromso:    { name: ['特羅姆瑟', 'Tromsø'], sky: '#D9D3F5', deep: '#5B4BA0' },
};

// kinds: see eat train boat car plane bus hike sleep sun
export const DAYS = [
  { region: 'oslo', at: 'oslo',
    title: ['抵達奧斯陸，散步暖身', 'Hello Oslo, gentle first walk'],
    note: ['長途飛行後不排滿，走走港邊就好。', 'Long flight behind you, so just an easy harbour stroll.'],
    stay: ['奧斯陸中央車站周邊', 'Near Oslo Central Station'],
    items: [
      ['下午', 'PM', 'train', ['機場進市區', 'Airport to city'], ['Vy 區域列車約 25 分鐘，Flytoget 機場快線約 20 分鐘。Vy 通常便宜許多。', 'Vy regional train takes about 25 min, Flytoget express about 20. Vy is usually much cheaper.'], 'Oslo Central Station'],
      ['16:30', '', 'see', ['走上歌劇院屋頂', 'Walk up the Opera House roof'], ['白色大理石斜坡一路延伸到峽灣邊，免費，隨時可以上去。', 'White marble slopes rise straight out of the fjord. Free to climb.'], 'Oslo Opera House'],
      ['18:30', '', 'eat', ['Bjørvika 港邊晚餐', 'Dinner by the Bjørvika waterfront'], ['第一餐來碗奶油魚湯 fiskesuppe。', 'Start with fiskesuppe, a creamy fish soup.'], 'Bjørvika Oslo restaurants'],
    ],
    tip: ['六月天黑得很晚，帶眼罩比較好睡。', 'June nights barely get dark. Pack an eye mask.'] },

  { region: 'oslo', at: 'oslo',
    title: ['雕塑、孟克與船', 'Sculptures, Munch and ships'],
    note: ['把奧斯陸的經典一天走完。', 'The Oslo classics in one relaxed loop.'],
    stay: ['奧斯陸中央車站周邊', 'Near Oslo Central Station'],
    items: [
      ['09:30', '', 'see', ['維格蘭雕塑公園', 'Vigeland Sculpture Park'], ['超過 200 座雕塑，記得找到生氣的小男孩。全天開放、免費。', 'Over 200 sculptures. Find the Angry Boy. Always open and free.'], 'Vigeland Sculpture Park Oslo'],
      ['12:30', '', 'boat', ['比格迪半島博物館', 'Bygdøy museum peninsula'], ['夏季可從市政廳碼頭搭渡輪。弗拉姆號博物館能登上真正的極地探險船。', 'Summer ferry from the City Hall pier. At the Fram Museum you board a real polar ship.'], 'Fram Museum Oslo'],
      ['16:00', '', 'see', ['孟克美術館', 'MUNCH museum'], ['《吶喊》有多個版本輪流展出，先看官網確認閉館時間。', 'Versions of The Scream rotate on display. Check closing time before you go.'], 'MUNCH Oslo'],
      ['19:00', '', 'eat', ['Grünerløkka 晚餐', 'Dinner in Grünerløkka'], ['咖啡館和小餐廳最密集的一區。', 'The neighbourhood with the best run of cafés and small restaurants.'], 'Grünerløkka Oslo'],
    ],
    tip: ['跑兩三間博物館的話，算一下 Oslo Pass 划不划算，它含市區交通。', 'Visiting two or three museums? Price up the Oslo Pass, which includes city transport.'] },

  { region: 'flam', at: 'flam',
    title: ['高原列車開往弗洛姆', 'Over the plateau to Flåm'],
    note: ['今天的重點就是坐火車看風景。', 'Today the train ride is the sight.'],
    stay: ['弗洛姆或 Aurland', 'Flåm or Aurland'],
    items: [
      ['08:30', '', 'train', ['卑爾根線：奧斯陸到 Myrdal', 'Bergen Line: Oslo to Myrdal'], ['約 4.5 到 5 小時，穿越哈當厄高原，六月仍可能看見殘雪。車上備點午餐。', 'About 4.5 to 5 hours across the Hardangervidda plateau, often still snowy in June. Bring lunch.'], 'Myrdal station'],
      ['13:30', '', 'train', ['弗洛姆高山鐵路', 'The Flåm Railway'], ['20 公里下降 860 多公尺，約 1 小時，途中會停 Kjosfossen 瀑布。', 'Drops over 860 m in 20 km. About an hour, with a stop at Kjosfossen waterfall.'], 'Flåm Railway'],
      ['16:00', '', 'hike', ['走到 Brekkefossen 瀑布', 'Hike to Brekkefossen'], ['來回約 1.5 小時，石階陡但很短，可以俯瞰整個山谷。', 'About 1.5 hours return. Steep stone steps, short climb, whole valley below.'], 'Brekkefossen Flåm'],
      ['19:00', '', 'eat', ['Ægir 維京啤酒屋', 'Ægir brewpub'], ['木造維京風大廳，圍著火爐吃飯。旺季先訂位。', 'Dinner around the fire in a Viking-style timber hall. Book ahead in summer.'], 'Ægir BrewPub Flåm'],
    ],
    tip: ['Myrdal 轉車時間短，兩段車票盡量一起買。', 'The Myrdal connection can be short, so book both legs together.'] },

  { region: 'flam', at: 'flam', to: 'bergen',
    title: ['納柔依峽灣遊船', 'Sail the Nærøyfjord'],
    note: ['世界遺產峽灣，最窄處只有 250 公尺。', 'A World Heritage fjord, only 250 m across at its narrowest.'],
    stay: ['卑爾根（連住 2 晚）', 'Bergen (2 nights)'],
    items: [
      ['09:00', '', 'bus', ['Stegastein 觀景台', 'Stegastein viewpoint'], ['懸在峽灣上空 650 公尺的木造平台，從弗洛姆搭觀光巴士往返。', 'A timber platform 650 m above the fjord, reached by tour bus from Flåm.'], 'Stegastein viewpoint'],
      ['12:00', '', 'boat', ['弗洛姆到 Gudvangen 遊船', 'Cruise from Flåm to Gudvangen'], ['約 2 小時，電動船很安靜，兩岸都是瀑布。', 'About 2 hours on a quiet electric boat, waterfalls on both sides.'], 'Gudvangen'],
      ['14:30', '', 'bus', ['經 Voss 前往卑爾根', 'Onward to Bergen via Voss'], ['巴士到 Voss 約 1 小時，再轉火車約 1 小時 15 分。', 'Bus to Voss, about 1 hour, then a train of about 1 h 15 min.'], 'Voss station'],
      ['19:00', '', 'see', ['布呂根夜散步', 'Evening on Bryggen'], ['一整排歪歪的彩色木屋，傍晚人少最好拍。', 'A row of wonky painted timber houses, quietest in the evening.'], 'Bryggen Bergen'],
    ],
    tip: ['行李大件的話，問問弗洛姆到卑爾根的行李寄送服務。', 'Heavy bags? Ask about luggage transfer from Flåm to Bergen.'] },

  { region: 'bergen', at: 'bergen',
    title: ['卑爾根慢慢逛', 'A slow day in Bergen'],
    note: ['木屋巷弄、纜車、肉桂捲。', 'Timber alleys, a funicular and cinnamon buns.'],
    stay: ['卑爾根（第 2 晚）', 'Bergen (night 2)'],
    items: [
      ['09:00', '', 'train', ['Fløibanen 纜索鐵路', 'Fløibanen funicular'], ['幾分鐘就到 320 公尺高的 Fløyen 山，早上排隊最短。山上常有放養的山羊。', 'Minutes up to Mount Fløyen at 320 m, with the shortest queues early. Look for the goats.'], 'Fløibanen Bergen'],
      ['12:00', '', 'eat', ['魚市場午餐', 'Fish market lunch'], ['價格偏觀光，想省錢就去巷口吃 Trekroneren 熱狗。', 'Priced for visitors. For less, try a Trekroneren hot dog up the street.'], 'Bergen Fish Market'],
      ['14:00', '', 'see', ['KODE 美術館或漢薩歷史', 'KODE art museums or Hanseatic history'], ['下雨也不怕的室內行程，KODE 有大量孟克作品。', 'A good rainy plan. KODE has a strong Munch collection.'], 'KODE Bergen'],
      ['16:30', '', 'eat', ['肉桂捲 skillingsbolle', 'Skillingsbolle cinnamon bun'], ['卑爾根版肉桂捲，比臉還大。', 'Bergen\'s own cinnamon bun, about as big as your face.'], 'Godt Brød Bergen'],
    ],
    tip: ['卑爾根是出名的雨城，風大時雨衣比雨傘好用。', 'Bergen is famously rainy. In the wind a jacket beats an umbrella.'] },

  { region: 'alesund', at: 'alesund',
    title: ['童話小鎮奧勒松', 'Storybook Ålesund'],
    note: ['1904 年大火後重建的新藝術風格小鎮。', 'Rebuilt in Art Nouveau style after the fire of 1904.'],
    stay: ['奧勒松市中心', 'Central Ålesund'],
    items: [
      ['上午', 'AM', 'plane', ['卑爾根飛奧勒松', 'Fly Bergen to Ålesund'], ['約 50 分鐘。降落後在機場取車，連租 3 天。', 'About 50 min. Collect a rental car at the airport for 3 days.'], 'Ålesund Airport Vigra'],
      ['13:00', '', 'see', ['新藝術建築散步', 'Art Nouveau walk'], ['小塔樓、花草浮雕、粉彩外牆，沿 Brosundet 運河走。', 'Turrets, floral carvings and pastel walls along the Brosundet canal.'], 'Brosundet Ålesund'],
      ['16:00', '', 'hike', ['爬 418 階上 Aksla 山', 'Climb the 418 steps to Aksla'], ['整個小鎮像撒在海上的積木。也可以開車上去。', 'The town looks like toy blocks scattered on the sea. You can also drive up.'], 'Fjellstua Aksla viewpoint'],
      ['19:30', '', 'see', ['Alnes 燈塔', 'Alnes lighthouse'], ['經海底隧道到 Godøy 島，看紅白燈塔和長長的夕陽。', 'Undersea tunnels lead to Godøy island, a striped lighthouse and a long sunset.'], 'Alnes Lighthouse'],
    ],
    tip: ['從今天起自駕：頭燈全天開，圓環內的車先行。', 'You drive from today. Headlights on at all times, and yield to cars in roundabouts.'] },

  { region: 'geiranger', at: 'geiranger',
    title: ['老鷹之路進蓋朗厄爾', 'Eagle Road to Geiranger'],
    note: ['十一個髮夾彎之後，峽灣就在腳下。', 'Eleven hairpins, then the fjord opens beneath you.'],
    stay: ['蓋朗厄爾峽灣景旅館', 'Fjord-view stay in Geiranger'],
    items: [
      ['09:00', '', 'car', ['奧勒松到蓋朗厄爾', 'Drive Ålesund to Geiranger'], ['約 2.5 小時，含 Linge 到 Eidsdal 的 10 分鐘渡輪，隨到隨上。', 'About 2.5 hours including the 10-min Linge to Eidsdal ferry. Just turn up.'], 'Eidsdal ferry'],
      ['11:30', '', 'see', ['Ørnesvingen 觀景台', 'Ørnesvingen viewpoint'], ['老鷹之路最高的彎道，可以看到七姊妹瀑布。', 'The top bend of the Eagle Road, looking toward the Seven Sisters falls.'], 'Ørnesvingen'],
      ['14:00', '', 'boat', ['峽灣獨木舟或快艇', 'Kayak or RIB on the fjord'], ['從水面抬頭看瀑布。新手可以參加有教練的團。', 'See the waterfalls from below. Beginners can join a guided group.'], 'Geiranger kayak'],
      ['18:00', '', 'see', ['Flydalsjuvet 岩台', 'Flydalsjuvet ledge'], ['明信片上的那個角度，傍晚遊輪離開後最安靜。', 'The postcard angle, calmest once the cruise ships leave.'], 'Flydalsjuvet'],
    ],
    tip: ['蓋朗厄爾旅館少，夏天請提早半年訂。', 'Geiranger has few rooms. Book about six months ahead for summer.'] },

  { region: 'geiranger', at: 'geiranger', to: 'alesund',
    title: ['雲上觀景台與七姊妹瀑布', 'Above the clouds, past the Seven Sisters'],
    note: ['早上看雪山，下午搭船穿過峽灣。', 'Snowy peaks in the morning, a fjord crossing in the afternoon.'],
    stay: ['奧勒松或機場附近', 'Ålesund or near the airport'],
    items: [
      ['08:30', '', 'car', ['Dalsnibba 觀景台', 'Dalsnibba viewpoint'], ['開到約 1,500 公尺高，最後一段要付過路費。出發前看山頂攝影機。', 'Drive up to around 1,500 m. The last stretch is a toll road. Check the summit webcam first.'], 'Dalsnibba'],
      ['13:00', '', 'boat', ['渡輪到 Hellesylt', 'Car ferry to Hellesylt'], ['約 65 分鐘，等於順便遊峽灣，正面經過七姊妹瀑布。車位要預訂。', 'About 65 min and a fjord cruise in itself, passing the Seven Sisters. Reserve your car space.'], 'Geiranger ferry Hellesylt'],
      ['14:30', '', 'car', ['經 Stranda 回奧勒松', 'Back to Ålesund via Stranda'], ['約 2 小時，再搭一段 Stranda 到 Liabygda 的短程渡輪。', 'About 2 hours with one more short ferry, Stranda to Liabygda.'], 'Stranda ferry'],
      ['18:00', '', 'eat', ['吃鹽漬鱈魚 bacalao', 'Bacalao dinner'], ['奧勒松靠鱈魚起家，這裡的番茄燉鱈魚很道地。', 'Ålesund was built on cod, and its tomato-braised bacalao shows it.'], 'Ålesund bacalao restaurant'],
    ],
    tip: ['想走精靈之路 Trollstigen？它可能因落石臨時封閉，當天查 175.no 再決定。', 'Tempted by Trollstigen? Rockfall can close it at short notice, so check 175.no that day.'] },

  { region: 'lofoten', at: 'svolvaer',
    title: ['飛進北極圈', 'Fly into the Arctic'],
    note: ['從今天起，太陽不下山。', 'From today the sun does not set.'],
    stay: ['斯沃爾韋爾 Svolvær', 'Svolvær'],
    items: [
      ['上午', 'AM', 'plane', ['奧勒松經奧斯陸飛 Evenes', 'Ålesund to Evenes via Oslo'], ['機場代碼 EVE，含轉機約 4 到 6 小時。先還車再飛。', 'Airport code EVE, roughly 4 to 6 hours with the connection. Return the car first.'], 'Harstad/Narvik Airport Evenes'],
      ['15:30', '', 'car', ['沿 E10 開往斯沃爾韋爾', 'E10 to Svolvær'], ['約 2.5 到 3 小時。新租一台車，甲地租、特羅姆瑟還。', 'About 2.5 to 3 hours. Pick up a second car for one-way return in Tromsø.'], 'Svolvær'],
      ['19:00', '', 'eat', ['港口晚餐', 'Harbour dinner'], ['找一下菜單上的北極紅點鮭或現撈鱈魚。', 'Look for Arctic char or fresh cod on the menu.'], 'Svolvær harbour restaurant'],
      ['23:30', '', 'sun', ['Laukvik 午夜太陽', 'Midnight sun at Laukvik'], ['斯沃爾韋爾被山擋住，要開到北岸才看得到海平面上的太陽。', 'Mountains block the view in Svolvær. Drive to the north coast to see the sun over the sea.'], 'Laukvik Lofoten'],
    ],
    tip: ['羅弗敦的午夜太陽大約是 5/28 到 7/14，改日期時留意。', 'Lofoten\'s midnight sun runs roughly 28 May to 14 July. Mind this if you shift dates.'] },

  { region: 'lofoten', at: 'reine',
    title: ['漁村、白沙灘、紅色小屋', 'Fishing villages, white beaches, red cabins'],
    note: ['沿 E10 往西，每個彎都想停車。', 'West along the E10, where every bend asks you to pull over.'],
    stay: ['Reine 漁夫小屋 rorbu', 'A rorbu cabin in Reine'],
    items: [
      ['09:30', '', 'see', ['Henningsvær 與海上足球場', 'Henningsvær and its football pitch'], ['小島漁村，球場四周全是鱈魚曬架和海。', 'An island village whose pitch is ringed by cod racks and sea.'], 'Henningsvær Stadion'],
      ['12:30', '', 'see', ['Lofotr 維京博物館', 'Lofotr Viking Museum'], ['走進 83 公尺長的重建維京長屋。', 'Step inside a reconstructed 83-metre chieftain\'s longhouse.'], 'Lofotr Viking Museum'],
      ['15:00', '', 'see', ['Haukland 與 Uttakleiv 海灘', 'Haukland and Uttakleiv beaches'], ['像熱帶的顏色、冰箱的水溫。', 'Tropical colours, refrigerator temperatures.'], 'Haukland Beach'],
      ['19:00', '', 'sleep', ['入住紅色漁夫小屋', 'Check in to a red rorbu'], ['蓋在海上的漁夫小屋，附廚房，先在 Leknes 超市買好菜。', 'A fisherman\'s cabin on stilts with a kitchen. Shop in Leknes on the way.'], 'Reine rorbuer'],
    ],
    tip: ['想看今晚的午夜太陽，可以在 Uttakleiv 多留一會，晚點入住先跟民宿說。', 'For tonight\'s midnight sun, linger at Uttakleiv and warn your host you will be late.'] },

  { region: 'lofoten', at: 'reine', to: 'svolvaer',
    title: ['登上 Reinebringen', 'Up Reinebringen'],
    note: ['全程約兩千階，換一張此生難忘的照片。', 'About two thousand steps for a view you will keep.'],
    stay: ['斯沃爾韋爾 Svolvær', 'Svolvær'],
    items: [
      ['08:00', '', 'hike', ['Reinebringen 步道', 'Reinebringen hike'], ['海拔 448 公尺，來回約 2.5 到 3 小時，石階又陡又長。下雨或濕滑就不要上。', '448 m high, 2.5 to 3 hours return on long, steep stone steps. Skip it in rain or when wet.'], 'Reinebringen trailhead'],
      ['12:30', '', 'see', ['Å 村，E10 的盡頭', 'Å, where the E10 ends'], ['名字只有一個字母的村莊。去挪威漁村博物館和老麵包坊。', 'A village with a one-letter name, a fishing museum and an old bakery.'], 'Å i Lofoten'],
      ['15:30', '', 'see', ['Nusfjord 漁村', 'Nusfjord village'], ['保存最完整的老漁村之一，夏季通常收入場費。', 'One of the best-kept old fishing villages. Usually a summer entry fee.'], 'Nusfjord'],
      ['19:00', '', 'car', ['開回斯沃爾韋爾', 'Back to Svolvær'], ['從 Nusfjord 約 1.5 到 2 小時，明天可以早點出發。', 'About 1.5 to 2 hours from Nusfjord, for an early start tomorrow.'], 'Svolvær'],
    ],
    tip: ['不爬山的話，改搭船遊 Reinefjord 到 Vindstad，再輕鬆走到 Bunes 海灘。', 'Not climbing? Take the Reinefjord boat to Vindstad and walk to Bunes beach.'] },

  { region: 'tromso', at: 'narvik', to: 'tromso',
    title: ['北極公路到特羅姆瑟', 'The Arctic road to Tromsø'],
    note: ['全程約 420 公里，今天是公路片。', 'About 420 km. Today is a road movie.'],
    stay: ['特羅姆瑟（連住 2 晚）', 'Tromsø (2 nights)'],
    items: [
      ['08:30', '', 'car', ['出發，走 E10 接 E6', 'Set off on the E10, then E6'], ['純開車約 6.5 到 7 小時，兩人輪流開。', 'About 6.5 to 7 hours of driving. Take turns.'], 'Bjerkvik'],
      ['12:00', '', 'eat', ['Bjerkvik 附近午餐', 'Lunch around Bjerkvik'], ['想看納爾維克戰爭博物館，來回要多抓約 1 小時車程。', 'The Narvik War Museum adds about an hour of driving, there and back.'], 'Bjerkvik restaurant'],
      ['15:30', '', 'see', ['沿 Balsfjord 開進市區', 'Along the Balsfjord'], ['在 Nordkjosbotn 換到 E8，最後一小時海山相伴。', 'Join the E8 at Nordkjosbotn for a last hour of water and peaks.'], 'Balsfjord'],
      ['18:00', '', 'car', ['在特羅姆瑟還車', 'Return the car in Tromsø'], ['市區停車貴，還了車用走的和搭公車就夠。', 'City parking is pricey. Walking and buses cover the rest.'], 'Tromsø Airport car rental'],
    ],
    tip: ['留意路上的馴鹿和駝鹿，測速罰款也非常貴。', 'Watch for reindeer and moose. Speeding fines are severe too.'] },

  { region: 'tromso', at: 'tromso',
    title: ['北極圈首都的一天', 'A day in the Arctic capital'],
    note: ['教堂、纜車，再看一次午夜太陽。', 'A cathedral, a cable car and one more midnight sun.'],
    stay: ['特羅姆瑟（第 2 晚）', 'Tromsø (night 2)'],
    items: [
      ['10:00', '', 'see', ['極地博物館', 'The Polar Museum'], ['老倉庫裡的極地探險與捕獵故事。', 'Stories of polar explorers and trappers in an old wharf house.'], 'Polar Museum Tromsø'],
      ['13:00', '', 'eat', ['港邊買手工巧克力與伴手禮', 'Lunch and souvenirs by the harbour'], ['棕起司、鱈魚乾、毛襪，今天一次買齊。', 'Brown cheese, stockfish snacks, wool socks. Get it all today.'], 'Storgata Tromsø'],
      ['16:00', '', 'see', ['北極大教堂', 'Arctic Cathedral'], ['走過長橋就到，三角形外牆像一疊冰板。', 'Walk over the long bridge to its stack of ice-like triangles.'], 'Arctic Cathedral Tromsø'],
      ['22:30', '', 'sun', ['Fjellheisen 纜車看午夜太陽', 'Midnight sun from Fjellheisen'], ['約 4 分鐘上到 421 公尺。夏季營業到深夜，確認末班車。', 'About 4 minutes up to 421 m. Runs late in summer, but check the last car.'], 'Fjellheisen Tromsø'],
    ],
    tip: ['特羅姆瑟的午夜太陽約 5/20 到 7/22，雲多就提早一晚去碰運氣。', 'Tromsø\'s midnight sun runs about 20 May to 22 July. If tomorrow looks cloudy, go a night early.'] },

  { region: 'tromso', at: 'tromso',
    title: ['再見挪威', 'Ha det, Norway'],
    note: ['Ha det bra，挪威語的再見。', 'Ha det bra means goodbye in Norwegian.'],
    stay: ['機上過夜', 'Overnight on the plane'],
    items: [
      ['早上', 'AM', 'eat', ['最後一份鬆餅', 'One last waffle'], ['愛心形鬆餅配棕起司和果醬。', 'Heart-shaped, with brown cheese and jam.'], 'Tromsø cafe'],
      ['上午', 'AM', 'bus', ['前往機場', 'To the airport'], ['市區到特羅姆瑟機場約 15 分鐘，搭公車或機場巴士。', 'About 15 min from town by city or airport bus.'], 'Tromsø Airport'],
      ['中午', 'Noon', 'plane', ['經奧斯陸轉機回家', 'Fly home via Oslo'], ['退稅和轉機都要時間，在奧斯陸至少留 2.5 小時。回到台灣約是隔天。', 'Allow at least 2.5 hours in Oslo for the tax refund and connection. You reach Taiwan the next day.'], 'Oslo Airport Gardermoen'],
    ],
    tip: ['全程機票買「進奧斯陸、出特羅姆瑟」同一張開口票，延誤比較有保障。', 'Buy one open-jaw ticket, into Oslo and out of Tromsø, so delays are covered.'] },
];

// Map legs in travel order: from, to, mode, day arrived (1-based), optional curve
export const LEGS = [
  ['oslo', 'flam', 'train', 3, 12], ['flam', 'bergen', 'boat', 4, -8], ['bergen', 'alesund', 'plane', 6, 26],
  ['alesund', 'geiranger', 'car', 7, 5], ['geiranger', 'alesund', 'car', 8, 7], ['alesund', 'evenes', 'plane', 9, 48],
  ['evenes', 'svolvaer', 'car', 9, 7], ['svolvaer', 'reine', 'car', 10, 4],
  ['svolvaer', 'narvik', 'car', 12, 9], ['narvik', 'tromso', 'car', 12, 8],
];
// label offset + anchor, tag = day badge (above the label when up)
export const STOPS = [
  { pt: 'oslo', region: 'oslo', day: 1, days: '1–2', tag: 'D1–2', label: ['奧斯陸', 'Oslo'], dx: 14, dy: 5 },
  { pt: 'flam', region: 'flam', day: 3, days: '3', tag: 'D3', up: true, label: ['弗洛姆', 'Flåm'], dx: 12, dy: -8 },
  { pt: 'bergen', region: 'bergen', day: 5, days: '4–5', tag: 'D4–5', label: ['卑爾根', 'Bergen'], dx: -2, dy: 26, anchor: 'middle' },
  { pt: 'alesund', region: 'alesund', day: 6, days: '6、8', tag: 'D6, D8', up: true, label: ['奧勒松', 'Ålesund'], dx: -6, dy: -13, anchor: 'end' },
  { pt: 'geiranger', region: 'geiranger', day: 7, days: '7', tag: 'D7', up: true, label: ['蓋朗厄爾', 'Geiranger'], dx: 14, dy: 10 },
  { pt: 'svolvaer', region: 'lofoten', day: 9, days: '9、11', tag: 'D9, D11', up: true, label: ['斯沃爾韋爾', 'Svolvær'], dx: -6, dy: -13, anchor: 'end' },
  { pt: 'reine', region: 'lofoten', day: 10, days: '10', tag: 'D10', label: ['Reine', 'Reine'], dx: -13, dy: 8, anchor: 'end' },
  { pt: 'tromso', region: 'tromso', day: 13, days: '12–14', tag: 'D12–14', up: true, label: ['特羅姆瑟', 'Tromsø'], dx: -13, dy: 0, anchor: 'end' },
];

export const CHECKS = [
  { id: 'book', title: ['先訂起來', 'Book ahead'], items: [
    ['flight', ['國際機票：進奧斯陸、出特羅姆瑟', 'Flights: into Oslo, out of Tromsø'], ['6 個月前', '6 months']],
    ['geir', ['蓋朗厄爾住宿', 'Geiranger stay'], ['6 個月前', '6 months']],
    ['rorbu', ['Reine 漁夫小屋', 'Reine rorbu cabin'], ['6 個月前', '6 months']],
    ['cars', ['兩段租車（自排要指定）', 'Two car rentals (request automatic)'], ['4 個月前', '4 months']],
    ['domestic', ['挪威境內機票 2 段', 'Two domestic flights'], ['3 個月前', '3 months']],
    ['train', ['卑爾根線與弗洛姆鐵路', 'Bergen Line and Flåm Railway'], ['3 個月前', '3 months']],
    ['cruise', ['納柔依峽灣遊船、Stegastein 巴士', 'Nærøyfjord cruise, Stegastein bus'], ['2 個月前', '2 months']],
    ['ferry', ['Geiranger 到 Hellesylt 渡輪車位', 'Geiranger to Hellesylt car ferry'], ['2 個月前', '2 months']],
  ] },
  { id: 'docs', title: ['證件與手續', 'Documents'], items: [
    ['passport', ['護照效期（離境後至少 3 個月）', 'Passport valid 3+ months past departure']],
    ['etias', ['查 ETIAS 是否已上路並申請', 'Check whether ETIAS has started, then apply']],
    ['idp', ['國際駕照加台灣駕照正本', 'International permit plus original licence']],
    ['insure', ['旅平險與不便險', 'Travel and delay insurance']],
    ['card', ['兩張可感應的信用卡', 'Two contactless credit cards']],
  ] },
  { id: 'pack', title: ['行李箱', 'Suitcase'], items: [
    ['shell', ['防水外套與防水褲', 'Waterproof jacket and trousers']],
    ['wool', ['羊毛內層與保暖中層', 'Wool base layer and warm mid layer']],
    ['boots', ['防滑登山鞋', 'Hiking boots with grip']],
    ['hat', ['毛帽、薄手套', 'Beanie and light gloves']],
    ['mask', ['睡眠眼罩', 'Sleep mask']],
    ['sunscreen', ['防曬、太陽眼鏡', 'Sunscreen and sunglasses']],
    ['plug', ['C 或 F 型轉接頭（230V）', 'Type C or F adapter (230 V)']],
    ['bottle', ['水瓶（自來水可以喝）', 'Water bottle (tap water is great)']],
    ['snack', ['泡麵幾包，救荷包', 'A few instant noodles to save your wallet']],
    ['swim', ['泳衣，桑拿後跳海用', 'Swimwear for sauna and a sea dip']],
  ] },
];

// Planning estimates gathered December 2026. Not quotes. Edit freely.
export const DEFAULT_RATE = 3.3;      // TWD per 1 NOK
export const DEFAULT_FLIGHT = 45000;  // TWD per person, economy, Taipei to Oslo / Tromsø to Taipei
export const DAYS_COUNT = 14;
// by: person = each traveller, room = per room (2 people), group = shared by everyone. scale = affected by travel style
export const BUDGET = [
  { id: 'stay', title: ['住宿 13 晚', 'Lodging, 13 nights'], by: 'room', scale: true, unit: ['每間最多 2 人，已均分', 'up to 2 per room, split'], items: [
    [['奧斯陸 2 晚', 'Oslo, 2 nights'], 3800], [['弗洛姆 1 晚', 'Flåm, 1 night'], 2600], [['卑爾根 2 晚', 'Bergen, 2 nights'], 4400],
    [['奧勒松 2 晚（前後各 1）', 'Ålesund, 2 separate nights'], 3800], [['蓋朗厄爾 1 晚', 'Geiranger, 1 night'], 2900],
    [['斯沃爾韋爾 2 晚（前後各 1）', 'Svolvær, 2 separate nights'], 4400], [['Reine 漁夫小屋 1 晚', 'Reine rorbu, 1 night'], 3200], [['特羅姆瑟 2 晚', 'Tromsø, 2 nights'], 4400]] },
  { id: 'move', title: ['火車、巴士、境內機票', 'Trains, buses, domestic flights'], by: 'person', unit: ['每人', 'per person'], items: [
    [['奧斯陸機場與市區交通', 'Oslo airport and city transport'], 450], [['卑爾根線加弗洛姆鐵路', 'Bergen Line and Flåm Railway'], 1400], [['Gudvangen 到卑爾根', 'Gudvangen to Bergen'], 600],
    [['機票：卑爾根到奧勒松', 'Flight: Bergen to Ålesund'], 1100], [['機票：奧勒松到 Evenes', 'Flight: Ålesund to Evenes'], 2200], [['特羅姆瑟市區與機場', 'Tromsø city and airport'], 250]] },
  { id: 'car', title: ['租車、油錢、渡輪', 'Car, fuel, ferries'], by: 'group', unit: ['全員一台，已均分', 'one shared car, split'], items: [
    [['第一段租車 3 天', 'First rental, 3 days'], 3000], [['第二段租車 4 天', 'Second rental, 4 days'], 4800], [['甲租乙還費', 'One-way drop fee'], 2500],
    [['油錢約 1,300 公里', 'Fuel, about 1,300 km'], 1700], [['Geiranger 到 Hellesylt 渡輪', 'Geiranger to Hellesylt ferry'], 1650], [['其他渡輪、過路費、停車', 'Other ferries, tolls, parking'], 1000]] },
  { id: 'food', title: ['餐飲 14 天', 'Food, 14 days'], by: 'person', scale: true, unit: ['每人，一天約 NOK 700', 'per person, about NOK 700 a day'], items: [
    [['超市早餐與輕食', 'Supermarket breakfasts and snacks'], 2800], [['簡單午餐', 'Simple lunches'], 2400], [['晚餐（外食與自煮各半）', 'Dinners, half out and half cooked'], 4600]] },
  { id: 'fun', title: ['門票與體驗', 'Tickets and activities'], by: 'person', unit: ['每人', 'per person'], items: [
    [['納柔依峽灣遊船', 'Nærøyfjord cruise'], 650], [['Stegastein 觀景巴士', 'Stegastein bus'], 400], [['蓋朗厄爾獨木舟', 'Geiranger kayaking'], 800],
    [['卑爾根與特羅姆瑟纜車', 'Bergen funicular, Tromsø cable car'], 650], [['博物館與漁村門票', 'Museums and village entry'], 1050]] },
];
export const EXTRAS_TWD = 2500; // insurance and eSIM, per person
export const BUFFER = 0.1;      // on all costs inside Norway
export const STYLES = [['save', ['省省玩', 'Saver'], .7], ['std', ['剛剛好', 'Standard'], 1], ['comfy', ['舒服點', 'Comfy'], 1.5]];

export const TIPS = [
  [['入境', 'Entry'], [
    ['台灣護照可免簽進申根區，每 180 天內最多 90 天。', 'Taiwan passports enter Schengen visa-free, up to 90 days in any 180.'],
    ['ETIAS 旅行許可預計 2027 年第二季上路，剛好可能碰到這趟。只在 europa.eu/etias 查詢和申請。', 'ETIAS is planned for the second quarter of 2027, which may catch this trip. Use only europa.eu/etias.'],
    ['EES 會在邊境採集指紋與臉部影像，第一次入境多留點時間。', 'EES records fingerprints and a photo at the border. Allow extra time on first entry.']]],
  [['開車', 'Driving'], [
    ['頭燈全天開，酒駕標準非常嚴，開車就別喝。', 'Headlights always on. The drink-drive limit is very low, so do not drink at all.'],
    ['過路費多為自動拍照，由租車公司之後扣款。', 'Tolls are photographed automatically and billed later by the rental firm.'],
    ['單線道的 M 標誌是會車處，請讓車，別拿來停車拍照。', 'M signs on narrow roads mark passing places. Use them to yield, not to park.'],
    ['路況查 175.no。', 'Check roads at 175.no.']]],
  [['花錢', 'Money'], [
    ['幾乎全面刷卡，不太需要換現金。', 'Cards work almost everywhere. You hardly need cash.'],
    ['超市 Rema 1000、Kiwi、Extra 最省。多數超市週日不開。', 'Rema 1000, Kiwi and Extra are cheapest. Most supermarkets close on Sundays.'],
    ['2027 年起，特羅姆瑟、Vågan（斯沃爾韋爾）、Stranda（蓋朗厄爾）據報可加收最高 3% 住宿稅。', 'From 2027, Tromsø, Vågan (Svolvær) and Stranda (Geiranger) can reportedly add up to 3% to lodging.']]],
  [['天氣', 'Weather'], [
    ['六月白天大約 8 到 20 度，北部和山上更冷。洋蔥式穿法。', 'June days run about 8 to 20 °C, colder up north and in the mountains. Dress in layers.'],
    ['看 yr.no，挪威人都用這個。', 'Use yr.no, as Norwegians do.']]],
];

export const PHRASES = [
  ['Hei', ['你好', 'Hi'], 'hai'],
  ['Takk', ['謝謝', 'Thanks'], 'tahk'],
  ['Unnskyld', ['不好意思', 'Excuse me'], 'OON-shill'],
  ['Regningen, takk', ['請結帳', 'The bill, please'], 'RYE-ning-en tahk'],
  ['Kos deg', ['好好享受', 'Enjoy yourself'], 'KOOS dye'],
];
export const SOS = [['112', ['警察', 'Police']], ['113', ['救護車', 'Ambulance']], ['110', ['消防', 'Fire']]];

// One row per day for the overview page: place, highlights, transport icon, transport text. Lodging comes from DAYS[].stay.
export const OVERVIEW = [
  [['奧斯陸', 'Oslo'], ['歌劇院屋頂、港邊晚餐', 'Opera House roof, harbour dinner'], 'train', ['機場火車 20 到 25 分鐘', 'Airport train, 20 to 25 min']],
  [['奧斯陸', 'Oslo'], ['維格蘭雕塑公園、弗拉姆號、孟克美術館', 'Vigeland Park, Fram Museum, MUNCH'], 'boat', ['市區電車與渡輪', 'City tram and ferry']],
  [['奧斯陸到弗洛姆', 'Oslo to Flåm'], ['弗洛姆高山鐵路、Brekkefossen 瀑布', 'Flåm Railway, Brekkefossen waterfall'], 'train', ['火車約 6 小時', 'Trains, about 6 h']],
  [['弗洛姆到卑爾根', 'Flåm to Bergen'], ['Stegastein 觀景台、納柔依峽灣遊船', 'Stegastein viewpoint, Nærøyfjord cruise'], 'boat', ['船 2 小時，再轉巴士和火車', 'Boat 2 h, then bus and train']],
  [['卑爾根', 'Bergen'], ['Fløyen 山纜車、魚市場、肉桂捲', 'Fløyen funicular, fish market, cinnamon buns'], 'hike', ['步行就夠', 'All on foot']],
  [['卑爾根到奧勒松', 'Bergen to Ålesund'], ['新藝術小鎮、Aksla 觀景台、Alnes 燈塔', 'Art Nouveau streets, Aksla, Alnes lighthouse'], 'plane', ['飛機 50 分鐘，取車', 'Flight 50 min, collect car']],
  [['奧勒松到蓋朗厄爾', 'Ålesund to Geiranger'], ['老鷹之路、峽灣獨木舟、Flydalsjuvet', 'Eagle Road, fjord kayaking, Flydalsjuvet'], 'car', ['自駕約 2.5 小時', 'Drive about 2.5 h']],
  [['蓋朗厄爾到奧勒松', 'Geiranger to Ålesund'], ['Dalsnibba 觀景台、七姊妹瀑布', 'Dalsnibba viewpoint, Seven Sisters falls'], 'car', ['渡輪 65 分鐘，自駕約 2 小時', 'Ferry 65 min, drive about 2 h']],
  [['奧勒松到斯沃爾韋爾', 'Ålesund to Svolvær'], ['飛進北極圈、Laukvik 午夜太陽', 'Into the Arctic, midnight sun at Laukvik'], 'plane', ['飛機 4 到 6 小時，自駕約 3 小時', 'Flights 4 to 6 h, drive about 3 h']],
  [['斯沃爾韋爾到 Reine', 'Svolvær to Reine'], ['Henningsvær、維京博物館、Haukland 海灘', 'Henningsvær, Viking Museum, Haukland beach'], 'car', ['自駕約 2 小時', 'Drive about 2 h']],
  [['Reine 到斯沃爾韋爾', 'Reine to Svolvær'], ['Reinebringen 登山、Å 村、Nusfjord', 'Reinebringen hike, Å village, Nusfjord'], 'car', ['自駕約 2 小時', 'Drive about 2 h']],
  [['斯沃爾韋爾到特羅姆瑟', 'Svolvær to Tromsø'], ['北極公路、Balsfjord 沿岸', 'The Arctic road, along the Balsfjord'], 'car', ['自駕 6.5 到 7 小時，還車', 'Drive 6.5 to 7 h, return car']],
  [['特羅姆瑟', 'Tromsø'], ['極地博物館、北極大教堂、纜車看午夜太陽', 'Polar Museum, Arctic Cathedral, midnight sun by cable car'], 'hike', ['步行與公車', 'On foot and by bus']],
  [['特羅姆瑟回台灣', 'Tromsø to Taiwan'], ['最後一份鬆餅、伴手禮', 'One last waffle, souvenirs'], 'plane', ['經奧斯陸轉機，隔天抵達', 'Via Oslo, arriving next day']],
];
