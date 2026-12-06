/* =========================================================
   קטלוג – משותף לאתר ולשרת
   מחירים ומשלוח כאן הם ברירת מחדל; בפועל המנהל משנה אותם מעמוד המנהל.
   ========================================================= */
(function (root) {
  const DEFAULTS = {
    price: 90,                 // מחיר שבלונה (כל הגדלים)
    customPrice: 110,          // מחיר עיצוב אישי
    shippingCost: 40,          // משלוח רגיל
    freeShippingFromItems: 3,  // משלוח חינם מכמות זו
  };

  const SIZES = [
    { id: "A4", label: "A4", dims: "21×30 ס\"מ" },
    { id: "A3", label: "A3", dims: "30×42 ס\"מ" },
    { id: "A2", label: "A2", dims: "42×60 ס\"מ" },
  ];

  const LEAGUES = { premier: "ליגת העל", leumit: "ליגה לאומית" };

  /* shape: shield | circle | star | diamond — לגיוון העיצובים */
  const TEAMS = [
    // ליגת העל 2026/27
    { id: "mta", name: "מכבי תל אביב", short: "MTA", city: "תל אביב", region: "center", league: "premier", colors: ["#f5c400", "#1d3a8a"], shape: "shield", tag: "רב מכר" },
    { id: "hta", name: "הפועל תל אביב", short: "HTA", city: "תל אביב", region: "center", league: "premier", colors: ["#e30613", "#ffffff"], shape: "circle", tag: "רב מכר" },
    { id: "mhf", name: "מכבי חיפה", short: "MHF", city: "חיפה", region: "north", league: "premier", colors: ["#00843d", "#ffffff"], shape: "star" },
    { id: "hbs", name: "הפועל באר שבע", short: "HBS", city: "באר שבע", region: "south", league: "premier", colors: ["#d71920", "#ffffff"], shape: "diamond", tag: "רב מכר" },
    { id: "bjr", name: "בית\"ר ירושלים", short: "BJR", city: "ירושלים", region: "jerusalem", league: "premier", colors: ["#f6d000", "#111111"], shape: "shield" },
    { id: "hhf", name: "הפועל חיפה", short: "HHF", city: "חיפה", region: "north", league: "premier", colors: ["#e2231a", "#0b2545"], shape: "circle" },
    { id: "mnt", name: "מכבי נתניה", short: "MNT", city: "נתניה", region: "center", league: "premier", colors: ["#ffd200", "#000000"], shape: "star" },
    { id: "bsk", name: "בני סכנין", short: "BSK", city: "סכנין", region: "north", league: "premier", colors: ["#c8102e", "#ffffff"], shape: "diamond" },
    { id: "hjr", name: "הפועל ירושלים", short: "HJR", city: "ירושלים", region: "jerusalem", league: "premier", colors: ["#d0021b", "#1a1a1a"], shape: "shield" },
    { id: "iks", name: "עירוני קריית שמונה", short: "IKS", city: "קריית שמונה", region: "north", league: "premier", colors: ["#1565c0", "#ffffff"], shape: "circle" },
    { id: "hpt", name: "הפועל פתח תקווה", short: "HPT", city: "פתח תקווה", region: "center", league: "premier", colors: ["#0047ab", "#ffffff"], shape: "star" },
    { id: "mpt", name: "מכבי פתח תקווה", short: "MPT", city: "פתח תקווה", region: "center", league: "premier", colors: ["#1e88e5", "#ffffff"], shape: "diamond", tag: "עלתה ליגה" },
    { id: "hrg", name: "הפועל רמת גן", short: "HRG", city: "רמת גן", region: "center", league: "premier", colors: ["#e53935", "#ffffff"], shape: "shield", tag: "עלתה ליגה" },
    { id: "itb", name: "עירוני טבריה", short: "ITB", city: "טבריה", region: "north", league: "premier", colors: ["#0096d6", "#ffffff"], shape: "circle" },
    // ליגה לאומית 2026/27
    { id: "bny", name: "בני יהודה תל אביב", short: "BNY", city: "תל אביב", region: "center", league: "leumit", colors: ["#f57c00", "#000000"], shape: "circle" },
    { id: "fca", name: "מ.ס. אשדוד", short: "FCA", city: "אשדוד", region: "south", league: "leumit", colors: ["#ffcc00", "#c8102e"], shape: "star" },
    { id: "kfq", name: "כפר קאסם", short: "KFQ", city: "כפר קאסם", region: "center", league: "leumit", colors: ["#2e7d32", "#ffffff"], shape: "diamond" },
    { id: "kym", name: "קריית ים", short: "KYM", city: "קריית ים", region: "north", league: "leumit", colors: ["#00897b", "#ffffff"], shape: "shield" },
    { id: "hac", name: "הפועל עכו", short: "HAC", city: "עכו", region: "north", league: "leumit", colors: ["#e53935", "#ffffff"], shape: "circle" },
    { id: "haf", name: "הפועל עפולה", short: "HAF", city: "עפולה", region: "north", league: "leumit", colors: ["#d32f2f", "#ffffff"], shape: "star" },
    { id: "hks", name: "הפועל כפר סבא", short: "HKS", city: "כפר סבא", region: "center", league: "leumit", colors: ["#43a047", "#ffffff"], shape: "diamond" },
    { id: "hkh", name: "הפועל כפר שלם", short: "HKH", city: "תל אביב", region: "center", league: "leumit", colors: ["#c62828", "#ffffff"], shape: "shield" },
    { id: "hra", name: "הפועל רעננה", short: "HRA", city: "רעננה", region: "center", league: "leumit", colors: ["#e53935", "#ffffff"], shape: "circle" },
    { id: "hrl", name: "הפועל ראשון לציון", short: "HRL", city: "ראשון לציון", region: "center", league: "leumit", colors: ["#ef5350", "#ffffff"], shape: "star" },
    { id: "imd", name: "עירוני מודיעין", short: "IMD", city: "מודיעין", region: "center", league: "leumit", colors: ["#29b6f6", "#ffffff"], shape: "diamond" },
    { id: "man", name: "מכבי אחי נצרת", short: "MAN", city: "נצרת", region: "north", league: "leumit", colors: ["#1e88e5", "#ffffff"], shape: "shield" },
    { id: "mbr", name: "מכבי בני ריינה", short: "MBR", city: "ריינה", region: "north", league: "leumit", colors: ["#0b8f5f", "#f5c400"], shape: "circle", tag: "ירדה ליגה" },
    { id: "mhz", name: "מכבי הרצליה", short: "MHZ", city: "הרצליה", region: "center", league: "leumit", colors: ["#fdd835", "#1565c0"], shape: "star" },
    { id: "mkg", name: "מכבי קריית גת", short: "MKG", city: "קריית גת", region: "south", league: "leumit", colors: ["#fbc02d", "#1565c0"], shape: "diamond" },
    { id: "mjf", name: "מכבי יפו", short: "MJF", city: "יפו", region: "center", league: "leumit", colors: ["#1976d2", "#ffffff"], shape: "shield" },
  ];

  const FAN_DESIGNS = [
    { id: "ultras", group: "orgs", name: "סמל ארגון האוהדים", desc: "מגן משושה עם כיתוב ULTRAS – קלאסיקה ליציע." },
    { id: "flag",   group: "symbols", name: "דגל אוהדים",          desc: "דגל מתנופף עם קיצור הקבוצה – לקיר או לחולצה." },
    { id: "graffiti", group: "symbols", name: "גרפיטי שם הקבוצה",   desc: "שם הקבוצה בכתב רחוב עם טפטופי צבע." },
  ];

  const DESIGN_IDS = ["crest", ...FAN_DESIGNS.map((d) => d.id)];
  const ORDER_STATUSES = {
    new: "התקבלה",
    paid: "שולמה",
    in_progress: "בהכנה",
    shipped: "נשלחה",
    done: "הושלמה",
    cancelled: "בוטלה",
  };

  const CATALOG = { DEFAULTS, SIZES, LEAGUES, TEAMS, FAN_DESIGNS, DESIGN_IDS, ORDER_STATUSES };
  if (typeof module !== "undefined" && module.exports) module.exports = CATALOG;
  else root.CATALOG = CATALOG;
})(typeof window !== "undefined" ? window : globalThis);
