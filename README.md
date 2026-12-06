# שבלונות זהב – חנות שבלונות של קבוצות כדורגל

## מבנה
- `index.html` + `app.js` – החנות
- `account.html` + `account.js` – אזור לקוחות (הרשמה, התחברות, הזמנות, פרטים)
- `admin.html` + `admin.js` – עמוד מנהל (דשבורד, הזמנות, לקוחות, מוצרים ומחירים)
- `catalog.js` – קבוצות, עיצובים ומחירי ברירת מחדל (משותף לאתר ולשרת)
- `server.js` – שרת Node בלי תלויות חיצוניות; שומר נתונים בקובץ `db.json`

בלי שרת (למשל GitHub Pages) החנות עובדת כמו קודם עם הזמנה בוואטסאפ, ואזור הלקוחות והמנהל לא זמינים.

## הפעלה ב-Railway
1. השירות מחובר למאגר הזה. Railway מזהה את `package.json` ומריץ `npm start`.
2. **Variables** – להוסיף `ADMIN_PASSWORD` עם סיסמה חזקה לעמוד המנהל.
3. **Volume** – בהגדרות השירות: *Add Volume*, נתיב `/data`. בלי Volume ההזמנות והלקוחות נמחקים בכל עדכון של האתר!
   (השרת משתמש אוטומטית בנתיב ה-Volume; אפשר גם להגדיר `DATA_DIR=/data`.)
4. **Networking** – *Generate Domain* לקבלת כתובת.

כתובות: `/` חנות · `/account` אזור לקוחות · `/admin` מנהל.

## הרצה מקומית
```
ADMIN_PASSWORD=test node server.js
```
ואז לפתוח http://localhost:3000


אתר סטטי (HTML/CSS/JS, בלי בנייה) – רספונסיבי למחשב ולטלפון, בעברית ומימין לשמאל.

## הרצה
פשוט לפתוח את `index.html` בדפדפן, או להעלות את התיקייה ל-GitHub Pages / Netlify.

## סרטונים
סרטוני AI בראש הדף: `assets/hero-1.mp4`, `hero-2.mp4`, `hero-3.mp4` (אפשר לשנות ב-`CONFIG.heroVideos`). הם מתנגנים ברצף בלולאה, בלי קול; קובץ חסר מדולג.

להציג את סרטון ה-AI: לשים את הקובץ בנתיב `assets/video.mp4`. כל עוד אין קובץ, מוצג מקום שמור עם "בקרוב".

## תמונות של השבלונות
שמים קבצים בתיקייה `assets/stencils/` לפי השמות בטבלה (jpg או png, רצוי ריבועי). תמונה שקיימת מוצגת אוטומטית במקום העיצוב המצויר – בחנות, בדף הקבוצה ובעגלה. אין צורך לשנות קוד.

