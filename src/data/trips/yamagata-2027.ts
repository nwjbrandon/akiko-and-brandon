import type { PlannedTrip } from "../types"
import { CHECK_OUT, DINNER, LUNCH, MEET_AT_DOUTOR, SIGHTSEEING, mapsSearch } from "./shared"

// Planned in November 2026. The two tours and the hotel are as chosen then; the
// tour times are from tendodays.com. Still to settle:
// - The trains on 2/20 (Tsubasa 131) and 2/21 (Tsubasa 156) are from Yahoo!
//   Transit in November 2026, not booked yet. Worth checking that the times
//   still hold when booking.
// - Lunch on 2/20 is at Yonezawa Gyu Tokiwa by Yamagata Station, so we leave
//   Tsubasa 131 at Yamagata (11:46, per the JR East timetable) and go on to
//   Tendo after. The 13:30 train to Tendo is a placeholder: pick a real one
//   (Ou Line local, or the next Tsubasa at 9 min). Tokiwa takes reservations;
//   lunch courses from ¥6,600. Bags come with us to lunch.
// - The afternoon's sightseeing in Tendo on 2/20 has no place yet.
// - Dinner on 2/19 is at Hama Ikkan, Yokohama Bay Quarter 5F: open daily
//   11:00–22:00, last order 21:00. Tel 045-620-5885.
// - Dinner on 2/23 is at Hokkaido, Yokohama Tenri Building 25F (a Hokkaido
//   izakaya): dinner from 16:00, last order 22:30. Set menus with
//   all-you-can-drink are on the Tabelog party page. Tel 045-312-0642.
// - Dinner on 2/24 is at Ningyocho Imahan, Yokohama Takashimaya: weekday
//   dinner from 17:00, last order 21:00. Book on TableCheck
//   (tablecheck.com/shops/imahanyokohama/reserve) or call 045-317-4340.
// - Ask the hotel to keep the luggage on 2/21 while we are on the Zao tour.
// - Ginzan Onsen Magical Night Tour: check-in opens at 15:30, and the lounge is
//   closed before then. Book by 18:00 the day before. Adults ¥18,000. Free to
//   cancel until 17:00 two days before.
// - Great Icefall Expedition: book by 17:00 four days before. The page gives two
//   adult prices, ¥23,800 and ¥26,000. It needs some winter trekking
//   experience. Bring ski wear good for below -10°C, high-cut waterproof winter
//   boots (not rented), a hat, warm gloves, a backpack of 20 L or more, a packed
//   lunch, a warm drink and sunglasses, plus towels and a change of clothes for
//   the onsen. Free to cancel until 8 days before.

const SAKAEYA = { en: "Sakaeya Hotel, Tendo Onsen", ja: "天童温泉 栄屋ホテル" }
const SAKAEYA_MAP = mapsSearch("天童温泉 栄屋ホテル")
const SAKAEYA_LINK = "https://www.agoda.com/sakaeya-hotel/hotel/yamagata-jp.html"

const LOUNGE = {
  en: "Tendo Onsen Travelers' Lounge",
  ja: "天童温泉トラベラーズラウンジ",
}
const LOUNGE_MAP = mapsSearch("天童温泉トラベラーズラウンジ 天童市鎌田本町2-5-43")

const GINZAN_ONSEN = { en: "Ginzan Onsen", ja: "銀山温泉" }
const GINZAN_ONSEN_MAP = mapsSearch("銀山温泉")
const GINZAN_TOUR_LINK = "https://www.tendodays.com/en/tour/twilight-ginzantour/"

const LIZA_WORLD ={ en: "Zao Liza World", ja: "蔵王ライザワールド" }
const LIZA_WORLD_MAP = mapsSearch("蔵王ライザワールド")

const ICEFALL_LINK =
  "https://www.tendodays.com/en/tour/the-great-icefall-expedition-zao-snow-trek-guided-tour/"

