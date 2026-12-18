import type { CardProse } from '../../types';

export const prose: Record<string, CardProse> = {
  'pentacles-01': {
    summary: {
      he: "זרע של אפשרות מוחשית: התחלה חדשה בעבודה, בגוף, בבית או בכסף, שמחכה לטיפול.",
      en: "A seed of something tangible: a fresh start in work, body, home or money, waiting to be tended.",
    },
    keywords: {
      upright: {
        he: ["התחלה מוחשית", "הזדמנות", "זרע", "שפע אפשרי", "קרקע יציבה"],
        en: ["tangible beginning", "opportunity", "seed", "possible abundance", "solid ground"],
      },
      reversed: {
        he: ["הזדמנות שהוחמצה", "תכנון חסר", "דחיינות", "קרקע רעועה"],
        en: ["missed chance", "poor planning", "delay", "shaky ground"],
      },
    },
    description: {
      he: "יד יוצאת מתוך ענן ומחזיקה בעדינות מטבע זהב גדול שכוכב מחומש חקוק בו. מתחתיה גן מטופח עם חבצלות לבנות, ושביל שמוביל אל שער מקושת בגדר החיה. מבעד לשער נראים הרים רחוקים. הקלף עוסק ברגע שבו רעיון מקבל גוף: הצעה או משאב שאפשר לגעת בהם, ושעדיין צריך לשתול ולהשקות.",
      en: "A hand comes out of a cloud holding a large golden coin engraved with a five-pointed star. Below, a garden of white lilies and a path to an arched gate in the hedge, mountains beyond. The card marks the moment an idea takes on a body: an offer or resource that can be touched, and still needs planting.",
    },
    upright: {
      he: "אס המטבעות מסמן פתח ממשי: עבודה חדשה, פרויקט, מקום מגורים או מקור הכנסה שמתחיל להיראות. האנרגיה כאן איטית ויציבה, כמו אדמה שמוכנה לזריעה. הקלף מזמין לקחת את ההצעה ברצינות, לבדוק אותה בעיניים פקוחות ולהשקיע בה צעד מעשי ראשון. שום דבר אינו מובטח, אבל התנאים להתחלה טובים.",
      en: "The Ace of Pentacles marks a real opening: a new job, a project, a home or a source of income coming into view. The energy is slow and steady, like soil ready for seed. It invites taking the offer seriously, looking at it clearly and making one practical first step. Nothing is guaranteed, but conditions favour a start.",
    },
    reversed: {
      he: "במצב הפוך האס מדבר על הזדמנות שאינה מבשילה: הצעה שנראית טוב על הנייר אבל חסרה בסיס, התחלה שנדחית שוב ושוב, או משאבים שמתפזרים בלי תוכנית. לפעמים הקרקע פשוט עוד לא מוכנה. כדאי לבדוק מה חסר בתשתית לפני שממשיכים: זמן, מידע, סדר או נכונות להתחייב.",
      en: "Reversed, the Ace speaks of an opening that does not ripen: an offer that looks good on paper but lacks a base, a start postponed repeatedly, or resources scattered without a plan. Sometimes the ground is simply not ready. It is worth checking what the foundation lacks before going on: time, information, order or commitment.",
    },
    love: {
      upright: {
        he: "קשר שמתחיל על קרקע יציבה, או שלב חדש ומעשי בזוגיות: מעבר לגור יחד, תוכנית משותפת, מחויבות שמתבטאת במעשים יומיומיים קטנים.",
        en: "A relationship starting on steady ground, or a practical new stage: moving in together, a shared plan, commitment shown through small everyday actions.",
      },
      reversed: {
        he: "הקשר מתקשה לקבל צורה ממשית. יש כוונות טובות, אבל חסרים זמן, נוכחות או נכונות להשקיע. מה מונע מהזרע הזה להכות שורש?",
        en: "The bond struggles to take real shape. Good intentions are there, but time, presence or willingness to invest are missing. What keeps this seed from rooting?",
      },
    },
    career: {
      upright: {
        he: "הצעת עבודה, לקוח ראשון, תפקיד חדש או רעיון עסקי שמתחיל לקבל בסיס. זה זמן טוב להניח יסודות מסודרים ולטפל בפרטים המעשיים כבר מההתחלה.",
        en: "A job offer, a first client, a new role or a business idea gaining a footing. A good time to lay orderly foundations and handle practical details early.",
      },
      reversed: {
        he: "התחלה מקצועית שנתקעת בגלל תכנון חסר, תזמון לא נכון או ציפיות לא מציאותיות. לפני צעד נוסף, כדאי לעבור שוב על המספרים, על התנאים ועל לוח הזמנים.",
        en: "A professional start stalls through thin planning, poor timing or unrealistic expectations. Before another step, it helps to go over the figures, the terms and the timeline again.",
      },
    },
    growth: {
      he: "הקלף מזמין לחזור לגוף ולדברים הפשוטים: שינה, אוכל, תנועה, סדר בבית. צמיחה פנימית מתחילה לפעמים מהרגל קטן אחד שמקבל מקום קבוע ביום.",
      en: "The card invites a return to the body and simple things: sleep, food, movement, order at home. Inner growth can begin with one small habit given a fixed daily place.",
    },
    symbols: [
      {
        name: { he: "היד מהענן", en: "The hand from the cloud" },
        meaning: {
          he: "מתנה שמגיעה מבחוץ או מלמעלה, הזדמנות שמוגשת ומחכה שמישהו ייקח אותה.",
          en: "A gift arriving from outside or above, an opening held out and waiting to be taken.",
        },
      },
      {
        name: { he: "הגן והחבצלות", en: "The garden and the lilies" },
        meaning: {
          he: "מקום מטופח ומוגן שבו דברים גדלים לאט, וטוהר הכוונה שמאחורי העבודה.",
          en: "A tended, sheltered place where things grow slowly, and the pure intent behind the work.",
        },
      },
      {
        name: { he: "השער המקושת", en: "The arched gate" },
        meaning: {
          he: "מעבר מהגן הבטוח אל העולם הרחב, הבחירה לצאת עם מה שהתקבל.",
          en: "The passage from the safe garden to the wider world, going out with the gift.",
        },
      },
      {
        name: { he: "ההרים הרחוקים", en: "The distant mountains" },
        meaning: {
          he: "יעד רחוק וגבוה, שמזכיר שהדרך מהזרע אל הפסגה דורשת זמן וסבלנות.",
          en: "A far, high goal, a reminder that the way from seed to summit takes time.",
        },
      },
    ],
    advice: {
      he: "לעשות היום צעד מעשי אחד, קטן מספיק כדי שבאמת יקרה.",
      en: "Take one practical step today, small enough that it actually happens.",
    },
    question: {
      he: "איזה זרע מונח עכשיו ביד שלי, ומה הוא צריך כדי לצמוח?",
      en: "What seed is in my hand right now, and what does it need to grow?",
    },
    yesNo: 'yes',
    deeper: {
      he: "האס הוא שורש האדמה: כל הפוטנציאל של הסדרה לפני שקיבל צורה, ולכן הוא מציע מעט ודורש הרבה. הצל שלו הוא חומרנות, או המתנה למתנה נוספת במקום לעבוד עם זו שכבר הגיעה. ליד קלפי אש הוא נותן לרעיון גוף, וליד קלפי אוויר הוא שואל אם התוכנית בכלל ניתנת לביצוע.",
      en: "The Ace is the root of earth: the potential of the suit before it has shape, so it promises little and asks much. Its shadow is materialism, or waiting for another gift instead of working with the one that came. Beside fire cards it gives an idea a body; beside air cards it asks whether the plan is workable.",
    },
    combos: [
      {
        with: 'major-01',
        meaning: {
          he: "הקוסם מביא את הכלים ואת המיקוד, והאס מביא את החומר. הצמד מרמז על רעיון שבשל לעבור מדיבורים לביצוע.",
          en: "The Magician brings tools and focus, the Ace brings the material. They suggest an idea ready to move from talk to action.",
        },
      },
      {
        with: 'wands-01',
        meaning: {
          he: "אס המטות מצית את הרצון ואס המטבעות נותן לו קרקע. צמד שמדבר על התחלה שיש בה התלהבות וגם היתכנות.",
          en: "The Ace of Wands lights the will and the Ace of Pentacles grounds it: a beginning with both enthusiasm and feasibility.",
        },
      },
      {
        with: 'major-03',
        meaning: {
          he: "הקיסרית מוסיפה לאס פוריות וסבלנות. הצמד מזמין לטפח את ההתחלה כמו גינה, בקצב שלה ובלי לדחוק בה.",
          en: "The Empress adds fertility and patience to the Ace. The pair invites tending the beginning like a garden, at its own pace.",
        },
      },
    ],
  },

  'pentacles-02': {
    summary: {
      he: "ג'אגלינג של החיים: שני דברים חשובים באוויר, והאתגר הוא להישאר בגמישות ובתנועה.",
      en: "Life as juggling: two important things in the air, and the task is to stay flexible and moving.",
    },
    keywords: {
      upright: {
        he: ["איזון", "גמישות", "תעדוף", "הסתגלות", "ניהול זמן"],
        en: ["balance", "flexibility", "priorities", "adaptability", "time management"],
      },
      reversed: {
        he: ["עומס", "חוסר סדר", "פיזור", "התחייבות יתר"],
        en: ["overload", "disorder", "scattered focus", "overcommitment"],
      },
    },
    description: {
      he: "צעיר בכובע אדום גבוה רוקד על החוף ומלהטט בשני מטבעות, שרצועה ירוקה בצורת סימן האינסוף כורכת אותם יחד. מאחוריו שתי ספינות עולות ויורדות על גלים גבוהים. הקלף עוסק בחיים שיש בהם יותר מדבר אחד לנהל: עבודה ובית, הכנסות והוצאות. הוא מדבר על קלילות, על תזמון ועל היכולת לנוע עם השינוי.",
      en: "A young man in a tall red hat dances on the shore, juggling two coins bound by a green band shaped like the infinity sign. Behind him two ships rise and fall on high waves. The card is about a life with more than one thing to manage: work and home, income and expenses. It speaks of lightness, timing and moving with change.",
    },
    upright: {
      he: "שני מטבעות מתאר תקופה של תמרון: כמה משימות, כמה תפקידים, תקציב שצריך לחלק. יש כאן תנועה מתמדת שדורשת קשב רב. מה שעוזר בתקופה כזו הוא סדר עדיפויות ברור, גמישות כשהתוכנית משתנה ומעט הומור. האיזון שהקלף מציע אינו מצב קבוע. הוא מושג מחדש בכל פעם, כמו בריקוד.",
      en: "The Two of Pentacles describes a season of manoeuvring: several tasks, several roles, a budget to divide. It points to constant motion that needs attention. What helps is a clear order of priorities, flexibility when plans shift, and some humour. The balance on offer is never fixed. It is found again each time, as in a dance.",
    },
    reversed: {
      he: "במצב הפוך הכדורים מתחילים ליפול. יותר מדי התחייבויות, חשבונות שלא נסגרים, יומן צפוף מדי ותחושה שהכול מתנהל בכיבוי שריפות. הקלף מזמין לעצור ולשאול מה אפשר להוריד, לדחות או להעביר למישהו אחר. לפעמים הצעד האחראי ביותר הוא להודות שאי אפשר להחזיק הכול בבת אחת.",
      en: "Reversed, the balls begin to drop. Too many commitments, accounts left open, a crowded calendar and a sense of constantly putting out fires. The card invites a pause to ask what can be dropped, postponed or handed to someone else. Sometimes the responsible move is admitting that not everything can be held at once.",
    },
    love: {
      upright: {
        he: "זוגיות שמתמרנת בין עבודה, משפחה וזמן אישי, ומצליחה לשמור על קלילות. הקלף מזכיר לפנות זמן משותף גם כשהלוח עמוס.",
        en: "A relationship juggling work, family and personal time while keeping things light. A reminder to make shared time even when the calendar is full.",
      },
      reversed: {
        he: "הקשר נדחק לסוף הרשימה, או שיש התלבטות בין שתי אפשרויות שמתישה את כולם. כדאי לבדוק מה באמת מקבל עדיפות.",
        en: "The relationship slips to the bottom of the list, or wavering between two options wears everyone out. Worth checking what really gets priority.",
      },
    },
    career: {
      upright: {
        he: "כמה פרויקטים במקביל, שינויים תכופים ותזרים שדורש מעקב. היכולת להסתגל מהר היא הנכס כאן, כל עוד נשמר סדר בסיסי במשימות ובמספרים.",
        en: "Several projects at once, frequent changes and a cash flow that needs watching. Quick adaptation is the asset here, as long as basic order is kept.",
      },
      reversed: {
        he: "עומס שמוביל לטעויות, מועדים שמתפספסים או ניהול כספי מבולגן. זה סימן לצמצם, להאציל משימות ולבחור במה להתמקד, לפני שהעומס יבחר לבד.",
        en: "Overload leading to mistakes, missed deadlines or messy bookkeeping. A sign to cut back, delegate and choose what comes first before the overload chooses instead.",
      },
    },
    growth: {
      he: "הקלף מלמד שיציבות יכולה לבוא גם מתוך תנועה. במקום לחכות שהחיים יירגעו, אפשר לתרגל נוכחות בתוך העומס ולגלות בו מקצב.",
      en: "The card teaches that stability can come from within movement. Instead of waiting for life to calm down, presence can be practised inside the rush, where a rhythm appears.",
    },
    symbols: [
      {
        name: { he: "סימן האינסוף", en: "The infinity loop" },
        meaning: {
          he: "תנועה שאין לה סוף בין שני קטבים, זרימה מתמדת של קבלה ונתינה.",
          en: "Endless motion between two poles, a constant flow of taking in and giving out.",
        },
      },
      {
        name: { he: "הספינות על הגלים", en: "The ships on the waves" },
        meaning: {
          he: "עליות וירידות שהן חלק מהדרך. הספינות ממשיכות לשוט גם בים סוער.",
          en: "Ups and downs as part of the route. The ships keep sailing in rough water.",
        },
      },
      {
        name: { he: "הכובע הגבוה", en: "The tall hat" },
        meaning: {
          he: "נגיעה של ליצן או שחקן, רמז שקלילות ומשחק עוזרים להחזיק את העומס.",
          en: "A touch of the jester or performer, hinting that play helps carry the load.",
        },
      },
      {
        name: { he: "תנוחת הריקוד", en: "The dancing stance" },
        meaning: {
          he: "רגל אחת באוויר: שיווי משקל שנשמר רק כל עוד ממשיכים לזוז.",
          en: "One foot in the air: a balance that holds only while the movement continues.",
        },
      },
    ],
    advice: {
      he: "לבחור היום דבר אחד שמקבל עדיפות, ולתת לשאר לחכות בלי אשמה.",
      en: "Choose one thing that gets priority today, and let the rest wait without guilt.",
    },
    question: {
      he: "בין אילו שני דברים מתחלק הקשב שלי עכשיו, ומה מהם צריך אותי יותר?",
      en: "Which two things is my attention split between, and which needs me more right now?",
    },
    yesNo: 'maybe',
    deeper: {
      he: "השתיים היא הקוטביות הראשונה של האדמה: החומר לומד לנוע. צדק בגדי נותן לקלף אופי מעשי ומתרחב, ולכן הוא מדבר פחות על מצוקה ויותר על שינוי כתנאי קבוע של החיים. הצל הוא תמרון אינסופי שבא במקום החלטה. ליד גלגל המזל הוא מדגיש שהתנודות אינן עניין אישי.",
      en: "Two is earth's first polarity: matter learns to move. Jupiter in Capricorn makes the card practical and expansive, so it speaks less of hardship than of change as a standing condition. The shadow is endless juggling in place of a decision. Beside the Wheel of Fortune it stresses that the swings are not personal.",
    },
    combos: [
      {
        with: 'major-10',
        meaning: {
          he: "גלגל המזל מגדיל את התנודות. הצמד מרמז על תקופה של שינויים מהירים, שבה הסתגלות חשובה יותר מניסיון לשלוט.",
          en: "The Wheel of Fortune enlarges the swings. The pair hints at a time of quick changes where adapting matters more than control.",
        },
      },
      {
        with: 'major-14',
        meaning: {
          he: "המתינות הופכת את הלהטוט לאיזון מודע. יחד הם מזמינים למצוא מינון נכון בין שני תחומים, במקום לבחור רק באחד.",
          en: "Temperance turns the juggling into conscious balance. Together they invite finding the right measure between two areas instead of choosing only one.",
        },
      },
      {
        with: 'wands-10',
        meaning: {
          he: "עשרה מטות מוסיף משקל אמיתי. הקלילות של שני מטבעות נשחקת, והשאלה היא מה אפשר להניח קודם.",
          en: "The Ten of Wands adds real weight. The Two's lightness wears thin, and the question becomes what to put down first.",
        },
      },
    ],
  },

  'pentacles-03': {
    summary: {
      he: "עבודת צוות ומלאכה טובה: כישרון שפוגש תוכנית, ושיתוף פעולה שבונה משהו שיחזיק.",
      en: "Teamwork and good craft: skill meeting a plan, and collaboration that builds something lasting.",
    },
    keywords: {
      upright: {
        he: ["שיתוף פעולה", "מקצועיות", "למידה", "תכנון", "הכרה בכישרון"],
        en: ["collaboration", "skill", "learning", "planning", "recognition"],
      },
      reversed: {
        he: ["חוסר תיאום", "עבודה רשלנית", "אגו בצוות", "חוסר הערכה"],
        en: ["poor coordination", "careless work", "ego clashes", "lack of recognition"],
      },
    },
    description: {
      he: "בתוך כנסייה או מנזר עומד סתת על ספסל ועובד על קשת אבן, ושלושה מטבעות מגולפים בראשה. מולו שתי דמויות: נזיר, ואדם בגלימה צבעונית שמחזיק את שרטוט הבניין. שלושתם מתייעצים. הקלף עוסק בבנייה משותפת: האומן מביא ידיים, המתכנן מביא חזון, והמזמין מביא מטרה. כל אחד מהם נחוץ.",
      en: "Inside a church or cloister a stonemason stands on a bench, working on a stone arch with three coins carved at its top. Facing him are a monk and a figure in a bright cloak holding the building plans. The three confer. The card is about building together: the craftsman brings hands, the planner vision, the patron purpose. Each is needed.",
    },
    upright: {
      he: "שלושה מטבעות מדבר על עבודה שנעשית היטב ובשיתוף. הכישרון כבר נראה לעין ומקבל הכרה, אבל עדיין יש מה ללמוד ממי שרואה את התמונה הרחבה. הקלף מעודד לבקש משוב, להקשיב לבעלי ניסיון ולתת לכל אחד בצוות את מקומו. איכות נבנית כאן שכבה אחר שכבה, כמו קיר אבן.",
      en: "The Three of Pentacles speaks of work done well and done together. Skill is already visible and acknowledged, yet there is more to learn from those who see the wider picture. The card encourages asking for feedback, listening to experience and giving each person on the team their place. Quality is built here layer by layer, like a stone wall.",
    },
    reversed: {
      he: "במצב הפוך משהו בעבודה המשותפת לא מתחבר. כל אחד מושך לכיוון שלו, ההוראות לא ברורות, או שהעבודה נעשית בחיפזון ובלי גאווה מקצועית. ייתכן גם שהמאמץ לא זוכה להערכה. הקלף מזמין לבדוק אם חסר תיאום, אם חסר ידע, ואם המקום הנוכחי בכלל מאפשר לעשות עבודה טובה.",
      en: "Reversed, something in the shared work does not connect. Everyone pulls their own way, instructions are unclear, or the job is rushed without professional pride. The effort may also go unappreciated. The card invites checking whether coordination is missing, whether knowledge is missing, and whether this setting allows good work at all.",
    },
    love: {
      upright: {
        he: "זוגיות שנבנית כמו פרויקט משותף: מתכננים יחד, מחלקים תפקידים ומעריכים את התרומה של כל צד. קשר שמתחזק דרך עשייה.",
        en: "A relationship built like a shared project: planning together, dividing roles and valuing what each side brings. A bond strengthened by doing.",
      },
      reversed: {
        he: "תחושה שרק צד אחד עובד על הקשר, או שאין הסכמה על הכיוון. שיחה גלויה על ציפיות ועל חלוקת אחריות יכולה לעזור.",
        en: "A sense that only one side works on the relationship, or no agreement on direction. An open talk about expectations and shared responsibility may help.",
      },
    },
    career: {
      upright: {
        he: "הקלף המובהק של עבודת צוות, התמחות והכרה מקצועית. זמן טוב ללמוד ממומחים, להציג עבודה ולחבר בין אנשים עם כישורים שונים.",
        en: "The classic card of teamwork, apprenticeship and professional recognition. A good time to learn from experts, show work and connect people with different skills.",
      },
      reversed: {
        he: "צוות לא מתואם, סטנדרט נמוך או תחושה שהכישרון לא נראה. כדאי לבדוק אם הבעיה בתקשורת, בהגדרת התפקידים או בסביבה עצמה.",
        en: "An uncoordinated team, low standards or a feeling that talent goes unseen. Worth checking whether the issue is communication, role definitions or the environment itself.",
      },
    },
    growth: {
      he: "הקלף מזמין לוותר על הצורך לעשות הכול לבד. לבקש עזרה ולקבל הערה בונה הן מיומנויות, וגם בהן אפשר להתאמן ולהשתפר עם הזמן.",
      en: "The card invites letting go of the need to do everything alone. Asking for help and taking a constructive comment are skills that can be practised too.",
    },
    symbols: [
      {
        name: { he: "הקשת המגולפת", en: "The carved arch" },
        meaning: {
          he: "מבנה שמחזיק משקל: עבודה שנועדה להישאר ולשרת אחרים לאורך שנים.",
          en: "A structure that bears weight: work meant to last and serve others for years.",
        },
      },
      {
        name: { he: "השרטוט", en: "The plans" },
        meaning: {
          he: "התוכנית שמאחורי העשייה. בלי חזון מוסכם, גם ידיים מיומנות בונות לשווא.",
          en: "The plan behind the doing. Without an agreed vision, even skilled hands build in vain.",
        },
      },
      {
        name: { he: "הסתת על הספסל", en: "The mason on the bench" },
        meaning: {
          he: "האומן עומד גבוה מהאחרים: המיומנות מעניקה לו מעמד, ועדיין הוא מקשיב.",
          en: "The craftsman stands above the others: skill gives him standing, and still he listens.",
        },
      },
      {
        name: { he: "הנזיר והמזמין", en: "The monk and the patron" },
        meaning: {
          he: "הרוח והכסף שמאחורי הבניין, שני הצדדים שהאומן צריך כדי שעבודתו תתקיים.",
          en: "The spirit and the funds behind the building, both needed for the craftsman's work to exist.",
        },
      },
    ],
    advice: {
      he: "לבקש חוות דעת ממישהו מנוסה לפני שממשיכים לשלב הבא.",
      en: "Ask someone experienced for their view before moving to the next stage.",
    },
    question: {
      he: "עם מי אני בונה עכשיו, ומה כל אחד מאיתנו מביא לעבודה המשותפת?",
      en: "Who am I building with right now, and what does each of us bring?",
    },
    yesNo: 'yes',
    deeper: {
      he: "בשלוש האדמה מקבלת צורה ראשונה: בינה נותנת מבנה לחומר. מאדים בגדי מתעל מאמץ לעבודה מדויקת. האומן עדיין באמצע המלאכה, כך שהקלף מתאר תהליך. הצל הוא פרפקציוניזם או תלות באישור חיצוני. ליד קלפי חרבות הוא מצביע על ויכוח מקצועי, וליד קלפי גביעים על צוות שהוא גם קהילה.",
      en: "In the Three, earth takes its first form: Binah gives matter a structure. Mars in Capricorn channels effort into exact work. The mason is still mid-task, so the card describes a process. Its shadow is perfectionism or dependence on outside approval. Beside Swords it points to a professional dispute; beside Cups, to a team that is also a community.",
    },
    combos: [
      {
        with: 'major-05',
        meaning: {
          he: "הכוהן הגדול מוסיף מסורת והוראה. הצמד מרמז על למידה בתוך מסגרת מוכרת: מורה, מוסד או שיטה שעברה מבחן.",
          en: "The Hierophant adds tradition and teaching. The pair hints at learning inside an established frame: a mentor, an institution, a tested method.",
        },
      },
      {
        with: 'pentacles-08',
        meaning: {
          he: "שמונה מטבעות מביא את התרגול הסבלני. יחד הם מתארים דרך מקצועית שבה ההתמדה האישית פוגשת עבודת צוות והכרה.",
          en: "The Eight of Pentacles brings patient practice. Together they describe a professional path where personal persistence meets teamwork and recognition.",
        },
      },
      {
        with: 'swords-05',
        meaning: {
          he: "חמש חרבות מכניס תחרות ואגו לחדר. הצמד שואל אם הרצון לנצח בוויכוח פוגע בעבודה המשותפת עצמה.",
          en: "The Five of Swords brings rivalry into the room. The pair asks whether wanting to win an argument harms the shared work.",
        },
      },
    ],
  },

  'pentacles-04': {
    summary: {
      he: "אחיזה חזקה במה שיש: ביטחון מצד אחד, פחד לשחרר מהצד השני.",
      en: "A tight grip on what one has: security on one side, fear of letting go on the other.",
    },
    keywords: {
      upright: {
        he: ["שמירה", "ביטחון", "חיסכון", "גבולות", "שליטה"],
        en: ["holding on", "security", "saving", "boundaries", "control"],
      },
      reversed: {
        he: ["שחרור אחיזה", "קמצנות", "פחד ממחסור", "פזרנות"],
        en: ["loosening the grip", "stinginess", "fear of lack", "overspending"],
      },
    },
    description: {
      he: "איש מוכתר יושב על גוש אבן, מחוץ לעיר שנראית מאחוריו. מטבע אחד מאוזן על הכתר שלו, אחד הוא חובק בשתי ידיו אל החזה, ושניים מונחים מתחת לכפות רגליו. כל גופו סגור סביב מה ששייך לו. הקלף עוסק בצורך בביטחון חומרי, ובמחיר של אחיזה חזקה מדי: נוקשות, בדידות וחוסר תנועה.",
      en: "A crowned man sits on a block of stone outside a city seen behind him. One coin balances on his crown, one is clasped to his chest with both arms, and two lie under his feet. His whole body closes around what is his. The card is about the need for material security, and the cost of gripping too hard: rigidity, isolation, stillness.",
    },
    upright: {
      he: "ארבעה מטבעות מופיע כשיש צורך לשמור: על חסכונות, על זמן, על אנרגיה או על גבולות אישיים. יש בזה חוכמה, במיוחד אחרי תקופה לא יציבה. יחד עם זאת, הקלף שואל היכן עובר הקו בין אחריות לבין פחד. מה שמוחזק חזק מדי מפסיק לזרום, וזה נכון לכסף, לרגשות וגם לאנשים.",
      en: "The Four of Pentacles appears when something needs guarding: savings, time, energy or personal boundaries. There is wisdom in that, especially after an unstable period. Yet the card asks where the line runs between responsibility and fear. Whatever is held too tightly stops flowing, and that goes for money, for feelings and for people.",
    },
    reversed: {
      he: "במצב הפוך האחיזה משתנה, באחד משני כיוונים. לעיתים זו הקלה: נכונות לשחרר, לחלוק, להוציא על מה שחשוב באמת. לעיתים זו החרפה: קמצנות, חרדה ממחסור ושליטה שחונקת. ויש קצה שלישי, של בזבוז בלי חשבון. הקלף מזמין לבדוק מה מניע את היחס לרכוש: ביטחון או פחד.",
      en: "Reversed, the grip changes, in one of two directions. Sometimes it is relief: a readiness to release, to share, to spend on what truly matters. Sometimes it tightens: stinginess, dread of lack, control that chokes. A third edge is careless spending. The card invites looking at what drives the relation to possessions: security or fear.",
    },
    love: {
      upright: {
        he: "רצון לשמור על הקשר, שגולש לעיתים לרכושנות או לסגירות רגשית. הלב מוגן היטב, ולכן גם קשה יותר להגיע אליו.",
        en: "A wish to protect the relationship that sometimes slides into possessiveness or emotional closure. The heart is well guarded, and therefore harder to reach.",
      },
      reversed: {
        he: "הגנות שמתחילות להתרכך ונכונות להיפתח, או להפך: קנאה ושליטה שמכבידות על הקשר. מה קורה בקשר כשהאחיזה מתרופפת מעט?",
        en: "Defences beginning to soften and a readiness to open, or the opposite: jealousy and control weighing on the bond. What happens when the grip eases a little?",
      },
    },
    career: {
      upright: {
        he: "יציבות תעסוקתית, ניהול זהיר ושמירה על הקיים. מתאים לתקופה של ביסוס, אבל עלול לחסום שינוי, שיתוף בידע או סיכון מחושב.",
        en: "Job stability, careful management and protecting what exists. Fitting for a time of consolidation, though it may block change, knowledge sharing or a measured risk.",
      },
      reversed: {
        he: "נוקשות שמתחילה להישבר, או החלטות שמונעות מפחד להפסיד. זה הזמן לשאול אם הזהירות עדיין משרתת את המטרה, או רק מרגיעה.",
        en: "Rigidity starting to crack, or decisions driven by fear of losing. Time to ask whether caution still serves the goal or merely soothes.",
      },
    },
    growth: {
      he: "הקלף מזמין להבחין בין גבול בריא לבין חומה. ביטחון פנימי גדל לעיתים דווקא כשמעזים לפתוח יד, לחלוק במה שיש ולסמוך על אחרים.",
      en: "The card invites telling a healthy boundary from a wall. Inner security sometimes grows precisely when the hand opens, shares what it has and trusts others.",
    },
    symbols: [
      {
        name: { he: "המטבע על הכתר", en: "The coin on the crown" },
        meaning: {
          he: "מחשבות שעסוקות כל הזמן ברכוש, עד שהמטבע הופך לחלק מהזהות ומהמעמד.",
          en: "A mind occupied with possessions, until the coin becomes part of identity and status.",
        },
      },
      {
        name: { he: "המטבע החבוק", en: "The clasped coin" },
        meaning: {
          he: "הלב מכוסה במטבע: ההגנה על מה שיש חוסמת גם קרבה.",
          en: "The heart covered by a coin: guarding what one has also blocks closeness.",
        },
      },
      {
        name: { he: "המטבעות מתחת לרגליים", en: "The coins under the feet" },
        meaning: {
          he: "הרגליים מקובעות למקומן. מי ששומר על הכול מתקשה לקום וללכת.",
          en: "Feet pinned in place. Whoever guards everything finds it hard to get up and walk.",
        },
      },
      {
        name: { he: "העיר מאחור", en: "The city behind" },
        meaning: {
          he: "חיי הקהילה נשארים מאחורי הגב, והאיש יושב לבדו, רחוק מאנשים.",
          en: "Community life stays behind his back, and the man sits alone, away from people.",
        },
      },
    ],
    advice: {
      he: "לשחרר היום דבר אחד קטן: חפץ, הוצאה מוצדקת או קצת שליטה.",
      en: "Release one small thing today: an object, a justified expense or a little control.",
    },
    question: {
      he: "במה האחיזה שלי חזקה במיוחד, ומה מפחיד אותי בלהרפות?",
      en: "Where is my grip tightest, and what frightens me about letting go?",
    },
    yesNo: 'maybe',
    deeper: {
      he: "הארבע היא חסד בעולם האדמה, אבל כאן השפע נעצר ונאגר. שמש בגדי מעניקה לקלף שאפתנות, ולכן הוא נוגע גם בכוח ובשליטה, מעבר לכסף עצמו. הצל הוא קיפאון שמתחפש לזהירות. ליד שישה מטבעות עולה שאלת הנתינה, וליד המגדל האחיזה נבחנת בכוח.",
      en: "Four is Chesed in the world of earth, yet here abundance stops and is stored. The Sun in Capricorn lends ambition, so the card touches power and control as well as money. Its shadow is stagnation dressed as prudence. Beside the Six of Pentacles the question of giving arises; beside the Tower the grip is tested by force.",
    },
    combos: [
      {
        with: 'major-16',
        meaning: {
          he: "המגדל מערער את מה שנשמר בכוח. ביטחון שנשען רק על אחיזה עלול להיבחן, והצמד מזמין לגמישות מראש.",
          en: "The Tower shakes what is held by force. Security resting on grip alone may be tested; the pair invites flexibility beforehand.",
        },
      },
      {
        with: 'pentacles-06',
        meaning: {
          he: "שישה מטבעות פותח את היד הסגורה. יחד הם שואלים כמה לשמור, כמה לתת, ומה נחשב מספיק.",
          en: "The Six of Pentacles opens the closed hand. Together they ask how much to keep, how much to give, what is enough.",
        },
      },
      {
        with: 'major-04',
        meaning: {
          he: "הקיסר מחזק את הצורך בסדר ובשליטה. הצמד מתאר מבנה יציב מאוד, ושואל אם נשאר בו מקום לשינוי.",
          en: "The Emperor reinforces order and control. The pair describes a very stable structure and asks whether it leaves room for change.",
        },
      },
    ],
  },

  'pentacles-05': {
    summary: {
      he: "תקופה קשה של חוסר, בדידות או דאגה, כשהעזרה קרובה יותר ממה שנדמה.",
      en: "A hard season of lack, isolation or worry, with help closer than it seems.",
    },
    keywords: {
      upright: {
        he: ["מחסור", "קושי כלכלי", "בדידות", "דאגה", "תחושת דחייה"],
        en: ["lack", "financial strain", "isolation", "worry", "feeling shut out"],
      },
      reversed: {
        he: ["התאוששות", "קבלת עזרה", "סוף תקופה קשה", "תקווה"],
        en: ["recovery", "accepting help", "hardship easing", "hope"],
      },
    },
    description: {
      he: "שתי דמויות עוברות בשלג בלילה: אישה יחפה עטופה בצעיף קרוע, ואחריה אדם על קביים שפעמון תלוי על צווארו. מעליהם חלון ויטראז' מואר של כנסייה, ובו חמישה מטבעות. הם ממשיכים ללכת בלי להרים את הראש. הקלף עוסק במחסור: בכסף, בבריאות, בתמיכה או בתחושת שייכות, וגם באור שדולק קרוב מאוד.",
      en: "Two figures pass through snow at night: a barefoot woman wrapped in a torn shawl, and behind her a man on crutches with a bell at his neck. Above them glows a stained-glass church window holding five coins. They walk on without looking up. The card is about lack, of money, health, support or belonging, and about a light burning very near.",
    },
    upright: {
      he: "חמישה מטבעות מתאר תקופה שבה משהו בסיסי חסר: הכנסה, כוח פיזי, מקום להישען עליו. לצד הקושי המעשי מופיעה תחושה של להישאר בחוץ, בזמן שאחרים חמים ומוגנים. הקלף אינו מקל ראש בקושי, אבל מצביע על החלון המואר: ייתכן שיש עזרה, קהילה או משאב שלא נראים כרגע, כי הראש מורכן.",
      en: "The Five of Pentacles describes a time when something basic is missing: income, physical strength, somewhere to lean. Alongside the practical strain comes a feeling of being left outside while others are warm. The card does not belittle the difficulty, but it points to the lit window: help, community or a resource may exist unseen because the head is bowed.",
    },
    reversed: {
      he: "במצב הפוך הקור מתחיל להישבר. זה יכול להיות סוף של תקופה דחוקה, התאוששות הדרגתית, או הרגע שבו מסכימים סוף סוף לקבל עזרה. לעיתים הקלף מסמן דלות פנימית שנמשכת גם אחרי שהמצב החיצוני השתפר: הרגל לחשוב מתוך חוסר. ההזמנה היא להיכנס פנימה, אל האור.",
      en: "Reversed, the cold begins to break. It may be the end of a tight period, a gradual recovery, or the moment of finally agreeing to accept help. Sometimes it marks an inner poverty that lingers after outer conditions improve: a habit of thinking from lack. The invitation is to step inside, toward the light.",
    },
    love: {
      upright: {
        he: "תחושת בדידות או דחייה, גם בתוך קשר. ייתכן ששני בני הזוג עוברים קושי יחד, אבל כל אחד סגור בדאגות שלו.",
        en: "Loneliness or rejection, even inside a relationship. Both partners may be going through hardship together, yet each is shut in their own worries.",
      },
      reversed: {
        he: "חום שחוזר אחרי תקופה קרה. נכונות להישען, לבקש תמיכה ולהאמין שיש מקום ליד מישהו גם ברגעים הפחות חזקים.",
        en: "Warmth returning after a cold spell. A readiness to lean, to ask for support, and to believe there is room beside someone in weaker moments too.",
      },
    },
    career: {
      upright: {
        he: "אובדן עבודה, לחץ כלכלי או תחושה של חוסר שייכות במקום העבודה. הקלף מעודד לחפש תמיכה מעשית במקום להתמודד לבד.",
        en: "Job loss, money pressure or a sense of not belonging at work. The card encourages looking for practical support instead of coping alone.",
      },
      reversed: {
        he: "סימני התאוששות: פתח חדש, עזרה שמגיעה, חזרה הדרגתית ליציבות. כדאי לבנות מחדש בזהירות, בלי למהר לשכוח את מה שנלמד.",
        en: "Signs of recovery: a new opening, help arriving, a gradual return to stability. Worth rebuilding carefully without rushing to forget what was learned.",
      },
    },
    growth: {
      he: "הקלף מזמין לבדוק את הבושה שמלווה תקופות של חוסר. בקשת עזרה איננה כישלון, ולפעמים היא הצעד האמיץ ביותר שאפשר לעשות.",
      en: "The card invites a look at the shame that accompanies times of lack. Asking for help is no failure, and is sometimes the bravest step available.",
    },
    symbols: [
      {
        name: { he: "חלון הוויטראז'", en: "The stained-glass window" },
        meaning: {
          he: "אור, מקלט וקהילה שנמצאים במרחק נגיעה, למי שמרים את הראש.",
          en: "Light, shelter and community within reach, for anyone who lifts their head.",
        },
      },
      {
        name: { he: "השלג", en: "The snow" },
        meaning: {
          he: "תקופה קרה וחשופה שבה קשה לנוע, והיא חולפת כמו כל עונה.",
          en: "A cold, exposed season when movement is hard, and one that passes like any other.",
        },
      },
      {
        name: { he: "הקביים", en: "The crutches" },
        meaning: {
          he: "פגיעות של הגוף, ותזכורת שאפשר להמשיך ללכת גם כשנשענים על משהו.",
          en: "The body's vulnerability, and a reminder that walking on is possible while leaning on something.",
        },
      },
      {
        name: { he: "שתי הדמויות", en: "The two figures" },
        meaning: {
          he: "הקושי משותף, ובכל זאת כל אחד מהם הולך שקוע בעצמו.",
          en: "The hardship is shared, yet each of them walks sunk in their own thoughts.",
        },
      },
    ],
    advice: {
      he: "לפנות היום לאדם אחד או לגורם אחד שיכול לעזור, ולבקש.",
      en: "Reach out today to one person or service that can help, and ask.",
    },
    question: {
      he: "איזו עזרה נמצאת קרוב אליי, ומה מקשה עליי לבקש אותה?",
      en: "What help is near me, and what makes it hard to ask for it?",
    },
    yesNo: 'no',
    deeper: {
      he: "החמש היא גבורה באדמה: החומר נסדק והיציבות של הארבע נשברת. מרקורי בשור מרמז על מחשבה שנתקעת בדאגה חומרית וחגה סביבה. הניואנס נמצא בחלון: בהדרה הזו יש גם רכיב של עיוורון או של גאווה. ליד הכוהן הגדול הקלף שואל על היחס למוסדות, וליד שישה מטבעות ייתכן שהעזרה קרובה.",
      en: "Five is Geburah in earth: matter cracks and the stability of the Four breaks. Mercury in Taurus hints at a mind stuck on material worry, circling it. The nuance is the window: this exclusion carries an element of blindness or pride. Beside the Hierophant it asks about one's relation to institutions; beside the Six of Pentacles, help may be near.",
    },
    combos: [
      {
        with: 'pentacles-06',
        meaning: {
          he: "שישה מטבעות עונה לקושי ביד מושטת. הצמד מדבר על תמיכה שמגיעה אחרי חוסר, ומזמין לקבל אותה בלי בושה.",
          en: "The Six of Pentacles answers hardship with an outstretched hand: support after lack, and an invitation to receive it without shame.",
        },
      },
      {
        with: 'major-09',
        meaning: {
          he: "הנזיר הופך את הבדידות לבחירה. יחד הם מרמזים על התכנסות, שבה המחסור החיצוני מפנה מקום לחיפוש פנימי.",
          en: "The Hermit turns isolation into a choice. Together they hint at a withdrawal where outer lack makes room for inner search.",
        },
      },
      {
        with: 'major-17',
        meaning: {
          he: "הכוכב מביא תקווה שקטה אחרי הלילה הקר. הצמד מדבר על התאוששות איטית ועל אמון שחוזר צעד אחר צעד.",
          en: "The Star brings quiet hope after the cold night. The pair speaks of slow mending and of trust returning step by step.",
        },
      },
    ],
  },

  'pentacles-06': {
    summary: {
      he: "נתינה וקבלה: נדיבות, עזרה ושאלת האיזון בין הצד הנותן לצד המקבל.",
      en: "Giving and receiving: generosity, help, and the balance between giver and receiver.",
    },
    keywords: {
      upright: {
        he: ["נדיבות", "קבלת עזרה", "הדדיות", "חלוקה הוגנת", "תמיכה"],
        en: ["generosity", "receiving help", "reciprocity", "fair sharing", "support"],
      },
      reversed: {
        he: ["נתינה בתנאים", "חוב", "חוסר איזון", "תלות"],
        en: ["strings attached", "debt", "imbalance", "dependence"],
      },
    },
    description: {
      he: "סוחר אמיד בגלימה אדומה עומד מעל שני קבצנים כורעים. ביד אחת הוא מחזיק מאזניים, ובשנייה הוא מפיל מטבעות אל כפות ידיו של אחד מהם, בעוד השני מחכה. שישה מטבעות מרחפים באוויר סביבם. הקלף עוסק בתנועה של משאבים בין אנשים: כסף, זמן, ידע, תשומת לב. הוא מעלה גם שאלה של כוח.",
      en: "A wealthy merchant in a red robe stands over two kneeling beggars. One hand holds a pair of scales; the other drops coins into the palms of one beggar while the second waits. Six coins hang in the air around them. The card is about resources moving between people: money, time, knowledge, attention. It also raises a question of power.",
    },
    upright: {
      he: "שישה מטבעות מופיע כשמשאבים עוברים מיד ליד: הלוואה, מתנה, תרומה, חונכות או עזרה ברגע הנכון. ייתכן שזה זמן לתת, וייתכן שזה זמן שבו נכון לקבל. הקלף מדגיש הוגנות: נתינה שקולה, שאינה משפילה את הצד המקבל ואינה מרוקנת את הצד הנותן. באיזה צד של המאזניים נמצאים כרגע?",
      en: "The Six of Pentacles appears when resources pass from hand to hand: a loan, a gift, a donation, mentoring, or help at the right moment. It may be time to give, or a time when receiving is right. The card stresses fairness: measured giving that neither humiliates the receiver nor drains the giver. Which side of the scales is this?",
    },
    reversed: {
      he: "במצב הפוך המאזניים נוטים. נתינה שמגיעה עם תנאים, עזרה שיוצרת תלות, חוב שמעיק, או נדיבות שנועדה בעיקר להרשים. ייתכן גם המצב ההפוך: נתינה מעבר ליכולת, בלי שדבר חוזר. הקלף מזמין לבדוק אם ההחלפה הוגנת, ומה באמת מצופה בתמורה למה שניתן או התקבל.",
      en: "Reversed, the scales tilt. Giving that comes with conditions, help that breeds dependence, a debt that weighs, or generosity meant mostly to impress. The opposite is possible too: giving beyond one's means with nothing coming back. The card invites checking whether the exchange is fair, and what is really expected in return.",
    },
    love: {
      upright: {
        he: "קשר שיש בו נדיבות הדדית: כל צד נותן ממה שיש לו ויודע גם לקבל. תמיכה שמגיעה בדיוק כשצריך אותה.",
        en: "A relationship with mutual generosity: each side gives from what they have and knows how to receive. Support arriving just when it is needed.",
      },
      reversed: {
        he: "צד אחד נותן הרבה יותר מהשני, או שהנתינה משמשת לשליטה. כדאי לבדוק אם יש בקשר חשבון סמוי של חובות וטובות.",
        en: "One side gives far more than the other, or giving is used as control. Worth checking for a hidden ledger of debts and favours.",
      },
    },
    career: {
      upright: {
        he: "הקלף נוגע בחונכות, בתגמול הוגן ובעזרה בין קולגות. זמן טוב לחלוק ידע ולבקש תמיכה, מתוך הבנה שהתפקידים מתחלפים עם השנים.",
        en: "The card touches mentoring, fair pay and help between colleagues. A good time to share knowledge and ask for support, knowing the roles change over the years.",
      },
      reversed: {
        he: "תגמול לא הוגן, טובות שיש להן מחיר או תלות בגורם אחד. כדאי לבדוק את תנאי ההסכמים, ומה נדרש בפועל בתמורה.",
        en: "Unfair pay, favours with a price, or dependence on a single source. Worth checking the terms of agreements and what is actually required in return.",
      },
    },
    growth: {
      he: "הקלף מזמין לבדוק מה קל יותר: לתת או לקבל. קושי לקבל משאיר תמיד את האדם בעמדת הכוח, וגם בזה יש סוג של סגירות.",
      en: "The card invites asking which is easier: giving or receiving. Whoever struggles to receive always stays in the position of power, which is its own kind of closure.",
    },
    symbols: [
      {
        name: { he: "המאזניים", en: "The scales" },
        meaning: {
          he: "שיקול דעת והוגנות. הנתינה נמדדת ונשקלת, ואינה נעשית מתוך דחף רגעי.",
          en: "Judgement and fairness. The giving is weighed and measured, not done on impulse.",
        },
      },
      {
        name: { he: "הקבצנים הכורעים", en: "The kneeling beggars" },
        meaning: {
          he: "הצורך והתלות. אחד מקבל והשני מחכה, ולא תמיד יש מספיק לכולם.",
          en: "Need and dependence. One receives and one waits; there is not always enough for all.",
        },
      },
      {
        name: { he: "הגלימה האדומה", en: "The red robe" },
        meaning: {
          he: "מעמד, כוח ויכולת פעולה. מי שיש לו נושא גם אחריות כלפי אחרים.",
          en: "Standing, power and the capacity to act. Having comes with responsibility toward others.",
        },
      },
      {
        name: { he: "היד הנותנת", en: "The giving hand" },
        meaning: {
          he: "מטבעות שנופלים מלמעלה למטה, תזכורת לפער הגבהים שקיים בכל נתינה.",
          en: "Coins falling from above to below, a reminder of the height gap in every gift.",
        },
      },
    ],
    advice: {
      he: "לתת משהו בלי לצפות לתמורה, או לקבל משהו בלי להתנצל.",
      en: "Give something without expecting a return, or receive something without apologising.",
    },
    question: {
      he: "איפה בחיי אני בצד הנותן ואיפה בצד המקבל, והאם זה מאוזן?",
      en: "Where in my life do I give, where do I receive, and is it balanced?",
    },
    yesNo: 'yes',
    deeper: {
      he: "השש היא תפארת באדמה: הרמוניה שחוזרת אחרי השבר של החמש. ירח בשור נותן לקלף חום ודאגה לצרכים בסיסיים. ובכל זאת התמונה אינה תמימה: שאלה טובה בקריאה היא עם איזו דמות מזדהים. הצל הוא נדיבות שקונה נאמנות. ליד הצדק מודגשת ההוגנות, וליד השטן עולה חשד לחוב שכובל.",
      en: "Six is Tiphareth in earth: harmony returning after the break of the Five. The Moon in Taurus gives the card warmth and care for basic needs. Still, the picture is not innocent: a useful question is which figure one identifies with. Its shadow is generosity that buys loyalty. Beside Justice, fairness is stressed; beside the Devil, binding debt is suspected.",
    },
    combos: [
      {
        with: 'major-11',
        meaning: {
          he: "הצדק מחדד את המאזניים. הצמד מדבר על חלוקה הוגנת, על הסכם מאוזן או על תיקון של חוסר שוויון ישן.",
          en: "Justice sharpens the scales. The pair speaks of fair division, a balanced agreement or the repair of an old inequality.",
        },
      },
      {
        with: 'major-15',
        meaning: {
          he: "השטן מאפיל על הנתינה. יחד הם שואלים על עזרה שכובלת, על חוב או על תלות שקשה להשתחרר ממנה.",
          en: "The Devil darkens the giving. Together they ask about help that binds, about debt, or a dependence hard to leave.",
        },
      },
      {
        with: 'cups-06',
        meaning: {
          he: "שישה גביעים מוסיף תמימות וחסד. הצמד מרמז על נתינה מהלב, לעיתים בין דורות או בין מכרים ותיקים.",
          en: "The Six of Cups adds innocence and kindness. The pair hints at giving from the heart, often between generations or old acquaintances.",
        },
      },
    ],
  },

  'pentacles-07': {
    summary: {
      he: "עצירה באמצע העבודה כדי להעריך: מה צמח עד כה, והאם המאמץ משתלם.",
      en: "A pause mid-work to take stock: what has grown so far, and is the effort worth it.",
    },
    keywords: {
      upright: {
        he: ["סבלנות", "הערכת מצב", "מאמץ ארוך טווח", "המתנה", "התמדה"],
        en: ["patience", "assessment", "long-term effort", "waiting", "perseverance"],
      },
      reversed: {
        he: ["חוסר סבלנות", "מאמץ לא משתלם", "תסכול", "דחיינות"],
        en: ["impatience", "unrewarded effort", "frustration", "procrastination"],
      },
    },
    description: {
      he: "חקלאי צעיר נשען על המעדר שלו ומביט בשיח ירוק שעליו שישה מטבעות, כמו פירות שעוד לא נקטפו. מטבע שביעי מונח לרגליו. פניו מהורהרות, אולי עייפות. הוא עבד קשה, והיבול עדיין לא מוכן. הקלף עוסק ברווח שבין מאמץ לתוצאה: עוצרים, בודקים מה באמת צמח, ומחליטים אם להמשיך או לשנות כיוון.",
      en: "A young farmer leans on his hoe, looking at a green bush hung with six coins like unpicked fruit. A seventh lies at his feet. His face is thoughtful, perhaps tired. He has worked hard and the harvest is not ready. The card is about the gap between effort and result: stopping, checking what has grown, and deciding whether to continue or change course.",
    },
    upright: {
      he: "שבעה מטבעות מופיע באמצע תהליך ארוך. הרבה כבר הושקע, והתוצאות מתחילות להיראות אבל עוד לא בשלות. הקלף מזמין להעריך בכנות: מה עובד, מה עובד פחות, והיכן המאמץ נושא פרי. זו הפסקה מכוונת של מי שחושב קדימה. דברים שגדלים באדמה דורשים זמן, ואי אפשר לזרז אותם בכוח.",
      en: "The Seven of Pentacles appears in the middle of a long process. Much has been put in, and results are showing but not yet ripe. The card invites an honest review: what works, what works less, and where effort bears fruit. This is the pause of someone thinking ahead. Things that grow in soil take time and cannot be rushed.",
    },
    reversed: {
      he: "במצב הפוך הסבלנות אוזלת. עולה תחושה שהמאמץ לא משתלם, שהזמן מתבזבז, או שממשיכים להשקיע רק מפני שכבר הושקע הרבה כל כך. לעיתים הקלף מצביע על דחיינות: בהייה בשיח במקום עבודה. כדאי לשאול אם הדרך הזו עדיין מתאימה, ואם לוח הזמנים היה מציאותי.",
      en: "Reversed, patience runs out. A feeling arises that the effort does not pay, that time is wasted, or that the investing continues only because so much has gone in. Sometimes the card points to procrastination: staring at the bush instead of working. Worth asking whether this path still fits and whether the timeline was realistic.",
    },
    love: {
      upright: {
        he: "קשר שנבנה לאט ודורש סבלנות. זה זמן טוב לעצור ולשאול יחד מה צמח בין השניים, ומה עוד צריך טיפוח.",
        en: "A relationship built slowly, asking for patience. A good time to pause and ask together what has grown between the two, and what still needs care.",
      },
      reversed: {
        he: "תסכול מקשר שלא מתקדם בקצב המצופה, או השקעה חד צדדית. כדאי לבדוק אם ממשיכים מתוך רצון או מתוך הרגל.",
        en: "Frustration with a bond not moving at the hoped-for pace, or one-sided effort. Worth checking whether staying comes from desire or from habit.",
      },
    },
    career: {
      upright: {
        he: "פרויקט ארוך באמצע הדרך. הקלף מעודד לבחון תוצאות ביניים, לתקן את מה שצריך ולהמשיך להשקיע מאמץ במה שמראה סימני צמיחה.",
        en: "A long project at its midpoint. The card encourages reviewing interim results, adjusting what needs it and continuing to invest effort where growth is showing.",
      },
      reversed: {
        he: "עבודה קשה בלי תגמול נראה לעין, או מאמץ שמושקע במסלול שאינו מתאים עוד. זה הזמן לשקול מחדש עלות מול תועלת.",
        en: "Hard work without visible reward, or effort poured into a track that no longer fits. Time to weigh cost against benefit again.",
      },
    },
    growth: {
      he: "הקלף מלמד סבלנות פעילה: להמשיך לטפל גם כשעוד לא רואים פרי, ולהעז לשאול אם זה הגן שבו רוצים לעבוד בכלל.",
      en: "The card teaches active patience: to keep tending before any fruit shows, and to dare to ask whether this is the garden worth working in.",
    },
    symbols: [
      {
        name: { he: "השיח והמטבעות", en: "The bush with coins" },
        meaning: {
          he: "פרי העבודה שצומח לאט ובאופן טבעי, ועדיין אינו מוכן לקטיף.",
          en: "The fruit of labour growing slowly and naturally, not yet ready to be picked.",
        },
      },
      {
        name: { he: "המעדר", en: "The hoe" },
        meaning: {
          he: "כלי העבודה שהפך למשענת: רגע של מנוחה בתוך מאמץ שלא הסתיים.",
          en: "The work tool turned into a support: a moment of rest inside unfinished effort.",
        },
      },
      {
        name: { he: "המטבע שלרגליו", en: "The coin at his feet" },
        meaning: {
          he: "רווח ראשון שכבר ביד, או זרע שמחכה להישתל לקראת העונה הבאה.",
          en: "A first gain already in hand, or a seed waiting to be planted next season.",
        },
      },
      {
        name: { he: "המבט המהורהר", en: "The thoughtful gaze" },
        meaning: {
          he: "מבט של הערכה: שאלה פתוחה אם התוצאה שווה את מה שהושקע בה.",
          en: "A look of appraisal: an open question whether the result is worth what went in.",
        },
      },
    ],
    advice: {
      he: "לעצור לרגע, לרשום מה כבר צמח, ורק אז להחליט על הצעד הבא.",
      en: "Pause, write down what has already grown, and only then decide the next step.",
    },
    question: {
      he: "במה השקעתי הרבה לאחרונה, ומה מתגלה במבט כן על התוצאות?",
      en: "What have I invested much in lately, and what does an honest look at the results show?",
    },
    yesNo: 'maybe',
    deeper: {
      he: "השבע היא נצח באדמה: התמדה שעומדת למבחן. שבתאי בשור מוסיף כובד, זמן ארוך וחשש מכישלון, ולכן הקלף נוטה לספק יותר מאשר לשביעות רצון. הצל הוא היצמדות להשקעה אבודה. כאן עוצרים ושוקלים, ובשמונה מטבעות שאחריו חוזרים לעבוד. ליד התלוי, ההמתנה עצמה היא המסר.",
      en: "Seven is Netzach in earth: persistence under test. Saturn in Taurus adds weight, long time and fear of failure, so the card leans toward doubt more than satisfaction. Its shadow is clinging to a sunk cost. Here one stops and weighs; in the Eight that follows, work resumes. Beside the Hanged Man, the waiting itself is the message.",
    },
    combos: [
      {
        with: 'major-03',
        meaning: {
          he: "הקיסרית מוסיפה אדמה פורייה וקצב טבעי. הצמד מזמין לסמוך על התהליך ולהמשיך לטפח בלי לדחוק בצמיחה.",
          en: "The Empress adds fertile soil and a natural pace. The pair invites trusting the process and tending on without forcing the growth.",
        },
      },
      {
        with: 'major-12',
        meaning: {
          he: "התלוי מעמיק את ההמתנה. יחד הם מרמזים על תקופה שבה אין הרבה מה לעשות מלבד להתבונן מזווית אחרת ולחכות.",
          en: "The Hanged Man deepens the waiting. They hint at a time with little to do but look from another angle and wait.",
        },
      },
      {
        with: 'wands-03',
        meaning: {
          he: "שלושה מטות מביט אל האופק, ושבעה מטבעות אל השיח. הצמד מדבר על תכנון ארוך טווח ועל ציפייה סבלנית לתוצאות.",
          en: "The Three of Wands watches the horizon, the Seven watches the bush: long-range planning and patient waiting for results.",
        },
      },
    ],
  },

  'pentacles-08': {
    summary: {
      he: "תרגול סבלני ומסירות למלאכה: מיומנות שנבנית מטבע אחר מטבע.",
      en: "Patient practice and devotion to craft: skill built one coin at a time.",
    },
    keywords: {
      upright: {
        he: ["התמדה", "מיומנות", "תרגול", "תשומת לב לפרטים", "למידה"],
        en: ["diligence", "skill", "practice", "attention to detail", "learning"],
      },
      reversed: {
        he: ["פרפקציוניזם", "עבודה שוחקת", "קיצורי דרך", "חוסר מיקוד"],
        en: ["perfectionism", "grinding routine", "shortcuts", "lack of focus"],
      },
    },
    description: {
      he: "אומן צעיר יושב על ספסל עבודה, פטיש ומפסלת בידיו, וחורט כוכב על מטבע. שישה מטבעות גמורים תלויים על קורת עץ לצידו, ועוד אחד מונח לרגליו. העיר רחוקה מאחוריו, והוא שקוע כולו במלאכה. הקלף עוסק בלמידה דרך חזרה: לעשות את אותו דבר שוב ושוב, קצת יותר טוב בכל פעם.",
      en: "A young craftsman sits at a workbench, hammer and chisel in hand, engraving a star on a coin. Six finished coins hang on a wooden post beside him and one lies at his feet. The town is far behind him; he is absorbed in the task. The card is about learning by repetition: doing the same thing again, slightly better each time.",
    },
    upright: {
      he: "שמונה מטבעות הוא קלף של עבודה שקטה ומרוכזת. הוא מופיע כשנכון להשקיע בכישור: ללמוד מקצוע, לשפר טכניקה, לחזור על תרגיל עד שהוא יושב היטב ביד. ההתקדמות כאן איטית ומצטברת, ונמדדת בפרטים הקטנים. הקלף אינו מציע הכרה מהירה, אבל מצביע על הסיפוק שבעבודה שנעשתה כמו שצריך.",
      en: "The Eight of Pentacles is a card of quiet, concentrated work. It appears when it is right to invest in a skill: learning a trade, refining technique, repeating an exercise until it sits well in the hand. Progress is slow and cumulative, measured in small details. It offers no quick recognition, but points to the satisfaction of work done properly.",
    },
    reversed: {
      he: "במצב הפוך העבודה מאבדת את טעמה. שגרה שוחקת, חזרה מכנית בלי למידה, או פרפקציוניזם שלא נותן לסיים שום דבר. לעיתים הקלף מראה את הצד השני: קיצורי דרך, עבודה חפוזה וחוסר מיקוד. כדאי לשאול בשביל מה כל המאמץ הזה, ואם המיומנות שנבנית עדיין מחוברת למשהו שחשוב באמת.",
      en: "Reversed, the work loses its flavour. A grinding routine, mechanical repetition without learning, or perfectionism that lets nothing be finished. Sometimes the card shows the other side: shortcuts, hasty work and scattered focus. It is worth asking what all the effort is for, and whether the skill being built still connects to something that matters.",
    },
    love: {
      upright: {
        he: "קשר שמקבל תשומת לב יומיומית. אהבה כמלאכה: מחוות קטנות, הקשבה ונכונות לעבוד על מה שדורש שיפור, שוב ושוב.",
        en: "A relationship given daily attention. Love as a craft: small gestures, listening and a willingness to work on what needs improving, again and again.",
      },
      reversed: {
        he: "העבודה בולעת את כל הזמן והקשר נשאר בצד, או שהזוגיות הפכה לשגרה מכנית. כדאי להחזיר סקרנות ונוכחות אל היומיום המשותף.",
        en: "Work swallows all the time and the relationship is left aside, or the partnership has become mechanical routine. Curiosity and presence are worth bringing back.",
      },
    },
    career: {
      upright: {
        he: "הכשרה מקצועית, התמחות ושיפור מתמיד. זמן מצוין לשבת וללמוד, לתרגל שוב ושוב ולבנות מוניטין של עבודה יסודית ואמינה.",
        en: "Training, apprenticeship and steady improvement. A fine time to sit down and learn, to practise and to build a reputation for thorough, reliable work.",
      },
      reversed: {
        he: "שחיקה, עבודה חזרתית בלי אופק או סטנדרט שמונע התקדמות. ייתכן שנדרש כישור חדש, או שינוי באופן שבו העבודה נעשית.",
        en: "Burnout, repetitive work without a horizon, or a standard that blocks progress. A new skill may be needed, or a change in how the work is done.",
      },
    },
    growth: {
      he: "הקלף מזמין למצוא משמעות בתרגול עצמו. כל שינוי פנימי נבנה כמו מיומנות: בחזרות קטנות, בהרבה סבלנות ובנכונות להתחיל שוב מההתחלה.",
      en: "The card invites finding meaning in practice itself. Any inner change is built like a skill: through small repetitions, patience and a readiness to start from the beginning.",
    },
    symbols: [
      {
        name: { he: "הפטיש והמפסלת", en: "The hammer and chisel" },
        meaning: {
          he: "כלים פשוטים שדורשים יד מיומנת. התוצאה תלויה בדיוק של כל מכה.",
          en: "Simple tools that ask for a trained hand. The result depends on each precise stroke.",
        },
      },
      {
        name: { he: "המטבעות התלויים", en: "The hanging coins" },
        meaning: {
          he: "העבודה שכבר נעשתה מוצגת לעיני כול: ניסיון שמצטבר והוכחה ליכולת.",
          en: "Finished work on display: experience adding up and proof of ability.",
        },
      },
      {
        name: { he: "העיר הרחוקה", en: "The distant town" },
        meaning: {
          he: "התרחקות מרעש ומהסחות לטובת ריכוז, ולפעמים גם מחיר חברתי של התמסרות.",
          en: "Distance from noise and distraction for the sake of focus, sometimes at a social cost.",
        },
      },
      {
        name: { he: "סינר העבודה", en: "The work apron" },
        meaning: {
          he: "לבוש של שוליה או אומן: ענווה של מי שעדיין לומד את המקצוע.",
          en: "The dress of an apprentice or artisan: the humility of someone still learning the trade.",
        },
      },
    ],
    advice: {
      he: "להקדיש היום חצי שעה רצופה לתרגול של דבר אחד בלבד.",
      en: "Give half an hour today, uninterrupted, to practising one thing only.",
    },
    question: {
      he: "איזו מיומנות חשוב לי לבנות, ומה נדרש ממני לתרגל כדי להגיע לשם?",
      en: "Which skill matters to me to build, and what would I need to practise to get there?",
    },
    yesNo: 'yes',
    deeper: {
      he: "השמונה היא הוד באדמה: שכל ומלאכה שנפגשים בפרטים. שמש בבתולה מאירה את הדיוק, את השירות ואת הביקורת העצמית. בשונה משלושה מטבעות, האומן כאן עובד לבדו, כך שהנושא הוא משמעת פנימית. הצל הוא עבודה כמפלט מהחיים. ליד הקוסם הכישרון הופך לשליטה ממשית, וליד השטן השגרה הופכת לכלוב.",
      en: "Eight is Hod in earth: mind and craft meeting in the details. The Sun in Virgo lights up precision, service and self-criticism. Unlike the Three of Pentacles, this artisan works alone, so the theme is inner discipline. Its shadow is work as an escape from life. Beside the Magician, talent becomes real command; beside the Devil, routine becomes a cage.",
    },
    combos: [
      {
        with: 'major-01',
        meaning: {
          he: "הקוסם נותן לתרגול כיוון וכוונה. הצמד מדבר על כישרון שמתחדד בעבודה שיטתית, עד שהוא הופך לשליטה של ממש.",
          en: "The Magician gives the practice direction and intent. The pair speaks of talent sharpened by systematic work until it becomes real command.",
        },
      },
      {
        with: 'pentacles-03',
        meaning: {
          he: "שלושה מטבעות מוסיף צוות והכרה: מעבר מתרגול בודד לעבודה שנראית, נבחנת ומוערכת בידי אחרים.",
          en: "The Three of Pentacles adds team and recognition: a move from solitary practice to work that is seen and valued by others.",
        },
      },
      {
        with: 'major-09',
        meaning: {
          he: "הנזיר מעמיק את הבדידות היצרנית. הצמד מרמז על תקופת לימוד מרוכזת, רחוק מהרעש, בחיפוש אחר ידע מעמיק.",
          en: "The Hermit deepens the productive solitude. The pair hints at concentrated study, away from noise, in search of deeper knowledge.",
        },
      },
    ],
  },

  'pentacles-09': {
    summary: {
      he: "עצמאות ושפע שנבנו בעבודה: היכולת ליהנות לבד ממה שטופח לאורך זמן.",
      en: "Independence and plenty built through work: enjoying, alone, what was tended over time.",
    },
    keywords: {
      upright: {
        he: ["עצמאות", "שפע", "הנאה", "ביטחון עצמי", "משמעת עצמית"],
        en: ["independence", "abundance", "enjoyment", "self-confidence", "self-discipline"],
      },
      reversed: {
        he: ["תלות", "ראוותנות", "בדידות", "עבודה בלי הנאה"],
        en: ["dependence", "showiness", "loneliness", "work without pleasure"],
      },
    },
    description: {
      he: "אישה בשמלה מעוטרת פרחים עומדת לבדה בכרם עמוס אשכולות. על ידה העטויה כפפה נח בז שראשו מכוסה בברדס, וידה השנייה מונחת על ערימת מטבעות. בתחתית התמונה זוחל חילזון קטן, ובמרחק נראה בית אחוזה. הקלף עוסק ברווחה שהושגה במאמץ ובמשמעת, וביכולת ליהנות ממנה בלי להזדקק לאישור מבחוץ.",
      en: "A woman in a gown patterned with flowers stands alone in a vineyard heavy with grapes. A hooded falcon rests on her gloved hand, and her other hand lies on a stack of coins. A small snail crawls at the bottom; a manor house shows in the distance. The card is about comfort earned through effort and discipline, enjoyed without outside approval.",
    },
    upright: {
      he: "תשעה מטבעות מתאר רגע של הנאה מפירות העבודה. יש ביטחון חומרי, יש טעם טוב, ויש תחושה של עמידה על הרגליים בזכות עצמית. הקלף מדבר על עצמאות: היכולת לנהל חיים בכוחות עצמיים ולבחור איך ייראה היום. הוא מזמין לעצור ולהעריך את מה שנבנה, וגם ליהנות ממנו בפועל.",
      en: "The Nine of Pentacles describes a moment of enjoying the fruits of work. There is material security, good taste, and a sense of standing on one's own feet. The card speaks of independence: running a life by one's own means and choosing how the day goes. It invites pausing to value what was built, and to actually enjoy it.",
    },
    reversed: {
      he: "במצב הפוך משהו בעצמאות מתערער. תלות כלכלית או רגשית באחרים, חיים מעבר ליכולת כדי לשמור על מראה מסוים, או הצלחה שמרגישה ריקה ובודדה. לעיתים הקלף מדבר על עבודה בלי הפסקה ובלי הנאה. כדאי לשאול מה נחשב שפע באמת, ואם הגן המטופח הפך בשקט לכלוב נוח.",
      en: "Reversed, something in the independence wobbles. Financial or emotional reliance on others, living beyond one's means to keep up an image, or success that feels empty and lonely. Sometimes it speaks of nonstop work without pleasure. Worth asking what really counts as plenty, and whether the tended garden has quietly become a comfortable cage.",
    },
    love: {
      upright: {
        he: "שלמות עצמית שמאפשרת להיכנס לקשר מתוך בחירה חופשית. הקלף מדבר גם על תקופה טובה לבד, בלי תחושה שמשהו חסר.",
        en: "A self-sufficiency that allows entering a relationship from free choice. The card also speaks of a good period alone, without a sense of something missing.",
      },
      reversed: {
        he: "עצמאות שהפכה לריחוק, או להפך, הישענות על הצד השני לצורך ביטחון. האם יש מקום לאדם נוסף בתוך הגן?",
        en: "Independence turned into distance, or the reverse, leaning on a partner for security. Is there room for another person inside the garden?",
      },
    },
    career: {
      upright: {
        he: "הצלחה מקצועית שנשענת על משמעת ועל מוניטין אישי. מתאים לעצמאים, לבעלי מומחיות ולמי שקוצר עכשיו תוצאות של שנות עבודה.",
        en: "Professional success resting on discipline and personal reputation. It suits freelancers, specialists and anyone now reaping the results of years of work.",
      },
      reversed: {
        he: "תלות יתר בלקוח אחד או במעסיק אחד, או הצלחה שגובה מחיר אישי גבוה. מה נותן תחושת ערך מעבר להישגים?",
        en: "Too much reliance on one client or employer, or success at a high personal price. What gives a sense of worth beyond achievements?",
      },
    },
    growth: {
      he: "הקלף מזמין לטפח את הקשר עם העצמי: ללמוד ליהנות מהחברה של עצמנו, לאלף דחפים בעדינות ולהרגיש ערך גם בלי קהל.",
      en: "The card invites tending the relationship with oneself: learning to enjoy one's own company, gently training impulses and feeling worth without an audience.",
    },
    symbols: [
      {
        name: { he: "הבז עם הברדס", en: "The hooded falcon" },
        meaning: {
          he: "דחף פראי שאולף בסבלנות. שליטה עצמית שמאפשרת חופש במקום להגביל אותו.",
          en: "A wild impulse patiently trained. Self-mastery that makes freedom possible instead of limiting it.",
        },
      },
      {
        name: { he: "הכרם", en: "The vineyard" },
        meaning: {
          he: "שפע שהבשיל אחרי שנים של טיפוח, פרי של עבודה ממושכת.",
          en: "Plenty ripened after years of tending, the fruit of long and steady work.",
        },
      },
      {
        name: { he: "החילזון", en: "The snail" },
        meaning: {
          he: "קצב איטי ובית שנישא על הגב: ביטחון שנבנה לאט ושייך רק לה.",
          en: "A slow pace and a home carried on the back: security built gradually, fully her own.",
        },
      },
      {
        name: { he: "השמלה הפרחונית", en: "The flowered gown" },
        meaning: {
          he: "הפרחים דומים לסמל ונוס, רמז להנאה, ליופי ולאהבת הדברים הטובים.",
          en: "The flowers resemble the Venus sign, hinting at pleasure, beauty and love of fine things.",
        },
      },
    ],
    advice: {
      he: "ליהנות היום ממשהו שהושג בעבודה, לאט ובלי רגשות אשם.",
      en: "Enjoy something earned through work today, slowly and without guilt.",
    },
    question: {
      he: "מה בניתי בכוחות עצמי, והאם אני מרשה לעצמי ליהנות ממנו?",
      en: "What have I built on my own, and do I let myself enjoy it?",
    },
    yesNo: 'yes',
    deeper: {
      he: "התשע היא יסוד באדמה: החומר כמעט שלם, ועדיין אישי. ונוס בבתולה מחברת עונג עם סדר. הברדס של הבז מגלה את המחיר: משהו פראי הושתק כדי שהגן ישגשג. הצל הוא בידוד מוזהב. ליד עשרה מטבעות השפע עובר מהיחיד אל המשפחה, וליד שלוש חרבות הנוחות מכסה על כאב ישן.",
      en: "Nine is Yesod in earth: matter nearly complete, still personal. Venus in Virgo joins pleasure with order. The falcon's hood shows the price: something wild was quieted so the garden could thrive. The shadow is gilded isolation. Beside the Ten of Pentacles plenty moves from the individual to the family; beside the Three of Swords, comfort covers an old ache.",
    },
    combos: [
      {
        with: 'major-03',
        meaning: {
          he: "הקיסרית מכפילה את השפע ואת החושניות. הצמד מדבר על תקופה פורייה, שבה מותר ליהנות מהגוף, מהבית ומהיופי.",
          en: "The Empress doubles the plenty and sensuality. The pair speaks of a fertile time when enjoying body, home and beauty is welcome.",
        },
      },
      {
        with: 'major-09',
        meaning: {
          he: "הנזיר מוסיף עומק לבדידות הנעימה. יחד הם מתארים חיים עצמאיים ומלאים, ושואלים מתי הלבד הופך להסתגרות.",
          en: "The Hermit adds depth to the pleasant solitude. Together they describe a full, independent life and ask when aloneness turns into seclusion.",
        },
      },
      {
        with: 'pentacles-10',
        meaning: {
          he: "עשרה מטבעות מרחיב את הגן לבית שלם: מעבר מהישג אישי למשהו שחולקים עם משפחה או עם קהילה.",
          en: "The Ten of Pentacles widens the garden into a household: a move from personal achievement to something shared with family or community.",
        },
      },
    ],
  },

  'pentacles-10': {
    summary: {
      he: "שפע שעובר בין דורות: משפחה, בית, מסורת ומה שנשאר אחרינו.",
      en: "Plenty passed between generations: family, home, tradition and what remains after us.",
    },
    keywords: {
      upright: {
        he: ["משפחה", "מורשת", "יציבות ארוכת טווח", "שורשים", "בית"],
        en: ["family", "legacy", "lasting stability", "roots", "home"],
      },
      reversed: {
        he: ["סכסוך משפחתי", "ירושה מעיקה", "חוסר יציבות", "ניתוק מהשורשים"],
        en: ["family dispute", "burdensome inheritance", "instability", "cut from roots"],
      },
    },
    description: {
      he: "זקן בגלימה רקומה עשירה יושב בחזית התמונה ומלטף אחד משני כלבים לבנים. מאחוריו, מתחת לקשת אבן, משוחחים גבר ואישה, וילד קטן מושיט יד אל הכלב. עשרה מטבעות פרושים על פני התמונה בצורת עץ החיים. הקלף עוסק במה שנבנה לאורך דורות ועובר הלאה: בית, משפחה, עסק, מסורת.",
      en: "An old man in an embroidered robe sits in the foreground, stroking one of two white dogs. Behind him, under a stone arch, a man and a woman talk while a small child reaches toward the dog. Ten coins are spread across the scene in the shape of the Tree of Life. The card is about what is built over generations: home, family, business, tradition.",
    },
    upright: {
      he: "עשרה מטבעות מתאר יציבות שיש לה שורשים עמוקים. הוא מופיע סביב בית, משפחה מורחבת, נכסים משותפים, עסק משפחתי או מסורת שנותנת תחושת שייכות. הדגש עובר מהישג אישי למשהו רחב יותר: מה שנבנה כדי להחזיק לאורך זמן ולשרת אחרים. הקלף מזמין להעריך את מה שהתקבל מהדורות הקודמים, ולחשוב מה ראוי להעביר הלאה.",
      en: "The Ten of Pentacles describes stability with deep roots. It turns up around home, extended family, shared assets, a family business or a tradition that gives belonging. The emphasis shifts from personal achievement to something wider: what is built to last and to serve others. The card invites valuing what earlier generations handed down, and considering what deserves passing on.",
    },
    reversed: {
      he: "במצב הפוך המבנה המשפחתי או החומרי נסדק. מחלוקות על כסף או על ירושה, ציפיות משפחתיות כבדות, או יציבות שנראית מוצקה מבחוץ ומרגישה חנוקה מבפנים. לעיתים הקלף מדבר על התרחקות מהשורשים לעבר דרך עצמאית. כדאי לבדוק אילו חלקים מהמורשת עדיין מתאימים, ואילו מהם נישאים רק מתוך חובה.",
      en: "Reversed, the family or material structure cracks. Quarrels over money or inheritance, heavy family expectations, or a stability that looks solid from outside and feels stifling within. Sometimes it speaks of drifting from one's roots toward an independent path. Worth checking which parts of the legacy still fit, and which are carried from duty alone.",
    },
    love: {
      upright: {
        he: "קשר ארוך טווח עם בסיס משותף: בית, משפחה, תוכניות לעתיד. הקלף מדבר גם על השתלבות במשפחה של הצד השני.",
        en: "A long-term bond with a shared base: home, family, plans for the future. The card also speaks of blending into the other side's family.",
      },
      reversed: {
        he: "לחץ משפחתי על הקשר, מחלוקות על כסף או תחושה שהזוגיות נשענת על נוחות ועל הרגל. מה מחזיק את השניים יחד?",
        en: "Family pressure on the relationship, disputes over money, or a sense that the partnership rests on comfort and habit. What holds the two together?",
      },
    },
    career: {
      upright: {
        he: "עבודה במקום מבוסס, עסק משפחתי או קריירה שנבנית לטווח ארוך. הדגש הוא על יציבות, על מוניטין ועל תרומה למשהו שיימשך.",
        en: "Work in an established place, a family business or a career built for the long term. The emphasis is on stability, reputation and contributing to something lasting.",
      },
      reversed: {
        he: "מבנה ארגוני מיושן, סכסוך בין שותפים או ביטחון תעסוקתי שמתערער. ייתכן שהגיע הזמן לבדוק אם המסגרת הוותיקה עדיין מתאימה.",
        en: "An outdated organisation, a dispute between partners or job security that wavers. It may be time to check whether the old framework still fits.",
      },
    },
    growth: {
      he: "הקלף מזמין להתבונן בירושה הרגשית: אמונות, הרגלים ודפוסים שעברו במשפחה מדור לדור. אפשר לכבד את המקור ועדיין לבחור מה ממשיך הלאה.",
      en: "The card invites looking at emotional inheritance: beliefs, habits and patterns passed down in the family. One can honour the source and still choose what continues.",
    },
    symbols: [
      {
        name: { he: "הזקן בגלימה", en: "The old man in the robe" },
        meaning: {
          he: "דור המייסדים שצופה במה שבנה, נוכח בתמונה אך כבר מעט בצד.",
          en: "The founding generation watching what it built, present in the scene yet slightly aside.",
        },
      },
      {
        name: { he: "הכלבים הלבנים", en: "The white dogs" },
        meaning: {
          he: "נאמנות, ביתיות וקשר בין הדורות: הם מחברים בין הזקן לילד.",
          en: "Loyalty, domestic warmth and a link between generations: they connect the elder and the child.",
        },
      },
      {
        name: { he: "הקשת וסמלי המשפחה", en: "The arch and its crests" },
        meaning: {
          he: "שער הבית והשושלת: שם משפחה, מסורת ומעמד שנבנו לאורך שנים רבות.",
          en: "The gate of house and lineage: a family name, tradition and standing built over many years.",
        },
      },
      {
        name: { he: "עץ החיים", en: "The Tree of Life pattern" },
        meaning: {
          he: "המטבעות מסודרים כעשר הספירות, רמז לקדושה שנמצאת בתוך חיי היומיום.",
          en: "The coins are arranged as the ten sephirot, hinting at the sacred within daily life.",
        },
      },
    ],
    advice: {
      he: "לעשות היום מעשה קטן אחד למען משהו שיחזיק שנים קדימה.",
      en: "Do one small thing today for something meant to last for years.",
    },
    question: {
      he: "מה קיבלתי מהמשפחה שלי, ומה מתוך זה חשוב לי להעביר הלאה?",
      en: "What did I receive from my family, and which part of it do I want to pass on?",
    },
    yesNo: 'yes',
    deeper: {
      he: "העשר היא מלכות באדמה, מלכות שבמלכות: החומר במלואו ובצפיפותו. מרקורי בבתולה מרמז על ניהול נבון, על חוזים ועל הפרטים שמחזיקים מבנה. הזקן צופה מחוץ לקשת, ונראה שאיש אינו מבחין במטבעות המרחפים: שפע שהפך למובן מאליו. הצל הוא שמרנות. ליד המגדל המבנה עומד למבחן.",
      en: "Ten is Malkuth in earth, Malkuth of Malkuth: matter at its fullest and densest. Mercury in Virgo suggests clever management, contracts and the details holding a structure up. The old man watches from outside the arch, and no one seems to notice the floating coins: plenty taken for granted. The shadow is conservatism. Beside the Tower the structure is tested.",
    },
    combos: [
      {
        with: 'cups-10',
        meaning: {
          he: "עשרה גביעים מוסיף אושר רגשי לביטחון החומרי: בית שיש בו יציבות וגם חום, תמונה משפחתית מלאה.",
          en: "The Ten of Cups adds emotional joy to material security: a home with both stability and warmth, a full family picture.",
        },
      },
      {
        with: 'major-05',
        meaning: {
          he: "הכוהן הגדול מחזק את המסורת. יחד הם מדברים על ערכים שעוברים מדור לדור, ועל השאלה אם ממשיכים אותם כלשונם.",
          en: "The Hierophant strengthens tradition. Together they speak of values handed from generation to generation, and whether to continue them as they are.",
        },
      },
      {
        with: 'major-16',
        meaning: {
          he: "המגדל מטלטל את היסודות הוותיקים. הצמד מרמז על שינוי במבנה משפחתי או כלכלי, ומזמין לבדוק מה באמת יציב.",
          en: "The Tower shakes old foundations. The pair hints at change in a family or financial structure and asks what is truly stable.",
        },
      },
    ],
  },

  'pentacles-11': {
    summary: {
      he: "סקרנות מעשית של תחילת לימוד: רעיון חדש שנבחן ברצינות ובשתי ידיים.",
      en: "The practical curiosity of a new student: a fresh idea examined seriously, with both hands.",
    },
    keywords: {
      upright: {
        he: ["לימוד", "סקרנות מעשית", "הזדמנות חדשה", "חריצות", "תכנון"],
        en: ["study", "practical curiosity", "new opportunity", "diligence", "planning"],
      },
      reversed: {
        he: ["חוסר מיקוד", "דחיינות", "תוכניות בלי מעשים", "חוסר אחריות"],
        en: ["lack of focus", "procrastination", "plans without action", "irresponsibility"],
      },
    },
    description: {
      he: "נער בטוניקה ירוקה ובכיסוי ראש אדום עומד באחו פורח ומחזיק מטבע זהב בקצות אצבעותיו, מורם מול עיניו. מבטו נעוץ בו כאילו אין דבר אחר בעולם. מאחוריו חורשת עצים, שדה חרוש והר כחול רחוק. הקלף עוסק בתחילת דרך מעשית: תלמיד, מתמחה או כל אדם שלומד תחום חדש ביסודיות.",
      en: "A youth in a green tunic and red headwrap stands in a flowering meadow, holding a golden coin up at his fingertips before his eyes. He gazes at it as if nothing else existed. Behind him are a grove, a ploughed field and a distant blue mountain. The card is about a practical beginning: a student, a trainee, anyone learning a new field thoroughly.",
    },
    upright: {
      he: "נסיך המטבעות מביא חדשות או פתח חדש בתחום החומרי: קורס, התמחות, עבודה ראשונה או רעיון שאפשר לבדוק בקטן. כאדם, זו דמות רצינית וסקרנית, שמעדיפה ללמוד בידיים ואינה ממהרת לשום מקום. הקלף מזמין לגשת לנושא בראש של תלמיד: לשאול, לתכנן, לנסות, ולהתייחס בכבוד גם לצעד קטן אחד.",
      en: "The Page of Pentacles brings news or an opening in material matters: a course, an internship, a first job, an idea that can be tested small. As a person, this is a serious, curious figure who prefers hands-on learning and does not hurry. The card invites a student's mindset: ask, plan, try, and treat even a small step with respect.",
    },
    reversed: {
      he: "במצב הפוך הלימוד נתקע. יש רעיונות ותוכניות, אבל חסר המשך: דחיינות, חוסר ריכוז, קושי להתמיד אחרי ההתלהבות הראשונה. לעיתים הקלף מראה גישה לא בוגרת לכסף ולאחריות, או לימוד לשם ציון בלי עניין אמיתי. כדאי לבדוק מה מפריע להתחיל בפועל, ואם המטרה מספיק מוחשית וקרובה.",
      en: "Reversed, the learning stalls. Ideas and plans exist, but follow-through is missing: procrastination, poor concentration, difficulty persisting after the first enthusiasm. Sometimes it shows an immature approach to money and responsibility, or study for grades without real interest. Worth checking what blocks an actual start, and whether the goal is concrete and near enough.",
    },
    love: {
      upright: {
        he: "קשר צעיר שנבנה בזהירות ובכוונה רצינית, או אדם נאמן וקצת ביישן שמראה את אהבתו דרך מעשים קטנים ועקביים.",
        en: "A young bond built carefully and with serious intent, or a loyal, slightly shy person who shows love through small, consistent acts.",
      },
      reversed: {
        he: "הבטחות שלא מתממשות, או חוסר בשלות מול מחויבות. ייתכן שהקשר נשאר תקוע בשלב התכנון, בלי שום צעדים ממשיים קדימה.",
        en: "Promises that do not materialise, or immaturity in the face of commitment. The relationship may be stuck at the planning stage, without real steps forward.",
      },
    },
    career: {
      upright: {
        he: "לימודים, הכשרה או תפקיד התחלתי שיש לו אופק. זמן טוב לגשת למשימה חדשה ברצינות, ולהראות אמינות גם בדברים הקטנים.",
        en: "Studies, training or an entry-level role with a horizon. A good time to approach a new task seriously and show reliability in small things.",
      },
      reversed: {
        he: "קושי להתמיד בלימודים או בעבודה, משימות שנדחות ויעדים מעורפלים. פירוק המטרה לצעדים קטנים עם מועדים ברורים עשוי לעזור.",
        en: "Trouble persisting in study or work, postponed tasks and vague targets. Breaking the goal into small steps with clear dates may help.",
      },
    },
    growth: {
      he: "הקלף מזמין לחזור לעמדה של לימוד: להתבונן בעולם החומרי בפליאה של התחלה, לשאול שאלות פשוטות ולהסכים לא לדעת עדיין את התשובה.",
      en: "The card invites a return to the learner's stance: looking at the material world with wonder, asking simple questions and agreeing not to know yet.",
    },
    symbols: [
      {
        name: { he: "המטבע המורם", en: "The raised coin" },
        meaning: {
          he: "המטבע כמעט מרחף מעל האצבעות: הזדמנות שנבחנת בעדינות לפני שנאחזים בה.",
          en: "The coin almost floats above the fingers: a chance studied gently before it is grasped.",
        },
      },
      {
        name: { he: "האחו הפורח", en: "The flowering meadow" },
        meaning: {
          he: "קרקע פורייה ואביבית, תנאים טובים לצמיחה של מה שרק מתחיל.",
          en: "Fertile spring ground, good conditions for the growth of whatever is just beginning.",
        },
      },
      {
        name: { he: "השדה החרוש", en: "The ploughed field" },
        meaning: {
          he: "עבודה שמחכה בהמשך הדרך. הרעיון ידרוש חריש, זריעה והרבה זמן.",
          en: "Work waiting further along. The idea will ask for ploughing, sowing and time.",
        },
      },
      {
        name: { he: "ההר הרחוק", en: "The distant mountain" },
        meaning: {
          he: "שאיפה גבוהה שנמצאת עדיין באופק, יעד ארוך טווח שנותן כיוון ללימוד.",
          en: "A high aim still on the horizon, a long-range goal that gives the learning direction.",
        },
      },
    ],
    advice: {
      he: "להתחיל ללמוד דבר אחד, ולקבוע לו זמן קבוע בשבוע.",
      en: "Start learning one thing, and give it a fixed time each week.",
    },
    question: {
      he: "מה מעורר בי סקרנות מעשית עכשיו, ומהו הצעד הקטן הראשון ללמוד אותו?",
      en: "What stirs my practical curiosity now, and what is the first small step toward learning it?",
    },
    yesNo: 'yes',
    deeper: {
      he: "הנסיך הוא אדמה של אדמה: החומר בצורתו הצעירה והצפופה ביותר, זרע שעוד לא נבט. לכן הוא האיטי מבין הנסיכים, וחדשותיו נוגעות לדברים ממשיים כמו מסמכים והצעות. הצל הוא שקיעה בפרטים, או התבוננות אינסופית במטבע בלי לעשות בו דבר. ליד אביר המטות, הזהירות והחיפזון מתנגשים.",
      en: "The Page is earth of earth: matter in its youngest, densest form, a seed not yet sprouted. He is therefore the slowest of the Pages, and his news concerns concrete things like documents and offers. His shadow is drowning in detail, or gazing at the coin endlessly without using it. Beside the Knight of Wands, caution and haste collide.",
    },
    combos: [
      {
        with: 'pentacles-01',
        meaning: {
          he: "אס המטבעות נותן לנסיך משהו ממשי לעבוד איתו: פתח לימודי או מקצועי ששווה לבחון ברצינות.",
          en: "The Ace of Pentacles hands the Page something real: a study or work opening worth a serious look.",
        },
      },
      {
        with: 'major-05',
        meaning: {
          he: "הכוהן הגדול הוא המורה, והנסיך הוא התלמיד: לימוד מסודר בתוך מסגרת, עם הדרכה ועם כללים ברורים.",
          en: "The Hierophant is the teacher, the Page the student: structured study inside a framework, with guidance and clear rules.",
        },
      },
      {
        with: 'wands-12',
        meaning: {
          he: "אביר המטות דוהר, והנסיך בוחן: מתח בין התלהבות מהירה לבדיקה סבלנית, והזמנה לשלב בין השניים.",
          en: "The Knight of Wands gallops while the Page examines: a tension between quick enthusiasm and patient checking, inviting a blend of both.",
        },
      },
    ],
  },

  'pentacles-12': {
    summary: {
      he: "התמדה שקטה ואחריות: עבודה שיטתית שמתקדמת לאט ובעקביות.",
      en: "Quiet persistence and responsibility: methodical work moving forward slowly and steadily.",
    },
    keywords: {
      upright: {
        he: ["התמדה", "אמינות", "שגרה", "אחריות", "עבודה שיטתית"],
        en: ["persistence", "reliability", "routine", "responsibility", "methodical work"],
      },
      reversed: {
        he: ["קיפאון", "שעמום", "עקשנות", "עצלות", "עבודה מתוך הרגל"],
        en: ["stagnation", "boredom", "stubbornness", "laziness", "going through motions"],
      },
    },
    description: {
      he: "אביר בשריון כבד יושב על סוס שחור שעומד במקומו, בלי לנוע. בידו מטבע, והוא מביט מעליו אל הדרך שלפניו. ענף של עלי אלון מעטר את הקסדה שלו ואת רתמת הסוס, ומאחוריו משתרע שדה חרוש. זה האביר היחיד בחפיסה שסוסו עומד. הקלף עוסק באחריות, בשגרה ובעבודה יסודית.",
      en: "A knight in heavy armour sits on a black horse that stands still. He holds a coin and looks over it at the road ahead. A sprig of oak leaves tops his helmet and the horse's bridle, and a ploughed field stretches behind him. He is the only knight in the deck with a motionless horse. The card is about responsibility, routine and thorough work.",
    },
    upright: {
      he: "אביר המטבעות הוא הדמות שאפשר לסמוך עליה. הוא מופיע כשנדרשת התמדה: לסיים את מה שהתחיל, לעמוד בהתחייבויות ולהתקדם בקצב קבוע גם כשזה לא מלהיב במיוחד. כאדם, זו דמות אחראית, מעשית וזהירה, שבודקת פעמיים לפני כל צעד. הקלף מזכיר שהרבה דברים טובים נבנים דרך שגרה קבועה ופשוטה.",
      en: "The Knight of Pentacles is the one who can be relied on. He appears when persistence is called for: finishing what was started, keeping commitments, moving at a steady pace even when it is unexciting. As a person he is responsible, practical and careful, checking twice before each step. The card recalls that many good things are built through routine.",
    },
    reversed: {
      he: "במצב הפוך היציבות הופכת לקיפאון. שגרה שאיבדה את טעמה, עקשנות שמסרבת לכל שינוי, או זהירות שגדלה עד ששום דבר לא זז. לעיתים הקלף מצביע על הכיוון ההפוך: הזנחה, עצלות והתחמקות מאחריות. כדאי לבדוק אם הקצב האיטי עדיין משרת מטרה, או שהסוס פשוט עומד כבר זמן רב מדי.",
      en: "Reversed, steadiness turns into standstill. A routine that has lost its taste, stubbornness refusing any change, or caution grown until nothing moves. Sometimes the card points the other way: neglect, laziness and dodging responsibility. Worth checking whether the slow pace still serves a purpose, or whether the horse has simply been standing too long.",
    },
    love: {
      upright: {
        he: "אהבה נאמנה ויציבה שמתבטאת במעשים: מישהו שמגיע בזמן, זוכר ומקיים. פחות זיקוקים, יותר נוכחות קבועה שאפשר להישען עליה.",
        en: "Loyal, steady love expressed in deeds: someone who shows up on time, remembers and follows through. Fewer fireworks, more constant presence to lean on.",
      },
      reversed: {
        he: "קשר שנתקע עמוק בשגרה, או קושי להביע רגש ולהתגמש. מה יכול להכניס מעט תנועה וספונטניות אל היומיום המשותף?",
        en: "A relationship stuck in routine, or difficulty expressing feeling and bending. What might bring some movement and spontaneity into the shared everyday?",
      },
    },
    career: {
      upright: {
        he: "עבודה יסודית ואמינה שמתקדמת בקצב קבוע. מתאים לפרויקטים ארוכים, לתפקידים שדורשים אחריות ולבניית בסיס מקצועי מוצק לאורך זמן.",
        en: "Thorough, dependable work advancing at a steady pace. It suits long projects, roles that demand responsibility and building a solid professional base over time.",
      },
      reversed: {
        he: "תקיעות מקצועית, שחיקה משגרה או הימנעות מכל סיכון. ייתכן שנדרש שינוי קטן בשיטה, כדי להחזיר תנועה אל העבודה.",
        en: "Professional stagnation, wear from routine or avoidance of every risk. A small change of method may be needed to bring movement back into the work.",
      },
    },
    growth: {
      he: "הקלף מזמין לכבד את הערך של עקביות. שינוי עמוק נבנה לעיתים קרובות בפעולות קטנות שחוזרות על עצמן, הרחק מרגעי ההתלהבות הגדולים.",
      en: "The card invites respect for consistency. Deep change is often built through small repeated actions, far from the big moments of enthusiasm.",
    },
    symbols: [
      {
        name: { he: "הסוס העומד", en: "The standing horse" },
        meaning: {
          he: "כוח רב שמוחזק במקומו. התקדמות שקולה, שאינה יוצאת לדרך לפני בדיקה.",
          en: "Great strength held in place. Measured progress that does not set out before checking.",
        },
      },
      {
        name: { he: "השדה החרוש", en: "The ploughed field" },
        meaning: {
          he: "עבודה קשה שכבר נעשתה, ותלמים ארוכים שמחכים בסבלנות לעונת הזריעה.",
          en: "Hard work already done, and long furrows waiting patiently for the sowing season.",
        },
      },
      {
        name: { he: "עלי האלון", en: "The oak leaves" },
        meaning: {
          he: "חוסן ושורשים עמוקים. האלון גדל לאט מאוד ומחזיק מעמד דורות רבים.",
          en: "Endurance and deep roots. The oak grows very slowly and lasts for generations.",
        },
      },
      {
        name: { he: "השריון הכבד", en: "The heavy armour" },
        meaning: {
          he: "הגנה וכובד ראש, וגם משקל שמאט כל תנועה וכל שינוי.",
          en: "Protection and seriousness, and also a weight that slows every movement and change.",
        },
      },
    ],
    advice: {
      he: "לבחור משימה אחת שנדחתה, ולסיים אותה עד הסוף.",
      en: "Pick one postponed task and see it through to the end.",
    },
    question: {
      he: "איפה בחיי העקביות משרתת אותי, ואיפה היא הפכה לתקיעות?",
      en: "Where in my life does consistency serve me, and where has it become a rut?",
    },
    yesNo: 'yes',
    deeper: {
      he: "האביר הוא אש של אדמה: להבה שמחממת אדמה כבדה, ולכן נעה לאט. הוא משלים את שאר האבירים בכך שהוא זה שמסיים את מה שהתחיל. הצל הוא חוסר דמיון ועבודה לשם עבודה. ליד המרכבה הוא מקבל תנועה וכיוון, וליד שמונה חרבות הזהירות הופכת לשיתוק.",
      en: "The Knight is fire of earth: a flame warming heavy soil, and so moving slowly. He completes the other knights by being the one who finishes what he begins. His shadow is lack of imagination and work for its own sake. Beside the Chariot he gains motion and direction; beside the Eight of Swords, caution becomes paralysis.",
    },
    combos: [
      {
        with: 'major-07',
        meaning: {
          he: "המרכבה מוסיפה תנועה ונחישות. הצמד מדבר על התקדמות שיש בה דחף וגם משמעת, מסע ארוך שמנוהל היטב.",
          en: "The Chariot adds motion and resolve. The pair speaks of progress with both drive and discipline, a long journey well managed.",
        },
      },
      {
        with: 'swords-08',
        meaning: {
          he: "שמונה חרבות מקבע את האביר במקומו: זהירות יתר, ותחושת מוגבלות שחלק ממנה נמצא במחשבה.",
          en: "The Eight of Swords fixes the Knight in place: excess caution, and a sense of limitation that lives partly in thought.",
        },
      },
      {
        with: 'pentacles-13',
        meaning: {
          he: "מלכת המטבעות מביאה חום אל החריצות שלו: שותפות מעשית, בית מסודר ודאגה הדדית לצרכים של היומיום.",
          en: "The Queen of Pentacles brings warmth to his diligence: a practical partnership, an orderly home and mutual care for daily needs.",
        },
      },
    ],
  },

  'pentacles-13': {
    summary: {
      he: "חום מעשי ושפע מטפח: דאגה לגוף, לבית ולאנשים, בלי לשכוח את עצמנו.",
      en: "Practical warmth and nurturing plenty: care for body, home and people, without forgetting oneself.",
    },
    keywords: {
      upright: {
        he: ["טיפוח", "חום מעשי", "שפע", "ביתיות", "נדיבות"],
        en: ["nurturing", "practical warmth", "abundance", "homeliness", "generosity"],
      },
      reversed: {
        he: ["הזנחה עצמית", "דאגת יתר", "חוסר איזון", "חומרנות"],
        en: ["self-neglect", "smothering care", "imbalance", "materialism"],
      },
    },
    description: {
      he: "מלכה יושבת על כס אבן מגולף בפירות, בראשי עיזים ובדמויות מלאכים, בלב גן פורח. קשת של ורדים אדומים נמתחת מעליה. היא מחזיקה מטבע גדול בחיקה ומביטה בו ברוך, כמו בתינוק. בפינת התמונה מקפץ ארנב קטן. הקלף עוסק ביכולת לטפח ולנהל משאבים בתבונה, וליצור מקום שנעים ובטוח להיות בו.",
      en: "A queen sits on a stone throne carved with fruit, goat heads and cherubs, amid a blooming garden. An arch of red roses stretches above her. She holds a large coin in her lap and looks at it tenderly, as at a baby. A small rabbit hops in the corner. The card is about the capacity to nurture and to manage resources wisely.",
    },
    upright: {
      he: "מלכת המטבעות היא הלב החם של הסדרה. היא מופיעה כשנדרש טיפול מעשי: בבית, בגוף, בתקציב, באנשים קרובים. כאדם, זו דמות נדיבה, מסודרת ומחוברת לקרקע, שיודעת לגרום לאחרים להרגיש רצויים. הקלף מזמין להשקיע במה שמזין באמת: ארוחה טובה, מנוחה, סביבה נעימה. גם הצד המטפח זקוק לטיפול.",
      en: "The Queen of Pentacles is the warm heart of the suit. She appears when practical care is needed: for home, body, budget, people close by. As a person she is generous, organised and grounded, able to make others feel welcome. The card invites investing in what truly nourishes: a good meal, rest, a pleasant setting. The carer needs care too.",
    },
    reversed: {
      he: "במצב הפוך האיזון בין נתינה לטיפול עצמי מופר. ייתכן שכל האנרגיה הולכת לאחרים עד תשישות, ייתכן שהדאגה הופכת לחונקת ושתלטנית, וייתכן שהבית והגוף מוזנחים. לעיתים הקלף מראה היאחזות בנוחות חומרית כתחליף לחום רגשי. כדאי לבדוק מי דואג למי, ואיפה נמצאים הצרכים האישיים.",
      en: "Reversed, the balance between giving and self-care is upset. All the energy may go to others until exhaustion, care may turn smothering and controlling, or home and body may be neglected. Sometimes it shows clinging to material comfort in place of emotional warmth. Worth checking who looks after whom, and where personal needs fit.",
    },
    love: {
      upright: {
        he: "אהבה שמתבטאת בדאגה מעשית: בית חם, אוכל טוב, תשומת לב לפרטים. קשר שמעניק תחושה של ביטחון ושל שייכות.",
        en: "Love expressed as practical care: a warm home, good food, attention to detail. A relationship that gives a sense of safety and belonging.",
      },
      reversed: {
        he: "צד אחד מטפל בכולם ונשאר בלי כוחות, או דאגה שמגבילה במקום לתמוך. איך מתחלקות בקשר המשימות הרגשיות והמעשיות?",
        en: "One side looks after everyone and is left drained, or care that confines instead of supporting. How are emotional and practical tasks divided?",
      },
    },
    career: {
      upright: {
        he: "ניהול נבון של משאבים ושל אנשים. הקלף מתאים לשילוב של עבודה ובית, לתחומי הטיפול, האירוח והמזון, ולעסק שמנוהל באחריות.",
        en: "Sensible management of resources and people. The card suits those combining work and home, the care, hospitality and food fields, and a responsibly run business.",
      },
      reversed: {
        he: "קושי לאזן בין עבודה לבית, או נטייה לשאת את כל העומס לבד. כדאי להציב גבולות, ולבדוק אם המאמץ זוכה להערכה.",
        en: "Difficulty balancing work and home, or a habit of carrying the whole load alone. Worth setting limits and checking whether the effort is valued.",
      },
    },
    growth: {
      he: "הקלף מזמין להתייחס אל הגוף ואל הבית כאל גן: להזין, לנקות, לנוח. חיים רוחניים יכולים להתחיל בסיר על האש ובמיטה מוצעת.",
      en: "The card invites treating body and home as a garden: feed, clean, rest. A spiritual life can begin with a pot on the stove and a made bed.",
    },
    symbols: [
      {
        name: { he: "הארנב", en: "The rabbit" },
        meaning: {
          he: "פוריות, חיוניות ושפע טבעי, שמתרבה מעצמו בתוך סביבה מוגנת ורגועה.",
          en: "Fertility, vitality and natural plenty that multiplies by itself in a calm, protected setting.",
        },
      },
      {
        name: { he: "קשת הוורדים", en: "The rose arch" },
        meaning: {
          he: "יופי ותשוקה שמקיפים את המלכה. עולמה פורח כי מישהו מטפל בו.",
          en: "Beauty and desire surrounding the Queen. Her world blooms because someone tends it.",
        },
      },
      {
        name: { he: "הכס המגולף", en: "The carved throne" },
        meaning: {
          he: "פירות וראשי עיזים: חיבור לאדמה, לחושים ולמזל גדי העקשן והמעשי.",
          en: "Fruit and goat heads: a tie to soil, the senses and stubborn, practical Capricorn.",
        },
      },
      {
        name: { he: "המטבע בחיקה", en: "The coin in her lap" },
        meaning: {
          he: "משאבים שמוחזקים באהבה ובאחריות, כמו ילד שגדל תחת השגחה קשובה.",
          en: "Resources held with love and responsibility, like a child raised under attentive care.",
        },
      },
    ],
    advice: {
      he: "לעשות היום דבר אחד מזין למען הגוף או למען הבית.",
      en: "Do one nourishing thing today for the body or the home.",
    },
    question: {
      he: "למי ולמה מוקדש הטיפול שלי היום, ומה מזין אותי בחזרה?",
      en: "Who and what receives my care today, and what nourishes me in return?",
    },
    yesNo: 'yes',
    deeper: {
      he: "המלכה היא מים של אדמה: רגש שמחלחל אל החומר והופך לדאגה ממשית. מכאן כוחה, ומכאן הנטייה למדוד אהבה בעשייה. הצל הוא הקרבה עצמית שגובה מחיר שקט, או נוחות שמרדימה. היא קרובה ברוחה לקיסרית, בקנה מידה ביתי ויומיומי. ליד חמישה מטבעות היא העזרה שמגיעה.",
      en: "The Queen is water of earth: feeling seeping into matter and becoming real care. Hence her strength and the habit of measuring love by doing. Her shadow is self-sacrifice with a quiet cost, or comfort that dulls. She is akin to the Empress, on a domestic, everyday scale. Beside the Five of Pentacles she is the help that arrives.",
    },
    combos: [
      {
        with: 'major-03',
        meaning: {
          he: "הקיסרית והמלכה חולקות את אותה אדמה פורייה. הצמד מדגיש טיפוח, הורות, יצירה ושפע שנובע מדאגה סבלנית.",
          en: "The Empress and the Queen share one fertile soil. The pair stresses nurture, parenting, creation and plenty that flows from patient care.",
        },
      },
      {
        with: 'pentacles-14',
        meaning: {
          he: "מלך המטבעות משלים אותה בבנייה ובניהול: בית או עסק מבוסס, שבו חום ואחריות הולכים יד ביד.",
          en: "The King of Pentacles complements her with building and management: an established home or business where warmth and responsibility go together.",
        },
      },
      {
        with: 'pentacles-05',
        meaning: {
          he: "חמישה מטבעות מראה את הקור שבחוץ, והמלכה את הבית החם: עזרה מעשית למישהו שעובר תקופה קשה.",
          en: "The Five of Pentacles shows the cold outside, the Queen the warm house: practical help for someone in a hard time.",
        },
      },
    ],
  },

  'pentacles-14': {
    summary: {
      he: "שליטה בוגרת בעולם החומר: ביטחון, נדיבות ואחריות כלפי מה שנבנה.",
      en: "Mature command of the material world: security, generosity and responsibility for what was built.",
    },
    keywords: {
      upright: {
        he: ["ביטחון חומרי", "אחריות", "ניהול נבון", "נדיבות", "יציבות"],
        en: ["material security", "responsibility", "sound management", "generosity", "stability"],
      },
      reversed: {
        he: ["חמדנות", "נוקשות", "שליטה דרך כסף", "ניהול כושל"],
        en: ["greed", "rigidity", "control through money", "poor management"],
      },
    },
    description: {
      he: "מלך יושב על כס שחור מעוטר בראשי שוורים, וגלימתו מכוסה כולה באשכולות ענבים ובעלי גפן. ביד אחת הוא אוחז שרביט, ובשנייה מטבע גדול שנח על ברכו. מתחת לגלימה מציץ שריון, ורגלו מונחת על ראש חיה מגולף באבן. מאחוריו חומה וטירה. הקלף עוסק בבגרות חומרית: לבנות, לנהל, לספק ולהגן.",
      en: "A king sits on a black throne adorned with bull heads, his robe covered in grape clusters and vine leaves. One hand holds a sceptre, the other a large coin resting on his knee. Armour shows beneath the robe, and his foot rests on a carved animal head. Behind him, a wall and a castle. The card is about material maturity: building, managing, providing, protecting.",
    },
    upright: {
      he: "מלך המטבעות מייצג הצלחה שהבשילה והפכה לאחריות. הוא מופיע כשנדרשים ניהול שקול, ראייה ארוכת טווח ויד יציבה. כאדם, זו דמות מבוססת, נדיבה ואמינה, שנהנית מהחיים ודואגת גם לאחרים שסביבה. הקלף מזמין לפעול מתוך תחושת בעלות: לקבל החלטות מעשיות, לעמוד מאחוריהן ולהשתמש במשאבים שנצברו לטובת אנשים אחרים.",
      en: "The King of Pentacles stands for success ripened into responsibility. He appears when measured management, a long view and a steady hand are needed. As a person he is established, generous and reliable, enjoying life and looking after others. The card invites acting from ownership: making practical decisions, standing behind them and using resources for the good of others.",
    },
    reversed: {
      he: "במצב הפוך הכוח החומרי מתעוות. הכסף הופך לכלי שליטה, ההצלחה נמדדת רק במספרים, או שהנוקשות חוסמת כל רעיון חדש. לעיתים הקלף מצביע על הכיוון ההפוך: ניהול רשלני, הימורים פזיזים והתחמקות מאחריות. כדאי לשאול: האם המשאבים משרתים את החיים, או שהחיים התחילו לשרת את המשאבים?",
      en: "Reversed, material power becomes distorted. Money turns into a tool of control, success is measured only in numbers, or rigidity blocks every new idea. Sometimes the card points the opposite way: careless management, reckless bets and dodging responsibility. Worth asking: do the resources serve life, or has life begun to serve the resources?",
    },
    love: {
      upright: {
        he: "אהבה יציבה ונדיבה, שמתבטאת בביטחון, בנאמנות ובדאגה לצרכים המעשיים. דמות שאפשר להישען עליה, גם אם מילים רכות אינן הצד החזק שלה.",
        en: "Steady, generous love shown through security, loyalty and care for practical needs. A dependable figure, even if tender words are not the strong suit.",
      },
      reversed: {
        he: "קשר שבו כסף או מעמד משמשים לשליטה, או עבודה שבאה תמיד לפני הזוגיות. כדאי לבדוק מה ניתן במקום נוכחות.",
        en: "A relationship where money or status is used for control, or work always comes first. Worth checking what is being given in place of presence.",
      },
    },
    career: {
      upright: {
        he: "מנהיגות עסקית מנוסה, ניהול נבון ומוניטין מבוסס. זמן טוב להחלטות ארוכות טווח, לחניכה של אחרים ולבנייה על בסיס הניסיון שנצבר.",
        en: "Experienced business leadership, sound management and an established reputation. A good time for long-range decisions, mentoring others and building on gathered experience.",
      },
      reversed: {
        he: "ניהול נוקשה, רווח כמדד יחיד או החלטות לא אחראיות. כדאי לבדוק אם ההצלחה עדיין נשענת על ערכים ועל אנשים.",
        en: "Rigid management, profit as the only measure or irresponsible decisions. Worth checking whether success still rests on values and on people.",
      },
    },
    growth: {
      he: "הקלף מזמין לשאול מה פירוש עושר אמיתי. בגרות חומרית כוללת את היכולת לומר שיש מספיק, ולהשתמש במה שיש למען אחרים.",
      en: "The card invites asking what real wealth means. Material maturity includes the ability to say there is enough, and to use what one has for others.",
    },
    symbols: [
      {
        name: { he: "ראשי השוורים", en: "The bull heads" },
        meaning: {
          he: "מזל שור: עוצמה יציבה, עקשנות שקטה וחיבור עמוק להנאות החושים.",
          en: "Taurus: steady power, quiet stubbornness and a deep tie to the pleasures of the senses.",
        },
      },
      {
        name: { he: "גלימת הענבים", en: "The grape robe" },
        meaning: {
          he: "שפע שהבשיל, והמלך כמעט נטמע בגן שלו ובכל מה שגידל.",
          en: "Ripened plenty, with the king almost merging into his garden and all he has grown.",
        },
      },
      {
        name: { he: "השריון שמתחת לגלימה", en: "The armour under the robe" },
        meaning: {
          he: "מאחורי הנוחות עומדת נכונות להגן על מה שנבנה, אם יידרש.",
          en: "Behind the comfort stands a readiness to defend what was built, if needed.",
        },
      },
      {
        name: { he: "הטירה", en: "The castle" },
        meaning: {
          he: "מה שנבנה לאורך שנים: הישגים מוצקים, ביטחון ומעמד שניתן להוריש.",
          en: "What was built over years: solid achievements, security and a standing that can be handed on.",
        },
      },
    ],
    advice: {
      he: "לקבל החלטה מעשית אחת מתוך ראייה של עשר שנים קדימה.",
      en: "Make one practical decision with a view ten years ahead.",
    },
    question: {
      he: "מה פירוש שפע עבורי, ומה נעשה בפועל במה שכבר יש לי?",
      en: "What does abundance mean to me, and what do I do with what I already have?",
    },
    yesNo: 'yes',
    deeper: {
      he: "המלך הוא אוויר של אדמה: מחשבה שמארגנת חומר, אסטרטגיה שמחזיקה ממלכה. הוא הקצה הבשל של הסדרה, ולכן הקרוב ביותר לקיבעון. הצל הוא זהות שנשענת כולה על בעלות. כדאי להשוות אותו לארבעה מטבעות: שם האחיזה באה מפחד, וכאן מתוך שפע. ליד השטן, החומר מתחיל לשלוט באדם.",
      en: "The King is air of earth: thought organising matter, strategy that holds a realm together. He is the ripe end of the suit, so nearest to fixity. His shadow is an identity resting wholly on ownership. Compare the Four of Pentacles: there the grip comes from fear, here from plenty. Beside the Devil, matter starts ruling the person.",
    },
    combos: [
      {
        with: 'major-04',
        meaning: {
          he: "הקיסר והמלך יוצרים יחד סמכות כפולה: מבנה, סדר, שליטה. הצמד שואל אם נשאר מקום לרכות.",
          en: "The Emperor and the King make a double authority: structure, order, control. The pair asks whether room remains for softness.",
        },
      },
      {
        with: 'pentacles-13',
        meaning: {
          he: "מלכת המטבעות מוסיפה חום לניהול שלו. יחד הם מדברים על שותפות מבוססת, שבה משאבים מנוהלים בתבונה ובלב פתוח.",
          en: "The Queen of Pentacles adds warmth to his management: an established partnership where resources are handled wisely and open-heartedly.",
        },
      },
      {
        with: 'major-15',
        meaning: {
          he: "השטן מושך את המלך אל הצד החומרני: כסף, כוח והנאות שהפכו מאמצעי למטרה שכובלת.",
          en: "The Devil pulls the King toward his materialistic side: money, power and pleasures turned from means into binding ends.",
        },
      },
    ],
  },
};