| קבוצה | ליגה | סמל | ארגון אוהדים | דגל | גרפיטי |
|---|---|---|---|---|---|
| מכבי תל אביב | ליגת העל | `mta.jpg` | `mta-ultras.jpg` | `mta-flag.jpg` | `mta-graffiti.jpg` |
| הפועל תל אביב | ליגת העל | `hta.jpg` | `hta-ultras.jpg` | `hta-flag.jpg` | `hta-graffiti.jpg` |
| מכבי חיפה | ליגת העל | `mhf.jpg` | `mhf-ultras.jpg` | `mhf-flag.jpg` | `mhf-graffiti.jpg` |
| הפועל באר שבע | ליגת העל | `hbs.jpg` | `hbs-ultras.jpg` | `hbs-flag.jpg` | `hbs-graffiti.jpg` |
| בית"ר ירושלים | ליגת העל | `bjr.jpg` | `bjr-ultras.jpg` | `bjr-flag.jpg` | `bjr-graffiti.jpg` |
| הפועל חיפה | ליגת העל | `hhf.jpg` | `hhf-ultras.jpg` | `hhf-flag.jpg` | `hhf-graffiti.jpg` |
| מכבי נתניה | ליגת העל | `mnt.jpg` | `mnt-ultras.jpg` | `mnt-flag.jpg` | `mnt-graffiti.jpg` |
| בני סכנין | ליגת העל | `bsk.jpg` | `bsk-ultras.jpg` | `bsk-flag.jpg` | `bsk-graffiti.jpg` |
| הפועל ירושלים | ליגת העל | `hjr.jpg` | `hjr-ultras.jpg` | `hjr-flag.jpg` | `hjr-graffiti.jpg` |
| עירוני קריית שמונה | ליגת העל | `iks.jpg` | `iks-ultras.jpg` | `iks-flag.jpg` | `iks-graffiti.jpg` |
| הפועל פתח תקווה | ליגת העל | `hpt.jpg` | `hpt-ultras.jpg` | `hpt-flag.jpg` | `hpt-graffiti.jpg` |
| מכבי פתח תקווה | ליגת העל | `mpt.jpg` | `mpt-ultras.jpg` | `mpt-flag.jpg` | `mpt-graffiti.jpg` |
| הפועל רמת גן | ליגת העל | `hrg.jpg` | `hrg-ultras.jpg` | `hrg-flag.jpg` | `hrg-graffiti.jpg` |
| עירוני טבריה | ליגת העל | `itb.jpg` | `itb-ultras.jpg` | `itb-flag.jpg` | `itb-graffiti.jpg` |
| בני יהודה תל אביב | לאומית | `bny.jpg` | `bny-ultras.jpg` | `bny-flag.jpg` | `bny-graffiti.jpg` |
| מ.ס. אשדוד | לאומית | `fca.jpg` | `fca-ultras.jpg` | `fca-flag.jpg` | `fca-graffiti.jpg` |
| כפר קאסם | לאומית | `kfq.jpg` | `kfq-ultras.jpg` | `kfq-flag.jpg` | `kfq-graffiti.jpg` |
| קריית ים | לאומית | `kym.jpg` | `kym-ultras.jpg` | `kym-flag.jpg` | `kym-graffiti.jpg` |
| הפועל עכו | לאומית | `hac.jpg` | `hac-ultras.jpg` | `hac-flag.jpg` | `hac-graffiti.jpg` |
| הפועל עפולה | לאומית | `haf.jpg` | `haf-ultras.jpg` | `haf-flag.jpg` | `haf-graffiti.jpg` |
| הפועל כפר סבא | לאומית | `hks.jpg` | `hks-ultras.jpg` | `hks-flag.jpg` | `hks-graffiti.jpg` |
| הפועל כפר שלם | לאומית | `hkh.jpg` | `hkh-ultras.jpg` | `hkh-flag.jpg` | `hkh-graffiti.jpg` |
| הפועל רעננה | לאומית | `hra.jpg` | `hra-ultras.jpg` | `hra-flag.jpg` | `hra-graffiti.jpg` |
| הפועל ראשון לציון | לאומית | `hrl.jpg` | `hrl-ultras.jpg` | `hrl-flag.jpg` | `hrl-graffiti.jpg` |
| עירוני מודיעין | לאומית | `imd.jpg` | `imd-ultras.jpg` | `imd-flag.jpg` | `imd-graffiti.jpg` |
| מכבי אחי נצרת | לאומית | `man.jpg` | `man-ultras.jpg` | `man-flag.jpg` | `man-graffiti.jpg` |
| מכבי בני ריינה | לאומית | `mbr.jpg` | `mbr-ultras.jpg` | `mbr-flag.jpg` | `mbr-graffiti.jpg` |
| מכבי הרצליה | לאומית | `mhz.jpg` | `mhz-ultras.jpg` | `mhz-flag.jpg` | `mhz-graffiti.jpg` |
| מכבי קריית גת | לאומית | `mkg.jpg` | `mkg-ultras.jpg` | `mkg-flag.jpg` | `mkg-graffiti.jpg` |
| מכבי יפו | לאומית | `mjf.jpg` | `mjf-ultras.jpg` | `mjf-flag.jpg` | `mjf-graffiti.jpg` |

## דף קבוצה
לחיצה על סמל קבוצה פותחת את הדף שלה (`#team/<id>`), ובתחתיתו שבלונות ארגון האוהדים. את העיצובים, השמות והתיאורים עורכים ב-`FAN_DESIGNS` בקובץ `app.js`.

## עריכה מהירה (`app.js`)
- `CONFIG.whatsapp` – מספר הוואטסאפ לקבלת הזמנות (כרגע מספר דמה).
- `CONFIG.sizes` – גדלים ומחירים.
- `CONFIG.freeShippingFromItems` / `shippingCost` – משלוח חינם מ-3 שבלונות, אחרת ₪40.
- `TEAMS` – רשימת הקבוצות, צבעים, צורה ותגית ("רב מכר", "חדש").
- אימייל ליצירת קשר: ב-`index.html` (`hello@example.com`).
