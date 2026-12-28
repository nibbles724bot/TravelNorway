# 挪威 14 天 / 14 days in Norway

可愛風的挪威行程 App，中英雙語、手機優先、可加入主畫面並離線使用。
A cute, bilingual (繁中 / English), mobile-first itinerary that installs like an app and works offline.

| 天 | 路線 | Route |
|---|---|---|
| 1–2 | 奧斯陸 | Oslo |
| 3–4 | 弗洛姆、納柔依峽灣 | Flåm, Nærøyfjord |
| 5 | 卑爾根 | Bergen |
| 6 | 奧勒松 | Ålesund |
| 7–8 | 蓋朗厄爾峽灣 | Geirangerfjord |
| 9–11 | 羅弗敦群島 | Lofoten |
| 12–14 | 特羅姆瑟 | Tromsø |

第 1 天抵達奧斯陸，第 14 天從特羅姆瑟起飛。Day 1 is arrival in Oslo, day 14 is departure from Tromsø.

## 本機預覽 / Run locally

不需安裝或編譯。No build step.

```bash
python3 -m http.server 8000
```

## 修改 / Edit

- 行程、清單、預算數字 / trip, checklists, budget: `js/data.js`
- 海鸚與圖示 / puffin and icons: `js/scenes.js`
- 加了新的中文字後重建字型 / rebuild the font after adding new characters: `tools/subset-font.sh`

預算是 2026 年 12 月整理的估算，並非報價。Budget figures are estimates from December 2026, not quotes.

字型 / Font: [Huninn 粉圓](https://github.com/justfont/Huninn), SIL OFL 1.1 (`fonts/OFL.txt`). 照片 / Photos: Wikimedia Commons，作者與授權標示在每張照片下方 / author and licence shown under each photo (`js/photos.js`). 地圖 / Map: Natural Earth, public domain.
