import type { PlannedTrip } from "../types"
import { CHECK_OUT, DINNER, LUNCH, MEET_AT_DOUTOR, SIGHTSEEING, mapsSearch } from "./shared"

// Planned in December 2026 around the two hotels. Still to settle:
// - Where the strawberry picking and the fishing are on 5/22: the places have
//   been chosen but are not written here yet, so neither has a location, a map
//   or a drive to it, and their times are guesses.
//   Late May is the end of the strawberry season: check it is still open.
// - The restaurants for the Yokohama dinners on 5/21, 5/25 and 5/26. The
//   19:00 starts are assumed, as on the earlier trips.
// - The trains (Hayabusa 101 out, Hayabusa 110 home) are from the autumn 2026
//   timetable. Check them once May 2027's is out. The local trains between
//   Yokohama and Tokyo are estimates.
// - The rental car is not booked. Toyota Rent a Car at Shin-Hanamaki Station's
//   west exit is open 8:00–19:00, tel 0198-31-2100.
// - Driving times are estimates with some slack, not from a live map.
// - Yabuya is closed on Mondays. Genkiya, for Hakkinton pork, is closed on some
//   or all Mondays; tel 0198-20-2227. Ogata, for Maesawa beef: 0197-56-7729.
// - The Geibikei boats run from 8:30 to 16:00, about hourly, and take 90
//   minutes there and back. The 13:30 is assumed; tel 0191-47-2341.
// - Koiwai Farm's hours for May 2027 were not published yet.
// - Whether dinner is included at San-emon. Its check-in closes at 19:00.
// - Mamebu-jiru has no place yet: it is from Kuji, on the coast. Shops at
//   Morioka Station have served it, but the reports are old.

const GRAND_CIEL = { en: "Hotel Grand Ciel Hanamaki", ja: "ホテルグランシェール花巻" }
const GRAND_CIEL_MAP = mapsSearch("ホテルグランシェール花巻")
const GRAND_CIEL_LINK = "https://www.agoda.com/hotel-grand-ciel-hanamaki/hotel/hanamaki-jp.html"

const SAN_EMON = { en: "Hotel San-emon, Dai Onsen", ja: "台温泉 ホテル三右ェ門" }
const SAN_EMON_MAP = mapsSearch("台温泉 ホテル三右ェ門 花巻市台2-45")
const SAN_EMON_LINK = "https://www.agoda.com/hotel-san-emon/hotel/iwate-jp.html"

const SHIN_HANAMAKI = { en: "Shin-Hanamaki Station", ja: "新花巻駅" }
const SHIN_HANAMAKI_MAP = mapsSearch("新花巻駅")

const CHECK_IN = { en: "Check-in and rest", ja: "チェックイン・休憩" }