export const YAMAGATA_2027: PlannedTrip = {
  id: "yamagata-2027",
  title: { en: "Yamagata, for Two", ja: "ふたりの山形" },
  subtitle: {
    en: "Two snowy days at Ginzan Onsen and Zao's great icefall, with dinners in Yokohama before and after",
    ja: "銀山温泉と蔵王の大氷瀑をめぐる雪の二日間と、その前後の横浜ディナー",
  },
  scene: "plain",
  days: [
    {
      date: "2027-02-19",
      cityId: "yokohama",
      title: { en: "Sushi the night before we leave", ja: "出発前夜のお寿司" },
      summary: {
        en: "The night before we leave, it's conveyor-belt sushi at Hama Ikkan in Yokohama Bay Quarter. We pick out our favourites and look forward to the snow country trip that starts in the morning.",
        ja: "出発前夜は、横浜ベイクォーターの濱一貫で回転寿司。好きなネタを選びながら、翌朝からの雪国の旅を楽しみに過ごします。",
      },
      blocks: [
        {
          start: "19:00",
          end: null,
          type: "meal",
          title: DINNER,
          location: {
            en: "Hama Ikkan, Yokohama Bay Quarter 5F",
            ja: "濱一貫 横浜ベイクォーター 5階",
          },
          link: "https://www.hama-ikkan.com/",
          map: "https://goo.gl/maps/Zbu4NZ1KsVTVJHZy6",
        },
      ],
    },
    {
      date: "2027-02-20",
      cityId: "tendo",
      title: { en: "Ginzan Onsen in snow and lamplight", ja: "雪と灯りの銀山温泉" },
      summary: {
        en: "We take the shinkansen north and have Yonezawa beef for lunch in Yamagata. After a short walk around Tendo, we join an evening tour to Ginzan Onsen, and stroll together past old wooden inns lit up in the snow.",
        ja: "新幹線で北へ向かい、お昼は山形で米沢牛を。天童の街を少し歩いたら、夕方からはツアーで銀山温泉へ。雪のなか、灯りがともる木造旅館の街並みをふたりで歩きます。",
      },
      blocks: [
        {
          start: "08:25",
          end: "08:40",
          type: "meeting",
          ...MEET_AT_DOUTOR,
        },
        {
          start: "08:40",
          end: "11:46",
          type: "commute",
          hop: true,
          title: { en: "Yokohama Station → Yamagata Station", ja: "横浜駅 → 山形駅" },
          note: {
            en: "Yokohama Station 08:40 → Tokyo Station 09:10 (JR Ueno-Tokyo Line) → Yamagata Station 11:46 (Yamagata Shinkansen Tsubasa 131, leaves Tokyo 09:24)",
            ja: "横浜駅 8:40 → 東京駅 9:10（JR上野東京ライン）→ 山形駅 11:46（山形新幹線つばさ131号、東京9:24発）",
          },
          map: "https://maps.app.goo.gl/q35b4siKnwfEcWe89",
        },
        {
          start: "11:46",
          end: "13:30",
          type: "meal",
          title: LUNCH,
          location: {
            en: "Yonezawa Gyu Tokiwa, Yamagata",
            ja: "米沢牛登起波 山形店",
          },
          link: "https://tabelog.com/en/yamagata/A0601/A060101/6011550/",
          map: mapsSearch("米沢牛登起波 山形店"),
        },
        {
          start: "13:30",
          end: "13:50",
          type: "commute",
          title: { en: "Yamagata Station → Tendo Station", ja: "山形駅 → 天童駅" },
          note: {
            en: "JR Ou Line local, about 20 min, or the next Tsubasa, 9 min. Time not checked yet.",
            ja: "JR奥羽本線の普通列車で約20分、または次のつばさで9分。時刻は未確認。",
          },
        },
        {
          start: "13:50",
          end: "14:20",
          type: "logistics",
          title: {
            en: "Leave luggage at hotel",
            ja: "ホテルに荷物を預ける",
          },
          location: SAKAEYA,
          map: SAKAEYA_MAP,
          link: SAKAEYA_LINK,
        },
        {
          start: "14:20",
          end: "15:30",
          type: "activity",
          title: SIGHTSEEING,
          location: { en: "Tendo", ja: "天童" },
        },
        {
          start: "15:30",
          end: "15:50",
          type: "logistics",
          title: { en: "Tour check-in", ja: "ツアー受付" },
          location: LOUNGE,
          map: LOUNGE_MAP,
          link: GINZAN_TOUR_LINK,
        },
        {
          start: "15:50",
          end: "17:00",
          type: "commute",
          by: "bus",
          title: {
            en: "Tendo Onsen Travelers' Lounge → Ginzan Onsen",
            ja: "天童温泉トラベラーズラウンジ → 銀山温泉",
          },
          note: {
            en: "The tour bus, to Ginzanso.",
            ja: "ツアーのバスで銀山荘へ。",
          },
        },
        {
          start: "17:00",
          end: "18:20",
          type: "activity",
          title: SIGHTSEEING,
          location: GINZAN_ONSEN,
          map: GINZAN_ONSEN_MAP,
          link: GINZAN_TOUR_LINK,
        },
        {
          start: "18:20",
          end: "19:20",
          type: "commute",
          by: "bus",
          title: {
            en: "Ginzan Onsen → Shouhaku-tei Azumaso",
            ja: "銀山温泉 → 松柏亭 吾妻荘",
          },
          note: {
            en: "The tour bus. It drops us at Azumaso, a minute's walk from the hotel.",
            ja: "ツアーのバスで。吾妻荘で解散、ホテルまで徒歩1分。",
          },
        },
        {
          start: "19:20",
          end: null,
          type: "lodging",
          title: { en: "Back to the hotel", ja: "ホテルへ戻る" },
          location: SAKAEYA,
          map: SAKAEYA_MAP,
          link: SAKAEYA_LINK,
        },
      ],
    },
    {
      date: "2027-02-21",
      cityId: "zao",
      title: { en: "On snowshoes to Zao's great icefall", ja: "スノーシューで蔵王の大氷瀑へ" },
      summary: {
        en: "We cross the snowy mountains of Zao on snowshoes, heading for a great waterfall frozen solid. Once we've warmed up in an onsen, we take the evening shinkansen back to Yokohama.",
        ja: "蔵王の雪山をスノーシューで歩き、凍りついた大滝を目指します。冷えた体を温泉で温めたら、夕方の新幹線で横浜へ。",
      },
      blocks: [
        {
          start: "07:20",
          end: "07:50",
          type: "lodging",
          title: CHECK_OUT,
          location: SAKAEYA,
          map: SAKAEYA_MAP,
          link: SAKAEYA_LINK,
        },
        {
          start: "07:50",
          end: "09:15",
          type: "commute",
          by: "bus",
          hop: true,
          title: {
            en: "Tendo Onsen Travelers' Lounge → Zao Liza World",
            ja: "天童温泉トラベラーズラウンジ → 蔵王ライザワールド",
          },
          note: {
            en: "Meet and check in at the lounge at 07:50, then take the tour's shuttle.",
            ja: "7:50にラウンジに集合して受付、ツアーの送迎で向かいます。",
          },
          map: LOUNGE_MAP,
        },
        {
          start: "09:15",
          end: "14:15",
          type: "activity",
          title: {
            en: "Great Icefall Expedition snow trek",
            ja: "大氷瀑スノートレッキング",
          },
          location: LIZA_WORLD,
          map: LIZA_WORLD_MAP,
          link: ICEFALL_LINK,
        },
        {
          start: "14:15",
          end: "15:30",
          type: "activity",
          title: { en: "Warm up at Kogenyu", ja: "高原湯でひと休み" },
          location: LIZA_WORLD,
          map: LIZA_WORLD_MAP,
          link: ICEFALL_LINK,
        },
        {
          start: "15:30",
          end: "16:30",
          type: "commute",
          by: "bus",
          title: {
            en: "Zao Liza World → Tendo Onsen Travelers' Lounge",
            ja: "蔵王ライザワールド → 天童温泉トラベラーズラウンジ",
          },
          note: {
            en: "The tour's shuttle, by way of Yamagata Station at 15:45.",
            ja: "ツアーの送迎。15:45に山形駅を経由します。",
          },
        },
        {
          start: "16:30",
          end: "17:49",
          type: "logistics",
          title: { en: "Pick up luggage", ja: "荷物を受け取る" },
          location: SAKAEYA,
          map: SAKAEYA_MAP,
        },
        {
          start: "17:49",
          end: "21:30",
          type: "commute",
          hop: true,
          title: { en: "Tendo Station → Yokohama Station", ja: "天童駅 → 横浜駅" },
          note: {
            en: "Tendo Station 17:49 → Tokyo Station 20:48 (Yamagata Shinkansen Tsubasa 156) → Yokohama Station 21:30 (JR Tokaido Line, leaves Tokyo 21:02)",
            ja: "天童駅 17:49 → 東京駅 20:48（山形新幹線つばさ156号）→ 横浜駅 21:30（JR東海道線、東京21:02発）",
          },
          map: "https://maps.app.goo.gl/GMGXaH2khub5sptu7",
        },
      ],
    },
    {
      date: "2027-02-22",
      cityId: "yokohama",
      title: { en: "Dinner for two in Chinatown", ja: "中華街でふたりの夕食" },
      summary: {
        en: "The day after we get back from the snow, we head to Yokohama Chinatown. We take our time over Chinese food at Futairou's main store and talk about the trip.",
        ja: "雪国から戻った翌日は、横浜中華街へ。富泰楼本店で、旅の話をしながらゆっくり中華を味わいます。",
      },
      blocks: [
        {
          start: "19:00",
          end: null,
          type: "meal",
          title: DINNER,
          location: {
            en: "Futairou Main Store, Yokohama Chinatown",
            ja: "横浜中華街 富泰楼本店",
          },
          map: "https://maps.app.goo.gl/B6LbuVoXQB3UpVkU7",
        },
      ],
    },
    {
      date: "2027-02-23",
      cityId: "yokohama",
      title: { en: "A taste of Hokkaido on the 25th floor", ja: "25階で味わう北海道" },
      summary: {
        en: "Dinner is at Hokkaido, an izakaya on the 25th floor of the Yokohama Tenri Building. We share seafood and hot pot, and enjoy the flavours of the north without leaving Yokohama.",
        ja: "夕食は、横浜天理ビル25階の居酒屋「北海道」で。海の幸と鍋を囲んで、横浜にいながら北の味を楽しみます。",
      },
      blocks: [
        {
          start: "19:00",
          end: null,
          type: "meal",
          title: DINNER,
          location: {
            en: "Hokkaido, Yokohama Tenri Building 25F",
            ja: "北の味紀行と地酒 北海道 横浜天理ビル店 25階",
          },
          link: "https://tabelog.com/en/kanagawa/A1401/A140101/14022383/party/",
          map: mapsSearch("北海道 横浜天理ビル店"),
        },
      ],
    },
    {
      date: "2027-02-24",
      cityId: "yokohama",
      title: { en: "Sukiyaki to round off the trip", ja: "旅の締めくくりはすき焼き" },
      summary: {
        en: "On the last night of the trip, we go to Ningyocho Imahan on the 8th floor of Yokohama Takashimaya. We round off our six days with a leisurely sukiyaki dinner.",
        ja: "旅の最後の夜は、横浜髙島屋8階の人形町今半へ。すき焼きをゆっくり味わって、六日間を締めくくります。",
      },
      blocks: [
        {
          start: "19:00",
          end: null,
          type: "meal",
          title: DINNER,
          location: {
            en: "Ningyocho Imahan, Yokohama Takashimaya 8F",
            ja: "人形町今半 横浜髙島屋店 8階",
          },
          link: "https://restaurant.imahan.com/yokohama-takashimaya/",
          map: mapsSearch("人形町今半 横浜髙島屋店"),
        },
      ],
    },
  ],
}
