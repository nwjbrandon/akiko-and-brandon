import type { PlannedTrip } from "../types"
import { BREAKFAST, CHECK_OUT, DINNER, LUNCH, SIGHTSEEING, mapsSearch } from "./shared"

// Planned in October 2026 around what was already booked: the Scoot flight on
// 3/18, the ibis, KSL and Travelodge, the 17:35 ETS on 3/19, and her 10:45
// flight out of Changi on 3/22. Opening hours, prices and routes were checked
// then; worth re-checking the week before:
// - The RTS Link was due to open in February 2027. If it has not, 3/20 crosses
//   on the KTM Shuttle Tebrau from JB Sentral instead.
// - Legoland Malaysia's theme park opens 10:00–18:00, closed Wednesdays. The
//   size of its lockers was not confirmed: worth checking a suitcase fits.
// - Universal Studios had not published its March 2027 hours; it usually opens
//   at 10:00.
// - 3/20 is probably Earth Hour, when Marina Bay has switched its lights off
//   before, so Gardens by the Bay and the Spectra show wait for 3/21.
// - 3/20–21 is the last weekend of Singapore's March school holidays: crowds at
//   Universal Studios and the Night Safari, and long queues at the causeway.
// - Satay by the Bay closed in October 2026; dinner at the Gardens on 3/21 is
//   at its food hall instead.
//
// Good to know, kept here rather than on the pages:
// - Entry cards, both free: a Japanese passport needs the Malaysia Digital
//   Arrival Card in the 3 days before 3/18 (Singaporeans are exempt) and the SG
//   Arrival Card from 3/18 for 3/20.
// - 3/18: Scoot's counters close 60 minutes before departure. The KLCC fountain
//   show starts at 21:00. Going up the Petronas Towers needs a timed ticket,
//   last entry 21:30.
// - 3/19: cover shoulders and knees at Batu Caves. On Fridays the National
//   Mosque takes non-Muslim visitors only 15:00–16:00; robes are lent free.
//   Buy dinner for the ETS at KL Sentral, and be there 30 minutes before:
//   boarding closes 5 minutes before departure.
// - 3/20: Pin Ming Xuan opens at 07:30, with a queue before that. Lunch is
//   inside Legoland; its tickets are cheaper online. If the RTS Link has not
//   opened, take the Shuttle Tebrau nearest 15:30 (book with KTMB), then walk
//   24 minutes to Marsiling MRT. The J100 runs until 23:00 on 3/19.
// - 3/20: Night Safari tickets are timed (S$58): book around 18:30 for the first
//   tram at 19:00. The M2 bus is S$2.50, card only.
// - 3/21: Universal Express is sold only together with the ticket. The MegaZip
//   (S$59, last ride 18:30) needs trainers and socks, no skirts. The two domes
//   are S$46, the SkyPark S$39 with a timed ticket. Garden Rhapsody is at 19:45
//   and 20:45, Spectra at 20:00 and 21:00 on Sundays.
//
// Getting around is by train and on foot. The only buses are the J100 between
// JB Sentral and the KSL (an hour's walk otherwise) and the Mandai bus from
// Khatib to the Night Safari, which no train reaches. The only cars are the two
// Grabs to and from Legoland, out in Iskandar Puteri, with the luggage.
//
// Kuala Lumpur and Johor Bahru keep Malaysian time and Singapore its own; both
// are an hour behind Japan.

const MDAC = "https://imigresen-online.imi.gov.my/mdac/main"
const SG_ARRIVAL_CARD =
  "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/sg-arrival-card"

const CHECK_IN = { en: "Check-in", ja: "チェックイン" }

const IBIS = {
  en: "ibis Kuala Lumpur City Centre",
  ja: "イビス クアラルンプール シティセンター",
}
const IBIS_MAP = mapsSearch("ibis Kuala Lumpur City Centre")
const IBIS_LINK = "https://all.accor.com/hotel/8732/index.en.shtml"