export const IWATE_2027: PlannedTrip = {
  id: "iwate-2027",
  title: { en: "Iwate, for Two", ja: "ふたりの岩手" },
  subtitle: {
    en: "Three days driving through Iwate in fresh green, with dinners in Yokohama before and after",
    ja: "新緑の岩手をドライブする三日間と、その前後の横浜ディナー",
  },
  scene: "plain",
  days: [
    {
      date: "2027-05-21",
      cityId: "yokohama",
      title: { en: "Dinner the night before we leave", ja: "出発前夜のディナー" },
      summary: {
        en: "The night before we leave for Iwate, we have dinner in Yokohama. The next morning starts early, so we head home in good time.",
        ja: "岩手へ発つ前の晩は、横浜でディナー。翌朝は早いので、早めに帰って出発に備えます。",
      },
      blocks: [
        {
          start: "19:00",
          end: null,
          type: "meal",
          title: DINNER,
          location: { en: "Yokohama", ja: "横浜" },
        },
      ],
    },
    {
      date: "2027-05-22",
      cityId: "hanamaki",
      title: { en: "Strawberry picking and wanko soba", ja: "いちご狩りとわんこそば" },
      summary: {
        en: "We take the morning shinkansen to Iwate and set off by car from Shin-Hanamaki. After strawberry picking, we take on wanko soba at Yabuya, and spend the afternoon fishing. Dinner is Hakkinton, Hanamaki's own pork.",
        ja: "朝の新幹線で岩手へ向かい、新花巻からは車で出発。いちご狩りのあとは、やぶ屋でわんこそばに挑戦し、午後はのんびり釣りを楽しみます。夕食は花巻のブランド豚、白金豚を。",
      },
      blocks: [
        {
          start: "06:15",
          end: "06:30",
          type: "meeting",
          ...MEET_AT_DOUTOR,
        },
        {
          start: "06:30",
          end: "09:51",
          type: "commute",
          hop: true,
          title: { en: "Yokohama Station → Shin-Hanamaki Station", ja: "横浜駅 → 新花巻駅" },
          note: {
            en: "Yokohama Station → Tokyo Station (JR Tokaido Line) → Shin-Hanamaki Station (Tohoku Shinkansen, Hayabusa 101)",
            ja: "横浜駅 → 東京駅（JR東海道線）→ 新花巻駅（東北新幹線 はやぶさ101号）",
          },
        },
        {
          start: "09:51",
          end: "10:30",
          type: "logistics",
          title: { en: "Pick up rental car", ja: "レンタカーを借りる" },
          location: SHIN_HANAMAKI,
          map: SHIN_HANAMAKI_MAP,
        },
        {
          start: "11:00",
          end: "12:00",
          type: "activity",
          title: { en: "Strawberry picking", ja: "いちご狩り" },
        },
        {
          start: "12:30",
          end: "13:45",
          type: "meal",
          title: LUNCH,
          location: { en: "Yabuya Hanamaki Main Store", ja: "やぶ屋 花巻総本店" },
          map: mapsSearch("やぶ屋 花巻総本店 花巻市吹張町7-17"),
          link: "https://s.tabelog.com/en/iwate/A0302/A030201/3000362/",
        },
        {
          start: "14:15",
          end: "16:15",
          type: "activity",
          title: { en: "Fishing", ja: "釣り" },
        },
        {
          start: "16:45",
          end: "18:00",
          type: "lodging",
          title: CHECK_IN,
          location: GRAND_CIEL,
          map: GRAND_CIEL_MAP,
          link: GRAND_CIEL_LINK,
        },
        {
          start: "18:15",
          end: "20:00",
          type: "meal",
          title: DINNER,
          location: { en: "Genkiya Hanamaki Main Store", ja: "源喜屋 花巻本店" },
          map: mapsSearch("源喜屋 花巻本店 花巻市花城町12-14"),
          link: "https://rurubu.jp/andmore/spot/80002702",
        },
        {
          start: "20:15",
          end: null,
          type: "lodging",
          title: { en: "Rest at hotel", ja: "ホテルで休む" },
          location: GRAND_CIEL,
          map: GRAND_CIEL_MAP,
          link: GRAND_CIEL_LINK,
        },
      ],
    },
    {
      date: "2027-05-23",
      cityId: "hiraizumi",
      title: { en: "Chūson-ji and the Geibikei boat ride", ja: "中尊寺と猊鼻渓の舟下り" },
      summary: {
        en: "We drive south in the morning to Chūson-ji, home of the Golden Hall. After Maesawa beef for lunch, we ride a boat through the Geibikei gorge, looking up at its sheer cliffs. In the evening we unwind at an onsen ryokan in Dai Onsen.",
        ja: "朝から車で南へ向かい、金色堂のある中尊寺へ。お昼に前沢牛を味わったら、切り立つ岩壁を見上げながら猊鼻渓の舟下りを楽しみます。夜は台温泉の宿でゆっくりと。",
      },
      blocks: [
        {
          start: "07:45",
          end: "08:00",
          type: "lodging",
          title: CHECK_OUT,
          location: GRAND_CIEL,
          map: GRAND_CIEL_MAP,
          link: GRAND_CIEL_LINK,
        },
        {
          start: "08:00",
          end: "09:00",
          type: "commute",
          by: "car",
          hop: true,
          title: { en: "Hanamaki → Chūson-ji", ja: "花巻 → 中尊寺" },
        },
        {
          start: "09:00",
          end: "11:00",
          type: "activity",
          title: SIGHTSEEING,
          location: { en: "Chūson-ji", ja: "中尊寺" },
          map: mapsSearch("中尊寺"),
          link: "https://www.chusonji.or.jp/",
        },
        {
          start: "11:00",
          end: "11:30",
          type: "commute",
          by: "car",
          title: { en: "Chūson-ji → Maesawa", ja: "中尊寺 → 前沢" },
        },
        {
          start: "11:30",
          end: "12:45",
          type: "meal",
          title: LUNCH,
          location: { en: "Gyusho Ogata, Maesawa", ja: "牛匠おがた 前沢" },
          map: mapsSearch("牛匠おがた 奥州市前沢向田1-22"),
          link: "https://www.gltjp.com/ja/directory/item/17627/",
        },
        {
          start: "12:45",
          end: "13:20",
          type: "commute",
          by: "car",
          title: { en: "Maesawa → Geibikei", ja: "前沢 → 猊鼻渓" },
        },
        {
          start: "13:30",
          end: "15:00",
          type: "activity",
          title: { en: "Geibikei boat ride", ja: "猊鼻渓舟下り" },
          location: { en: "Geibikei Gorge", ja: "猊鼻渓" },
          map: mapsSearch("猊鼻渓舟下り 一関市東山町長坂"),
          link: "https://www.geibikei.co.jp/",
        },
        {
          start: "15:00",
          end: "16:30",
          type: "commute",
          by: "car",
          title: { en: "Geibikei → Dai Onsen", ja: "猊鼻渓 → 台温泉" },
        },
        {
          start: "16:30",
          end: "18:30",
          type: "lodging",
          title: CHECK_IN,
          location: SAN_EMON,
          map: SAN_EMON_MAP,
          link: SAN_EMON_LINK,
        },
        {
          start: "18:30",
          end: null,
          type: "meal",
          title: DINNER,
          location: SAN_EMON,
          map: SAN_EMON_MAP,
        },
      ],
    },
    {
      date: "2027-05-24",
      cityId: "koiwai",
      title: { en: "A drive to Koiwai Farm", ja: "小岩井農場へドライブ" },
      summary: {
        en: "After a slow morning at the ryokan, we drive north to Koiwai Farm. We spend our time among the green pastures at the foot of Mt. Iwate and have lunch at the farm, then take the evening shinkansen back to Yokohama.",
        ja: "宿でゆっくり朝を過ごしたら、車で北へ走って小岩井農場へ。岩手山のふもとに広がる緑の牧場で過ごし、お昼も農場で。夕方の新幹線で横浜へ帰ります。",
      },
      blocks: [
        {
          start: "09:00",
          end: "09:15",
          type: "lodging",
          title: CHECK_OUT,
          location: SAN_EMON,
          map: SAN_EMON_MAP,
          link: SAN_EMON_LINK,
        },
        {
          start: "09:15",
          end: "10:20",
          type: "commute",
          by: "car",
          hop: true,
          title: { en: "Dai Onsen → Koiwai Farm", ja: "台温泉 → 小岩井農場" },
        },
        {
          start: "10:20",
          end: "15:00",
          type: "activity",
          title: { en: "Koiwai Farm", ja: "小岩井農場" },
          location: { en: "Makiba-en", ja: "まきば園" },
          map: mapsSearch("小岩井農場まきば園"),
          link: "https://www.koiwaifarm.com/",
        },
        {
          start: "15:00",
          end: "16:15",
          type: "commute",
          by: "car",
          title: { en: "Koiwai Farm → Shin-Hanamaki Station", ja: "小岩井農場 → 新花巻駅" },
        },
        {
          start: "16:15",
          end: "17:18",
          type: "logistics",
          title: { en: "Return rental car", ja: "レンタカーを返す" },
          location: SHIN_HANAMAKI,
          map: SHIN_HANAMAKI_MAP,
        },
        {
          start: "17:18",
          end: "20:40",
          type: "commute",
          hop: true,
          title: { en: "Shin-Hanamaki Station → Yokohama Station", ja: "新花巻駅 → 横浜駅" },
          note: {
            en: "Shin-Hanamaki Station → Tokyo Station (Tohoku Shinkansen, Hayabusa 110) → Yokohama Station (JR Tokaido Line)",
            ja: "新花巻駅 → 東京駅（東北新幹線 はやぶさ110号）→ 横浜駅（JR東海道線）",
          },
        },
      ],
    },
    {
      date: "2027-05-25",
      cityId: "yokohama",
      title: { en: "Dinner in Yokohama after Iwate", ja: "岩手から帰って横浜ディナー" },
      summary: {
        en: "The day after we get back from Iwate, we have dinner in Yokohama. We look back over our photos and talk about the drive.",
        ja: "岩手から帰った翌日は、横浜でディナー。写真を見返しながら、ドライブの思い出を話します。",
      },
      blocks: [
        {
          start: "19:00",
          end: null,
          type: "meal",
          title: DINNER,
          location: { en: "Yokohama", ja: "横浜" },
        },
      ],
    },
    {
      date: "2027-05-26",
      cityId: "yokohama",
      title: { en: "Dinner on the last night", ja: "旅の最後の夜のディナー" },
      summary: {
        en: "On the last night of the trip, we have dinner in Yokohama. We round off our six days with a leisurely meal for two.",
        ja: "旅の最後の夜は、横浜でディナー。ふたりでゆっくり食事をして、六日間を締めくくります。",
      },
      blocks: [
        {
          start: "19:00",
          end: null,
          type: "meal",
          title: DINNER,
          location: { en: "Yokohama", ja: "横浜" },
        },
      ],
    },
  ],
}
