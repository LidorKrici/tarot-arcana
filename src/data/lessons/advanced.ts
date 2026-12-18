import type { Lesson } from '../types';

export const advancedLessons: Lesson[] = [
  {
    id: 'a01',
    track: 'advanced',
    order: 1,
    title: {
      en: `Elemental Dignities: How the Elements Shape Each Other`,
      he: `יחסי היסודות: מי מחזק את מי`,
    },
    intro: {
      en: `Reversals are not the only way to judge how strongly a card speaks. Elemental dignities read each card through its neighbours: fire, water, air and earth can feed each other, cool each other down, or stay out of the way.`,
      he: `היפוך הוא לא הדרך היחידה לדעת באיזו עוצמה קלף מדבר. יחסי היסודות קוראים כל קלף דרך שכניו: אש, מים, אוויר ואדמה יכולים להזין זה את זה, לצנן זה את זה, או פשוט לא להפריע.`,
    },
    minutes: 8,
    sections: [
      {
        heading: {
          en: `Four elements, two families`,
          he: `ארבעה יסודות, שתי משפחות`,
        },
        body: {
          en: `Every suit carries one element. Wands are fire: will, drive, appetite. Cups are water: feeling, bonding, imagination. Swords are air: thought, speech, decision. Pentacles are earth: body, work, resources. The major arcana have elements too, and the app lists one on every card page: the Emperor is fire, the High Priestess water, Justice air, the Empress earth.\n\nThe Golden Dawn tradition sorts the four into two families. Fire and air are active: they push outward, start things and speed them up. Water and earth are receptive: they gather, hold and give form.\n\nThis single distinction is the whole basis of elemental dignities. Cards from the same family get along. Cards from opposite families may get in each other's way.`,
          he: `לכל סדרה יש יסוד אחד. המטות הם אש: רצון, דחף, תיאבון לפעולה. הגביעים הם מים: רגש, קשר, דמיון. החרבות הן אוויר: מחשבה, דיבור, הכרעה. המטבעות הם אדמה: גוף, עבודה, משאבים. גם לקלפי הארקנה הגדולה יש יסוד, והוא מופיע באפליקציה בדף של כל קלף: הקיסר הוא אש, הכוהנת הגדולה מים, הצדק אוויר, הקיסרית אדמה.\n\nמסורת מסדר שחר הזהב מחלקת את הארבעה לשתי משפחות. אש ואוויר הם יסודות פעילים: הם דוחפים החוצה, מתחילים דברים ומאיצים אותם. מים ואדמה הם יסודות קולטים: הם אוספים, מחזיקים ונותנים צורה.\n\nההבחנה הזאת היא כל הבסיס של יחסי היסודות. קלפים מאותה משפחה מסתדרים זה עם זה. קלפים ממשפחות מנוגדות עלולים להפריע זה לזה.`,
        },
        cardIds: ['wands-01', 'cups-01', 'swords-01', 'pentacles-01'],
      },
      {
        heading: {
          en: `Friends, opponents and neutrals`,
          he: `ידידים, יריבים וניטרליים`,
        },
        body: {
          en: `The rules are short. Two cards of the same element strengthen each other the most. Fire and air are friends, and so are water and earth: each makes the other more itself. Fire and water are opponents, and so are air and earth: side by side, each loses some of its force. The two remaining pairs, fire with earth and air with water, are neutral and mildly supportive.\n\nStrengthened does not mean good, and weakened does not mean bad. The words only describe volume. A Ten of Swords lying between two Pentacles is weakened, and describes an ending that is less total than the picture suggests. A Five of Wands with fire on both sides is strengthened, and describes friction that is hard to ignore.`,
          he: `הכללים קצרים. שני קלפים מאותו יסוד מחזקים זה את זה יותר מכול. אש ואוויר ידידים, וכך גם מים ואדמה: כל אחד מהם מעצים את חברו. אש ומים יריבים, וכך גם אוויר ואדמה: כשהם מונחים זה לצד זה, כל אחד מאבד מעט מכוחו. שני הצמדים שנותרו, אש עם אדמה ואוויר עם מים, ניטרליים ותומכים במידה מתונה.\n\nחיזוק אינו אומר טוב, והחלשה אינה אומרת רע. המילים מתארות עוצמת קול בלבד. קלף עשר חרבות שמונח בין שני קלפי מטבעות נחלש, ומתאר סיום שהוא פחות מוחלט ממה שהציור מציע. קלף חמישה מטות שיש אש משני צדדיו מתחזק, ומתאר חיכוך שקשה להתעלם ממנו.`,
        },
        cardIds: ['swords-10', 'wands-05'],
      },
      {
        heading: {
          en: `Reading in threes`,
          he: `קריאה בשלשות`,
        },
        body: {
          en: `The classic method takes three cards in a row. The middle card is the subject, and the two beside it tell how loudly it speaks.\n\nTake the Knight of Wands in the middle, with the Ace of Swords on one side and the Six of Wands on the other. Air feeds fire, and fire joins fire. The knight is at full strength: quick, confident, hard to stop. If the question was about starting a project, the drive is clearly there.\n\nNow keep the same knight and put the Four of Cups and the Queen of Cups beside him. Water on both sides cools the fire. The enthusiasm exists, but it is hesitant, slowed by mood or by concern for someone's feelings. Same card, different volume.`,
          he: `השיטה הקלאסית בוחנת שלושה קלפים בשורה. הקלף האמצעי הוא הנושא, ושני הקלפים שלצידו מראים באיזו עוצמה הוא מדבר.\n\nנניח שאביר המטות באמצע, אס החרבות מצד אחד ושישה מטות מהצד השני. האוויר מזין את האש, והאש מצטרפת לאש. האביר במלוא כוחו: מהיר, בטוח בעצמו, קשה לעצור אותו. אם השאלה עסקה בפתיחת פרויקט, הדחף בהחלט קיים.\n\nעכשיו נשאיר את אותו אביר, ונניח לצידו את ארבעה גביעים ואת מלכת הגביעים. מים משני הצדדים מצננים את האש. ההתלהבות קיימת, אבל היא מהוססת, מואטת בגלל מצב רוח או בגלל דאגה לרגשות של מישהו. אותו קלף, עוצמה אחרת.`,
        },
        cardIds: ['wands-12', 'swords-01', 'wands-06', 'cups-04', 'cups-13'],
      },
      {
        heading: {
          en: `When the neighbours disagree`,
          he: `כשהשכנים לא מסכימים`,
        },
        body: {
          en: `Often the two neighbours pull in different directions. If one is friendly and one is hostile, read both: the Two of Swords (air) between the Three of Wands (fire) and the Eight of Pentacles (earth) describes a decision that gains momentum from one side and is weighed down by practical duties on the other.\n\nIf the neighbours are opponents of each other, for example a Cups card and a Wands card around Justice, the old rule says they are busy with each other and leave the middle card largely unaffected.\n\nCourt cards carry two elements. In this app the page is earth, the knight fire, the queen water and the king air, combined with the element of the suit. Other systems assign the ranks differently, so in dignities most readers rely on the suit first.`,
          he: `לעיתים קרובות שני השכנים מושכים לכיוונים שונים. אם אחד ידיד ואחד יריב, קוראים את שניהם: שתי חרבות (אוויר) בין שלושה מטות (אש) לשמונה מטבעות (אדמה) מתאר הכרעה שמקבלת תנופה מצד אחד, ומצד שני מכבידות עליה מחויבויות מעשיות.\n\nאם השכנים יריבים זה של זה, למשל קלף גביעים וקלף מטות משני צידי הצדק, הכלל הישן אומר שהם עסוקים זה בזה ומשאירים את הקלף האמצעי כמעט בלי השפעה.\n\nלקלפי החצר יש שני יסודות. באפליקציה הזאת הנסיך הוא אדמה, האביר אש, המלכה מים והמלך אוויר, בשילוב עם יסוד הסדרה. בשיטות אחרות הדרגות משויכות אחרת, ולכן ביחסי היסודות רוב הקוראים נשענים קודם כול על הסדרה.`,
        },
        cardIds: ['swords-02', 'wands-03', 'pentacles-08', 'major-11'],
      },
      {
        heading: {
          en: `Using dignities without drowning in them`,
          he: `להשתמש ביסודות בלי לטבוע בהם`,
        },
        body: {
          en: `Dignities are a volume knob, not a second deck of meanings. Read the picture and the position first, then ask how the neighbours change the weight of what is already there.\n\nThree practical habits help. First, look at the whole spread before the details: is one family clearly dominant? A table full of fire and air moves fast and may lack grounding. Second, use dignities to settle doubtful cards: a card that seems out of place is often simply weakened. Third, decide in advance whether to combine dignities with reversals or to use only one of them. Many readers who work with dignities shuffle without reversals at all.\n\nA good exercise: draw three cards each morning and name the relationship between them in one sentence.`,
          he: `יחסי היסודות הם כפתור עוצמה, לא חפיסה נוספת של משמעויות. קודם קוראים את הציור ואת המיקום, ורק אחר כך שואלים איך השכנים משנים את המשקל של מה שכבר נמצא שם.\n\nשלושה הרגלים מעשיים עוזרים כאן. הראשון: להביט בפריסה כולה לפני הפרטים. האם משפחה אחת שולטת בבירור? שולחן מלא אש ואוויר נע מהר, וייתכן שחסרה בו קרקע. השני: להיעזר ביסודות כדי להכריע בקלפים מסופקים. קלף שנראה לא שייך הוא לעיתים קרובות פשוט מוחלש. השלישי: להחליט מראש אם משלבים את יחסי היסודות עם קלפים הפוכים או בוחרים רק באחת השיטות. קוראים רבים שעובדים עם יסודות מערבבים בלי היפוכים בכלל.\n\nתרגיל טוב: לשלוף שלושה קלפים בכל בוקר, ולנסח את היחס ביניהם במשפט אחד.`,
        },
      },
    ],
    takeaways: {
      en: [
        `Fire and air support each other, and so do water and earth.`,
        `Fire against water and air against earth weaken each other.`,
        `Strengthened and weakened describe volume, not good or bad.`,
        `Read the picture and the position first, then let the neighbours adjust the weight.`,
      ],
      he: [
        `אש ואוויר תומכים זה בזה, וכך גם מים ואדמה.`,
        `אש מול מים ואוויר מול אדמה מחלישים זה את זה.`,
        `חיזוק והחלשה מתארים עוצמה, לא טוב או רע.`,
        `קודם קוראים את הציור ואת המיקום, ואחר כך נותנים לשכנים לכוון את המשקל.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `Which pair of elements weakens each other?`,
          he: `איזה צמד יסודות מחליש זה את זה?`,
        },
        options: [
          { en: `Fire and air`, he: `אש ואוויר` },
          { en: `Water and earth`, he: `מים ואדמה` },
          { en: `Fire and earth`, he: `אש ואדמה` },
          { en: `Air and earth`, he: `אוויר ואדמה` },
        ],
        correct: 3,
        explain: {
          en: `Air and earth belong to opposite families, just like fire and water, so each reduces the force of the other.`,
          he: `אוויר ואדמה שייכים למשפחות מנוגדות, בדיוק כמו אש ומים, ולכן כל אחד מפחית מכוחו של האחר.`,
        },
      },
      {
        prompt: {
          en: `In a row of three cards, which one is the subject of the reading?`,
          he: `בשורה של שלושה קלפים, איזה קלף הוא הנושא של הקריאה?`,
        },
        options: [
          { en: `The first card that was drawn`, he: `הקלף הראשון שנשלף` },
          { en: `The middle card`, he: `הקלף האמצעי` },
          { en: `The card with the highest number`, he: `הקלף עם המספר הגבוה ביותר` },
        ],
        correct: 1,
        explain: {
          en: `The middle card is the subject, and the two cards beside it show how strongly it speaks.`,
          he: `הקלף האמצעי הוא הנושא, ושני הקלפים שלצידו מראים באיזו עוצמה הוא מדבר.`,
        },
      },
      {
        prompt: {
          en: `The Knight of Wands lies between the Four of Cups and the Queen of Cups. How is the knight read?`,
          he: `אביר המטות מונח בין ארבעה גביעים למלכת הגביעים. איך קוראים את האביר?`,
        },
        options: [
          { en: `His drive is present but dampened and hesitant`, he: `הדחף שלו קיים, אבל מצונן ומהוסס` },
          { en: `He is at full strength`, he: `הוא במלוא כוחו` },
          { en: `He should be read as a Cups card`, he: `קוראים אותו כקלף גביעים` },
        ],
        correct: 0,
        explain: {
          en: `Water on both sides cools the fire of the knight, so the enthusiasm is there but slowed down.`,
          he: `מים משני הצדדים מצננים את האש של האביר, ולכן ההתלהבות קיימת אבל מואטת.`,
        },
      },
      {
        prompt: {
          en: `What does it mean when a card is weakened by its neighbours?`,
          he: `מה המשמעות של קלף שנחלש בגלל שכניו?`,
        },
        options: [
          { en: `It turns into a negative card`, he: `הוא הופך לקלף שלילי` },
          { en: `It should be taken out of the reading`, he: `מוציאים אותו מהקריאה` },
          { en: `It speaks more quietly, for better or for worse`, he: `הוא מדבר בשקט יותר, לטוב או לרע` },
        ],
        correct: 2,
        explain: {
          en: `Dignities describe volume only: a weakened hard card is milder, and a weakened pleasant card is fainter.`,
          he: `יחסי היסודות מתארים עוצמה בלבד: קלף קשה שנחלש מתון יותר, וקלף נעים שנחלש חיוור יותר.`,
        },
      },
    ],
  },
  {
    id: 'a02',
    track: 'advanced',
    order: 2,
    title: {
      en: `Astrology in the Cards`,
      he: `אסטרולוגיה בקלפים`,
    },
    intro: {
      en: `The Golden Dawn gave every tarot card a place in the sky. Knowing these links adds a quiet second layer to a reading: it shows which cards belong together and why some of them seem to rhyme.`,
      he: `מסדר שחר הזהב נתן לכל קלף טארוט מקום בשמיים. ההיכרות עם הקשרים האלה מוסיפה לקריאה שכבה שנייה ושקטה: היא מראה אילו קלפים שייכים זה לזה, ולמה חלק מהם נשמעים כמו חרוז.`,
    },
    minutes: 9,
    sections: [
      {
        heading: {
          en: `Twenty-two cards, twenty-two pieces of sky`,
          he: `עשרים ושניים קלפים, עשרים ושתיים פיסות שמיים`,
        },
        body: {
          en: `The Golden Dawn matched the 22 major arcana with the building blocks of classical astrology: twelve signs, seven classical planets and three elements.\n\nThe twelve sign cards run in zodiac order: the Emperor is Aries, the Hierophant Taurus, the Lovers Gemini, the Chariot Cancer, Strength Leo, the Hermit Virgo, Justice Libra, Death Scorpio, Temperance Sagittarius, the Devil Capricorn, the Star Aquarius and the Moon Pisces.\n\nSeven cards are planets: the Magician is Mercury, the High Priestess the Moon, the Empress Venus, the Wheel of Fortune Jupiter, the Tower Mars, the Sun the Sun, and the World Saturn. Three cards stand for a pure element: the Fool for air, the Hanged Man for water, Judgement for fire. Modern readers often add Uranus, Neptune and Pluto to these three, as the app notes in brackets.`,
          he: `מסדר שחר הזהב התאים את 22 קלפי הארקנה הגדולה לאבני הבניין של האסטרולוגיה הקלאסית: שנים עשר מזלות, שבעה כוכבי לכת קלאסיים ושלושה יסודות.\n\nשנים עשר קלפי המזלות מסודרים לפי סדר גלגל המזלות: הקיסר הוא טלה, הכוהן הגדול שור, האוהבים תאומים, המרכבה סרטן, הכוח אריה, הנזיר בתולה, הצדק מאזניים, המוות עקרב, המתינות קשת, השטן גדי, הכוכב דלי והירח דגים.\n\nשבעה קלפים הם כוכבי לכת: הקוסם הוא מרקורי, הכוהנת הגדולה הירח, הקיסרית ונוס, גלגל המזל הוא כוכב הלכת צדק, המגדל מאדים, השמש היא השמש, והעולם שבתאי. שלושה קלפים מייצגים יסוד טהור: השוטה את האוויר, התלוי את המים, יום הדין את האש. קוראים מודרניים מוסיפים להם לעיתים את אורנוס, נפטון ופלוטו, כפי שמצוין באפליקציה בסוגריים.`,
        },
        cardIds: ['major-04', 'major-08', 'major-03', 'major-16', 'major-00'],
      },
      {
        heading: {
          en: `What a sign or a planet adds`,
          he: `מה מזל או כוכב לכת מוסיפים`,
        },
        body: {
          en: `A correspondence is useful when it sharpens something the picture already says. Strength with Leo: courage that comes from the heart, not from force. The Hermit with Virgo: careful, discerning, in service of something larger. The Tower with Mars: a sudden release of force. The World with Saturn: completion that has structure and limits.\n\nOne pair of names is a common trap. The Moon card belongs to Pisces, while the Moon in the sky belongs to the High Priestess. Both deal with the unseen, but the High Priestess keeps knowledge in stillness, and the Moon card walks through uncertainty.\n\nNone of this requires a birth chart. A card that matches someone's sun sign does not automatically represent that person. It is a possibility, to be checked against the question.`,
          he: `התאמה אסטרולוגית מועילה כשהיא מחדדת משהו שהציור כבר אומר. הכוח עם מזל אריה: אומץ שבא מהלב ולא מכוח הזרוע. הנזיר עם בתולה: זהירות, הבחנה, שירות של משהו גדול יותר. המגדל עם מאדים: שחרור פתאומי של כוח. העולם עם שבתאי: השלמה שיש לה מבנה וגבולות.\n\nכמה שמות מבלבלים במיוחד. קלף הירח שייך למזל דגים, ואילו הירח שבשמיים שייך לכוהנת הגדולה. שניהם עוסקים בנסתר, אבל הכוהנת שומרת ידע בדממה, וקלף הירח הולך בתוך אי ודאות. בעברית יש בלבול נוסף: קלף הצדק שייך למאזניים, וכוכב הלכת צדק שייך לגלגל המזל.\n\nאין צורך במפת לידה בשביל כל זה. קלף שמתאים למזל השמש של מישהו אינו מייצג אותו באופן אוטומטי. זו אפשרות, וכדאי לבדוק אותה מול השאלה.`,
        },
        cardIds: ['major-18', 'major-02', 'major-09', 'major-21'],
      },
      {
        heading: {
          en: `The decans: thirty-six small cards`,
          he: `הדקאנים: שלושים ושישה קלפים קטנים`,
        },
        body: {
          en: `Each zodiac sign spans thirty degrees, and tradition divides it into three decans of ten degrees. Twelve signs give thirty-six decans, exactly the number of minor cards from two to ten.\n\nEach suit takes the three signs of its element: Wands the fire signs, Cups the water signs, Swords the air signs, Pentacles the earth signs. The twos, threes and fours belong to the sign that opens a season (Aries, Cancer, Libra, Capricorn). The fives, sixes and sevens belong to the sign in its middle (Leo, Scorpio, Aquarius, Taurus). The eights, nines and tens belong to the sign that closes it (Sagittarius, Pisces, Gemini, Virgo).\n\nEach decan has a ruling planet, so every card gets a pair: the Two of Wands is Mars in Aries, the Nine of Pentacles is Venus in Virgo. Aces are the root of their element.`,
          he: `כל מזל משתרע על שלושים מעלות, והמסורת מחלקת אותו לשלושה דקאנים של עשר מעלות כל אחד. שנים עשר מזלות נותנים שלושים ושישה דקאנים, בדיוק כמספר הקלפים הקטנים משתיים עד עשר.\n\nכל סדרה מקבלת את שלושת המזלות של היסוד שלה: המטות את מזלות האש, הגביעים את מזלות המים, החרבות את מזלות האוויר, המטבעות את מזלות האדמה. הקלפים שתיים, שלוש וארבע שייכים למזל שפותח עונה (טלה, סרטן, מאזניים, גדי). חמש, שש ושבע שייכים למזל שבאמצע העונה (אריה, עקרב, דלי, שור). שמונה, תשע ועשר שייכים למזל שסוגר אותה (קשת, דגים, תאומים, בתולה).\n\nלכל דקאן יש גם כוכב לכת שולט, ולכן כל קלף מקבל צמד: שני מטות הוא מאדים בטלה, תשעה מטבעות הוא ונוס בבתולה. האסים מייצגים את שורש היסוד שלהם.`,
        },
        cardIds: ['wands-02', 'cups-05', 'swords-03', 'pentacles-09'],
      },
      {
        heading: {
          en: `Decans as bridges to the major arcana`,
          he: `הדקאנים כגשר אל הארקנה הגדולה`,
        },
        body: {
          en: `The real value of a decan is that it links a small card to two large ones. The Two of Wands, Mars in Aries, stands between the Tower (Mars) and the Emperor (Aries): explosive energy placed under command, which is exactly the figure holding the globe and planning.\n\nThe Five of Cups is Mars in Scorpio: the Tower and Death. Something collapsed, and the card shows the grieving that comes with a real ending. The Three of Swords is Saturn in Libra: the World and Justice, a painful truth that also restores balance. The Nine of Pentacles is Venus in Virgo: the Empress and the Hermit, pleasure earned through patient, solitary work.\n\nWhen a minor card appears in a spread together with one of its two parent cards, that theme deserves extra attention.`,
          he: `הערך האמיתי של הדקאן הוא הגשר שהוא בונה בין קלף קטן לשני קלפים גדולים. שני מטות, מאדים בטלה, עומד בין המגדל (מאדים) לקיסר (טלה): אנרגיה מתפרצת שנתונה תחת פיקוד. זו בדיוק הדמות שמחזיקה את הגלובוס ומתכננת.\n\nחמישה גביעים הוא מאדים בעקרב: המגדל והמוות. משהו קרס, והקלף מראה את האבל שמלווה סיום אמיתי. שלוש חרבות הוא שבתאי במאזניים: העולם והצדק, אמת כואבת שגם מחזירה איזון. תשעה מטבעות הוא ונוס בבתולה: הקיסרית והנזיר, הנאה שהושגה בעבודה סבלנית ועצמאית.\n\nכשקלף קטן מופיע בפריסה יחד עם אחד משני קלפי האב שלו, הנושא הזה ראוי לתשומת לב מיוחדת.`,
        },
        cardIds: ['wands-02', 'major-16', 'major-04', 'cups-05', 'major-13'],
      },
      {
        heading: {
          en: `Keeping it light`,
          he: `לשמור על קלילות`,
        },
        body: {
          en: `Astrology can easily bury a reading under terms. Three rules keep it useful.\n\nOne layer at a time: read the cards plainly first, and add a correspondence only where it answers an open question. Look for repetition: three cards tied to Mars, or several cards of Libra, say more than any single attribution. And speak in plain words: "this card has a Saturn quality, slow and structured" helps the querent, while a list of decans does not.\n\nSome readers use signs and decans to estimate timing. Treat that as a loose image of a season or a pace, never as a date and never as a promise. The cards describe tendencies, and the querent's choices remain open.`,
          he: `אסטרולוגיה יכולה בקלות לקבור קריאה תחת מונחים. שלושה כללים שומרים עליה שימושית.\n\nשכבה אחת בכל פעם: קודם קוראים את הקלפים כפשוטם, ומוסיפים התאמה רק במקום שבו היא עונה על שאלה פתוחה. מחפשים חזרות: שלושה קלפים שקשורים למאדים, או כמה קלפים של מאזניים, אומרים יותר מכל שיוך בודד. ומדברים בשפה פשוטה: המשפט "לקלף הזה יש איכות של שבתאי, איטית ומובנית" עוזר למי ששואל, ורשימת דקאנים לא.\n\nיש קוראים שנעזרים במזלות ובדקאנים כדי להעריך תזמון. כדאי להתייחס לזה כדימוי כללי של עונה או של קצב, לעולם לא כתאריך ולעולם לא כהבטחה. הקלפים מתארים נטיות, והבחירות נשארות פתוחות.`,
        },
      },
    ],
    takeaways: {
      en: [
        `Twelve major cards are signs, seven are planets and three are elements.`,
        `The minor cards two to ten are the 36 decans, each a planet in a sign.`,
        `A decan links a minor card to two major cards, for example the Two of Wands to the Tower and the Emperor.`,
        `Add one layer at a time, and treat timing as an image, never as a promise.`,
      ],
      he: [
        `שנים עשר קלפי ארקנה גדולה הם מזלות, שבעה הם כוכבי לכת ושלושה הם יסודות.`,
        `הקלפים הקטנים משתיים עד עשר הם 36 הדקאנים, וכל אחד מהם הוא כוכב לכת במזל.`,
        `דקאן מחבר קלף קטן לשני קלפים גדולים, למשל את שני מטות למגדל ולקיסר.`,
        `מוסיפים שכבה אחת בכל פעם, ומתייחסים לתזמון כדימוי ולא כהבטחה.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `In this system, which major card corresponds to the Moon in the sky?`,
          he: `בשיטה הזאת, איזה קלף ארקנה גדולה מתאים לירח שבשמיים?`,
        },
        options: [
          { en: `The Moon`, he: `הירח` },
          { en: `The High Priestess`, he: `הכוהנת הגדולה` },
          { en: `The Star`, he: `הכוכב` },
          { en: `The Chariot`, he: `המרכבה` },
        ],
        correct: 1,
        explain: {
          en: `The High Priestess carries the Moon as a planet, while the Moon card belongs to the sign of Pisces.`,
          he: `הכוהנת הגדולה משויכת לירח ככוכב לכת, ואילו קלף הירח שייך למזל דגים.`,
        },
      },
      {
        prompt: {
          en: `How many decans are there, and which cards carry them?`,
          he: `כמה דקאנים יש, ואילו קלפים נושאים אותם?`,
        },
        options: [
          { en: `12, carried by the aces and the court cards`, he: `12, והם שייכים לאסים ולקלפי החצר` },
          { en: `22, carried by the major arcana`, he: `22, והם שייכים לארקנה הגדולה` },
          { en: `36, carried by the minor cards from two to ten`, he: `36, והם שייכים לקלפים הקטנים משתיים עד עשר` },
        ],
        correct: 2,
        explain: {
          en: `Twelve signs divided into three parts each give 36 decans, one for every minor card from two to ten.`,
          he: `שנים עשר מזלות שכל אחד מהם מחולק לשלושה נותנים 36 דקאנים, אחד לכל קלף קטן משתיים עד עשר.`,
        },
      },
      {
        prompt: {
          en: `The Two of Wands is Mars in Aries. Which two major cards does it connect?`,
          he: `שני מטות הוא מאדים בטלה. אילו שני קלפי ארקנה גדולה הוא מחבר?`,
        },
        options: [
          { en: `The Tower and the Emperor`, he: `המגדל והקיסר` },
          { en: `The Sun and Strength`, he: `השמש והכוח` },
          { en: `The Empress and the Hermit`, he: `הקיסרית והנזיר` },
        ],
        correct: 0,
        explain: {
          en: `Mars belongs to the Tower and Aries to the Emperor, so the Two of Wands stands between them.`,
          he: `מאדים שייך למגדל וטלה שייך לקיסר, ולכן שני מטות עומד ביניהם.`,
        },
      },
      {
        prompt: {
          en: `What is a sound way to use astrological timing in a reading?`,
          he: `מהי דרך נכונה להשתמש בתזמון אסטרולוגי בקריאה?`,
        },
        options: [
          { en: `To name the exact date of an event`, he: `לנקוב בתאריך מדויק של אירוע` },
          { en: `To promise that something will happen within a sign's month`, he: `להבטיח שמשהו יקרה בחודש של המזל` },
          { en: `To decide whether the querent matches the card`, he: `להחליט אם מי ששואל מתאים לקלף` },
          { en: `As a loose image of a season or a pace, not a promise`, he: `כדימוי כללי של עונה או של קצב, ולא כהבטחה` },
        ],
        correct: 3,
        explain: {
          en: `Signs and decans can suggest a season or a pace, but they are never a date or a guarantee.`,
          he: `מזלות ודקאנים יכולים לרמוז על עונה או על קצב, אבל הם לעולם אינם תאריך או התחייבות.`,
        },
      },
    ],
  },
  {
    id: 'a03',
    track: 'advanced',
    order: 3,
    title: {
      en: `Numerology: The Numbers Tell a Story`,
      he: `נומרולוגיה: המספרים מספרים סיפור`,
    },
    intro: {
      en: `Numbers give the deck its rhythm. This lesson follows the cards from one to ten as a single story, shows how to reduce the numbers of the major arcana, and explains why Strength and Justice once traded places.`,
      he: `המספרים נותנים לחפיסה את הקצב שלה. בשיעור הזה נעקוב אחרי הקלפים מאחת עד עשר כסיפור אחד, נלמד לצמצם את מספרי הארקנה הגדולה, ונבין למה הכוח והצדק החליפו פעם מקומות.`,
    },
    minutes: 8,
    sections: [
      {
        heading: {
          en: `One to ten as one story`,
          he: `מאחת עד עשר כסיפור אחד`,
        },
        body: {
          en: `The ten numbered cards of each suit can be read as one arc. One is the seed: raw force that has no shape yet. Two brings a second pole, so there is choice and a search for balance. Three is the first growth, something made together that begins to show. Four builds a structure and pauses to consolidate.\n\nFive shakes that structure: conflict, loss, change. Six repairs and restores harmony through giving and receiving. Seven is an inner test, a moment of reassessment. Eight is focused effort and movement, and nine is ripeness, what has been gathered so far. Ten closes the cycle at its peak, and a new one begins.\n\nKnowing the arc makes it possible to place any card at once: early, middle or late in its story.`,
          he: `עשרת הקלפים הממוספרים בכל סדרה נקראים כקשת אחת. אחת היא הזרע: כוח גולמי שעוד לא קיבל צורה. שתיים מביאה קוטב שני, ולכן יש בחירה וחיפוש אחר איזון. שלוש היא הצמיחה הראשונה, יצירה משותפת שמתחילה להיראות. ארבע בונה מבנה ועוצרת כדי לבסס אותו.\n\nחמש מערערת את המבנה: קונפליקט, אובדן, שינוי. שש מתקנת ומחזירה הרמוניה דרך נתינה וקבלה. שבע היא מבחן פנימי, רגע של הערכה מחדש. שמונה היא מאמץ ממוקד ותנועה, ותשע היא בשלות, מה שנצבר עד כה. עשר סוגרת את המחזור בשיאו, ומשם מתחיל מחזור חדש.\n\nההיכרות עם הקשת מאפשרת למקם כל קלף מייד: בתחילת הסיפור, באמצעו או בסופו.`,
        },
        cardIds: ['cups-01', 'cups-04', 'cups-05', 'cups-06', 'cups-10'],
      },
      {
        heading: {
          en: `The same number in four suits`,
          he: `אותו מספר בארבע סדרות`,
        },
        body: {
          en: `A number behaves differently in each element. Take the fives. In the Five of Wands the disruption is competition, everyone pulling in a different direction. In the Five of Cups it is grief over what was spilled. In the Five of Swords it is a win that costs too much. In the Five of Pentacles it is hardship and the feeling of being left outside.\n\nThe sixes answer them. The Six of Wands brings recognition, the Six of Cups tenderness and memory, the Six of Swords a passage to calmer water, the Six of Pentacles fair exchange.\n\nA useful shortcut for any minor card: number times suit. First ask what stage of the story this is, then ask in which area of life it is happening.`,
          he: `מספר מתנהג אחרת בכל יסוד. ניקח את החמישיות. בחמישה מטות הזעזוע הוא תחרות, כל אחד מושך לכיוון אחר. בחמישה גביעים זה צער על מה שנשפך. בחמש חרבות זה ניצחון שמחירו גבוה מדי. בחמישה מטבעות זה מחסור, והתחושה של להישאר בחוץ.\n\nהשישיות עונות להן. שישה מטות מביא הכרה, שישה גביעים רוך וזיכרון, שש חרבות מעבר למים שקטים יותר, שישה מטבעות חילופין הוגנים.\n\nקיצור דרך שימושי לכל קלף קטן: מספר כפול סדרה. קודם שואלים באיזה שלב של הסיפור מדובר, ואחר כך באיזה תחום בחיים הוא מתרחש. חמש בגביעים, למשל, היא שלב הזעזוע בתוך עולם הרגש.`,
        },
        cardIds: ['wands-05', 'cups-05', 'swords-05', 'pentacles-05'],
      },
      {
        heading: {
          en: `Reducing the numbers of the major arcana`,
          he: `צמצום המספרים של הארקנה הגדולה`,
        },
        body: {
          en: `Major cards above ten can be reduced by adding their digits. Temperance is 14: one plus four gives five. Under the calm surface of Temperance lies the unrest of five, held and blended, and that links it to the Hierophant, card five, who also brings opposites under one teaching.\n\nThe same step pairs other cards. Death, 13, reduces to four and meets the Emperor: both deal with structure, one building it and one clearing it away. The Devil, 15, reduces to six and mirrors the Lovers: the same two figures, now bound. The Tower, 16, reduces to seven and answers the Chariot: control gained and control lost.\n\nIn this app the Sun, 19, reduces to ten, the number of the Wheel of Fortune. Some readers reduce once more, to one, and add the Magician.`,
          he: `קלפי ארקנה גדולה שמספרם גדול מעשר אפשר לצמצם בחיבור הספרות. המתינות היא 14: אחת ועוד ארבע הן חמש. מתחת לפני השטח השקטים של המתינות נמצא אי השקט של החמש, מוחזק וממוזג. כך היא נקשרת לכוהן הגדול, קלף חמש, שגם הוא מביא ניגודים תחת תורה אחת.\n\nאותו צעד מחבר קלפים נוספים. המוות, 13, מצטמצם לארבע ופוגש את הקיסר: שניהם עוסקים במבנה, האחד בונה אותו והאחר מפנה אותו. השטן, 15, מצטמצם לשש ומשקף את האוהבים: אותן שתי דמויות, הפעם כבולות. המגדל, 16, מצטמצם לשבע ועונה למרכבה: שליטה שהושגה ושליטה שאבדה.\n\nבאפליקציה הזאת השמש, 19, מצטמצמת לעשר, המספר של גלגל המזל. יש קוראים שמצמצמים פעם נוספת, לאחת, ומוסיפים את הקוסם.`,
        },
        cardIds: ['major-14', 'major-05', 'major-15', 'major-06'],
      },
      {
        heading: {
          en: `Strength 8 and Justice 11`,
          he: `הכוח 8 והצדק 11`,
        },
        body: {
          en: `In older decks of the Marseille type, Justice is card 8 and Strength is card 11. The Golden Dawn exchanged them so that the cards would follow the zodiac: Strength as Leo, then the Hermit as Virgo, then Justice as Libra. The Rider-Waite deck, which this app uses, keeps that order.\n\nThe numbers fit well. Eight is mastery and focused effort, which describes the woman who calms the lion without force. Eleven reduces to two: balance, choice, two sides being weighed, which is what the scales of Justice show. As a two, Justice also echoes the High Priestess, who sits between two pillars, and Judgement, card 20.\n\nA deck numbered the other way is not a mistake. It is simply an older tradition, and the reductions shift accordingly.`,
          he: `בחפיסות ישנות מסוג מרסיי הצדק הוא קלף 8 והכוח הוא קלף 11. מסדר שחר הזהב החליף ביניהם כדי שהקלפים יתאימו לסדר המזלות: הכוח כאריה, אחריו הנזיר כבתולה, ואחריו הצדק כמאזניים. חפיסת ריידר-וייט, שבה האפליקציה משתמשת, שומרת על הסדר הזה.\n\nהמספרים מתיישבים היטב. שמונה היא שליטה ומאמץ ממוקד, וזה מתאר את האישה שמרגיעה את האריה בלי כוח. אחת עשרה מצטמצמת לשתיים: איזון, בחירה, שני צדדים שנשקלים, וזה מה שמראות המאזניים של הצדק. כשתיים, הצדק מהדהד גם את הכוהנת הגדולה, שיושבת בין שני עמודים, ואת יום הדין, קלף 20.\n\nחפיסה שממוספרת הפוך אינה טעות. זו פשוט מסורת ישנה יותר, והצמצומים משתנים בהתאם.`,
        },
        cardIds: ['major-08', 'major-11', 'major-02', 'major-20'],
      },
      {
        heading: {
          en: `Counting numbers in a spread`,
          he: `לספור מספרים בפריסה`,
        },
        body: {
          en: `Numbers also speak across a whole spread. Several aces point to beginnings on more than one front. A run of fives says the situation is in its turbulent middle. Three or four tens suggest that something is ending, whether or not the question mentioned an ending.\n\nSequences matter too. A seven followed by an eight of the same suit shows a process moving forward. An eight followed by a seven may show a step back in order to rethink.\n\nKeep the claims modest. Numerology in tarot describes rhythm and stage: where in a cycle things stand. It does not calculate outcomes. A practical line for the journal: write down the numbers of the day's cards and note, in one sentence, which stage they share.`,
          he: `המספרים מדברים גם לרוחב פריסה שלמה. כמה אסים מצביעים על התחלות ביותר מחזית אחת. רצף של חמישיות אומר שהמצב נמצא באמצע הסוער שלו. שלוש או ארבע עשיריות מרמזות שמשהו מסתיים, גם אם השאלה לא הזכירה סיום.\n\nגם לסדר יש משמעות. שבע ואחריה שמונה מאותה סדרה מראות תהליך שמתקדם. שמונה ואחריה שבע עשויות להראות צעד אחורה לצורך חשיבה מחדש.\n\nכדאי לשמור על טענות צנועות. הנומרולוגיה בטארוט מתארת קצב ושלב: איפה במחזור הדברים עומדים. היא אינה מחשבת תוצאות. שורה מעשית ליומן: לרשום את המספרים של קלפי היום, ולציין במשפט אחד איזה שלב משותף להם.`,
        },
      },
    ],
    takeaways: {
      en: [
        `The numbers one to ten form one arc, from seed to completed cycle.`,
        `A minor card is a number (the stage) in a suit (the area of life).`,
        `Major cards above ten reduce by adding digits: Temperance, 14, becomes 5.`,
        `Strength 8 and Justice 11 follow the Golden Dawn zodiac order. Older decks number them the other way.`,
      ],
      he: [
        `המספרים מאחת עד עשר יוצרים קשת אחת, מהזרע ועד מחזור שהושלם.`,
        `קלף קטן הוא מספר (השלב) בתוך סדרה (התחום בחיים).`,
        `קלפי ארקנה גדולה מעל עשר מצטמצמים בחיבור ספרות: המתינות, 14, הופכת ל-5.`,
        `הכוח 8 והצדק 11 הולכים לפי סדר המזלות של מסדר שחר הזהב. בחפיסות ישנות המספור הפוך.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `Temperance is card 14. What does it reduce to?`,
          he: `המתינות היא קלף 14. לאיזה מספר היא מצטמצמת?`,
        },
        options: [
          { en: `4`, he: `4` },
          { en: `5`, he: `5` },
          { en: `6`, he: `6` },
          { en: `9`, he: `9` },
        ],
        correct: 1,
        explain: {
          en: `One plus four gives five, which links Temperance to the Hierophant.`,
          he: `אחת ועוד ארבע הן חמש, וכך המתינות נקשרת לכוהן הגדול.`,
        },
      },
      {
        prompt: {
          en: `In the story of the numbered cards, what does five stand for?`,
          he: `בסיפור של הקלפים הממוספרים, מה מייצגת החמש?`,
        },
        options: [
          { en: `Stability and structure`, he: `יציבות ומבנה` },
          { en: `Harmony and repair`, he: `הרמוניה ותיקון` },
          { en: `Disruption and conflict`, he: `זעזוע וקונפליקט` },
        ],
        correct: 2,
        explain: {
          en: `Five shakes the structure that four built, which is why all four fives are difficult cards.`,
          he: `החמש מערערת את המבנה שהארבע בנתה, ולכן כל ארבע החמישיות הן קלפים קשים.`,
        },
      },
      {
        prompt: {
          en: `Why is Strength card 8 and Justice card 11 in the Rider-Waite deck?`,
          he: `למה בחפיסת ריידר-וייט הכוח הוא קלף 8 והצדק הוא קלף 11?`,
        },
        options: [
          { en: `So the cards follow the zodiac order: Leo, Virgo, Libra`, he: `כדי שהקלפים יתאימו לסדר המזלות: אריה, בתולה, מאזניים` },
          { en: `Because of a printing error that was never corrected`, he: `בגלל טעות דפוס שלא תוקנה` },
          { en: `Because Strength is considered a weaker card`, he: `כי הכוח נחשב לקלף חלש יותר` },
        ],
        correct: 0,
        explain: {
          en: `The Golden Dawn exchanged the two so that Strength (Leo) comes before the Hermit (Virgo) and Justice (Libra).`,
          he: `מסדר שחר הזהב החליף בין השניים כדי שהכוח (אריה) יבוא לפני הנזיר (בתולה) והצדק (מאזניים).`,
        },
      },
      {
        prompt: {
          en: `Which card shares its reduced number with the Devil, card 15?`,
          he: `איזה קלף חולק מספר מצומצם עם השטן, קלף 15?`,
        },
        options: [
          { en: `The Emperor`, he: `הקיסר` },
          { en: `The Chariot`, he: `המרכבה` },
          { en: `The Hierophant`, he: `הכוהן הגדול` },
          { en: `The Lovers`, he: `האוהבים` },
        ],
        correct: 3,
        explain: {
          en: `One plus five gives six, the number of the Lovers, whose two figures reappear bound in the Devil.`,
          he: `אחת ועוד חמש הן שש, המספר של האוהבים, ושתי הדמויות שלהם חוזרות כבולות בקלף השטן.`,
        },
      },
    ],
  },
  {
    id: 'a04',
    track: 'advanced',
    order: 4,
    title: {
      en: `Kabbalah and the Tree of Life`,
      he: `קבלה ועץ החיים`,
    },
    intro: {
      en: `The Tree of Life gives the tarot a map: ten stations for the numbered cards and twenty-two paths for the major arcana. This lesson presents the Western esoteric version of that map and says clearly what it is not.`,
      he: `עץ החיים נותן לטארוט מפה: עשר תחנות לקלפים הממוספרים ועשרים ושניים שבילים לארקנה הגדולה. השיעור מציג את הגרסה האזוטרית המערבית של המפה הזאת, ואומר בבירור גם מה היא איננה.`,
    },
    minutes: 9,
    sections: [
      {
        heading: {
          en: `What this system is, and what it is not`,
          he: `מה השיטה הזאת, ומה היא איננה`,
        },
        body: {
          en: `Kabbalah is a Jewish mystical tradition with centuries of texts, schools and practice. Tarot is not part of it. The cards appeared in fifteenth century Italy as a game, and classical Kabbalistic literature does not mention them.\n\nThe link was proposed much later. French writers of the eighteenth and nineteenth centuries, among them Eliphas Levi, noticed that there are 22 major cards and 22 Hebrew letters. Around 1888 the Hermetic Order of the Golden Dawn in England built a full system on that idea, and it shaped the Rider-Waite deck.\n\nWhat follows is therefore Hermetic Qabalah: a Western adaptation that borrows the Tree of Life and the letters and uses them as a filing system for symbols. It deserves to be learned as exactly that, with respect for the tradition it borrowed from.`,
          he: `הקבלה היא מסורת מיסטית יהודית, עם מאות שנים של כתבים, אסכולות ולימוד. הטארוט אינו חלק ממנה. הקלפים הופיעו באיטליה של המאה החמש עשרה כמשחק, והספרות הקבלית הקלאסית אינה מזכירה אותם.\n\nהחיבור הוצע הרבה יותר מאוחר. כותבים צרפתים במאות השמונה עשרה והתשע עשרה, ביניהם אליפס לוי, שמו לב שיש 22 קלפי ארקנה גדולה ו-22 אותיות עבריות. בסביבות 1888 בנה מסדר שחר הזהב באנגליה שיטה שלמה על הרעיון הזה, והיא עיצבה את חפיסת ריידר-וייט.\n\nמה שנלמד כאן הוא אפוא קבלה הרמטית: עיבוד מערבי ששואל את עץ החיים ואת האותיות, ומשתמש בהם כמערכת סידור לסמלים. כדאי ללמוד אותו בדיוק כך, ומתוך כבוד למסורת שממנה שאל.`,
        },
      },
      {
        heading: {
          en: `Ten sephirot and the numbered cards`,
          he: `עשר ספירות והקלפים הממוספרים`,
        },
        body: {
          en: `The Tree has ten sephirot, stations through which force descends into form. The numbered cards follow them in order: the aces sit in Keter, the twos in Chokmah, the threes in Binah, the fours in Chesed, the fives in Geburah, the sixes in Tiphareth, the sevens in Netzach, the eights in Hod, the nines in Yesod and the tens in Malkuth.\n\nThis explains much of the minor arcana. Geburah is severity, so all four fives are harsh. Tiphareth is the balanced heart of the Tree, so the sixes bring relief. Malkuth is the material world, so the tens show an element at its heaviest: the Ten of Wands is a load, the Ten of Pentacles an estate.\n\nThe suits add a layer: Wands, Cups, Swords and Pentacles are tied to four worlds, from pure impulse down to matter.`,
          he: `בעץ החיים עשר ספירות, תחנות שדרכן, לפי התמונה הזאת, הכוח יורד אל הצורה. הקלפים הממוספרים הולכים לפיהן בסדר: האסים בכתר, השתיים בחכמה, השלוש בבינה, הארבע בחסד, החמש בגבורה, השש בתפארת, השבע בנצח, השמונה בהוד, התשע ביסוד והעשר במלכות.\n\nהסידור הזה מסביר הרבה בארקנה הקטנה. גבורה היא דין, ולכן כל ארבע החמישיות קשות. תפארת היא הלב המאוזן של העץ, ולכן השישיות מביאות הקלה. מלכות היא העולם החומרי, ולכן העשיריות מראות יסוד בצורתו הכבדה ביותר: עשרה מטות הוא משא, עשרה מטבעות הוא אחוזה.\n\nהסדרות מוסיפות שכבה: מטות, גביעים, חרבות ומטבעות משויכים לארבעה עולמות, מהדחף הטהור ועד החומר.`,
        },
        cardIds: ['wands-01', 'swords-05', 'cups-06', 'wands-10', 'pentacles-10'],
      },
      {
        heading: {
          en: `Twenty-two paths, twenty-two letters`,
          he: `עשרים ושניים שבילים, עשרים ושתיים אותיות`,
        },
        body: {
          en: `Twenty-two paths connect the sephirot, and each carries a Hebrew letter and a major card, in alphabetical order. The Fool is Aleph, on the path from Keter to Chokmah. The Magician is Beth, from Keter to Binah. The High Priestess is Gimel, the long path from Keter down to Tiphareth. The series ends with the World as Tav, from Yesod to Malkuth.\n\nThe letters fall into three groups, following a division found in the early Hebrew text Sefer Yetzirah: three mother letters, seven doubles and twelve simples. The Golden Dawn matched them to three elements, seven planets and twelve signs. That is why the Fool (Aleph), the Hanged Man (Mem) and Judgement (Shin) carry air, water and fire.\n\nSo the minor cards are places on the Tree, and the major cards are the roads between them.`,
          he: `עשרים ושניים שבילים מחברים בין הספירות, וכל אחד מהם נושא אות עברית וקלף ארקנה גדולה, לפי סדר האלף בית. השוטה הוא אל"ף, בשביל שבין כתר לחכמה. הקוסם הוא בי"ת, בין כתר לבינה. הכוהנת הגדולה היא גימ"ל, השביל הארוך שיורד מכתר לתפארת. הסדרה מסתיימת בעולם, האות תי"ו, בין יסוד למלכות.\n\nהאותיות מתחלקות לשלוש קבוצות, לפי חלוקה שמקורה בספר יצירה: שלוש אימות, שבע כפולות ושתים עשרה פשוטות. מסדר שחר הזהב התאים להן שלושה יסודות, שבעה כוכבי לכת ושנים עשר מזלות. משום כך השוטה (אל"ף), התלוי (מ"ם) ויום הדין (שי"ן) נושאים את האוויר, המים והאש.\n\nכלומר, הקלפים הקטנים הם מקומות על העץ, וקלפי הארקנה הגדולה הם הדרכים שביניהם.`,
        },
        cardIds: ['major-00', 'major-01', 'major-02', 'major-12', 'major-20', 'major-21'],
      },
      {
        heading: {
          en: `Reading a path`,
          he: `לקרוא שביל`,
        },
        body: {
          en: `A path takes its meaning from the two sephirot it joins. Strength is Teth, the path between Chesed, mercy, and Geburah, severity. The card shows exactly that: a gentle hand on a fierce animal. Temperance is Samekh, between Tiphareth and Yesod: the centred self pouring itself into the daily, changing world. The Tower is Peh, between Netzach and Hod, feeling and intellect, and when the two are forced together a false structure breaks.\n\nThe court cards are not placed on a single sephirah here. They are linked to the four letters of the divine Name and to the four worlds, as four ways in which an element acts.\n\nIn a reading, one such connection is usually enough. It can explain why two cards on the table feel related even when their pictures do not.`,
          he: `שביל מקבל את משמעותו משתי הספירות שהוא מחבר. הכוח הוא טי"ת, השביל שבין חסד לגבורה. הקלף מראה בדיוק את זה: יד רכה על חיה עזה. המתינות היא סמ"ך, בין תפארת ליסוד: העצמי הממורכז שמוזג את עצמו אל העולם היומיומי והמשתנה. המגדל הוא פ"א, בין נצח להוד, בין רגש לשכל, וכשמכריחים את השניים להיפגש, מבנה כוזב נשבר.\n\nקלפי החצר אינם ממוקמים כאן על ספירה אחת. הם משויכים לארבע אותיות השם ולארבעת העולמות, כארבע דרכים שבהן יסוד פועל.\n\nבקריאה, חיבור אחד כזה בדרך כלל מספיק. הוא יכול להסביר למה שני קלפים על השולחן מרגישים קרובים, גם כשהציורים שלהם שונים לגמרי.`,
        },
        cardIds: ['major-08', 'major-14', 'major-16'],
      },
    ],
    takeaways: {
      en: [
        `This is Hermetic Qabalah, a Western adaptation, and not traditional Jewish Kabbalah.`,
        `The cards from ace to ten follow the ten sephirot, from Keter to Malkuth.`,
        `The 22 major cards are the 22 paths, each with a Hebrew letter.`,
        `In a reading, one connection from the Tree is usually enough.`,
      ],
      he: [
        `זוהי קבלה הרמטית, עיבוד מערבי, ולא הקבלה היהודית המסורתית.`,
        `הקלפים מאס ועד עשר הולכים לפי עשר הספירות, מכתר ועד מלכות.`,
        `22 קלפי הארקנה הגדולה הם 22 השבילים, ולכל אחד אות עברית.`,
        `בקריאה, חיבור אחד מעץ החיים בדרך כלל מספיק.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `How is the system in this lesson best described?`,
          he: `מהו התיאור המדויק של השיטה שנלמדה בשיעור?`,
        },
        options: [
          { en: `Traditional Jewish Kabbalah, which has always included tarot`, he: `הקבלה היהודית המסורתית, שתמיד כללה טארוט` },
          { en: `A Western esoteric adaptation shaped by the Golden Dawn`, he: `עיבוד אזוטרי מערבי שעוצב במסדר שחר הזהב` },
          { en: `A method invented together with the first tarot cards in Italy`, he: `שיטה שהומצאה יחד עם קלפי הטארוט הראשונים באיטליה` },
        ],
        correct: 1,
        explain: {
          en: `The link between tarot and the Tree of Life is a later Western construction, built into a full system by the Golden Dawn around 1888.`,
          he: `החיבור בין הטארוט לעץ החיים הוא בנייה מערבית מאוחרת, שמסדר שחר הזהב הפך לשיטה שלמה בסביבות 1888.`,
        },
      },
      {
        prompt: {
          en: `In which sephirah do the four fives sit?`,
          he: `באיזו ספירה נמצאות ארבע החמישיות?`,
        },
        options: [
          { en: `Chesed`, he: `חסד` },
          { en: `Tiphareth`, he: `תפארת` },
          { en: `Geburah`, he: `גבורה` },
          { en: `Malkuth`, he: `מלכות` },
        ],
        correct: 2,
        explain: {
          en: `Geburah, severity, is the fifth sephirah, which is why the fives are the harsh cards of each suit.`,
          he: `גבורה, מידת הדין, היא הספירה החמישית, ולכן החמישיות הן הקלפים הקשים בכל סדרה.`,
        },
      },
      {
        prompt: {
          en: `Which letter and path belong to the Fool?`,
          he: `איזו אות ואיזה שביל שייכים לשוטה?`,
        },
        options: [
          { en: `Aleph, between Keter and Chokmah`, he: `אל"ף, בין כתר לחכמה` },
          { en: `Beth, between Keter and Binah`, he: `בי"ת, בין כתר לבינה` },
          { en: `Tav, between Yesod and Malkuth`, he: `תי"ו, בין יסוד למלכות` },
        ],
        correct: 0,
        explain: {
          en: `The Fool opens the series with Aleph, on the path that joins Keter and Chokmah.`,
          he: `השוטה פותח את הסדרה באות אל"ף, בשביל שמחבר בין כתר לחכמה.`,
        },
      },
      {
        prompt: {
          en: `On the Tree of Life, what do the major arcana correspond to?`,
          he: `למה מתאימים קלפי הארקנה הגדולה על עץ החיים?`,
        },
        options: [
          { en: `The ten sephirot themselves`, he: `לעשר הספירות עצמן` },
          { en: `The four worlds`, he: `לארבעת העולמות` },
          { en: `The court of each suit`, he: `לחצר של כל סדרה` },
          { en: `The paths that connect the sephirot`, he: `לשבילים שמחברים בין הספירות` },
        ],
        correct: 3,
        explain: {
          en: `The numbered minor cards are places on the Tree, and the 22 major cards are the paths between them.`,
          he: `הקלפים הקטנים הממוספרים הם מקומות על העץ, ו-22 קלפי הארקנה הגדולה הם השבילים שביניהם.`,
        },
      },
    ],
  },
  {
    id: 'a05',
    track: 'advanced',
    order: 5,
    title: {
      en: `Card Combinations: Reading a Spread as One Story`,
      he: `שילובי קלפים: לקרוא פריסה כסיפור אחד`,
    },
    intro: {
      en: `A spread is more than the sum of its cards. This lesson moves from single meanings to the whole table: pairs that agree or argue, a suit that takes over, a crowd of major cards, and what is missing.`,
      he: `פריסה היא יותר מסכום הקלפים שבה. בשיעור הזה עוברים ממשמעויות בודדות אל השולחן כולו: צמדים שמסכימים או מתווכחים, סדרה שמשתלטת, ריבוי קלפי ארקנה גדולה, ומה שחסר.`,
    },
    minutes: 8,
    sections: [
      {
        heading: {
          en: `From a list to a story`,
          he: `מרשימה לסיפור`,
        },
        body: {
          en: `A beginner reads card by card and ends with a list. An experienced reader looks at the whole table first and asks one question: what is this spread mostly about?\n\nStart with a wide view, before any single meaning. Which colours and suits dominate? Are the figures facing each other or turning away? Is the mood heavy or light? Then find the main sentence. In a three card reading of the Eight of Cups, the Hermit and the Ace of Pentacles, the sentence might be: leaving something that no longer satisfies, taking time alone, and arriving at a new, practical beginning.\n\nOnly then go back to the details. Each card now has a job in the sentence: subject, obstacle, turning point, resource. A card without a job has not been understood yet.`,
          he: `קוראים מתחילים עוברים קלף אחר קלף ומסיימים עם רשימה. קוראים מנוסים מביטים קודם בשולחן כולו ושואלים שאלה אחת: במה הפריסה הזאת עוסקת בעיקר?\n\nמתחילים במבט רחב, עוד לפני כל משמעות בודדת. אילו צבעים וסדרות שולטים? האם הדמויות פונות זו אל זו או מפנות גב? האם האווירה כבדה או קלה? אחר כך מחפשים את המשפט המרכזי. בקריאה של שלושה קלפים, שמונה גביעים, הנזיר ואס המטבעות, המשפט יכול להיות: עזיבה של משהו שכבר לא ממלא, זמן לבד, והגעה להתחלה חדשה ומעשית.\n\nרק אז חוזרים לפרטים. לכל קלף יש עכשיו תפקיד במשפט: נושא, מכשול, נקודת מפנה, משאב. קלף שאין לו תפקיד הוא קלף שעוד לא הובן.`,
        },
        cardIds: ['cups-08', 'major-09', 'pentacles-01'],
      },
      {
        heading: {
          en: `Pairs that reinforce, pairs that argue`,
          he: `צמדים שמחזקים, צמדים שמתווכחים`,
        },
        body: {
          en: `Two cards that say the same thing raise the volume. The Tower beside the Ten of Swords: an ending that is sudden and complete. The Two of Cups beside the Ten of Cups: a bond that grows into a home. The Hermit beside the Four of Swords: a clear call for rest and withdrawal.\n\nTwo cards that disagree are more interesting. The Sun beside the Five of Pentacles, or the Four of Wands beside the Three of Swords, do not cancel each other. A contradiction usually means one of three things: two parts of the same person, two stages in time, or a gap between how things look and how they feel.\n\nInstead of choosing a winner, name the tension out loud. Often it is the most accurate sentence in the reading.`,
          he: `שני קלפים שאומרים אותו דבר מגבירים את הקול. המגדל לצד עשר חרבות: סיום פתאומי ומוחלט. שני גביעים לצד עשרה גביעים: קשר שצומח לבית. הנזיר לצד ארבע חרבות: קריאה ברורה למנוחה ולהתכנסות.\n\nשני קלפים שחולקים זה על זה מעניינים יותר. השמש לצד חמישה מטבעות, או ארבעה מטות לצד שלוש חרבות, אינם מבטלים זה את זה. סתירה פירושה בדרך כלל אחד משלושה דברים: שני חלקים של אותו אדם, שני שלבים בזמן, או פער בין איך שהדברים נראים לבין איך שהם מרגישים.\n\nבמקום לבחור מנצח, כדאי לומר את המתח בקול. לעיתים קרובות זה המשפט המדויק ביותר בקריאה כולה, וממנו השיחה מתחילה באמת.`,
        },
        cardIds: ['major-16', 'swords-10', 'major-19', 'pentacles-05'],
      },
      {
        heading: {
          en: `When one suit takes over`,
          he: `כשסדרה אחת משתלטת`,
        },
        body: {
          en: `A suit that fills half the spread or more sets the subject, whatever the question was. Many Cups: the matter is emotional, even if the question was about work. Many Pentacles: it comes down to time, money, body and routine. Many Swords: thinking, worry, hard conversations. Many Wands: energy, ambition, impatience.\n\nThis can gently correct the question itself. Someone asks about a career move and receives the Three of Cups, the Six of Cups and the Queen of Cups. The cards say little about the job and a lot about belonging: the people, the warmth, the fear of leaving friends behind.\n\nThe elemental relationships from the first lesson apply here on a large scale. Fire with air makes a fast, restless spread. Water with earth makes a slow, steady one.`,
          he: `סדרה שממלאת חצי פריסה או יותר קובעת את הנושא, ולא משנה מה הייתה השאלה. הרבה גביעים: העניין רגשי, גם אם שאלו על עבודה. הרבה מטבעות: הכול מתנקז לזמן, כסף, גוף ושגרה. הרבה חרבות: מחשבות, דאגה, שיחות קשות. הרבה מטות: אנרגיה, שאפתנות, חוסר סבלנות.\n\nלפעמים זה מתקן בעדינות את השאלה עצמה. מישהי שואלת על מעבר מקצועי ומקבלת את שלושה גביעים, שישה גביעים ומלכת הגביעים. הקלפים אומרים מעט על המשרה והרבה על שייכות: האנשים, החום, החשש להשאיר חברים מאחור.\n\nיחסי היסודות מהשיעור הראשון פועלים כאן בקנה מידה גדול. אש עם אוויר יוצרים פריסה מהירה וחסרת מנוחה. מים עם אדמה יוצרים פריסה איטית ויציבה.`,
        },
        cardIds: ['cups-03', 'cups-06', 'cups-13'],
      },
      {
        heading: {
          en: `Many major cards, many court cards`,
          he: `הרבה ארקנה גדולה, הרבה קלפי חצר`,
        },
        body: {
          en: `Twenty-two of the 78 cards are major arcana, a little over a quarter. In a ten card spread, two or three of them are ordinary. Five or more deserve notice: the reading is dealing with large themes, with chapters of life more than with daily events. This describes weight. It does not mean that events are fixed or out of the querent's hands.\n\nA spread with no major cards at all says the opposite: the matter is practical and adjustable, and small choices will do most of the work.\n\nCourt cards are sixteen of the 78. Several of them together usually point to many people and opinions around the question, or to several roles the querent is juggling. It helps to ask directly: who do these figures bring to mind?`,
          he: `עשרים ושניים מתוך 78 הקלפים הם ארקנה גדולה, קצת יותר מרבע. בפריסה של עשרה קלפים, שניים או שלושה כאלה הם דבר רגיל. חמישה או יותר ראויים לתשומת לב: הקריאה עוסקת בנושאים גדולים, בפרקי חיים יותר מאשר באירועי היומיום. זה תיאור של משקל. אין פירושו שהדברים קבועים מראש או שאינם בידי מי ששואל.\n\nפריסה בלי אף קלף ארקנה גדולה אומרת את ההפך: העניין מעשי וניתן לכוונון, ובחירות קטנות יעשו את רוב העבודה.\n\nקלפי החצר הם שישה עשר מתוך 78. כמה מהם יחד מצביעים בדרך כלל על הרבה אנשים ודעות סביב השאלה, או על כמה תפקידים שמנסים להחזיק בבת אחת. כדאי לשאול ישירות: את מי הדמויות האלה מזכירות?`,
        },
        cardIds: ['major-10', 'major-13', 'wands-13', 'swords-14'],
      },
      {
        heading: {
          en: `What is missing`,
          he: `מה חסר`,
        },
        body: {
          en: `Absence is information too, mainly in larger spreads. A relationship reading with no Cups at all raises a question: where is the feeling? Perhaps the couple is handling logistics (Pentacles) and arguments (Swords) and has stopped talking about affection. A business reading without Pentacles may show plenty of vision and little attention to numbers.\n\nA missing element is best offered as a question, never as a verdict. "There is no earth here. Is the practical side being taken care of?" lets the querent answer from their own knowledge.\n\nKeep proportion in mind. In three cards, a missing suit means nothing: there are four suits and only three places. From seven cards upward, an absent element starts to be worth a sentence.`,
          he: `גם היעדר הוא מידע, בעיקר בפריסות גדולות. קריאה על זוגיות שאין בה אף קלף גביעים מעלה שאלה: איפה הרגש? אולי בני הזוג מנהלים לוגיסטיקה (מטבעות) וויכוחים (חרבות), והפסיקו לדבר על חיבה. קריאה עסקית בלי מטבעות יכולה להראות הרבה חזון ומעט תשומת לב למספרים.\n\nיסוד חסר כדאי להציע כשאלה, לעולם לא כפסק דין. המשפט "אין כאן אדמה. האם מישהו מטפל בצד המעשי?" מאפשר למי ששואל לענות מתוך מה שידוע לו.\n\nחשוב לשמור על פרופורציה. בשלושה קלפים, סדרה חסרה אינה אומרת דבר: יש ארבע סדרות ורק שלושה מקומות. משבעה קלפים ומעלה, יסוד שנעדר כבר שווה משפט.`,
        },
      },
    ],
    takeaways: {
      en: [
        `Look at the whole spread first and find its main sentence, then return to the details.`,
        `Cards that contradict each other mark a tension worth naming, not an error.`,
        `A dominant suit shows the real subject. Many major cards show weight, not fate.`,
        `In larger spreads, a missing element is worth one open question.`,
      ],
      he: [
        `קודם מביטים בפריסה כולה ומוצאים את המשפט המרכזי, ורק אז חוזרים לפרטים.`,
        `קלפים שסותרים זה את זה מסמנים מתח שכדאי לנסח, לא טעות.`,
        `סדרה שולטת מראה את הנושא האמיתי. ריבוי ארקנה גדולה מראה משקל, לא גורל.`,
        `בפריסות גדולות, יסוד חסר שווה שאלה פתוחה אחת.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `What does an experienced reader do first with a new spread?`,
          he: `מה קוראים מנוסים עושים קודם כול עם פריסה חדשה?`,
        },
        options: [
          { en: `Goes through the keywords of each card in order`, he: `עוברים על מילות המפתח של כל קלף לפי הסדר` },
          { en: `Takes in the whole table and looks for the main theme`, he: `מביטים בשולחן כולו ומחפשים את הנושא המרכזי` },
          { en: `Counts the reversed cards`, he: `סופרים את הקלפים ההפוכים` },
        ],
        correct: 1,
        explain: {
          en: `The wide view comes first, and each card then receives a role in one main sentence.`,
          he: `המבט הרחב בא ראשון, ואחריו כל קלף מקבל תפקיד בתוך משפט מרכזי אחד.`,
        },
      },
      {
        prompt: {
          en: `The Sun lies beside the Five of Pentacles. How should the contradiction be treated?`,
          he: `השמש מונחת לצד חמישה מטבעות. איך מתייחסים לסתירה?`,
        },
        options: [
          { en: `The major card cancels the minor one`, he: `קלף הארקנה הגדולה מבטל את הקלף הקטן` },
          { en: `The reading is invalid and the deck is reshuffled`, he: `הקריאה אינה תקפה ומערבבים מחדש` },
          { en: `As a tension to name: two parts, two stages, or look versus feeling`, he: `כמתח שכדאי לנסח: שני חלקים, שני שלבים, או מראה מול הרגשה` },
        ],
        correct: 2,
        explain: {
          en: `Contradicting cards do not cancel each other, and naming the tension is often the most accurate part of the reading.`,
          he: `קלפים סותרים אינם מבטלים זה את זה, וניסוח המתח הוא לעיתים קרובות החלק המדויק ביותר בקריאה.`,
        },
      },
      {
        prompt: {
          en: `In a ten card spread, how many major arcana cards would be ordinary?`,
          he: `בפריסה של עשרה קלפים, כמה קלפי ארקנה גדולה הם דבר רגיל?`,
        },
        options: [
          { en: `Two or three`, he: `שניים או שלושה` },
          { en: `Six or seven`, he: `שישה או שבעה` },
          { en: `None at all`, he: `אף לא אחד` },
        ],
        correct: 0,
        explain: {
          en: `The major arcana are a little over a quarter of the deck, so two or three in ten cards is what chance gives.`,
          he: `הארקנה הגדולה היא קצת יותר מרבע מהחפיסה, ולכן שניים או שלושה מתוך עשרה הם מה שהמקרה נותן.`,
        },
      },
      {
        prompt: {
          en: `A ten card relationship spread contains no Cups. What is the best response?`,
          he: `בפריסת זוגיות של עשרה קלפים אין אף קלף גביעים. מהי התגובה הטובה ביותר?`,
        },
        options: [
          { en: `To state that there is no love in the relationship`, he: `לקבוע שאין אהבה בקשר` },
          { en: `To ignore it, since absence never means anything`, he: `להתעלם, כי היעדר אף פעם לא אומר דבר` },
          { en: `To draw again until a Cups card appears`, he: `לשלוף שוב עד שמופיע קלף גביעים` },
          { en: `To ask, as an open question, where feeling is in this situation`, he: `לשאול, כשאלה פתוחה, איפה הרגש נמצא במצב הזה` },
        ],
        correct: 3,
        explain: {
          en: `A missing element in a larger spread is offered as a question for the querent, never as a verdict.`,
          he: `יסוד חסר בפריסה גדולה מוצע כשאלה למי ששואל, ולעולם לא כפסק דין.`,
        },
      },
    ],
  },
  {
    id: 'a06',
    track: 'advanced',
    order: 6,
    title: {
      en: `The Celtic Cross in Depth`,
      he: `הצלב הקלטי לעומק`,
    },
    intro: {
      en: `Ten cards, two shapes, one question. The Celtic Cross is the best known large spread, and its strength lies less in the single positions than in the lines that connect them.`,
      he: `עשרה קלפים, שתי צורות, שאלה אחת. הצלב הקלטי הוא הפריסה הגדולה המוכרת ביותר, וכוחו נמצא פחות במיקומים הבודדים ויותר בקווים שמחברים ביניהם. בשיעור הזה נלמד לקרוא את הקווים האלה.`,
    },
    minutes: 10,
    sections: [
      {
        heading: {
          en: `Two shapes: the cross and the staff`,
          he: `שתי צורות: הצלב והעמוד`,
        },
        body: {
          en: `The spread has two parts. On one side, six cards form a cross: two in the centre, one laid across the other, and four around them. Beside the cross, four cards rise in a column called the staff.\n\nThe cross describes the situation itself: what is happening, what lies beneath and behind it, where it is heading. The staff describes the person's place within it: how they see themselves, what surrounds them, what they hope and fear, and where things currently lead.\n\nTeachers number the four outer cards of the cross in different orders, and some swap the cards above and below. This is normal. What matters is fixing the meaning of each place before the cards are laid, and following the labels of the layout in use. This lesson names the positions by their location.`,
          he: `לפריסה שני חלקים. בצד אחד, שישה קלפים יוצרים צלב: שניים במרכז, אחד מונח לרוחב על השני, וארבעה סביבם. לצד הצלב, ארבעה קלפים עולים בטור שנקרא העמוד (באנגלית staff).\n\nהצלב מתאר את המצב עצמו: מה קורה, מה נמצא מתחתיו ומאחוריו, ולאן הוא פונה. העמוד מתאר את מקומו של האדם בתוך המצב: איך הוא רואה את עצמו, מה מקיף אותו, למה הוא מקווה וממה הוא חושש, ולאן הדברים מובילים כרגע.\n\nמורים שונים ממספרים את ארבעת הקלפים החיצוניים של הצלב בסדר שונה, ויש שמחליפים בין הקלף שלמעלה לקלף שלמטה. זה רגיל לגמרי. העיקר הוא לקבוע את המשמעות של כל מקום לפני שמניחים את הקלפים, וללכת לפי התוויות של הפריסה שבה משתמשים. בשיעור הזה המיקומים נקראים לפי מקומם על השולחן.`,
        },
      },
      {
        heading: {
          en: `The six cards of the cross`,
          he: `ששת קלפי הצלב`,
        },
        body: {
          en: `The centre card is the heart of the matter: the situation as it is now. The card laid across it is the challenge, whatever crosses the querent's way. It is always read upright, and it is not always an obstacle: the Star in this place may show a hope that complicates a practical choice.\n\nBelow the centre lies the foundation: roots, causes, things that are often not conscious. The Six of Cups there points to an old memory. Above it sits the crown: what the querent is aiming at, or the best that can be reached for now.\n\nOn one side is the recent past, what is moving away. On the other is the near future, what is approaching. The cross therefore has two axes: a vertical one from depth to awareness, and a horizontal one through time.`,
          he: `הקלף המרכזי הוא לב העניין: המצב כפי שהוא עכשיו. הקלף שמונח עליו לרוחב הוא האתגר, מה שחוצה את הדרך. נהוג לקרוא אותו תמיד כקלף ישר, והוא לא תמיד מכשול: הכוכב במקום הזה יכול להראות תקווה שמסבכת בחירה מעשית.\n\nמתחת למרכז נמצא הבסיס: שורשים, סיבות, דברים שלעיתים קרובות אינם מודעים. שישה גביעים במקום הזה מצביע על זיכרון ישן. מעל המרכז נמצא הכתר של הפריסה: מה ששואפים אליו, או הטוב ביותר שאפשר להגיע אליו כרגע.\n\nמצד אחד נמצא העבר הקרוב, מה שמתרחק. מהצד השני נמצא העתיד הקרוב, מה שמתקרב בשבועות הבאים. לצלב יש אפוא שני צירים: ציר אנכי, מהעומק אל המודעות, וציר אופקי, לאורך הזמן.`,
        },
        cardIds: ['major-17', 'cups-06'],
      },
      {
        heading: {
          en: `The four cards of the staff`,
          he: `ארבעת קלפי העמוד`,
        },
        body: {
          en: `The staff is read from the bottom up. The first card is the self: the querent's attitude and the way they are showing up in the matter. The second is the environment: home, work, other people and their influence.\n\nThe third card is hopes and fears, and the two share one position on purpose. What we hope for and what we dread are often the same thing seen from two sides. The Ten of Pentacles here can be a wish for stability and, at once, a fear of being tied down.\n\nThe top card is the outcome: where the current course leads if nothing changes. That condition is the important part. The outcome card is a direction, a summary of the nine cards before it. It is a reason to talk about choices, never a sentence handed down.`,
          he: `את העמוד קוראים מלמטה למעלה. הקלף הראשון הוא העצמי: העמדה של מי ששואל, והאופן שבו הוא נוכח בעניין. השני הוא הסביבה: בית, עבודה, אנשים אחרים והשפעתם.\n\nהקלף השלישי הוא תקוות וחששות, והם חולקים מקום אחד בכוונה. מה שמקווים לו ומה שחוששים ממנו הם לעיתים קרובות אותו דבר משני צדדיו. עשרה מטבעות כאן יכול להיות משאלה ליציבות, ובאותה נשימה חשש מכבילה למקום אחד.\n\nהקלף העליון הוא התוצאה: לאן המסלול הנוכחי מוביל אם דבר לא ישתנה. התנאי הזה הוא החלק החשוב. קלף התוצאה הוא כיוון, סיכום של תשעת הקלפים שלפניו. הוא סיבה לדבר על בחירות, ולעולם לא גזר דין.`,
        },
      },
      {
        heading: {
          en: `Lines between positions`,
          he: `קווים בין מיקומים`,
        },
        body: {
          en: `The depth of this spread comes from comparing positions.\n\nCrown and foundation: does the conscious aim agree with what lies underneath? The Ace of Wands above and the Four of Cups below describe an eager plan resting on quiet apathy. Past and near future: read them as one movement through the centre and ask whether it is rising or falling.\n\nSelf and environment: the Queen of Swords facing the Three of Cups suggests someone clear and reserved in a warm, sociable setting. Near future and outcome: if they differ sharply, the near future is a stage, not the end. And crown against outcome: when what is wanted and where things lead are far apart, look to the self card and the challenge card. That is usually where the querent has room to act.`,
          he: `העומק של הפריסה הזאת בא מהשוואה בין מיקומים.\n\nכתר ובסיס: האם המטרה המודעת מתיישבת עם מה שנמצא מתחת? אס המטות למעלה וארבעה גביעים למטה מתארים תוכנית נלהבת שנשענת על אדישות שקטה. עבר ועתיד קרוב: קוראים אותם כתנועה אחת שעוברת דרך המרכז, ושואלים אם היא עולה או יורדת.\n\nעצמי וסביבה: מלכת החרבות מול שלושה גביעים מרמזת על מישהי צלולה ומאופקת בתוך סביבה חמה וחברותית. עתיד קרוב ותוצאה: אם הם שונים מאוד, העתיד הקרוב הוא שלב ולא הסוף. וכתר מול תוצאה: כשמה שרוצים ולאן שהדברים מובילים רחוקים זה מזה, מביטים בקלף העצמי ובקלף האתגר. שם נמצא בדרך כלל מרחב הפעולה.`,
        },
        cardIds: ['wands-01', 'cups-04', 'swords-13', 'cups-03'],
      },
      {
        heading: {
          en: `A working order for the full spread`,
          he: `סדר עבודה לפריסה המלאה`,
        },
        body: {
          en: `A full Celtic Cross can overwhelm. A fixed order of work helps.\n\nFirst, the wide view from the previous lesson: suits, major cards, mood. Second, the centre pair: say in one sentence what the situation is and what crosses it. Third, the vertical axis, then the horizontal one. Fourth, the staff from the bottom up. Fifth, the comparisons, especially crown against outcome.\n\nFinish with a short summary in plain words and one question for the querent to take away. If the outcome card is unclear, it is better to say so than to draw one clarifying card after another. A single extra card can be reasonable. Five extra cards usually mean the reading is over and the conversation should begin. Allow time as well: a careful Celtic Cross takes half an hour or more.`,
          he: `צלב קלטי מלא יכול להציף. סדר עבודה קבוע עוזר.\n\nראשית, המבט הרחב מהשיעור הקודם: סדרות, קלפי ארקנה גדולה, אווירה. שנית, הצמד המרכזי: לומר במשפט אחד מה המצב ומה חוצה אותו. שלישית, הציר האנכי ואחריו הציר האופקי. רביעית, העמוד מלמטה למעלה. חמישית, ההשוואות, ובעיקר כתר מול תוצאה.\n\nמסיימים בסיכום קצר בשפה פשוטה, ובשאלה אחת שאפשר לקחת הביתה. אם קלף התוצאה לא ברור, עדיף לומר זאת מאשר לשלוף קלף הבהרה אחרי קלף הבהרה. קלף נוסף אחד הוא דבר סביר. חמישה קלפים נוספים אומרים בדרך כלל שהקריאה הסתיימה והגיע הזמן לשיחה. כדאי גם להקצות זמן: צלב קלטי קפדני נמשך חצי שעה ויותר.`,
        },
      },
    ],
    takeaways: {
      en: [
        `The cross describes the situation, and the staff describes the person's place in it.`,
        `The numbering of positions varies between teachers, so fix the meanings before laying the cards.`,
        `Compare positions: crown with foundation, past with near future, self with environment, crown with outcome.`,
        `The outcome card shows a direction if nothing changes, not a verdict.`,
      ],
      he: [
        `הצלב מתאר את המצב, והעמוד מתאר את מקומו של האדם בתוכו.`,
        `מספור המיקומים משתנה בין מורים, ולכן קובעים את המשמעויות לפני שמניחים את הקלפים.`,
        `משווים בין מיקומים: כתר ובסיס, עבר ועתיד קרוב, עצמי וסביבה, כתר ותוצאה.`,
        `קלף התוצאה מראה כיוון אם דבר לא ישתנה, ולא גזר דין.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `Which part of the Celtic Cross describes the person's place within the situation?`,
          he: `איזה חלק של הצלב הקלטי מתאר את מקומו של האדם בתוך המצב?`,
        },
        options: [
          { en: `The two cards in the centre`, he: `שני הקלפים שבמרכז` },
          { en: `The staff, the column of four cards`, he: `העמוד, הטור של ארבעת הקלפים` },
          { en: `The card below the centre`, he: `הקלף שמתחת למרכז` },
        ],
        correct: 1,
        explain: {
          en: `The cross shows the situation itself, and the four cards of the staff show self, environment, hopes and fears, and outcome.`,
          he: `הצלב מראה את המצב עצמו, וארבעת קלפי העמוד מראים עצמי, סביבה, תקוות וחששות, ותוצאה.`,
        },
      },
      {
        prompt: {
          en: `What does the card below the centre show?`,
          he: `מה מראה הקלף שמתחת למרכז?`,
        },
        options: [
          { en: `The foundation: roots and causes, often not conscious`, he: `את הבסיס: שורשים וסיבות, לעיתים קרובות לא מודעים` },
          { en: `The near future`, he: `את העתיד הקרוב` },
          { en: `The influence of other people`, he: `את ההשפעה של אנשים אחרים` },
        ],
        correct: 0,
        explain: {
          en: `The lower card of the vertical axis is the foundation, and it is compared with the crown above.`,
          he: `הקלף התחתון בציר האנכי הוא הבסיס, ומשווים אותו לכתר שמעליו.`,
        },
      },
      {
        prompt: {
          en: `Why do hopes and fears share a single position?`,
          he: `למה תקוות וחששות חולקים מיקום אחד?`,
        },
        options: [
          { en: `To keep the spread at ten cards`, he: `כדי שהפריסה תישאר בעשרה קלפים` },
          { en: `Because this position is always negative`, he: `כי המיקום הזה תמיד שלילי` },
          { en: `Because what we hope for and what we fear are often two sides of one thing`, he: `כי מה שמקווים לו ומה שחוששים ממנו הם לעיתים קרובות שני צדדים של דבר אחד` },
        ],
        correct: 2,
        explain: {
          en: `A single card can show a wish and a worry together, as with the Ten of Pentacles as stability and as being tied down.`,
          he: `קלף אחד יכול להראות משאלה ודאגה יחד, כמו עשרה מטבעות כיציבות וגם ככבילה.`,
        },
      },
      {
        prompt: {
          en: `How should the outcome card be read?`,
          he: `איך קוראים את קלף התוצאה?`,
        },
        options: [
          { en: `As a fixed prediction`, he: `כתחזית קבועה` },
          { en: `As the least important card of the ten`, he: `כקלף הכי פחות חשוב מבין העשרה` },
          { en: `As a card that replaces the other nine`, he: `כקלף שמחליף את תשעת האחרים` },
          { en: `As the direction of the current course, if nothing changes`, he: `ככיוון של המסלול הנוכחי, אם דבר לא ישתנה` },
        ],
        correct: 3,
        explain: {
          en: `The outcome summarises where the nine earlier cards lead for now, and it opens a conversation about choices.`,
          he: `התוצאה מסכמת לאן תשעת הקלפים הקודמים מובילים כרגע, ופותחת שיחה על בחירות.`,
        },
      },
    ],
  },
  {
    id: 'a07',
    track: 'advanced',
    order: 7,
    title: {
      en: `Reversals in Depth and Reading for Others`,
      he: `קלפים הפוכים לעומק וקריאה לאחרים`,
    },
    intro: {
      en: `A reversed card has more than one possible reading, and choosing among them is a skill. Reading for another person is a second skill, with its own ethics: consent, clear limits, and leaving the querent in charge.`,
      he: `לקלף הפוך יש יותר מקריאה אפשרית אחת, והבחירה ביניהן היא מיומנות. קריאה לאדם אחר היא מיומנות שנייה, עם אתיקה משלה: הסכמה, גבולות ברורים, והשארת ההחלטות בידי מי ששואל.`,
    },
    minutes: 10,
    sections: [
      {
        heading: {
          en: `Four ways to read a reversal`,
          he: `ארבע דרכים לקרוא קלף הפוך`,
        },
        body: {
          en: `A reversed card is not simply the opposite of the upright one. Experienced readers work with a small set of options.\n\nBlocked: the energy of the card is present but cannot move. The Eight of Wands reversed is news that is stuck, plans waiting for an answer. Inward: the theme is lived privately. The Three of Cups reversed may be someone celebrating alone, or needing a break from company. Too much or too little: the Emperor reversed can be rigid control, or no structure at all. Leaving: the weight is lifting. The Ten of Swords reversed often shows the first movement after the lowest point.\n\nThe picture helps. Turn the card and look: cups spill, swords fall away, a figure hangs. What the image does when reversed is often the best hint.`,
          he: `קלף הפוך אינו פשוט ההפך של הקלף הישר. קוראים מנוסים עובדים עם מספר קטן של אפשרויות.\n\nחסום: האנרגיה של הקלף קיימת אבל לא מצליחה לנוע. שמונה מטות הפוך הוא חדשות שנתקעו, תוכניות שמחכות לתשובה. פנימה: הנושא נחווה באופן פרטי. שלושה גביעים הפוך יכול להיות חגיגה לבד, או צורך בהפסקה מחברה. יותר מדי או פחות מדי: הקיסר הפוך יכול להיות שליטה נוקשה, או היעדר מוחלט של מבנה. בדרך החוצה: המשא מתחיל להתרומם. עשר חרבות הפוך מראה לעיתים קרובות את התנועה הראשונה אחרי נקודת השפל.\n\nהציור עוזר. כדאי לסובב את הקלף ולהביט: גביעים נשפכים, חרבות נושרות, דמות תלויה. מה שהתמונה עושה כשהיא הפוכה הוא לעיתים קרובות הרמז הטוב ביותר.`,
        },
        cardIds: ['wands-08', 'cups-03', 'major-04', 'swords-10'],
      },
      {
        heading: {
          en: `Choosing among them`,
          he: `איך בוחרים ביניהן`,
        },
        body: {
          en: `Which of the four applies? Three things decide.\n\nThe position: a reversed card in a place about the past more often means leaving, and in a place about obstacles more often means blocked. The neighbours: the Emperor reversed beside the Devil leans toward excess control, and beside the Seven of Cups toward too little structure. And the nature of the card: a hard card reversed usually eases, and a gentle card reversed usually weakens or turns inward.\n\nConsistency matters more than the method. Decide before shuffling whether reversals are in use at all. Reading without them is a legitimate choice, especially together with elemental dignities, which do a similar job. Note the choice in the journal, so that readings can be compared honestly over time.`,
          he: `איזו מארבע האפשרויות מתאימה? שלושה דברים מכריעים.\n\nהמיקום: קלף הפוך במקום שעוסק בעבר פירושו לרוב משהו שמתרחק, ובמקום שעוסק במכשולים פירושו לרוב חסימה. השכנים: הקיסר הפוך לצד השטן נוטה לעודף שליטה, ולצד שבעה גביעים נוטה למחסור במבנה. ואופי הקלף: קלף קשה שמתהפך בדרך כלל מתרכך, וקלף עדין שמתהפך בדרך כלל נחלש או פונה פנימה.\n\nהעקביות חשובה יותר מהשיטה. מחליטים לפני הערבוב אם בכלל משתמשים בקלפים הפוכים. קריאה בלעדיהם היא בחירה לגיטימית, במיוחד בשילוב עם יחסי היסודות, שעושים עבודה דומה. כדאי לרשום את הבחירה ביומן, כדי שאפשר יהיה להשוות בין קריאות ביושר לאורך זמן.`,
        },
        cardIds: ['major-04', 'major-15', 'cups-07'],
      },
      {
        heading: {
          en: `Reading for someone else: consent and framing`,
          he: `קריאה לאדם אחר: הסכמה ומסגרת`,
        },
        body: {
          en: `Reading for another person changes the task. The cards are now part of a conversation, and the reader is responsible for how it is held.\n\nBegin with consent and framing. Ask what the person wants to look at, and say plainly what tarot is here: a tool for reflection that offers images and questions, with no claim to certain knowledge. Agree on the question together, and prefer open ones. "What should I understand about this decision?" gives more than "Will it work out?"\n\nDo not read about people who are not in the room as if spying on them. "What is he thinking?" can become "What is my part in this relationship?" Keep what was said private. And a reading that nobody asked for is never a gift: wait to be invited.`,
          he: `קריאה לאדם אחר משנה את המשימה. הקלפים הם עכשיו חלק משיחה, והאחריות על אופן ניהולה מוטלת על מי שקורא.\n\nמתחילים בהסכמה ובמסגרת. שואלים במה האדם רוצה להתבונן, ואומרים בפשטות מהו הטארוט כאן: כלי להתבוננות שמציע דימויים ושאלות, בלי יומרה לידע ודאי. מנסחים את השאלה יחד, ומעדיפים שאלות פתוחות. השאלה "מה כדאי לי להבין לגבי ההחלטה הזאת?" נותנת יותר מהשאלה "זה יצליח?".\n\nלא קוראים על אנשים שאינם בחדר כאילו מרגלים אחריהם. את "מה הוא חושב?" אפשר להפוך ל"מה החלק שלי בקשר הזה?". מה שנאמר בקריאה נשאר חסוי. וקריאה שאיש לא ביקש אינה מתנה: מחכים להזמנה.`,
        },
      },
      {
        heading: {
          en: `Limits: health, death, law and money`,
          he: `גבולות: בריאות, מוות, משפט וכסף`,
        },
        body: {
          en: `Some subjects are outside what a reading can responsibly do.\n\nHealth: cards do not diagnose, and they do not replace a doctor or a therapist. A querent with a medical question is best encouraged to ask a professional, and the reading can turn to how they are coping. Death: never predict it, for anyone. The Death card speaks of endings and change, like the Ten of Swords, and it is worth saying so the moment it appears, before fear sets in. Pregnancy, court cases, investments: no forecasts. Legal and financial decisions need qualified advice, and a reading can only help clarify feelings and priorities around them.\n\nIf someone seems to be in acute distress, put the cards aside and encourage them to reach people who can help. Knowing where a reading ends is part of reading well.`,
          he: `יש נושאים שנמצאים מחוץ למה שקריאה יכולה לעשות באחריות.\n\nבריאות: הקלפים אינם מאבחנים, ואינם מחליפים רופאה או מטפל. כשעולה שאלה רפואית, מעודדים לפנות לאיש מקצוע, והקריאה יכולה לעסוק באופן ההתמודדות. מוות: לעולם לא מנבאים אותו, לאף אחד. קלף המוות מדבר על סיומים ועל שינוי, כמו עשר חרבות, וכדאי לומר זאת ברגע שהוא מופיע, לפני שהפחד מתיישב. היריון, משפטים, השקעות: בלי תחזיות. החלטות משפטיות וכספיות דורשות ייעוץ מוסמך, וקריאה יכולה רק לעזור לברר רגשות וסדרי עדיפויות סביבן.\n\nאם נראה שמישהו נמצא במצוקה חריפה, מניחים את הקלפים בצד ומעודדים פנייה לגורמים שיכולים לעזור. לדעת איפה קריאה נגמרת הוא חלק מקריאה טובה.`,
        },
        cardIds: ['major-13', 'swords-10'],
      },
      {
        heading: {
          en: `Leaving the querent in charge`,
          he: `להשאיר את ההגה בידי מי ששואל`,
        },
        body: {
          en: `A good reading leaves a person with more room to act than they had before it.\n\nLanguage does much of this. "You will" closes doors. "The cards point to a tendency", "this could be asking" and "does that fit?" open them. Describe hard cards honestly, without softening them into nothing, and then ask what is within the person's power. The Tower can be stated as it is: something unstable is giving way. The next question is what is worth protecting and what can be let go.\n\nInvite correction. The querent knows their life, and the reader knows the cards. When the two disagree, the querent's knowledge comes first. End with a summary and one small, concrete step they chose themselves. And watch for dependence: someone who asks the same question every week needs a conversation more than another spread.`,
          he: `קריאה טובה משאירה לאדם יותר מרחב פעולה ממה שהיה לו לפניה.\n\nהשפה עושה חלק גדול מהעבודה. "יקרה לך" סוגר דלתות. "הקלפים מצביעים על נטייה", "ייתכן שזה מבקש" ו"האם זה מתאים?" פותחים אותן. את הקלפים הקשים מתארים ביושר, בלי לרכך אותם עד שלא נשאר דבר, ואז שואלים מה נמצא בכוחו של האדם. את המגדל אפשר לומר כפי שהוא: משהו לא יציב מפנה מקום. השאלה הבאה היא על מה שווה לשמור ומה אפשר לשחרר.\n\nמזמינים תיקון. מי ששואל מכיר את חייו, ומי שקורא מכיר את הקלפים. כשיש ביניהם מחלוקת, הידע של השואל קודם. מסיימים בסיכום ובצעד קטן ומוחשי אחד, שהאדם בחר בעצמו. וכדאי לשים לב לתלות: מי ששואל את אותה שאלה בכל שבוע זקוק לשיחה יותר מאשר לפריסה נוספת.`,
        },
      },
    ],
    takeaways: {
      en: [
        `A reversal can be blocked, turned inward, too much or too little, or on its way out.`,
        `Decide before shuffling whether reversals are in use, and stay consistent.`,
        `Reading for others starts with consent, an open question and privacy.`,
        `No predictions about health, death, legal or financial matters. The querent keeps the choices.`,
      ],
      he: [
        `קלף הפוך יכול להיות חסום, מופנה פנימה, עודף או חוסר, או משהו שבדרך החוצה.`,
        `מחליטים לפני הערבוב אם משתמשים בקלפים הפוכים, ונשארים עקביים.`,
        `קריאה לאחרים מתחילה בהסכמה, בשאלה פתוחה ובשמירה על פרטיות.`,
        `בלי תחזיות על בריאות, מוות, משפט או כסף. הבחירות נשארות בידי מי ששואל.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `Which of these is NOT one of the four ways to read a reversed card?`,
          he: `מה מהבאים אינו אחת מארבע הדרכים לקרוא קלף הפוך?`,
        },
        options: [
          { en: `Blocked energy`, he: `אנרגיה חסומה` },
          { en: `A theme turned inward`, he: `נושא שמופנה פנימה` },
          { en: `A guaranteed bad event`, he: `אירוע רע שמובטח שיקרה` },
          { en: `Too much or too little`, he: `יותר מדי או פחות מדי` },
        ],
        correct: 2,
        explain: {
          en: `A reversal changes how the theme of a card is expressed. It is never a guarantee of a bad event.`,
          he: `היפוך משנה את האופן שבו הנושא של הקלף מתבטא. הוא לעולם אינו הבטחה לאירוע רע.`,
        },
      },
      {
        prompt: {
          en: `What does the Ten of Swords reversed often show?`,
          he: `מה מראה לעיתים קרובות עשר חרבות הפוך?`,
        },
        options: [
          { en: `The first movement after the lowest point`, he: `את התנועה הראשונה אחרי נקודת השפל` },
          { en: `A defeat twice as heavy`, he: `תבוסה כבדה פי שניים` },
          { en: `A card with no meaning at all`, he: `קלף חסר משמעות` },
        ],
        correct: 0,
        explain: {
          en: `A hard card reversed usually eases, and here the weight begins to lift.`,
          he: `קלף קשה שמתהפך בדרך כלל מתרכך, וכאן המשא מתחיל להתרומם.`,
        },
      },
      {
        prompt: {
          en: `A querent asks whether a medical test will come back fine. What is the right response?`,
          he: `מישהו שואל אם בדיקה רפואית תחזור תקינה. מהי התגובה הנכונה?`,
        },
        options: [
          { en: `Draw one card and answer yes or no`, he: `לשלוף קלף אחד ולענות כן או לא` },
          { en: `Say that the cards do not diagnose, encourage a talk with a doctor, and offer to look at how they are coping`, he: `לומר שהקלפים אינם מאבחנים, לעודד שיחה עם רופא, ולהציע להתבונן באופן ההתמודדות` },
          { en: `Read only the major cards, which are more reliable`, he: `לקרוא רק את קלפי הארקנה הגדולה, שהם אמינים יותר` },
        ],
        correct: 1,
        explain: {
          en: `Health questions belong with professionals, and a reading can only support reflection around them.`,
          he: `שאלות בריאות שייכות לאנשי מקצוע, וקריאה יכולה רק לתמוך בהתבוננות סביבן.`,
        },
      },
      {
        prompt: {
          en: `Which sentence leaves the querent in charge?`,
          he: `איזה משפט משאיר את ההחלטות בידי מי ששואל?`,
        },
        options: [
          { en: `"You will lose this job."`, he: `"המשרה הזאת אבודה."` },
          { en: `"Nothing can be done about it."`, he: `"אין מה לעשות בעניין."` },
          { en: `"The cards have decided."`, he: `"הקלפים החליטו."` },
          { en: `"The cards point to a tendency. Does that fit?"`, he: `"הקלפים מצביעים על נטייה. האם זה מתאים?"` },
        ],
        correct: 3,
        explain: {
          en: `Tentative wording and an invitation to respond keep the choices with the querent.`,
          he: `ניסוח זהיר והזמנה להגיב משאירים את הבחירות בידי מי ששואל.`,
        },
      },
    ],
  },
  {
    id: 'a08',
    track: 'advanced',
    order: 8,
    title: {
      en: `Patterns Over Time`,
      he: `דפוסים לאורך זמן`,
    },
    intro: {
      en: `One reading is a snapshot. A journal kept for months is a film. This lesson shows how to follow recurring cards, suits and elements over time, and how to stay honest about what such patterns mean.`,
      he: `קריאה אחת היא תמונת מצב. יומן שנכתב במשך חודשים הוא סרט. בשיעור הזה נלמד לעקוב אחרי קלפים, סדרות ויסודות שחוזרים לאורך זמן, ולשמור על יושר לגבי מה שדפוסים כאלה באמת אומרים.`,
    },
    minutes: 8,
    sections: [
      {
        heading: {
          en: `Why a journal changes everything`,
          he: `למה יומן משנה הכול`,
        },
        body: {
          en: `Memory is a poor record of readings. We remember the dramatic cards and forget the quiet ones, and we remember the readings that seemed to fit. A journal corrects this.\n\nFor each reading, keep the same few details: the date, the question in its exact words, the cards and their positions, whether reversals were in use, and two or three sentences on the main impression. The journal in this app keeps these details with every saved reading.\n\nAdd one thing later: a short note, a few weeks on, about how the matter developed and how the reading looks in hindsight. That note is where the learning happens. It shows which personal meanings hold up, and where there is a tendency to see in the cards what one wished to see.`,
          he: `הזיכרון הוא תיעוד גרוע של קריאות. זוכרים את הקלפים הדרמטיים ושוכחים את השקטים, וזוכרים בעיקר את הקריאות שנראו מדויקות. יומן מתקן את זה.\n\nבכל קריאה כדאי לשמור את אותם פרטים: התאריך, השאלה בניסוח המדויק שלה, הקלפים והמיקומים, האם נעשה שימוש בקלפים הפוכים, ושניים או שלושה משפטים על הרושם המרכזי. היומן באפליקציה שומר את הפרטים האלה עם כל קריאה שנשמרת.\n\nודבר אחד מוסיפים מאוחר יותר: הערה קצרה, כעבור כמה שבועות, על האופן שבו העניין התפתח ועל איך הקריאה נראית במבט לאחור. בהערה הזאת מתרחשת הלמידה. היא מראה אילו מהמשמעויות האישיות מחזיקות מעמד, ואיפה יש נטייה לראות בקלפים את מה שרצינו לראות.`,
        },
      },
      {
        heading: {
          en: `Recurring cards and stalker cards`,
          he: `קלפים חוזרים וקלפים רודפים`,
        },
        body: {
          en: `A card that returns again and again within a short time is known among readers as a stalker card. The Eight of Cups three times in two weeks, the Hermit in every reading this month: it is hard not to notice.\n\nA useful way to work with it is to treat the card as an open question. Look at where it appeared: in which positions, beside which cards, under which questions. If the Eight of Cups shows up under questions about work, about friends and about home, the theme of walking away is wider than any one of those areas.\n\nThen spend time with the card itself. Describe the picture in your own words, write what is uncomfortable about it, and choose one small action in its spirit. Often a card stops returning once its theme has been addressed.`,
          he: `קלף שחוזר שוב ושוב בתוך זמן קצר מכונה בין קוראים "קלף רודף" (באנגלית stalker card). שמונה גביעים שלוש פעמים בשבועיים, הנזיר בכל קריאה החודש: קשה שלא לשים לב.\n\nדרך טובה לעבוד איתו היא להתייחס לקלף כאל שאלה פתוחה. בודקים איפה הוא הופיע: באילו מיקומים, לצד אילו קלפים, תחת אילו שאלות. אם שמונה גביעים מופיע בשאלות על עבודה, על חברים ועל הבית, הנושא של עזיבה רחב יותר מכל אחד מהתחומים האלה.\n\nאחר כך מקדישים זמן לקלף עצמו. מתארים את הציור במילים אישיות, כותבים מה לא נוח בו, ובוחרים פעולה קטנה אחת ברוחו. לעיתים קרובות קלף מפסיק לחזור אחרי שהנושא שלו קיבל מענה.`,
        },
        cardIds: ['cups-08', 'major-09'],
      },
      {
        heading: {
          en: `What chance alone produces`,
          he: `מה המקרה מייצר לבדו`,
        },
        body: {
          en: `Before reading meaning into a repetition, it helps to know what randomness looks like. With 78 cards, repeats are far more common than intuition suggests. Draw one card a day for a month, and it is almost certain that at least one card will appear twice. A single repeat is ordinary.\n\nThe proportions of the deck give a baseline. The major arcana are 22 of 78, about 28 percent. Each suit is 14 of 78, about 18 percent. Court cards are 16 of 78, about one in five. Over many readings, shares close to these are simply what a shuffled deck does.\n\nA pattern becomes interesting when it stays well above the baseline for a long stretch: a third of all cards from one suit across two months, or one card five times in thirty draws.`,
          he: `לפני שמייחסים משמעות לחזרה, כדאי לדעת איך נראית אקראיות. עם 78 קלפים, חזרות נפוצות הרבה יותר ממה שהאינטואיציה מציעה. כששולפים קלף אחד ביום במשך חודש, כמעט ודאי שלפחות קלף אחד יופיע פעמיים. חזרה בודדת היא דבר רגיל.\n\nהיחסים בחפיסה נותנים קו בסיס. הארקנה הגדולה היא 22 מתוך 78, בערך 28 אחוזים. כל סדרה היא 14 מתוך 78, בערך 18 אחוזים. קלפי החצר הם 16 מתוך 78, בערך אחד מכל חמישה. לאורך קריאות רבות, שיעורים קרובים לאלה הם פשוט מה שחפיסה מעורבבת עושה.\n\nדפוס נעשה מעניין כשהוא נשאר גבוה בהרבה מקו הבסיס לאורך זמן: שליש מכל הקלפים מסדרה אחת במשך חודשיים, או קלף אחד חמש פעמים בשלושים שליפות.`,
        },
      },
      {
        heading: {
          en: `Tracking suits and elements by month`,
          he: `מעקב חודשי אחרי סדרות ויסודות`,
        },
        body: {
          en: `A simple monthly count shows the climate of a period. Add up how many cards of each suit and how many major cards appeared, and compare the shares with the baseline and with the month before.\n\nA season heavy with Swords often coincides with a time of decisions, worry or conflict. A rise in Pentacles goes with attention to work, home and body. Many Cups mark months when relationships and feelings fill the questions. A run of major cards tends to appear around large transitions.\n\nWatch what is absent too. Three months with hardly any Wands may raise a question about energy and desire. And notice movement: a slow shift from Swords to Cups across a season tells a story that no single reading can. The pattern map in the app is built for exactly this kind of view.`,
          he: `ספירה חודשית פשוטה מראה את האקלים של תקופה. סופרים כמה קלפים מכל סדרה וכמה קלפי ארקנה גדולה הופיעו, ומשווים את השיעורים לקו הבסיס ולחודש הקודם.\n\nעונה עמוסת חרבות חופפת לעיתים קרובות לתקופה של הכרעות, דאגה או עימות. עלייה במטבעות הולכת יחד עם עיסוק בעבודה, בבית ובגוף. הרבה גביעים מסמנים חודשים שבהם קשרים ורגשות ממלאים את השאלות. רצף של קלפי ארקנה גדולה נוטה להופיע סביב מעברים גדולים.\n\nכדאי לשים לב גם למה שנעדר. שלושה חודשים כמעט בלי מטות מעלים שאלה על אנרגיה ועל חשק. וגם לתנועה: מעבר איטי מחרבות לגביעים לאורך עונה מספר סיפור שאף קריאה בודדת אינה מספרת. מפת הדפוסים באפליקציה נועדה בדיוק למבט כזה.`,
        },
      },
      {
        heading: {
          en: `What a pattern can and cannot tell`,
          he: `מה דפוס יכול לומר, ומה לא`,
        },
        body: {
          en: `A personal pattern is a mirror of attention. It reflects the questions being asked, the themes that keep occupying the mind, and the way a particular reader interprets. That makes it a good tool for self-knowledge.\n\nIt is not evidence about the future, and it does not show that something is fated. A card that keeps returning does not mean an event is on its way. It also says nothing reliable about health, money or other people's intentions.\n\nTwo habits keep the work honest. Write the interpretation before knowing how things turned out, and review it afterwards without editing. And look for what contradicts the story as carefully as for what confirms it. A pattern examined with that kind of care becomes a useful prompt: what keeps asking for attention, and what is to be done about it?`,
          he: `דפוס אישי הוא מראה של תשומת לב. הוא משקף את השאלות שנשאלות, את הנושאים שממשיכים להעסיק את המחשבה, ואת הדרך שבה קורא מסוים מפרש. לכן הוא כלי טוב להיכרות עצמית.\n\nהוא אינו עדות על העתיד, ואינו מראה שמשהו נגזר מראש. קלף שחוזר שוב ושוב אינו אומר שאירוע מסוים בדרך. הוא גם לא אומר דבר מהימן על בריאות, על כסף או על כוונות של אנשים אחרים.\n\nשני הרגלים שומרים על יושר. כותבים את הפירוש לפני שיודעים איך הדברים התגלגלו, וחוזרים אליו אחר כך בלי לערוך. ומחפשים את מה שסותר את הסיפור באותה קפדנות שבה מחפשים את מה שמאשר אותו. דפוס שנבחן כך הופך לשאלה מועילה: מה ממשיך לבקש תשומת לב, ומה עושים עם זה?`,
        },
      },
    ],
    takeaways: {
      en: [
        `Record every reading in the same way, and add a note in hindsight a few weeks later.`,
        `Treat a stalker card as an open question about a theme, not as an omen.`,
        `Know the baseline: major arcana about 28 percent, each suit about 18 percent.`,
        `A pattern mirrors attention and habits of interpretation. It is not evidence about the future.`,
      ],
      he: [
        `מתעדים כל קריאה באותה צורה, ומוסיפים הערה במבט לאחור כעבור כמה שבועות.`,
        `מתייחסים לקלף רודף כאל שאלה פתוחה על נושא, לא כאל אות.`,
        `מכירים את קו הבסיס: ארקנה גדולה כ-28 אחוזים, כל סדרה כ-18 אחוזים.`,
        `דפוס משקף תשומת לב והרגלי פירוש. הוא אינו עדות על העתיד.`,
      ],
    },
    quiz: [
      {
        prompt: {
          en: `What is a stalker card?`,
          he: `מהו קלף רודף?`,
        },
        options: [
          { en: `A card that is missing from the deck`, he: `קלף שחסר בחפיסה` },
          { en: `A card that keeps returning within a short time`, he: `קלף שחוזר שוב ושוב בתוך זמן קצר` },
          { en: `The last card laid in a spread`, he: `הקלף האחרון שמונח בפריסה` },
        ],
        correct: 1,
        explain: {
          en: `Readers use the name for a card that appears repeatedly over a short period.`,
          he: `קוראים משתמשים בכינוי הזה לקלף שמופיע שוב ושוב בתקופה קצרה.`,
        },
      },
      {
        prompt: {
          en: `About what share of the deck is major arcana?`,
          he: `איזה חלק מהחפיסה הוא ארקנה גדולה, בערך?`,
        },
        options: [
          { en: `About 10 percent`, he: `בערך 10 אחוזים` },
          { en: `About 50 percent`, he: `בערך 50 אחוזים` },
          { en: `About 28 percent`, he: `בערך 28 אחוזים` },
        ],
        correct: 2,
        explain: {
          en: `There are 22 major cards among 78, which is a little over a quarter.`,
          he: `יש 22 קלפי ארקנה גדולה מתוך 78, קצת יותר מרבע.`,
        },
      },
      {
        prompt: {
          en: `A daily card is drawn for a month, and one card appears twice. What does that show?`,
          he: `שולפים קלף יומי במשך חודש, וקלף אחד מופיע פעמיים. מה זה מראה?`,
        },
        options: [
          { en: `Nothing unusual: a single repeat is expected by chance`, he: `שום דבר חריג: חזרה בודדת צפויה במקרה` },
          { en: `That the deck was not shuffled properly`, he: `שהחפיסה לא עורבבה כמו שצריך` },
          { en: `That a major event is certain to come`, he: `שאירוע גדול בוודאות מתקרב` },
        ],
        correct: 0,
        explain: {
          en: `With 78 cards and thirty draws, at least one repeat is almost certain, so it is ordinary.`,
          he: `עם 78 קלפים ושלושים שליפות, לפחות חזרה אחת היא כמעט ודאית, ולכן זה דבר רגיל.`,
        },
      },
      {
        prompt: {
          en: `What can a personal pattern in the journal tell?`,
          he: `מה דפוס אישי ביומן יכול לומר?`,
        },
        options: [
          { en: `What will happen next year`, he: `מה יקרה בשנה הבאה` },
          { en: `The state of someone's health`, he: `מה מצב הבריאות של מישהו` },
          { en: `What another person secretly intends`, he: `מה אדם אחר מתכוון בסתר` },
          { en: `Which themes keep drawing the reader's attention`, he: `אילו נושאים ממשיכים למשוך את תשומת הלב` },
        ],
        correct: 3,
        explain: {
          en: `A pattern mirrors the questions and themes that keep returning, and it is not evidence about the future or about other people.`,
          he: `דפוס משקף את השאלות והנושאים שחוזרים, והוא אינו עדות על העתיד או על אנשים אחרים.`,
        },
      },
    ],
  },
];