const KSL = { en: "KSL Hotel & Resort", ja: "KSLホテル＆リゾート" }
const KSL_MAP = mapsSearch("KSL Hotel & Resort, 33 Jalan Seladang, Johor Bahru")

const TRAVELODGE = {
  en: "Travelodge Harbourfront Singapore",
  ja: "トラベロッジ・ハーバーフロント・シンガポール",
}
const TRAVELODGE_MAP = mapsSearch("Travelodge Harbourfront Singapore, 50 Telok Blangah Rd")
const TRAVELODGE_LINK = "https://travelodgehotels.asia/travelodge-harbourfront/"

const USS = { en: "Universal Studios Singapore", ja: "ユニバーサル・スタジオ・シンガポール" }

const LEGOLAND_MAP = mapsSearch("LEGOLAND Malaysia Resort")
const NIGHT_SAFARI_MAP = mapsSearch("Night Safari Singapore, 80 Mandai Lake Rd")

const GARDENS_LINK =
  "https://www.gardensbythebay.com.sg/en/plan-your-visit/opening-hours.html"

export const MALAYSIA_SINGAPORE_2027: PlannedTrip = {
  id: "malaysia-singapore-2027",
  title: {
    en: "Malaysia & Singapore, for Two",
    ja: "ふたりのマレーシア・シンガポール",
  },
  subtitle: {
    en: "Five days from Kuala Lumpur to Johor Bahru and Singapore, with night views, temples, Legoland and the Night Safari",
    ja: "クアラルンプールからジョホールバル、シンガポールへ。夜景と寺院、レゴランドとナイトサファリを楽しむ五日間",
  },
  scene: "plain",
  days: [
    {
      date: "2027-03-18",
      cityId: "kuala-lumpur",
      title: { en: "The Petronas Twin Towers by night", ja: "ペトロナスツインタワーの夜景" },
      summary: {
        en: "We take an evening flight from Changi to Kuala Lumpur. At KLCC Park we see the Petronas Twin Towers lit up and the fountain show, then have charcoal-grilled chicken wings among the lively food stalls of Jalan Alor.",
        ja: "夕方の便でチャンギからクアラルンプールへ。KLCC公園で、ライトアップされたペトロナスツインタワーと噴水のショーを眺めます。そのあとは、屋台でにぎわうアロー通りで炭火焼きの手羽先を。",
      },
      blocks: [
        {
          start: "15:00",
          end: "17:00",
          type: "logistics",
          title: { en: "Check in at Changi", ja: "チャンギ空港でチェックイン" },
          location: { en: "Changi Airport", ja: "チャンギ国際空港" },
          map: mapsSearch("Changi Airport"),
          link: MDAC,
        },
        {
          start: "17:00",
          end: "18:15",
          type: "commute",
          by: "plane",
          title: {
            en: "Changi Airport → KLIA",
            ja: "チャンギ国際空港 → クアラルンプール国際空港",
          },
          note: {
            en: "Changi Airport → KLIA Terminal 2 (Scoot)",
            ja: "チャンギ国際空港 → KLIAターミナル2（スクート）",
          },
        },
        {
          start: "18:15",
          end: "19:00",
          type: "logistics",
          title: { en: "Immigration", ja: "入国審査" },
          location: { en: "KLIA Terminal 2", ja: "KLIAターミナル2" },
          map: mapsSearch("KLIA Terminal 2"),
        },
        {
          start: "19:00",
          end: "20:15",
          type: "commute",
          title: { en: "KLIA → ibis Kuala Lumpur City Centre", ja: `KLIA → ${IBIS.ja}` },
          note: {
            en: "KLIA Terminal 2 → KL Sentral (KLIA Ekspres) → KLCC (LRT Kelana Jaya Line) → ibis Kuala Lumpur City Centre",
            ja: "KLIAターミナル2 → KLセントラル（KLIAエクスプレス）→ KLCC（LRTクラナジャヤ線）→ イビス クアラルンプール シティセンター",
          },
        },
        {
          start: "20:15",
          end: "20:30",
          type: "lodging",
          title: CHECK_IN,
          location: IBIS,
          map: IBIS_MAP,
          link: IBIS_LINK,
        },
        {
          start: "20:30",
          end: "21:15",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "Petronas Twin Towers, KLCC Park",
            ja: "ペトロナスツインタワー（KLCC公園）",
          },
          map: mapsSearch("Lake Symphony KLCC Park"),
          link: "https://www.petronastwintowers.com.my/plan-your-visit/admission-ticketing/",
        },
        {
          start: "21:15",
          end: "21:40",
          type: "commute",
          by: "walk",
          title: { en: "KLCC → Jalan Alor", ja: "KLCC → アロー通り" },
          note: {
            en: "KLCC Park → Pavilion → Jalan Alor (walk)",
            ja: "KLCC公園 → パビリオン → アロー通り（徒歩）",
          },
        },
        {
          start: "21:40",
          end: "22:40",
          type: "meal",
          title: DINNER,
          location: {
            en: "Wong Ah Wah, Jalan Alor",
            ja: "ウォン・アー・ワー（アロー通り）",
          },
          map: mapsSearch("Wong Ah Wah Restaurant Jalan Alor"),
        },
        {
          start: "22:40",
          end: "23:10",
          type: "commute",
          title: { en: "Jalan Alor → ibis Kuala Lumpur City Centre", ja: `アロー通り → ${IBIS.ja}` },
          note: {
            en: "Jalan Alor → Bukit Bintang (walk) → Tun Razak Exchange (MRT Kajang Line) → Ampang Park (MRT Putrajaya Line) → ibis Kuala Lumpur City Centre (walk)",
            ja: "アロー通り → ブキッ・ビンタン駅（徒歩）→ トゥン・ラザク・エクスチェンジ駅（MRTカジャン線）→ アンパン・パーク駅（MRTプトラジャヤ線）→ イビス（徒歩）",
          },
        },
      ],
    },
    {
      date: "2027-03-19",
      cityId: "kuala-lumpur",
      title: { en: "Batu Caves and the National Mosque", ja: "バトゥ洞窟と国立モスク" },
      summary: {
        en: "First thing in the morning, we climb the 272 rainbow steps to Batu Caves. We explore Chinatown's temples and lanes, with lala (clam) noodles for lunch. In the afternoon we visit the Islamic Arts Museum and the National Mosque, then take the evening train to Johor Bahru.",
        ja: "朝いちばんに、虹色の272段を上ってバトゥ洞窟へ。チャイナタウンで寺院や路地をめぐり、お昼はララ（はまぐり）麺を。午後はイスラム美術館と国立モスクを訪ねて、夕方の列車でジョホールバルへ。",
      },
      blocks: [
        {
          start: "06:30",
          end: "07:00",
          type: "meal",
          title: BREAKFAST,
          location: IBIS,
          map: IBIS_MAP,
        },
        {
          start: "07:00",
          end: "07:10",
          type: "logistics",
          title: CHECK_OUT,
          location: IBIS,
          map: IBIS_MAP,
        },
        {
          start: "07:10",
          end: "07:40",
          type: "commute",
          title: { en: "ibis → KL Sentral", ja: "イビス → KLセントラル" },
          note: {
            en: "ibis Kuala Lumpur City Centre → KLCC (walk) → KL Sentral (LRT Kelana Jaya Line)",
            ja: "イビス クアラルンプール シティセンター → KLCC駅（徒歩）→ KLセントラル（LRTクラナジャヤ線）",
          },
        },
        {
          start: "07:40",
          end: "07:55",
          type: "logistics",
          title: { en: "Leave luggage", ja: "荷物を預ける" },
          location: {
            en: "Dr. Locker, KL Sentral (Level 1)",
            ja: "Dr. Locker（KLセントラル1階）",
          },
          map: mapsSearch("Dr Locker KL Sentral"),
        },
        {
          start: "08:12",
          end: "08:41",
          type: "commute",
          title: { en: "KL Sentral → Batu Caves", ja: "KLセントラル → バトゥ洞窟" },
          note: {
            en: "KL Sentral → Batu Caves (KTM Komuter, Batu Caves Line)",
            ja: "KLセントラル → バトゥケーブ駅（KTMコミューター・バトゥケーブ線）",
          },
        },
        {
          start: "08:45",
          end: "09:55",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "Batu Caves",
            ja: "バトゥ洞窟",
          },
          map: mapsSearch("Batu Caves"),
        },
        {
          start: "10:00",
          end: "10:40",
          type: "commute",
          title: { en: "Batu Caves → Chinatown", ja: "バトゥ洞窟 → チャイナタウン" },
          note: {
            en: "Batu Caves → Kuala Lumpur (KTM Komuter) → Chinatown (walk)",
            ja: "バトゥケーブ駅 → クアラルンプール駅（KTMコミューター）→ チャイナタウン（徒歩）",
          },
        },
        {
          start: "10:40",
          end: "11:20",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "Sri Mahamariamman Temple and Guan Di Temple",
            ja: "スリ・マハ・マリアマン寺院と関帝廟",
          },
          map: mapsSearch("Sri Mahamariamman Temple Kuala Lumpur"),
        },
        {
          start: "11:20",
          end: "12:00",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "Petaling Street and Kwai Chai Hong",
            ja: "プタリン通りと鬼仔巷（クワイチャイホン）",
          },
          map: mapsSearch("Kwai Chai Hong"),
        },
        {
          start: "12:00",
          end: "13:00",
          type: "meal",
          title: LUNCH,
          location: {
            en: "Lai Foong Lala Noodles, Jalan Sultan",
            ja: "ライフォン・ララヌードル（スルタン通り）",
          },
          map: mapsSearch("Lai Foong Lala Noodles"),
        },
        {
          start: "13:00",
          end: "13:20",
          type: "commute",
          by: "walk",
          title: {
            en: "Chinatown → Islamic Arts Museum",
            ja: "チャイナタウン → イスラム美術館",
          },
          note: {
            en: "Jalan Sultan → Islamic Arts Museum Malaysia (walk)",
            ja: "スルタン通り → イスラム美術館（徒歩）",
          },
        },
        {
          start: "13:20",
          end: "14:55",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "Islamic Arts Museum Malaysia",
            ja: "イスラム美術館",
          },
          map: mapsSearch("Islamic Arts Museum Malaysia"),
          link: "https://www.iamm.org.my/visit/",
        },
        {
          start: "15:00",
          end: "15:45",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "National Mosque (Masjid Negara)",
            ja: "国立モスク（マスジッド・ヌガラ）",
          },
          map: mapsSearch("Masjid Negara"),
        },
        {
          start: "15:45",
          end: "16:10",
          type: "commute",
          title: { en: "National Mosque → KL Sentral", ja: "国立モスク → KLセントラル" },
          note: {
            en: "Masjid Negara → Kuala Lumpur (walk) → KL Sentral (KTM Komuter)",
            ja: "マスジッド・ヌガラ → クアラルンプール駅（徒歩）→ KLセントラル（KTMコミューター）",
          },
        },
        {
          start: "16:10",
          end: "16:25",
          type: "logistics",
          title: { en: "Collect luggage", ja: "荷物を受け取る" },
          location: {
            en: "Dr. Locker, KL Sentral (Level 1)",
            ja: "Dr. Locker（KLセントラル1階）",
          },
          map: mapsSearch("Dr Locker KL Sentral"),
        },
        {
          start: "17:35",
          end: "21:55",
          type: "commute",
          hop: true,
          title: { en: "KL Sentral → JB Sentral", ja: "KLセントラル → JBセントラル" },
          note: {
            en: "KL Sentral → Seremban → Gemas → Kluang → JB Sentral (ETS)",
            ja: "KLセントラル → スレンバン → グマス → クルアン → JBセントラル（ETS）",
          },
          link: "https://www.ktmb.com.my/ETS.html",
        },
        {
          start: "21:55",
          end: "22:30",
          type: "commute",
          by: "bus",
          title: { en: "JB Sentral → KSL Hotel & Resort", ja: "JBセントラル → KSLホテル＆リゾート" },
          note: {
            en: "JB Sentral → KSL City (J100 bus) → KSL Hotel & Resort",
            ja: "JBセントラル → KSLシティ（J100バス）→ KSLホテル＆リゾート",
          },
        },
        {
          start: "22:30",
          end: "22:45",
          type: "lodging",
          title: CHECK_IN,
          location: KSL,
          map: KSL_MAP,
        },
      ],
    },
    {
      date: "2027-03-20",
      cityId: "johor-bahru",
      title: { en: "Legoland and the Night Safari", ja: "レゴランドとナイトサファリ" },
      summary: {
        en: "After a dim sum breakfast, we're off to Legoland Malaysia. In the afternoon we cross the border to Singapore on the RTS Link, and in the evening we ride the tram through the Night Safari to meet the animals of the night. Dinner is in the park, too.",
        ja: "点心の朝ごはんのあとは、レゴランド・マレーシアへ。午後はRTSリンクで国境を越えてシンガポールに入り、夜はナイトサファリのトラムで夜の動物たちに会いに行きます。夕食も園内で。",
      },
      blocks: [
        {
          start: "07:30",
          end: "08:30",
          type: "meal",
          title: BREAKFAST,
          location: {
            en: "Pin Ming Xuan (HQ KSL), Jalan Serigala",
            ja: "品茗轩（ピンミンシュエン）KSL本店",
          },
          map: "https://maps.app.goo.gl/z1FzvQUDfFxxSXXX6",
        },
        {
          start: "08:30",
          end: "08:45",
          type: "logistics",
          title: CHECK_OUT,
          location: KSL,
          map: KSL_MAP,
        },
        {
          start: "08:45",
          end: "09:30",
          type: "commute",
          by: "car",
          title: { en: "KSL Hotel & Resort → Legoland", ja: "KSLホテル＆リゾート → レゴランド" },
          note: {
            en: "KSL Hotel & Resort → LEGOLAND Malaysia (Grab)",
            ja: "KSLホテル＆リゾート → レゴランド・マレーシア（Grab）",
          },
        },
        {
          start: "09:30",
          end: "09:50",
          type: "logistics",
          title: { en: "Leave luggage", ja: "荷物を預ける" },
          location: { en: "LEGOLAND Malaysia, main entrance", ja: "レゴランド・マレーシア正面入口" },
          map: LEGOLAND_MAP,
        },
        {
          start: "10:00",
          end: "14:00",
          type: "activity",
          title: { en: "LEGOLAND Malaysia", ja: "レゴランド・マレーシア" },
          location: { en: "Iskandar Puteri", ja: "イスカンダル・プテリ" },
          map: LEGOLAND_MAP,
          link: "https://www.legoland.com.my/",
        },
        {
          start: "14:00",
          end: "14:15",
          type: "logistics",
          title: { en: "Collect luggage", ja: "荷物を受け取る" },
          location: { en: "LEGOLAND Malaysia, main entrance", ja: "レゴランド・マレーシア正面入口" },
          map: LEGOLAND_MAP,
        },
        {
          start: "14:15",
          end: "15:15",
          type: "commute",
          by: "car",
          title: { en: "Legoland → Bukit Chagar", ja: "レゴランド → ブキッ・チャガー駅" },
          note: {
            en: "LEGOLAND Malaysia → Bukit Chagar RTS Station (Grab)",
            ja: "レゴランド・マレーシア → ブキッ・チャガー駅（Grab）",
          },
        },
        {
          start: "15:15",
          end: "16:00",
          type: "logistics",
          title: { en: "Immigration for both countries", ja: "出国・入国審査" },
          location: { en: "Bukit Chagar RTS Station", ja: "ブキッ・チャガー駅" },
          map: mapsSearch("Bukit Chagar RTS Station"),
          link: SG_ARRIVAL_CARD,
        },
        {
          start: "16:00",
          end: "16:10",
          type: "commute",
          hop: true,
          title: { en: "Bukit Chagar → Woodlands North", ja: "ブキッ・チャガー → ウッドランズ・ノース" },
          note: {
            en: "Bukit Chagar → Woodlands North (RTS Link)",
            ja: "ブキッ・チャガー → ウッドランズ・ノース（RTSリンク）",
          },
        },
        {
          start: "16:10",
          end: "17:10",
          type: "commute",
          title: { en: "Woodlands North → HarbourFront", ja: "ウッドランズ・ノース → ハーバーフロント" },
          note: {
            en: "Woodlands North → Outram Park (Thomson–East Coast Line) → HarbourFront (North East Line) → Travelodge Harbourfront (walk)",
            ja: "ウッドランズ・ノース → アウトラム・パーク（トムソン・イーストコースト線）→ ハーバーフロント（北東線）→ トラベロッジ（徒歩）",
          },
        },
        {
          start: "17:10",
          end: "17:25",
          type: "lodging",
          title: CHECK_IN,
          location: TRAVELODGE,
          map: TRAVELODGE_MAP,
          link: TRAVELODGE_LINK,
        },
        {
          start: "17:25",
          end: "18:40",
          type: "commute",
          title: { en: "HarbourFront → Night Safari", ja: "ハーバーフロント → ナイトサファリ" },
          note: {
            en: "HarbourFront → Dhoby Ghaut (North East Line) → Khatib (North–South Line) → Night Safari (Mandai Khatib bus M2)",
            ja: "ハーバーフロント → ドービー・ゴート（北東線）→ カティブ（南北線）→ ナイトサファリ（マンダイ・カティブ・バスM2）",
          },
        },
        {
          start: "18:40",
          end: "20:30",
          type: "activity",
          title: { en: "Night Safari", ja: "ナイトサファリ" },
          location: { en: "Mandai Wildlife Reserve", ja: "マンダイ・ワイルドライフ・リザーブ" },
          map: NIGHT_SAFARI_MAP,
          link: "https://www.mandai.com/en/night-safari.html",
        },
        {
          start: "20:30",
          end: "21:30",
          type: "meal",
          title: DINNER,
          location: { en: "Ulu Ulu Safari Restaurant, Night Safari", ja: "ウルウル・サファリ・レストラン（ナイトサファリ）" },
          map: NIGHT_SAFARI_MAP,
          link: "https://www.mandai.com/en/night-safari/things-to-do/dine.html",
        },
        {
          start: "21:30",
          end: "22:30",
          type: "commute",
          title: { en: "Night Safari → HarbourFront", ja: "ナイトサファリ → ハーバーフロント" },
          note: {
            en: "Night Safari → Khatib (Mandai Khatib bus M2) → Dhoby Ghaut (North–South Line) → HarbourFront (North East Line)",
            ja: "ナイトサファリ → カティブ（マンダイ・カティブ・バスM2）→ ドービー・ゴート（南北線）→ ハーバーフロント（北東線）",
          },
        },
      ],
    },
    {
      date: "2027-03-21",
      cityId: "singapore",
      title: { en: "Universal Studios and Marina Bay by night", ja: "ユニバーサル・スタジオとマリーナベイの夜景" },
      summary: {
        en: "The day starts with breakfast at a hawker centre. After Universal Studios, we fly down to Siloso Beach on the MegaZip. In the evening we enjoy the light show at Gardens by the Bay and the night view from the SkyPark, and finish with Spectra, the show on the water.",
        ja: "ホーカーの朝ごはんから始まる一日。ユニバーサル・スタジオで遊んだら、メガジップでシロソビーチへひとっ飛び。夜はガーデンズ・バイ・ザ・ベイの光のショーとスカイパークからの夜景を楽しみ、最後は水上のショー「スペクトラ」を。",
      },
      blocks: [
        {
          start: "08:30",
          end: "09:15",
          type: "meal",
          title: BREAKFAST,
          location: { en: "Seah Im Food Centre", ja: "シーイム・フードセンター" },
          map: mapsSearch("Seah Im Food Centre"),
        },
        {
          start: "09:15",
          end: "09:45",
          type: "commute",
          title: { en: "HarbourFront → Universal Studios", ja: "ハーバーフロント → ユニバーサル・スタジオ" },
          note: {
            en: "Seah Im Food Centre → VivoCity (walk) → Resorts World (Sentosa Express)",
            ja: "シーイム・フードセンター → ビボシティ（徒歩）→ リゾート・ワールド駅（セントーサ・エクスプレス）",
          },
        },
        {
          start: "10:00",
          end: "15:30",
          type: "activity",
          title: USS,
          location: { en: "Sentosa", ja: "セントーサ島" },
          map: mapsSearch("Universal Studios Singapore"),
          link: "https://www.rwsentosa.com/en/play/universal-studios-singapore",
        },
        {
          start: "15:30",
          end: "16:00",
          type: "commute",
          title: { en: "Universal Studios → Siloso Beach", ja: "ユニバーサル・スタジオ → シロソビーチ" },
          note: {
            en: "Resorts World → Beach Station (Sentosa Express) → Mega Adventure (walk)",
            ja: "リゾート・ワールド駅 → ビーチ駅（セントーサ・エクスプレス）→ メガ・アドベンチャー（徒歩）",
          },
        },
        {
          start: "16:00",
          end: "16:45",
          type: "activity",
          title: { en: "MegaZip", ja: "メガジップ" },
          location: {
            en: "Mega Adventure Park, Siloso Beach",
            ja: "メガ・アドベンチャー・パーク（シロソビーチ）",
          },
          map: mapsSearch("Mega Adventure Park Singapore, 10A Siloso Beach Walk"),
          link: "https://sg.megaadventure.com/",
        },
        {
          start: "16:45",
          end: "17:30",
          type: "commute",
          title: { en: "Sentosa → Gardens by the Bay", ja: "セントーサ島 → ガーデンズ・バイ・ザ・ベイ" },
          note: {
            en: "Mega Adventure → Beach Station (walk) → VivoCity (Sentosa Express) → HarbourFront → Bayfront (Circle Line)",
            ja: "メガ・アドベンチャー → ビーチ駅（徒歩）→ ビボシティ（セントーサ・エクスプレス）→ ハーバーフロント → ベイフロント（サークル線）",
          },
        },
        {
          start: "17:30",
          end: "18:45",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "Flower Dome and Cloud Forest, Gardens by the Bay",
            ja: "フラワードームとクラウドフォレスト（ガーデンズ・バイ・ザ・ベイ）",
          },
          map: mapsSearch("Cloud Forest Singapore"),
          link: GARDENS_LINK,
        },
        {
          start: "18:45",
          end: "19:35",
          type: "meal",
          title: DINNER,
          location: {
            en: "Jurassic Nest, Gardens by the Bay",
            ja: "ジュラシック・ネスト（ガーデンズ・バイ・ザ・ベイ）",
          },
          map: mapsSearch("Jurassic Nest Gardens by the Bay"),
        },
        {
          start: "19:45",
          end: "20:00",
          type: "activity",
          title: { en: "Garden Rhapsody", ja: "ガーデン・ラプソディ" },
          location: { en: "Supertree Grove", ja: "スーパーツリー・グローブ" },
          map: mapsSearch("Supertree Grove"),
          link: GARDENS_LINK,
        },
        {
          start: "20:00",
          end: "20:50",
          type: "activity",
          title: SIGHTSEEING,
          location: {
            en: "SkyPark Observation Deck, Marina Bay Sands",
            ja: "マリーナベイ・サンズ スカイパーク展望デッキ",
          },
          map: mapsSearch("SkyPark Observation Deck"),
        },
        {
          start: "21:00",
          end: "21:15",
          type: "activity",
          title: { en: "Spectra", ja: "スペクトラ" },
          location: { en: "Event Plaza, Marina Bay Sands", ja: "マリーナベイ・サンズ イベントプラザ" },
          map: mapsSearch("Marina Bay Sands Event Plaza"),
        },
        {
          start: "21:15",
          end: "21:45",
          type: "commute",
          title: { en: "Marina Bay → HarbourFront", ja: "マリーナベイ → ハーバーフロント" },
          note: {
            en: "Bayfront → HarbourFront (Circle Line) → VivoCity (walk)",
            ja: "ベイフロント → ハーバーフロント（サークル線）→ ビボシティ（徒歩）",
          },
        },
        {
          start: "21:45",
          end: "22:30",
          type: "activity",
          title: { en: "Shopping", ja: "ショッピング" },
          location: { en: "FairPrice Xtra, VivoCity", ja: "フェアプライス・エクストラ（ビボシティ）" },
          map: mapsSearch("FairPrice Xtra VivoCity"),
        },
      ],
    },
    {
      date: "2027-03-22",
      cityId: "singapore",
      title: { en: "Kaya toast on the last morning", ja: "最後の朝はカヤトースト" },
      summary: {
        en: "The last breakfast of the trip is kaya toast at HarbourFront. We take the MRT to Changi Airport, talking over our memories of the trip on the way.",
        ja: "旅の最後の朝ごはんは、ハーバーフロントでカヤトースト。旅の思い出を話しながら、MRTでチャンギ空港へ向かいます。",
      },
      blocks: [
        {
          start: "06:50",
          end: "07:00",
          type: "logistics",
          title: CHECK_OUT,
          location: TRAVELODGE,
          map: TRAVELODGE_MAP,
        },
        {
          start: "07:00",
          end: "07:25",
          type: "meal",
          title: BREAKFAST,
          location: {
            en: "Ya Kun Kaya Toast, HarbourFront Tower One",
            ja: "ヤクン・カヤトースト（ハーバーフロント・タワー1）",
          },
          map: mapsSearch("Ya Kun Kaya Toast Harbourfront Tower One"),
        },
        {
          start: "07:25",
          end: "08:30",
          type: "commute",
          title: { en: "HarbourFront → Changi Airport", ja: "ハーバーフロント → チャンギ国際空港" },
          note: {
            en: "HarbourFront → Outram Park (North East Line) → Tanah Merah → Changi Airport (East–West Line)",
            ja: "ハーバーフロント → アウトラム・パーク（北東線）→ タナ・メラ → チャンギ空港（東西線）",
          },
        },
        {
          start: "08:30",
          end: "09:15",
          type: "logistics",
          title: { en: "Check in at Changi", ja: "チャンギ空港でチェックイン" },
          location: { en: "Changi Airport", ja: "チャンギ国際空港" },
          map: mapsSearch("Changi Airport"),
          link: "https://www.changiairport.com/en/fly/departure-guide/checking-in.html",
        },
        {
          start: "10:45",
          end: null,
          type: "commute",
          by: "plane",
          title: { en: "Flight from Changi", ja: "チャンギから出発" },
        },
      ],
    },
  ],
}
