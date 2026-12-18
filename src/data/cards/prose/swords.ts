import type { CardProse } from '../../types';

export const prose: Record<string, CardProse> = {
  'swords-01': {
    summary: {
      he: 'רגע של בהירות חדה: רעיון, אמת או החלטה שחותכים את הערפל.',
      en: "A moment of sharp clarity: an idea, a truth or a decision that cuts through the fog.",
    },
    keywords: {
      upright: {
        he: ['בהירות', 'אמת', 'רעיון חדש', 'החלטה', 'פריצת דרך'],
        en: ['clarity', 'truth', 'new idea', 'decision', 'breakthrough'],
      },
      reversed: {
        he: ['בלבול', 'מחשבה מעורפלת', 'מילים פוגעות', 'החלטה נמהרת'],
        en: ['confusion', 'clouded thinking', 'hurtful words', 'hasty decision'],
      },
    },
    description: {
      he: 'יד יוצאת מתוך ענן ואוחזת חרב זקופה. חוד החרב עובר בתוך כתר זהב, וממנו תלויים ענף זית וענף דקל. מתחת נפרש נוף של הרים חשופים תחת שמיים אפורים. זהו שורש יסוד האוויר: המחשבה ברגע שבו היא מתחדדת, הרגע שבו משהו נעשה ברור ואפשר לקרוא לו בשם. החרב חדה משני צדיה, ולכן הבהירות הזאת דורשת גם אחריות.',
      en: "A hand comes out of a cloud holding a sword upright. Its point passes through a golden crown hung with an olive branch and a palm branch, above bare mountains and a grey sky. This is the root of air: thought at the moment it sharpens, when something becomes clear and can be named. The blade has two edges, so clarity comes with responsibility.",
    },
    upright: {
      he: 'אס החרבות מופיע כשהראש מתבהר. רעיון חדש, תובנה או אמת שהתחמקה זמן רב מקבלים פתאום ניסוח מדויק. זה זמן טוב לשאול שאלות ישירות, לנסח עמדה, לכתוב, ולהפריד בין עיקר לטפל. אפשר להתחיל עכשיו משהו שמבוסס על חשיבה צלולה. הכוח כאן עדיין גולמי: נקודת פתיחה חדה, שעוד לא הפכה לתוכנית.',
      en: "The Ace of Swords shows up when the mind clears. A new idea, an insight or a truth that kept slipping away suddenly finds exact words. It is a good time to ask direct questions, state a position, write, and separate what matters from what does not. The force is still raw: a sharp starting point, not yet a plan.",
    },
    reversed: {
      he: 'כשהאס הפוך, הבהירות מתעכבת או מתעקמת. המחשבות רצות לכמה כיוונים, קשה להחליט, ולפעמים האמת ידועה אבל אין רצון להביט בה. ייתכן גם שימוש חד מדי במילים, כזה שחותך בלי להבהיר דבר. הקלף מציע להאט לפני שמכריעים, לבדוק עובדות, ולשאול אם הרעיון באמת בשל או רק רועש.',
      en: "Reversed, clarity is delayed or bent. Thoughts run in several directions, deciding is hard, and sometimes the truth is known but unwelcome. Words may be used too sharply, cutting without clarifying. The card suggests slowing down before deciding, checking the facts, and asking whether the idea is ripe or only loud.",
    },
    love: {
      upright: {
        he: 'שיחה כנה שמנקה את האוויר: לומר בפשטות מה רוצים, ולהקשיב לתשובה. קשר חדש עשוי להתחיל דווקא מחיבור שכלי, משיחה טובה אחת.',
        en: "An honest talk that clears the air: saying plainly what is wanted and hearing the answer. A new bond may begin as a meeting of minds.",
      },
      reversed: {
        he: 'דברים חשובים נשארים לא אמורים, או נאמרים בצורה שפוצעת. כדאי לבדוק אם הוויכוח הוא על העובדות, או על הצורך להיות בצד הצודק.',
        en: "Important things stay unsaid, or come out in a way that wounds. Worth checking whether the argument is about facts or about being right.",
      },
    },
    career: {
      upright: {
        he: 'רעיון חד, פתרון לבעיה שנתקעה או החלטה מקצועית ברורה. זמן טוב לכתיבה, לתכנון, למשא ומתן ולהצגת עמדה מנומקת, בניסוח פשוט ככל האפשר.',
        en: "A sharp idea, a fix for a stuck problem or a clear professional decision. Good for writing, planning, negotiating and presenting a reasoned case in simple terms.",
      },
      reversed: {
        he: 'תוכנית שעדיין לא מגובשת, הוראות לא ברורות או תקשורת שמייצרת אי הבנות. לפני שממשיכים, כדאי לחזור להגדרת המטרה ולוודא שכולם מבינים אותה באותו אופן.',
        en: "A plan not yet formed, unclear instructions or messages that breed misunderstanding. Before going on, return to the goal and check that everyone reads it the same way.",
      },
    },
    growth: {
      he: 'האס מזמין לכנות פנימית: לקרוא לדברים בשמם, גם בינך לבין עצמך. בהירות אינה חייבת להיות קשה. אפשר לראות אמת כפי שהיא, ועדיין להחזיק אותה ביד עדינה.',
      en: "The Ace invites inner honesty: calling things by their names, even in private. Clarity need not be harsh. A truth can be seen clearly and still held gently.",
    },
    symbols: [
      {
        name: { he: 'החרב הזקופה', en: 'The upright sword' },
        meaning: {
          he: 'השכל במיטבו: מחשבה ישרה וחדה משני צדיה, שיכולה גם להגן וגם לפצוע.',
          en: "The mind at its best: straight, two-edged thought, able to protect or to wound.",
        },
      },
      {
        name: { he: 'הכתר', en: 'The crown' },
        meaning: {
          he: 'הישג של התודעה: רעיון שמגיע לשיאו ומקבל תוקף, ניצחון של ההבנה על הבלבול.',
          en: "An achievement of the mind: an idea reaching its peak, understanding winning out over confusion.",
        },
      },
      {
        name: { he: 'ענף הזית וענף הדקל', en: 'The olive and palm branches' },
        meaning: {
          he: 'הזית מסמל שלום והדקל ניצחון. שניהם מזכירים שלחדות יש שתי תוצאות אפשריות.',
          en: "The olive stands for peace and the palm for victory: two possible fruits of sharpness.",
        },
      },
      {
        name: { he: 'היד בענן', en: 'The hand in the cloud' },
        meaning: {
          he: 'מתנה שמגיעה מבחוץ: הברקה שלא תוכננה, שמופיעה פתאום ומחכה שיאחזו בה.',
          en: "A gift from outside: an unplanned flash of insight that appears and waits to be grasped.",
        },
      },
    ],
    advice: {
      he: 'לומר את הדבר הנכון בפשטות, ולתת לבהירות להוביל את הצעד הבא.',
      en: "Say the true thing plainly, and let clarity lead the next step.",
    },
    question: {
      he: 'איזו אמת כבר ברורה לך, ועדיין מחכה שתיאמר בקול?',
      en: "Which truth is already clear to you and still waiting to be said aloud?",
    },
    yesNo: 'yes',
    deeper: {
      he: 'כל האסים הם זרע, אבל זרע האוויר הוא היחיד שמפריד. המתנה שלו היא היכולת להבדיל בין דבר לדבר, והצל שלו הוא ניתוח שהתקרר. האמת שהוא מציע זמינה, ולא תמיד נעימה. לצד קלפי גביעים הוא נותן לרגש מילים, לצד מטות הוא נותן ללהט כיוון, ולצד מטבעות הוא הופך רעיון לתוכנית.',
      en: "Every ace is a seed, but the seed of air is the one that divides. Its gift is telling one thing from another; its shadow is analysis gone cold. The truth it offers is available, not always pleasant. Beside cups it gives feeling words, beside wands it gives heat a direction, beside pentacles it turns an idea into a plan.",
    },
    combos: [
      {
        with: 'major-11',
        meaning: {
          he: 'יחד עם הצדק, הצמד מדבר על החלטה שמתקבלת על בסיס עובדות ושיקול הוגן. זמן לדיוק ולא להתלהמות.',
          en: "With Justice, the pair points to a decision made on facts and fair weighing. A time for precision, not heat.",
        },
      },
      {
        with: 'major-01',
        meaning: {
          he: 'עם הקוסם, רעיון פוגש יכולת ביצוע. המילים הנכונות יכולות להניע דברים, וכדאי לבחור אותן בכוונה.',
          en: "With the Magician, an idea meets the skill to carry it out. The right words move things, so choose them deliberately.",
        },
      },
      {
        with: 'cups-01',
        meaning: {
          he: 'עם אס הגביעים, ראש ולב נפתחים יחד. התחלה שבה אפשר גם להרגיש וגם לומר את הדברים בבהירות.',
          en: "With the Ace of Cups, head and heart open together: a beginning where things can be both felt and said clearly.",
        },
      },
    ],
  },

  'swords-02': {
    summary: {
      he: 'שתי אפשרויות שקולות והכרעה שנדחית, שקט שנשמר במחיר של עצימת עיניים.',
      en: "Two evenly weighted options and a decision put off, a calm kept by not looking.",
    },
    keywords: {
      upright: {
        he: ['התלבטות', 'מבוי סתום', 'איזון זמני', 'הימנעות', 'שביתת נשק'],
        en: ['indecision', 'stalemate', 'temporary balance', 'avoidance', 'truce'],
      },
      reversed: {
        he: ['הכרעה', 'הצפה', 'הסרת כיסוי העיניים', 'מידע שנחשף'],
        en: ['decision', 'overload', 'removing the blindfold', 'information revealed'],
      },
    },
    description: {
      he: 'אישה בבגד לבן יושבת על ספסל אבן, עיניה מכוסות ושתי ידיה שלובות על החזה. בכל יד חרב, והשתיים מאוזנות בדיוק. מאחוריה ים עם סלעים שמבצבצים מהמים, ומעליה ירח צעיר. הקלף מתאר רגע של קיפאון מכוון: שתי אפשרויות או שני רצונות ששקולים זה לזה, והחלטה שנדחית כדי לשמור על שקט.',
      en: "A woman in white sits on a stone bench, blindfolded, arms crossed over her chest. Each hand holds a sword and the two are perfectly balanced. Behind her lies a sea dotted with rocks, under a crescent moon. The card shows a deliberate standstill: two options or two wishes of equal weight, and a decision postponed to keep the peace.",
    },
    upright: {
      he: 'הקלף שתי חרבות מופיע כשקשה לבחור, או כשנוח יותר לא לבחור. יש מידע שלא רוצים לראות ורגש שלא רוצים להרגיש, ולכן הידיים נשארות שלובות. האיזון הזה אמיתי, אבל הוא דורש מאמץ ואי אפשר להחזיק בו לאורך זמן. הקלף מזמין לבדוק מה נמצא על כפות המאזניים, ומה חסר כדי להכריע.',
      en: "The Two of Swords appears when choosing is hard, or when not choosing feels easier. There is information one would prefer not to see and a feeling one would prefer not to feel, so the arms stay crossed. The balance is real but takes effort and cannot be held for long. What is being weighed, and what is missing?",
    },
    reversed: {
      he: 'בהיפוך, הקיפאון מתחיל להיסדק. לפעמים זו הקלה: הכיסוי יורד, מידע חדש מגיע וההחלטה נעשית אפשרית. לפעמים זו הצפה: יותר מדי שיקולים בבת אחת, או הכרעה שנכפית מבחוץ כי חיכו יותר מדי. הקלף מציע לבחור צעד קטן אחד, גם בלי ודאות מלאה.',
      en: "Reversed, the standstill starts to crack. Sometimes that is relief: the blindfold comes off, new information arrives and a decision becomes possible. Sometimes it is overload: too many considerations at once, or a choice forced from outside after waiting too long. The card suggests picking one small step, even without full certainty.",
    },
    love: {
      upright: {
        he: 'ריחוק מנומס במקום שיחה אמיתית. שני הצדדים שומרים על שקט ונמנעים מהנושא הרגיש. כדאי לשאול ממה השתיקה הזאת מגינה, ומה היא מונעת.',
        en: "Polite distance in place of a real conversation. Both sides keep the peace by avoiding the tender subject. Ask what the silence protects, and what it prevents.",
      },
      reversed: {
        he: 'מה שהודחק עולה לפני השטח. שיחה שנדחתה מתקיימת סוף סוף, או שהלחץ להחליט גובר. עדיף לדבר עכשיו, ברוגע, מאשר לחכות שהדברים יתפרצו.',
        en: "What was pushed down surfaces. A postponed talk finally happens, or the pressure to decide grows. Better to speak now, calmly, than wait for an outburst.",
      },
    },
    career: {
      upright: {
        he: 'שתי הצעות, שני כיוונים או מחלוקת בצוות שאף אחד לא מכריע בה. לפני שבוחרים, כדאי לאסוף את הנתון שחסר ולקבוע מועד ברור להחלטה.',
        en: "Two offers, two directions or a team dispute nobody settles. Before choosing, gather the missing piece of data and set a clear date for the decision.",
      },
      reversed: {
        he: 'ההחלטה כבר לא יכולה לחכות, או שמתגלה פרט חדש שמשנה את התמונה כולה. כדאי להיזהר מהכרעה חפוזה שכל מטרתה להיפטר מהמתח.',
        en: "The decision can no longer wait, or a detail turns up that changes the picture. Beware of a rushed call made only to end the tension.",
      },
    },
    growth: {
      he: 'הקלף שואל מה קורה כשמרפים מעט מהאחיזה. לפעמים חוסר ההחלטה הוא דרך לא להרגיש. אפשר להניח חרב אחת לרגע, לנשום, ולהקשיב למה שעולה מבפנים.',
      en: "The card asks what happens when the tight grip loosens. Indecision is sometimes a way not to feel. One sword can be set down briefly, to breathe and listen inward.",
    },
    symbols: [
      {
        name: { he: 'כיסוי העיניים', en: 'The blindfold' },
        meaning: {
          he: 'בחירה לא לראות, או ניסיון להכריע מבפנים בלי להיות מוסחים ממה שבחוץ.',
          en: "A choice not to see, or an attempt to decide from within, undistracted by appearances.",
        },
      },
      {
        name: { he: 'החרבות המוצלבות', en: 'The crossed swords' },
        meaning: {
          he: 'שתי עמדות שקולות שחוסמות זו את זו, וגם מגן שסוגר על הלב.',
          en: "Two equal positions blocking each other, and also a guard closed over the heart.",
        },
      },
      {
        name: { he: 'הים והסלעים', en: 'The sea and rocks' },
        meaning: {
          he: 'עולם הרגש שמאחורי הגב: נוכח, רוגש מעט, ומלא מכשולים שלא מביטים בהם.',
          en: "The world of feeling behind her back: present, slightly restless, with obstacles nobody is looking at.",
        },
      },
      {
        name: { he: 'הירח הצעיר', en: 'The crescent moon' },
        meaning: {
          he: 'אינטואיציה בתחילת דרכה, אור חלקי שמספיק כדי לחוש אבל לא כדי לראות הכול.',
          en: "Intuition in its early phase: partial light, enough to sense by but not to see everything.",
        },
      },
    ],
    advice: {
      he: 'לברר מה חסר כדי להחליט, ואז להסיר את הכיסוי ולהביט.',
      en: "Find out what is missing to decide, then lift the blindfold and look.",
    },
    question: {
      he: 'ממה השקט הנוכחי מגן עליי, ומה הוא מונע ממני לראות?',
      en: "What is this calm protecting me from, and what is it keeping me from seeing?",
    },
    yesNo: 'maybe',
    deeper: {
      he: 'המספר שתיים ביסוד האוויר יוצר מחשבה שמאזנת את עצמה עד שיתוק. הירח במאזניים מוסיף רצון בשלום, גם כשהמחיר הוא הדחקה. האישה אינה כבולה: היא בחרה בתנוחה הזאת, ולכן יש בקלף גם משמעת. לצד קלפים של תנועה הוא מסמן השהיה קצרה. לצד קלפים סטטיים הוא מסמן הימנעות שהתקבעה.',
      en: "Two in air makes thought that balances itself into paralysis. The Moon in Libra adds a wish for peace, even at the price of suppression. The woman is not tied: she chose this pose, so the card also holds discipline. Near cards of movement it marks a short pause; near static cards, an avoidance that has set.",
    },
    combos: [
      {
        with: 'major-02',
        meaning: {
          he: 'עם הכוהנת הגדולה, התשובה כבר נמצאת בפנים. פחות ניתוח ויותר הקשבה שקטה עשויים לפתוח את הקיפאון.',
          en: "With the High Priestess, the answer is already inside. Less analysis and more quiet listening may release the deadlock.",
        },
      },
      {
        with: 'major-06',
        meaning: {
          he: 'עם האוהבים, בחירה שנוגעת לערכים יותר מאשר לנוחות. הדחייה עצמה הופכת לבחירה, וכדאי להכיר בכך.',
          en: "With the Lovers, a choice about values more than convenience. Postponing becomes a choice in itself, and it helps to admit that.",
        },
      },
      {
        with: 'cups-07',
        meaning: {
          he: 'עם שבעה גביעים, ריבוי אפשרויות שמטשטש את הראייה. כדאי לצמצם לשתיים ממשיות לפני שמנסים להכריע.',
          en: "With the Seven of Cups, too many options blur the view. Narrow them to two real ones before trying to decide.",
        },
      },
    ],
  },

  'swords-03': {
    summary: {
      he: 'כאב לב שנאמר בגלוי: אמת שפוגעת, פרידה או אכזבה שמבקשות להיות מורגשות.',
      en: "Heartache out in the open: a painful truth, a parting or a disappointment asking to be felt.",
    },
    keywords: {
      upright: {
        he: ['כאב לב', 'אכזבה', 'פרידה', 'אמת כואבת', 'צער'],
        en: ['heartache', 'disappointment', 'separation', 'painful truth', 'grief'],
      },
      reversed: {
        he: ['החלמה', 'שחרור כאב', 'סליחה', 'צער מודחק'],
        en: ['healing', 'releasing pain', 'forgiveness', 'suppressed sorrow'],
      },
    },
    description: {
      he: 'לב אדום גדול תלוי באוויר, ושלוש חרבות חוצות אותו. מאחוריו ענני סערה אפורים, וגשם יורד בקווים ישרים. אין בקלף דמות אנושית, רק הדימוי עצמו. זהו קלף של צער שיש לו סיבה ברורה: מילים שפגעו, אמון שנשבר, פרידה או הבנה שקשה לקבל. הגשם מרמז שהכאב הזה דומה למזג אוויר: הוא עובר.',
      en: "A large red heart hangs in the air, pierced by three swords. Behind it are grey storm clouds and rain falling in straight lines. There is no human figure, only the image. This is sorrow with a clear cause: words that hurt, broken trust, a parting or a hard realization. The rain hints that this pain is like weather: it passes.",
    },
    upright: {
      he: 'הקלף שלוש חרבות מופיע כשמשהו כואב, ואין טעם להעמיד פנים שלא: אכזבה, דחייה, מילים קשות או אמת שהתבררה. הקלף אינו מנבא אסון. הוא מתאר רגש שכבר נמצא, או חשש שמבקש תשומת לב. החרבות שייכות לאוויר, ולכן הכאב כאן קשור להבנה: משהו נעשה ברור, וזה צורב. ההזמנה היא קודם להרגיש, ורק אחר כך לנתח.',
      en: "The Three of Swords appears when something hurts and pretending is pointless: disappointment, rejection, harsh words or a truth come to light. It does not forecast disaster. It describes a feeling already present, or a fear asking for attention. Swords belong to air, so the pain is tied to understanding: something became clear, and it stings. Feel first, analyze later.",
    },
    reversed: {
      he: 'בהיפוך, הכאב מתחיל להשתחרר או נדחק פנימה. מצד אחד החלמה: החרבות יוצאות, ואפשר לסלוח או להניח. מצד שני, צער ישן שלא קיבל מקום וממשיך לפעול בשקט, או נטייה לחזור שוב ושוב לאותו סיפור. הקלף שואל אם הפצע מקבל אוויר או נשאר סגור.',
      en: "Reversed, the pain begins to release or gets pushed inward. On one side, healing: the swords come out, and forgiving or letting go becomes possible. On the other, an old sorrow that never got room and keeps working quietly, or a habit of retelling the same story. Is the wound getting air, or staying closed?",
    },
    love: {
      upright: {
        he: 'פגיעה בזוגיות: מילים שנאמרו, ריחוק, לפעמים צד שלישי או פרידה. לפני שמנסים לתקן, כדאי להכיר בכאב ולדבר עליו ביושר.',
        en: "Hurt in a relationship: words that were said, distance, sometimes a third party or a parting. Before repairing, admit the pain and speak of it honestly.",
      },
      reversed: {
        he: 'לב שמתחיל להתאחות אחרי תקופה קשה, עם מקום לסליחה או לסגירת מעגל. כדאי לשים לב אם כאב ישן עדיין מנהל את הקשר הנוכחי.',
        en: "A heart beginning to mend after a hard stretch, with room for forgiveness or closure. Notice whether an old hurt is still running the present relationship.",
      },
    },
    career: {
      upright: {
        he: 'ביקורת חריפה, דחייה של הצעה או אכזבה מקצועית. זה כואב, וזה גם מידע. אחרי שהעוקץ נרגע, כדאי לבדוק מה אפשר ללמוד מזה.',
        en: "Sharp criticism, a rejected proposal or a professional letdown. It hurts, and it is also information. Once the sting eases, see what can be learned.",
      },
      reversed: {
        he: 'התאוששות מכישלון או מסכסוך בעבודה. אפשר לחזור לדבר עם מי שפגע או נפגע, ולהפסיק לשחזר בראש שוב ושוב את מה שהיה.',
        en: "Recovering from a setback or a conflict at work. It may be possible to talk again with whoever hurt or was hurt, and to stop replaying what happened.",
      },
    },
    growth: {
      he: 'צער הוא חלק מהיכולת לאהוב ולקוות. הקלף מזמין לתת לכאב שם ומקום, בלי להאיץ בו ובלי להיאחז בו יותר מהנדרש.',
      en: "Sorrow is part of the capacity to love and to hope. The card invites giving pain a name and a place, without hurrying it or clinging to it.",
    },
    symbols: [
      {
        name: { he: 'הלב', en: 'The heart' },
        meaning: {
          he: 'מרכז הרגש, חשוף לגמרי. מה שנפגע כאן הוא מה שהיה אכפת ממנו.',
          en: "The center of feeling, fully exposed. What is hurt here is what was cared about.",
        },
      },
      {
        name: { he: 'שלוש החרבות', en: 'The three swords' },
        meaning: {
          he: 'מחשבות, מילים או עובדות שחדרו פנימה. המספר שלוש מרמז שהכאב נוגע ליותר מאדם אחד.',
          en: "Thoughts, words or facts that got in. Three hints the pain involves more than one person.",
        },
      },
      {
        name: { he: 'הגשם והעננים', en: 'The rain and clouds' },
        meaning: {
          he: 'בכי ושחרור. סערה שמנקה את האוויר, ומטבעה אינה נמשכת לנצח.',
          en: "Tears and release. A storm that clears the air and, by its nature, does not last.",
        },
      },
    ],
    advice: {
      he: 'לתת לכאב מקום, לקרוא לו בשם, ולא להישאר איתו לבד.',
      en: "Give the pain room, name it, and do not stay alone with it.",
    },
    question: {
      he: 'איזה כאב מבקש שאכיר בו לפני שאנסה לפתור אותו?',
      en: "Which hurt is asking to be acknowledged before I try to fix it?",
    },
    yesNo: 'no',
    deeper: {
      he: 'שלוש הוא מספר של יצירה, וביסוד האוויר נוצרת הבנה מתוך שבר. שבתאי במאזניים נותן לקלף משקל: כאן לומדים על גבולות, על מחויבות ועל המחיר של יושר. הצל הוא היקשרות לסיפור הפגיעה. החרבות נכנסות ישר, ולכן אפשר גם להוציא אותן. הקלפים הסמוכים מראים מאיפה הכאב בא ולאן הוא מוביל.',
      en: "Three is a number of creation, and in air it creates understanding born of a break. Saturn in Libra gives the card weight: lessons about limits, commitment and the cost of honesty. The shadow is attachment to the story of the wound. The swords go in straight, so they can come out. Neighboring cards show its source and direction.",
    },
    combos: [
      {
        with: 'major-17',
        meaning: {
          he: 'עם הכוכב, כאב שאחריו באה התאוששות שקטה. הפצע אמיתי, וגם התקווה. אפשר לתת לזמן לעשות את שלו.',
          en: "With the Star, hurt followed by quiet recovery. The wound is real and so is the hope; time can do its work.",
        },
      },
      {
        with: 'cups-02',
        meaning: {
          he: 'עם שני גביעים, קשר קרוב שעובר משבר. הכאב מעיד על עומק החיבור, ושיחה כנה עשויה לקרב מחדש.',
          en: "With the Two of Cups, a close bond in crisis. The pain reflects its depth, and honest talk may restore closeness.",
        },
      },
      {
        with: 'swords-06',
        meaning: {
          he: 'עם שש חרבות, התרחקות הדרגתית ממה שכאב. הצער עדיין בסירה, אבל הכיוון הוא מים שקטים יותר.',
          en: "With the Six of Swords, a gradual move away from what hurt. Sorrow is still aboard, but the course is calmer water.",
        },
      },
    ],
  },

  'swords-04': {
    summary: {
      he: 'הפוגה אחרי מאמץ: מנוחה, שקט והתאוששות לפני שחוזרים לפעול.',
      en: "A pause after strain: rest, quiet and recovery before returning to action.",
    },
    keywords: {
      upright: {
        he: ['מנוחה', 'התאוששות', 'שקט', 'הפוגה', 'התבוננות'],
        en: ['rest', 'recovery', 'stillness', 'respite', 'contemplation'],
      },
      reversed: {
        he: ['חוסר מנוחה', 'שחיקה', 'חזרה לפעילות', 'קיפאון'],
        en: ['restlessness', 'burnout', 'return to activity', 'stagnation'],
      },
    },
    description: {
      he: 'דמות אביר מגולפת באבן שוכבת על מצבה בתוך כנסייה, ידיה צמודות בתפילה. שלוש חרבות תלויות על הקיר מעליה, וחרב רביעית חקוקה לאורך בסיס המצבה. בחלון זכוכית צבעוני נראית דמות כורעת מול דמות אחרת. למרות המראה החמור, זהו קלף של מנוחה ולא של סוף: המחשבה מניחה את הנשק ומתאוששת.',
      en: "A stone effigy of a knight lies on a tomb inside a church, hands joined in prayer. Three swords hang on the wall above and a fourth is carved along the base. A stained glass window shows one figure kneeling before another. Despite the stern setting, this is a card of rest and not of ending: thought lays down its weapons and recovers.",
    },
    upright: {
      he: 'הקלף ארבע חרבות מגיע אחרי תקופה של מתח, ויכוח או עומס מחשבתי, ומציע הפסקה מכוונת ומודעת. זו נסיגה זמנית שמאפשרת לכוחות לחזור, ואין בה ויתור. זה זמן טוב לשינה, לשקט ולהתרחקות מרעש ומהחלטות גדולות. מה שנראה דחוף יכול לחכות מעט. הבהירות נוטה לחזור מעצמה כשמפסיקים לרדוף אחריה.',
      en: "The Four of Swords comes after a stretch of tension, argument or mental overload and proposes a deliberate break. This is a temporary retreat that lets strength return, with no giving up in it. A good time for sleep, quiet, and distance from noise and big decisions. What seems urgent can wait. Clarity tends to return once the chase stops.",
    },
    reversed: {
      he: 'בהיפוך יש לקלף שתי קריאות אפשריות. האחת: המנוחה הסתיימה והגיע הזמן לקום ולחזור, לאט ובהדרגה. השנייה: מנוחה שלא מתאפשרת, ראש שלא נכבה, עייפות שמצטברת כי ממשיכים לדחוף. לפעמים ההפוגה התארכה והפכה לקיפאון. הקלף מציע לבדוק בכנות איזה מהמצבים האלה נכון עכשיו.',
      en: "Reversed, there are two readings. One: the rest is over and it is time to get up, slowly and in stages. The other: rest that cannot happen, a mind that will not switch off, fatigue building because the pushing continues. Sometimes the pause has become stagnation. The card suggests checking honestly which is true now.",
    },
    love: {
      upright: {
        he: 'פסק זמן בקשר, או צורך במרחב שקט אחרי תקופה סוערת. מרחק קצר ומוסכם יכול לעזור לשני הצדדים לחזור לשיחה ממקום רגוע יותר.',
        en: "A time-out in the relationship, or a need for quiet space after a stormy period. A short, agreed distance can help both return to the conversation calmer.",
      },
      reversed: {
        he: 'חזרה הדרגתית לקרבה אחרי ריחוק, או הימנעות שנמשכת יותר מדי. כדאי לשאול אם השקט בין השניים מרפא, או רק דוחה את מה שצריך להיאמר.',
        en: "A gradual return to closeness after distance, or avoidance gone on too long. Ask whether the quiet is healing or only delaying what must be said.",
      },
    },
    career: {
      upright: {
        he: 'זמן לחופשה, להאטה או להפסקה בין פרויקטים. תכנון שקט עדיף עכשיו על פעולה. החלטות שמתקבלות אחרי מנוחה נוטות להיות מדויקות יותר.',
        en: "Time for leave, a slower pace or a gap between projects. Quiet planning beats action for now. Decisions made after rest tend to be more accurate.",
      },
      reversed: {
        he: 'סימני שחיקה שכדאי לקחת ברצינות, או חזרה לעבודה אחרי היעדרות. מומלץ לחזור בהדרגה, ולא לנסות להשלים את כל הפערים בבת אחת.',
        en: "Signs of burnout worth taking seriously, or a return to work after time away. Come back in stages; do not try to catch up on everything at once.",
      },
    },
    growth: {
      he: 'שקט הוא מיומנות. הקלף מזמין לפנות זמן שבו לא פותרים דבר: מדיטציה, הליכה, שינה טובה. המחשבות נוטות להסתדר מעצמן כשמפסיקים לסדר אותן.',
      en: "Stillness is a skill. The card invites setting aside time in which nothing gets solved: meditation, a walk, good sleep. Thoughts often settle once nobody is arranging them.",
    },
    symbols: [
      {
        name: { he: 'דמות האביר השוכב', en: 'The reclining knight' },
        meaning: {
          he: 'לוחם במנוחה. הכוח לא נעלם, הוא נאסף מחדש לקראת מה שיבוא.',
          en: "A fighter at rest. Strength has not gone; it is gathering for what comes next.",
        },
      },
      {
        name: { he: 'שלוש החרבות על הקיר', en: 'The three swords on the wall' },
        meaning: {
          he: 'דאגות ומאבקים שהונחו בצד לזמן מה. הם עדיין שם, אבל לא ביד.',
          en: "Worries and battles set aside for a while. They are still there, but not in hand.",
        },
      },
      {
        name: { he: 'החרב שמתחת', en: 'The sword beneath' },
        meaning: {
          he: 'העניין האחד שנשאר קרוב גם בזמן המנוחה, וייאסף ראשון כשהיא תסתיים.',
          en: "The one matter kept close even in rest, the first to be picked up afterward.",
        },
      },
      {
        name: { he: 'חלון הזכוכית הצבעוני', en: 'The stained glass window' },
        meaning: {
          he: 'אור שנכנס פנימה גם בזמן העצירה: נחמה, אמונה או נקודת מבט רחבה יותר.',
          en: "Light still coming in during the pause: comfort, faith or a wider point of view.",
        },
      },
    ],
    advice: {
      he: 'לעצור לפני שהגוף או הראש יעצרו בעצמם, ולנוח בלי אשמה.',
      en: "Stop before body or mind stop on their own, and rest without guilt.",
    },
    question: {
      he: 'איפה בחיי חסרה עכשיו הפוגה אמיתית, ומה מונע ממני לקחת אותה?',
      en: "Where do I most need a real pause, and what keeps me from taking it?",
    },
    yesNo: 'maybe',
    deeper: {
      he: 'ארבע מייצב, וביסוד האוויר היציבות הזאת היא שביתת נשק של המחשבה. צדק במאזניים מעניק לקלף נדיבות: המנוחה כאן היא חסד. הצל הוא התנתקות, שינה שמשמשת כבריחה. כדאי להביט בקלף הבא: קלף פעיל אומר שהכוחות חזרו, וקלף כבד אומר שההתאוששות עוד לא הושלמה. בפריסה על החלטה הוא אומר: עוד לא.',
      en: "Four stabilizes, and in air that stability is a ceasefire of the mind. Jupiter in Libra makes the card generous: rest here is a kindness. The shadow is disconnection, sleep used as escape. Watch the next card: an active one says strength has returned, a heavy one says recovery is unfinished. In a decision spread, it says: not yet.",
    },
    combos: [
      {
        with: 'major-09',
        meaning: {
          he: 'עם הנזיר, התבודדות מבחירה. תקופה של שקט והתכנסות, שממנה נוטים לחזור עם הבנה ברורה יותר של הדרך.',
          en: "With the Hermit, chosen solitude: a spell of quiet and withdrawal that tends to bring back a clearer sense of direction.",
        },
      },
      {
        with: 'wands-10',
        meaning: {
          he: 'עם עשרה מטות, עומס שהגיע לקצה. המסר ברור: להניח חלק מהמשא ולנוח לפני שממשיכים.',
          en: "With the Ten of Wands, a load at its limit. The message is plain: put some of it down and rest first.",
        },
      },
      {
        with: 'major-20',
        meaning: {
          he: 'עם יום הדין, התעוררות אחרי הפוגה. מה שנח מספיק זמן מוכן לקום ולחזור לחיים בצורה חדשה.',
          en: "With Judgement, waking after a pause. What has rested long enough is ready to rise and return in a new form.",
        },
      },
    ],
  },

  'swords-05': {
    summary: {
      he: 'ניצחון שעולה ביוקר: ויכוח שבו מישהו מנצח, וכולם מפסידים משהו.',
      en: "A costly win: a dispute where someone comes out on top and everyone loses something.",
    },
    keywords: {
      upright: {
        he: ['סכסוך', 'ניצחון ריק', 'אגו', 'מתח', 'תחרות לא הוגנת'],
        en: ['conflict', 'hollow victory', 'ego', 'tension', 'unfair contest'],
      },
      reversed: {
        he: ['פיוס', 'חרטה', 'הנחת הנשק', 'טינה ישנה'],
        en: ['reconciliation', 'regret', 'laying down arms', 'old resentment'],
      },
    },
    description: {
      he: 'גבר עם חיוך קטן אוחז שלוש חרבות ומביט לאחור אל שתי דמויות שמתרחקות. אחת מהן מליטה את פניה בידיה. שתי חרבות נוספות מוטלות על הקרקע. מאחור מים, ובשמיים עננים קרועים ומשוננים. הקרב נגמר, אבל האווירה רחוקה משמחה. הקלף עוסק בסכסוכים שבהם הרצון לנצח גובר על הרצון להבין, ובמחיר שמשלמים על כך.',
      en: "A man with a slight smirk holds three swords and looks back at two figures walking away, one with face in hands. Two more swords lie on the ground. Behind them is water under torn, jagged clouds. The fight is over but the mood is far from glad. The card is about disputes where winning outweighs understanding, and the cost of that.",
    },
    upright: {
      he: 'הקלף חמש חרבות מתאר עימות שבו מישהו השיג את שלו במחיר גבוה: יחסים שנפגעו, אמון שנסדק, טעם מר. לפעמים הקלף מדבר על הצד שניצח, ולפעמים על הצד שהולך משם. בשני המקרים כדאי לשאול על מה באמת נלחמים, והאם זה שווה את המחיר. יש קרבות שהדרך הנבונה לסיים אותם היא לא להמשיך.',
      en: "The Five of Swords describes a clash in which someone got their way at a high price: damaged relations, cracked trust, a bitter taste. Sometimes the card speaks of the winner, sometimes of the one walking off. Either way, ask what the fight is really about and whether it is worth it. Some battles are best ended by not continuing.",
    },
    reversed: {
      he: 'בהיפוך, המתח מתחיל לרדת. יש רצון לסיים את הסכסוך, להתנצל או לפחות להפסיק להילחם. מנגד, ייתכן שהטינה נשארת גם כשהוויכוח נגמר, או שמישהו ממשיך להתחשבן. הקלף מזמין לשאול מה צריך לקרות כדי שאפשר יהיה באמת להניח לזה: התנצלות, הכרה או פשוט מרחק.',
      en: "Reversed, the tension starts to drop. There is a wish to end the dispute, apologize or at least stop fighting. On the other hand, resentment may linger after the argument ends, or someone keeps settling scores. The card invites asking what it would take to truly let it go: an apology, acknowledgment or simply distance.",
    },
    love: {
      upright: {
        he: 'ריבים שבהם כל צד מנסה לנצח. מילים שנאמרות כדי לפגוע, ושתיקה פגועה אחריהן. בזוגיות, ניצחון של צד אחד הוא הפסד משותף.',
        en: "Quarrels in which each side tries to win. Words said to wound, and hurt silence after. In a couple, one side's victory is a shared loss.",
      },
      reversed: {
        he: 'רצון להתפייס אחרי ריב קשה. אפשר לקחת אחריות על החלק האישי בלי לחכות שהצד השני יתחיל. טינה שלא מדברים עליה נוטה לחזור.',
        en: "A wish to make up after a hard fight. Responsibility for one's own part can be taken without waiting for the other. Unspoken resentment tends to return.",
      },
    },
    career: {
      upright: {
        he: 'תחרות אגרסיבית, פוליטיקה משרדית או ויכוח שנגמר במנצח ובמפסידים. גם כשמשיגים את המטרה, כדאי לחשוב על היחסים ועל המוניטין שיישארו אחריה.',
        en: "Aggressive competition, office politics or an argument that ends with a winner and losers. Even when the goal is reached, consider the relationships and reputation left behind.",
      },
      reversed: {
        he: 'סיום של סכסוך מקצועי, או הבנה שהמאבק לא שווה את המחיר. זמן טוב לגישור, לפשרה, ולפעמים לעזיבה של סביבה שבה כולם נלחמים בכולם.',
        en: "A work conflict ending, or a realization that the fight is not worth the price. Good for mediation, compromise, and sometimes leaving a place where everyone fights everyone.",
      },
    },
    growth: {
      he: 'הקלף מזמין להתבונן בצורך להיות בצד הצודק. מה מרגישים כשמוותרים על המילה האחרונה? לפעמים הצעד החזק יותר הוא ענווה, או פשוט ללכת.',
      en: "The card invites a look at the need to be right. What does giving up the last word feel like? Sometimes the stronger move is humility, or walking away.",
    },
    symbols: [
      {
        name: { he: 'החרבות שנאספו', en: 'The gathered swords' },
        meaning: {
          he: 'שלל הניצחון: יותר ממה שיד אחת צריכה, בידי מי שנשאר לעמוד לבד.',
          en: "The spoils of winning: more than one hand needs, held by someone left standing alone.",
        },
      },
      {
        name: { he: 'הדמויות המתרחקות', en: 'The departing figures' },
        meaning: {
          he: 'מי שוויתר או הובס. הם מזכירים שלכל ניצחון יש צד שני, עם רגשות משלו.',
          en: "Those who gave up or were beaten, a reminder that every win has another side.",
        },
      },
      {
        name: { he: 'העננים המשוננים', en: 'The jagged clouds' },
        meaning: {
          he: 'אוויר טעון ומחשבות חדות. הסערה אולי חלפה, אבל השמיים עוד לא נרגעו.',
          en: "Charged air and sharp thoughts. The storm may have passed, but the sky has not settled.",
        },
      },
      {
        name: { he: 'החרבות על הקרקע', en: 'The swords on the ground' },
        meaning: {
          he: 'מה שנזנח בקרב: טיעונים שנשמטו, כבוד שנפגע, או הזדמנות להניח את הנשק.',
          en: "What was dropped in the fight: abandoned arguments, bruised pride, or a chance to disarm.",
        },
      },
    ],
    advice: {
      he: 'לבחור את הקרבות בקפידה, ולשאול מה יישאר אחרי הניצחון.',
      en: "Choose battles with care, and ask what will be left after the win.",
    },
    question: {
      he: 'באיזה ויכוח חשוב לי יותר לנצח מאשר להבין, ומה זה עולה לי?',
      en: "In which argument do I care more about winning than understanding, and at what cost?",
    },
    yesNo: 'no',
    deeper: {
      he: 'חמש מערער מבנים, וביסוד האוויר מתערער האמון במילים. ונוס במזל דלי מעמידה קרבה מול עיקרון, ולכן הקלף עוסק לא פעם במי שמעדיף להיות צודק על פני להיות קרוב. את הדמות המרכזית אפשר לקרוא כמנצח, כבריון, או כמי שנשאר לנקות אחרי כולם. המיקום קובע: כעצה הקלף ממליץ לסגת, וכתוצאה הוא מזהיר ממחיר.',
      en: "Five unsettles structure, and in air it shakes trust in words. Venus in Aquarius sets closeness against principle, so the card often concerns someone who would sooner be right than close. The central figure can be read as victor, bully, or the one left cleaning up. Position matters: as advice it says withdraw, as outcome it warns of a cost.",
    },
    combos: [
      {
        with: 'major-07',
        meaning: {
          he: 'עם המרכבה, נחישות שעלולה לדרוס את מי שבדרך. כדאי לוודא שהיעד מצדיק את האמצעים.',
          en: "With the Chariot, determination that may run over whoever is in the way. Check that the goal justifies the means.",
        },
      },
      {
        with: 'cups-06',
        meaning: {
          he: 'עם שישה גביעים, ריב ישן שמשפיע על ההווה. ייתכן שהגיע הזמן להתנצל או לסלוח למישהו מהעבר.',
          en: "With the Six of Cups, an old quarrel shaping the present. Perhaps it is time to apologize or forgive someone.",
        },
      },
      {
        with: 'major-14',
        meaning: {
          he: 'עם המתינות, אפשרות לגישור. מה שהוקצן יכול להתמתן, אם שני הצדדים מוכנים לוותר על חלק מעמדתם.',
          en: "With Temperance, room for mediation. What went to extremes can soften if both sides give up part of their position.",
        },
      },
    ],
  },

  'swords-06': {
    summary: {
      he: 'מעבר שקט ממקום קשה למקום רגוע יותר, עם מה שעדיין נושאים איתנו.',
      en: "A quiet passage from a hard place to a calmer one, carrying what still comes along.",
    },
    keywords: {
      upright: {
        he: ['מעבר', 'התרחקות', 'החלמה הדרגתית', 'מסע', 'הקלה'],
        en: ['transition', 'moving on', 'gradual healing', 'journey', 'relief'],
      },
      reversed: {
        he: ['קושי לעזוב', 'מטען רגשי', 'עיכוב', 'חזרה לאחור'],
        en: ['trouble leaving', 'emotional baggage', 'delay', 'turning back'],
      },
    },
    description: {
      he: 'סירה שטוחה חוצה מים. משיט עומד מאחור ודוחף במוט, ולפניו יושבים אישה עטופה בגלימה וילד קטן. שש חרבות נעוצות זקופות בקדמת הסירה. המים מימין גליים ומשמאל שקטים, ובאופק נראית יבשה. הקלף מתאר תנועה הרחק ממשהו קשה: הקלה שקטה, ושינוי של מקום או של נקודת מבט.',
      en: "A flat boat crosses the water. A ferryman stands at the back pushing with a pole; before him sit a cloaked woman and a small child. Six swords stand upright in the bow. The water is choppy on the right, smooth on the left, with land ahead. The card shows movement away from something hard: quiet relief, and a change of place or outlook.",
    },
    upright: {
      he: 'הקלף שש חרבות מופיע כשמתרחקים ממשהו שהכביד: סביבה מתוחה, תקופה עצובה, דפוס מחשבה ישן. המעבר אינו דרמטי, והעצב עדיין נוסע בסירה, אבל הכיוון ברור. לפעמים זו נסיעה ממשית או מעבר דירה, ולפעמים שינוי פנימי. מותר לקבל עזרה בדרך, ולא חייבים להרגיש טוב כדי להתחיל לזוז.',
      en: "The Six of Swords appears when leaving something that weighed heavily: a tense setting, a sad period, an old pattern of thought. The crossing is undramatic and the sadness still rides in the boat, but the direction is clear. Sometimes an actual trip or move, sometimes an inner shift. Accepting help is allowed, and feeling good is not required first.",
    },
    reversed: {
      he: 'בהיפוך, המעבר נתקע. יש רצון לעזוב, אבל משהו מושך בחזרה: הרגל, אשמה, עניין שלא נסגר. לפעמים הבעיה נוסעת איתנו, ואז הנוף משתנה והתחושה נשארת. הקלף מציע לשאול מה צריך להישאר על החוף, ואם העיכוב נובע מפחד או פשוט מעיתוי לא מתאים.',
      en: "Reversed, the crossing stalls. There is a wish to leave but something pulls back: habit, guilt, unfinished business. Sometimes the problem travels along, so the scenery changes and the feeling stays. The card suggests asking what should be left on the shore, and whether the delay is fear or simply bad timing.",
    },
    love: {
      upright: {
        he: 'התרחקות מפרק כואב, יחד או לחוד. החלמה איטית אחרי פרידה או משבר. אין צורך למהר, די בכך שהכיוון נכון.',
        en: "Moving away from a painful chapter, together or apart. Slow healing after a breakup or crisis. No need to rush; the right direction is enough.",
      },
      reversed: {
        he: 'קושי לשחרר קשר שהסתיים, או חזרה לאותן מריבות. כדאי לבדוק איזה מטען ישן עלה לסירה, ומה אפשר להשאיר מאחור.',
        en: "Trouble releasing a relationship that has ended, or a return to the same quarrels. See which old baggage is aboard and what can stay behind.",
      },
    },
    career: {
      upright: {
        he: 'מעבר לתפקיד אחר, לצוות אחר או למקום עבודה רגוע יותר. השינוי הדרגתי ומתוכנן, וייתכנו גם נסיעת עבודה או רילוקיישן. כדאי להקצות זמן להסתגלות.',
        en: "A move to another role, team or a calmer workplace. The change is gradual and planned; a work trip or relocation is possible. Allow time to adjust.",
      },
      reversed: {
        he: 'תחושת תקיעות במקום שכבר לא מתאים, או מעבר שמתעכב. אם אי אפשר לעזוב עכשיו, אפשר להכין את הקרקע: לברר, לתכנן, ליצור קשרים.',
        en: "Feeling stuck somewhere that no longer fits, or a delayed move. If leaving is not possible now, the ground can be prepared: inquire, plan, make contacts.",
      },
    },
    growth: {
      he: 'ריפוי הוא לעיתים קרובות תנועה שקטה, בלי רגע של הארה. הקלף מזמין לכבד את הקצב האיטי, ולהבחין בין מה שנלקח הלאה מתוך בחירה לבין מה שנסחב מתוך הרגל.',
      en: "Healing is often quiet motion, not sudden insight. The card invites respect for a slow pace, and sorting what is carried by choice from what habit drags along.",
    },
    symbols: [
      {
        name: { he: 'הסירה', en: 'The boat' },
        meaning: {
          he: 'כלי המעבר: דרך בטוחה יחסית לעבור ממצב אחד לאחר, בלי לטבוע ברגש.',
          en: "The vessel of passage: a fairly safe way across, without sinking into feeling.",
        },
      },
      {
        name: { he: 'המשיט', en: 'The ferryman' },
        meaning: {
          he: 'העזרה שמגיעה בדרך, או החלק הפנימי שיודע לנווט גם כשקשה.',
          en: "Help that arrives on the way, or the inner part that can steer through difficulty.",
        },
      },
      {
        name: { he: 'שש החרבות בסירה', en: 'The six swords in the boat' },
        meaning: {
          he: 'המחשבות והזיכרונות שנוסעים איתנו. הם לא נעלמים, אבל כבר אינם מופנים כלפי איש.',
          en: "Thoughts and memories that travel along. They remain, but are no longer pointed at anyone.",
        },
      },
      {
        name: { he: 'המים הגליים והשקטים', en: 'The rough and calm water' },
        meaning: {
          he: 'ההבדל בין מה שנעזב לבין מה שמחכה: מאי שקט אל רוגע.',
          en: "The difference between what is being left and what lies ahead: from unrest toward calm.",
        },
      },
    ],
    advice: {
      he: 'להתקדם בקצב שקט, לקבל עזרה, ולהשאיר על החוף את מה שמכביד.',
      en: "Move at a quiet pace, accept help, and leave what weighs too much on the shore.",
    },
    question: {
      he: 'ממה הגיע הזמן להתרחק, ומה כדאי להשאיר מאחור?',
      en: "What is it time to move away from, and what should stay behind?",
    },
    yesNo: 'yes',
    deeper: {
      he: 'שש מחזיר הרמוניה, וביסוד האוויר זו הרמוניה של פרספקטיבה: רואים את המצב מרחוק. מרקורי במזל דלי מדגיש פתרון שכלי לבעיה רגשית. הצל הוא ריחוק שהופך לניתוק. יש קוראים שרואים בחרבות הנעוצות את מה שסותם את החורים בסירה: אם ישלפו אותן, היא תטבע. לפעמים הזיכרון הוא חלק ממה שמחזיק.',
      en: "Six restores harmony, and in air that means perspective: the situation seen from a distance. Mercury in Aquarius stresses a mental answer to an emotional problem. The shadow is distance turning into detachment. Some readers see the planted swords as plugging the hull: pull them and the boat sinks. Memory can be part of what holds.",
    },
    combos: [
      {
        with: 'major-13',
        meaning: {
          he: 'עם המוות, פרק שנסגר לגמרי. המעבר אינו זמני: מה שנעזב שייך לעבר, ומשהו אחר מתחיל.',
          en: "With Death, a chapter fully closed. The crossing is permanent: what is left belongs to the past, and something else begins.",
        },
      },
      {
        with: 'cups-08',
        meaning: {
          he: 'עם שמונה גביעים, עזיבה מתוך בחירה פנימית. משהו עמוק יותר קורא, והלב כבר יודע שהגיע הזמן ללכת.',
          en: "With the Eight of Cups, leaving by inner choice. Something deeper calls, and the heart already knows it is time to go.",
        },
      },
      {
        with: 'wands-03',
        meaning: {
          he: 'עם שלושה מטות, מבט אל אופק חדש. המעבר פותח הזדמנויות רחוקות, וכדאי לתכנן את הצעדים הבאים מראש.',
          en: "With the Three of Wands, eyes on a new horizon. The crossing opens distant opportunities worth planning for ahead of time.",
        },
      },
    ],
  },

  'swords-07': {
    summary: {
      he: 'פעולה עקיפה או חשאית: תחכום, התחמקות, ולפעמים משהו שלא נאמר ביושר.',
      en: "An indirect or hidden move: cunning, evasion, and sometimes something not quite honest.",
    },
    keywords: {
      upright: {
        he: ['תחכום', 'התחמקות', 'סוד', 'אסטרטגיה', 'חוסר יושר'],
        en: ['cunning', 'evasion', 'secrecy', 'strategy', 'dishonesty'],
      },
      reversed: {
        he: ['חשיפה', 'וידוי', 'מצפון', 'הונאה עצמית', 'שינוי גישה'],
        en: ['exposure', 'confession', 'conscience', 'self-deception', 'change of approach'],
      },
    },
    description: {
      he: 'גבר מתרחק על קצות האצבעות ממחנה אוהלים צבעוני, נושא חמש חרבות ומביט לאחור בחצי חיוך. שתי חרבות נשארו נעוצות באדמה מאחוריו. השמיים צהובים, ובמרחק נראית קבוצה קטנה של אנשים. הקלף עוסק בדרכים עקיפות: להשיג משהו בעורמה, להתחמק מעימות, לפעול לבד. תושייה או חוסר יושר? התמונה משאירה את השאלה פתוחה.',
      en: "A man tiptoes away from a camp of colorful tents, carrying five swords and glancing back with half a smile. Two swords remain stuck in the ground behind him. The sky is yellow, with a small group of people far off. The card is about indirect ways: getting something by wit, dodging a confrontation, acting alone. Resourcefulness or dishonesty? The picture leaves it open.",
    },
    upright: {
      he: 'הקלף שבע חרבות מופיע כשמשהו קורה מאחורי הקלעים. ייתכן שמישהו אינו גלוי לגמרי, וייתכן שהנטייה להסתיר או לעקוף נמצאת דווקא בצד ששואל את השאלה. יש לקלף גם צד מועיל: אסטרטגיה, פתרון לא שגרתי, לקיחה של מה שנחוץ בלבד. השאלה היא של יושר: האם הדרך העקיפה חכמה, או שהיא דרך לעקוף אחריות?',
      en: "The Seven of Swords appears when something happens behind the scenes. Someone may be less than open, and the urge to hide or sidestep may be the asker's own. It has a useful side too: strategy, an unusual fix, taking only what is needed. The question is honesty: is the indirect route wise, or a way around responsibility?",
    },
    reversed: {
      he: 'בהיפוך, מה שהוסתר נוטה להתגלות. סוד יוצא לאור, או שהמצפון מתעורר ואיתו רצון להתוודות ולתקן. לפעמים הקלף מצביע על הונאה עצמית: סיפור שמספרים כדי לא להתמודד. הוא יכול לסמן גם החלטה לזנוח את התחבולות ולפעול בגלוי, או תוכנית מתוחכמת שפשוט לא עובדת.',
      en: "Reversed, what was hidden tends to surface. A secret comes out, or conscience stirs with a wish to confess and repair. Sometimes the card points to self-deception: a story told to avoid facing something. It can also mark a decision to drop the tricks and act openly, or a clever plan that is failing.",
    },
    love: {
      upright: {
        he: 'משהו בקשר אינו נאמר במלואו: סוד, חצי אמת או שיחה שנמנעים ממנה. לפני שמסיקים מסקנות, כדאי לשאול ישירות, ולבדוק גם את הצד שלך.',
        en: "Something in the relationship is not fully said: a secret, a half-truth, a dodged talk. Before concluding anything, ask directly, and check your own side too.",
      },
      reversed: {
        he: 'אמת שיוצאת לאור, או רצון לנקות את השולחן. וידוי יכול לכאוב, אבל הוא פותח פתח לאמון מחודש. כדאי לבחור עיתוי ומילים בזהירות.',
        en: "A truth coming to light, or a wish to come clean. Confession can hurt, yet it opens a door to renewed trust. Choose timing and words carefully.",
      },
    },
    career: {
      upright: {
        he: 'תמרונים בעבודה, מידע שלא משותף, או מישהו שלוקח קרדיט. מהצד החיובי: פתרון יצירתי ועבודה עצמאית. חשוב לשמור על שקיפות ולתעד דברים בכתב.',
        en: "Maneuvering at work, information not shared, or someone taking credit. On the positive side: a creative fix and independent work. Stay transparent and keep things in writing.",
      },
      reversed: {
        he: 'קיצור דרך שמתגלה, או החלטה לעבוד ביושר גם כשזה איטי יותר. אם נעשתה טעות, עדיף להודות בה מוקדם. שיתוף פעולה מחליף את העבודה לבד.',
        en: "A shortcut gets found out, or a decision to work honestly even when slower. If a mistake was made, admit it early. Cooperation replaces going it alone.",
      },
    },
    growth: {
      he: 'הקלף מזמין לבדוק איפה מתחמקים: מאנשים, משיחות, מעצמנו. לפעמים התחכום מגן על חלק פגיע. יושר פנימי מתחיל בהודאה שקטה במה שבאמת רוצים.',
      en: "The card invites a look at where dodging happens: people, talks, oneself. Cleverness sometimes shields a vulnerable part. Inner honesty starts with quietly admitting what is wanted.",
    },
    symbols: [
      {
        name: { he: 'חמש החרבות שנלקחו', en: 'The five swords taken' },
        meaning: {
          he: 'מה שמשיגים בעורמה: רעיונות, יתרון או מידע. המטען כבד וקשה לאחוז בו.',
          en: "What is gained by wit: ideas, advantage or information. The load is heavy and awkward.",
        },
      },
      {
        name: { he: 'שתי החרבות שנשארו', en: 'The two swords left behind' },
        meaning: {
          he: 'מה שאי אפשר לקחת: תוכנית שיש בה פער, או עקבות שנשארים מאחור.',
          en: "What cannot be taken: a plan with a gap in it, or traces left behind.",
        },
      },
      {
        name: { he: 'המבט לאחור', en: 'The backward glance' },
        meaning: {
          he: 'חשש להיתפס, או ספק. הראש פונה לכיוון אחד והרגליים הולכות לכיוון אחר.',
          en: "Fear of being caught, or doubt. The head turns one way while the feet go another.",
        },
      },
      {
        name: { he: 'המחנה והאוהלים', en: 'The camp and tents' },
        meaning: {
          he: 'הקבוצה, הכללים והסדר שמהם מתרחקים: פעולה של יחיד בנפרד מהרבים.',
          en: "The group, its rules and order being left behind: one person acting apart from the many.",
        },
      },
    ],
    advice: {
      he: 'לבדוק אם הדרך העקיפה חכמה או מתחמקת, ולבחור ביושר כשאפשר.',
      en: "Check whether the indirect road is wise or evasive, and choose honesty where possible.",
    },
    question: {
      he: 'ממה יש כאן התחמקות, ומה היה קורה אילו הדברים נאמרו בגלוי?',
      en: "What is being avoided here, and what would happen if it were said openly?",
    },
    yesNo: 'no',
    deeper: {
      he: 'שבע הוא מבחן, וביסוד האוויר נבחנת היושרה של המחשבה. הירח במזל דלי נותן לקלף אופי חמקמק ועצמאי: שכל שפועל לבד, לפי כללים משלו. לא כל הופעה של הקלף פירושה גניבה. לפעמים זה סירוב חכם לשחק במשחק של אחרים. כדאי לבדוק את הקלפים הסמוכים: לאן מביטה הדמות, ולאן היא הולכת.',
      en: "Seven is a test, and in air it tests integrity of thought. The Moon in Aquarius makes the card slippery and independent: a mind working alone by its own rules. Not every appearance means theft; sometimes it is a smart refusal to play someone else's game. Check the neighboring cards: where the figure looks and where he walks.",
    },
    combos: [
      {
        with: 'major-18',
        meaning: {
          he: 'עם הירח, ערפל כפול: דברים אינם כפי שהם נראים. כדאי לחכות למידע נוסף לפני שסומכים או מחליטים.',
          en: "With the Moon, a double fog: things are not as they look. Wait for more information before trusting or deciding.",
        },
      },
      {
        with: 'major-11',
        meaning: {
          he: 'עם הצדק, מעשים שנעשו בסתר נוטים לקבל משקל. יושר עכשיו עדיף על הסברים אחר כך.',
          en: "With Justice, things done in secret tend to be weighed. Honesty now is better than explanations later.",
        },
      },
      {
        with: 'major-00',
        meaning: {
          he: 'עם השוטה, תעוזה שגובלת בפזיזות. רעיון נועז יכול להצליח, אבל כדאי לבדוק מה נשאר חשוף מאחור.',
          en: "With the Fool, daring that borders on recklessness. A bold idea may work, but check what is left exposed behind.",
        },
      },
    ],
  },

  'swords-08': {
    summary: {
      he: 'תחושת כליאה שמקורה במחשבות: המוצא קיים, אבל קשה לראות אותו.',
      en: "Feeling trapped by one's own thoughts: the way out exists but is hard to see.",
    },
    keywords: {
      upright: {
        he: ['תחושת מלכוד', 'הגבלה עצמית', 'חוסר אונים', 'פחד', 'מחשבות כובלות'],
        en: ['feeling trapped', 'self-limitation', 'helplessness', 'fear', 'binding thoughts'],
      },
      reversed: {
        he: ['שחרור', 'נקודת מבט חדשה', 'לקיחת אחריות', 'צעד ראשון'],
        en: ['release', 'new perspective', 'taking responsibility', 'first step'],
      },
    },
    description: {
      he: 'אישה עומדת כשעיניה מכוסות וגופה כרוך בבד, ומסביבה שמונה חרבות נעוצות באדמה בוצית. מאחור, על צוק גבוה, נראית טירה. מבט קרוב מגלה שהקשירה רופפת, שרגליה חופשיות, ושבין החרבות יש רווחים. אין שומר בתמונה. ההגבלות מרגישות מוחלטות, אף שחלק גדול מהן נבנה מפחד, מהרגל וממחשבות שחוזרות על עצמן.',
      en: "A woman stands blindfolded, her body wrapped in cloth, with eight swords planted in muddy ground around her. A castle sits on a cliff behind. Look closer: the bindings are loose, her feet are free and the swords leave gaps. No guard is in sight. The limits feel total, though much of them is built from fear, habit and looping thoughts.",
    },
    upright: {
      he: 'הקלף שמונה חרבות מופיע כשנדמה שלא נשארה ברירה. המחשבות מסתובבות במעגל, כל אפשרות נראית חסומה, והתחושה היא של חוסר אונים. הקלף אינו מבטל את הקושי, אבל מציין שחלק מהכלא הוא פרשנות. מה שנראה כקיר עשוי להיות הנחה שלא נבדקה. אפשר לזוז מעט, לבקש עזרה או מידע, ולבדוק אילו מגבלות אמיתיות.',
      en: "The Eight of Swords appears when no choice seems left. Thoughts circle, every option looks blocked, the mood is helpless. It does not dismiss the difficulty, but notes that part of the prison is interpretation. What looks like a wall may be an untested assumption. Move a little, ask for help or information, and see which limits are real.",
    },
    reversed: {
      he: 'בהיפוך, הכיסוי מתחיל להחליק מהעיניים. המוצא היה שם כל הזמן, ואפשר לבחור אחרת. זה יכול להביא הקלה, ולקיחת אחריות על החלק האישי במצב. לעיתים ההיפוך מראה את הכיוון ההפוך: התבצרות בעמדת הקורבן. צעד קטן אחד נוטה לשנות יותר מעוד מחשבה אחת.',
      en: "Reversed, the blindfold starts to slip. A way out was there all along, and another choice is possible. This can bring relief and ownership of one's part. At times it shows the opposite: digging into a victim's stance. One small step tends to change more than one more thought.",
    },
    love: {
      upright: {
        he: 'תחושה שאין מוצא בקשר, או שאין אפשרות אחרת. כדאי לבדוק אילו מחשבות מחזיקות את זה במקום: פחד מבדידות, אשמה, או סיפור ישן.',
        en: "Feeling there is no way out of a relationship, or no alternative. Check which thoughts hold this in place: fear of loneliness, guilt, an old story.",
      },
      reversed: {
        he: 'יציאה מדפוס שהגביל. אפשר לומר מה שלא נאמר ולבקש את מה שנחוץ. חופש בתוך קשר מתחיל בהבנה שיש בחירה.',
        en: "Stepping out of a limiting pattern. The unsaid can be said and needs voiced. Freedom within a bond starts with seeing there is a choice.",
      },
    },
    career: {
      upright: {
        he: 'תחושת תקיעות בתפקיד, עומס כללים או פחד מטעות שמשתק. ייתכן שיש יותר אפשרויות ממה שנראה. שיחה עם מישהו מבחוץ יכולה לפתוח זווית חדשה.',
        en: "Stuck in a role, hemmed in by rules or frozen by fear of mistakes. More options may exist than appear. An outside conversation can open a new angle.",
      },
      reversed: {
        he: 'שחרור מחסם מקצועי. מתחילים לראות חלופות, לבקש שינוי, או להבין שהמגבלה הייתה בעיקר חשש. זמן טוב ללמוד מיומנות חדשה.',
        en: "A professional block releasing. Alternatives come into view, a change gets requested, or the limit proves mostly fear. A good time to learn a new skill.",
      },
    },
    growth: {
      he: 'הקלף מלמד להבחין בין עובדה לבין מחשבה עליה. כשעולה המשפט אין לי ברירה, אפשר לשאול: האם זה נכון לגמרי? עצם השאלה מרפה את הקשר.',
      en: "The card teaches telling a fact from a thought about it. When the phrase I have no choice arises, ask: is that entirely true? The question loosens the knot.",
    },
    symbols: [
      {
        name: { he: 'כיסוי העיניים', en: 'The blindfold' },
        meaning: {
          he: 'חוסר יכולת לראות את האפשרויות. המציאות לא השתנתה, רק הראייה נחסמה.',
          en: "Inability to see the options. Reality has not changed; only the view is blocked.",
        },
      },
      {
        name: { he: 'הקשירה הרופפת', en: 'The loose bindings' },
        meaning: {
          he: 'הגבלות שאפשר להשתחרר מהן. הן מחזיקות בעיקר כי לא ניסו להזיז אותן.',
          en: "Limits that can be slipped. They hold mainly because nobody has tried to move them.",
        },
      },
      {
        name: { he: 'שמונה החרבות', en: 'The eight swords' },
        meaning: {
          he: 'מחשבות, פחדים וביקורת שנראים כמו גדר, אף שיש ביניהם רווחים למעבר.',
          en: "Thoughts, fears and criticism that look like a fence, though there are gaps to pass through.",
        },
      },
      {
        name: { he: 'הטירה שמאחור', en: 'The castle behind' },
        meaning: {
          he: 'מקור הסמכות או הכללים שהופנמו. הוא רחוק, ואיש ממנו אינו שומר כאן.',
          en: "The source of authority or internalized rules: far away, with nobody standing guard here.",
        },
      },
    ],
    advice: {
      he: 'לבדוק את הקשרים לפני שמניחים שהם הדוקים, ולעשות צעד קטן אחד.',
      en: "Test the knots before assuming they are tight, and take one small step.",
    },
    question: {
      he: 'איזו מגבלה מתקבלת אצלי כעובדה, אף שמעולם לא נבדקה?',
      en: "Which limit do I treat as fact without ever having tested it?",
    },
    yesNo: 'no',
    deeper: {
      he: 'שמונה מסמל תנועה, וביסוד האוויר זו מחשבה שמסתחררת סביב עצמה. צדק בתאומים מרחיב את השכל עד עודף: יותר מדי תרחישים, ואף אחד מהם לא נבחר. הצל הוא רווח סמוי, כי מי שכבול פטור מלבחור. כדאי לקרוא את הקלף בחמלה ובלי האשמה. לצד השטן המגבלה חיצונית יותר, ולצד הירח היא נשענת על פחד.',
      en: "Eight means movement, and in air it is thought spinning around itself. Jupiter in Gemini expands the mind to excess: too many scenarios, none chosen. The shadow is a hidden gain: the bound are excused from choosing. Read it with compassion, without blame. Beside the Devil the limit is more external; beside the Moon it rests on fear.",
    },
    combos: [
      {
        with: 'major-15',
        meaning: {
          he: 'עם השטן, כבילה שמזינה את עצמה: מחשבה מגבילה והרגל שמחזק אותה. השחרור מתחיל בהכרה שהשרשרת רופפת.',
          en: "With the Devil, a bind that feeds itself: a limiting thought reinforced by habit. Release starts by noticing the chain is loose.",
        },
      },
      {
        with: 'major-08',
        meaning: {
          he: 'עם הכוח, אומץ שקט שממיס את הפחד. אין צורך לשבור דבר, מספיק לנשום ולהתקדם בעדינות.',
          en: "With Strength, quiet courage that dissolves fear. Nothing needs breaking; breathing and moving forward gently is enough.",
        },
      },
      {
        with: 'pentacles-04',
        meaning: {
          he: 'עם ארבעה מטבעות, היאחזות במוכר מתוך חשש. ביטחון שנשמר בכוח הופך בעצמו למגבלה שכדאי לבחון.',
          en: "With the Four of Pentacles, clinging to the familiar out of fear. Security held by force becomes a limit worth examining.",
        },
      },
    ],
  },

  'swords-09': {
    summary: {
      he: 'לילה של דאגות: מחשבות שמתעצמות בחושך ונראות גדולות ממה שהן.',
      en: "A night of worry: thoughts that swell in the dark and look bigger than they are.",
    },
    keywords: {
      upright: {
        he: ['דאגה', 'חרדה', 'לילות ללא שינה', 'אשמה', 'מחשבות טורדניות'],
        en: ['worry', 'anxiety', 'sleepless nights', 'guilt', 'racing thoughts'],
      },
      reversed: {
        he: ['הקלה', 'בקשת עזרה', 'אור ראשון', 'פחד שמתפוגג'],
        en: ['relief', 'asking for help', 'first light', 'fading fear'],
      },
    },
    description: {
      he: 'דמות יושבת במיטה בחושך, פניה קבורות בכפות ידיה. על הקיר השחור מאחוריה תלויות תשע חרבות, זו מעל זו. השמיכה מעוטרת בוורדים ובסימנים אסטרולוגיים, ועל דופן המיטה מגולפת סצנה של דו קרב. אף חרב אינה נוגעת בדמות. זהו קלף הדאגה הלילית: רגע שבו מחשבות, חרטות ותרחישים מפחידים ממלאים את החדר.',
      en: "A figure sits up in bed in the dark, face in hands. Nine swords hang one above another on the black wall behind. The quilt is patterned with roses and astrological signs, and a duel is carved on the side of the bed. No sword touches the figure. This is the card of night worry, when thoughts, regrets and frightening scenarios fill the room.",
    },
    upright: {
      he: 'הקלף תשע חרבות מופיע כשהראש לא נותן מנוחה. דאגות, אשמה או פחד מהעתיד גדלים בשעות הקטנות ומקבלים ממדים שאין להם באור יום. הקלף מדבר על סבל שהמחשבה מייצרת, ולא על אירוע שעומד לקרות. הוא מזמין להבחין בין הבעיה לבין הסיפור שנבנה סביבה, ולשתף בכך אדם קרוב או גורם מקצועי.',
      en: "The Nine of Swords appears when the mind will not rest. Worry, guilt or fear of the future grow in the small hours beyond their daylight size. It speaks of suffering produced by thought, not of a coming event. It invites separating the problem from the story built around it, and sharing it with someone close or a professional.",
    },
    reversed: {
      he: 'בהיפוך, הלילה מתחיל להתבהר. הפחד מאבד מכוחו, מגיעה עזרה, או שמתברר שהתרחיש הגרוע חי בעיקר בדמיון. לעיתים ההיפוך מצביע על דאגה שמוסתרת מאחרים, או על ביקורת עצמית שהפכה להרגל. הקלף מעודד לדבר על מה שמעיק, ולהעניק לעצמך את העדינות ששמורה בדרך כלל לחברים.',
      en: "Reversed, the night begins to lighten. Fear loses force, help arrives, or the worst case turns out to have lived mostly in imagination. At times the reversal points to worry hidden from others, or self-criticism turned into habit. The card encourages talking about what weighs, and offering oneself the gentleness usually kept for friends.",
    },
    love: {
      upright: {
        he: 'דאגות לגבי הקשר שלא נותנות לישון: חשש לאבד, אשמה, פרשנות יתר של מילים. לפני שמניחים את הגרוע, כדאי לשאול את הצד השני מה באמת קורה.',
        en: "Relationship worries that keep one awake: fear of loss, guilt, over-reading words. Before assuming the worst, ask the other person what is really going on.",
      },
      reversed: {
        he: 'פחד שנאמר בקול מאבד מכוחו. שיחה פתוחה מרגיעה, ומתברר שחלק מהחששות לא היו מבוססים. זה גם זמן לסלוח לעצמך על טעויות עבר.',
        en: "A fear said aloud loses force. An open talk calms things, and some worries prove unfounded. Also a time to forgive oneself for past mistakes.",
      },
    },
    career: {
      upright: {
        he: 'לחץ בעבודה שחודר ללילה: חשש מכישלון, מביקורת או מעומס. כדאי לכתוב את הדאגות על דף, ולהפריד בין מה שבשליטה לבין מה שלא.',
        en: "Work pressure that leaks into the night: fear of failure, criticism or overload. Write the worries down and separate what is in one's control from what is not.",
      },
      reversed: {
        he: 'המתח המקצועי מתחיל לרדת. פתרון מתגלה, או שמבקשים תמיכה ומקבלים אותה. כדאי לבדוק אילו הרגלים מזינים את הלחץ, ולשנות אחד מהם.',
        en: "Work stress starts to ease. A solution turns up, or support is asked for and given. Look at which habits feed the pressure and change one.",
      },
    },
    growth: {
      he: 'הקלף מזמין להכיר את הקול הפנימי המבקר, בלי להאמין לכל מה שהוא אומר בשלוש בלילה. מחשבה איננה עובדה. כתיבה, נשימה ושיחה מחזירות פרופורציה.',
      en: "The card invites meeting the inner critic without believing all it says at three in the morning. A thought is not a fact. Writing, breathing and talking restore proportion.",
    },
    symbols: [
      {
        name: { he: 'תשע החרבות על הקיר', en: 'The nine swords on the wall' },
        meaning: {
          he: 'מחשבות מעיקות שנערמות זו על זו. הן תלויות מעל, ואינן נוגעות בגוף.',
          en: "Oppressive thoughts stacked one on another. They hang overhead and do not touch the body.",
        },
      },
      {
        name: { he: 'הידיים על הפנים', en: 'The hands over the face' },
        meaning: {
          he: 'צער, בושה או סירוב להביט. כשהעיניים מכוסות, קשה לראות שהחדר ריק מסכנה.',
          en: "Grief, shame or a refusal to look. With eyes covered, the room's safety goes unseen.",
        },
      },
      {
        name: { he: 'השמיכה המעוטרת', en: 'The patterned quilt' },
        meaning: {
          he: 'ורדים וסימני מזלות: החיים ממשיכים לעטוף ולחמם גם בלילה קשה.',
          en: "Roses and zodiac signs: life keeps wrapping and warming, even through a hard night.",
        },
      },
      {
        name: { he: 'הגילוף על המיטה', en: 'The carving on the bed' },
        meaning: {
          he: 'דו קרב ישן שמשוחזר שוב ושוב בראש, אף שכבר הסתיים מזמן.',
          en: "An old duel replayed over and over in the mind, though it ended long ago.",
        },
      },
    ],
    advice: {
      he: 'להדליק אור, לכתוב את הדאגה, ולדבר עליה עם מישהו בבוקר.',
      en: "Turn on a light, write the worry down, and talk it over in the morning.",
    },
    question: {
      he: 'מה מהדאגות שלי הוא עובדה, ומה הוא סיפור שמתעצם בלילה?',
      en: "Which of my worries is fact, and which is a story that grows at night?",
    },
    yesNo: 'no',
    deeper: {
      he: 'תשע הוא שיא ההצטברות, וביסוד האוויר מצטברות מחשבות עד שהן ממלאות את החדר. מאדים בתאומים מחדד את הלשון הפנימית ומפנה אותה כלפי פנים. הקלף כמעט אף פעם אינו מתאר אירוע חיצוני, רק את היחס אליו, וזה ההבדל בינו לבין עשר חרבות. הצל הוא הזדהות עם הסבל. הקלפים הסמוכים מראים את מקור הדאגה, ואת מה שעשוי להרגיע אותה.',
      en: "Nine is accumulation at its peak: in air, thoughts pile up to fill the room. Mars in Gemini sharpens the inner tongue and turns it inward. The card rarely describes an outer event, only the stance toward it, unlike the Ten of Swords. The shadow is identifying with suffering. Neighboring cards show the worry's source and what may soothe it.",
    },
    combos: [
      {
        with: 'major-18',
        meaning: {
          he: 'עם הירח, פחדים שניזונים מדמיון ומחוסר ודאות. כדאי לחכות לאור יום לפני שמסיקים מסקנות כלשהן.',
          en: "With the Moon, fears fed by imagination and uncertainty. It is worth waiting for daylight before drawing any conclusions.",
        },
      },
      {
        with: 'major-19',
        meaning: {
          he: 'עם השמש, הבוקר מגיע. הדאגה מתפזרת כשהדברים נראים בבהירות, והקלה פשוטה תופסת את מקומה.',
          en: "With the Sun, morning comes. Worry disperses once things are seen clearly, and plain relief takes its place.",
        },
      },
      {
        with: 'cups-13',
        meaning: {
          he: 'עם מלכת הגביעים, חמלה שמרככת את הביקורת העצמית. אוזן קשבת מבחוץ, או היכולת להקשיב לעצמך, מביאות רוגע.',
          en: "With the Queen of Cups, compassion softening self-criticism. A good listener, or the ability to listen to oneself, brings calm.",
        },
      },
    ],
  },

  'swords-10': {
    summary: {
      he: 'סוף מוחלט של פרק קשה: הנקודה הנמוכה, שממנה אפשר רק להתחיל לעלות.',
      en: "The full end of a hard chapter: the low point, from which the only way is up.",
    },
    keywords: {
      upright: {
        he: ['סיום כואב', 'נקודת שפל', 'תשישות', 'השלמה', 'סוף מחזור'],
        en: ['painful ending', 'rock bottom', 'exhaustion', 'acceptance', 'cycle closing'],
      },
      reversed: {
        he: ['התאוששות', 'קימה מחדש', 'סירוב לסיים', 'לקח שנלמד'],
        en: ['recovery', 'rising again', 'resisting the end', 'lesson learned'],
      },
    },
    description: {
      he: 'דמות שוכבת על הקרקע, פניה מטה, ועשר חרבות נעוצות לאורך גבה. גלימה אדומה מכסה את רגליה. השמיים מעליה שחורים, אבל באופק, מעל מים שקטים, עולה אור זהוב של שחר. התמונה תיאטרלית בכוונה: זהו הסוף, בלי ספק. הקלף עוסק ברגע שבו משהו נגמר לגמרי, ובשקט המוזר שבא אחריו.',
      en: "A figure lies face down with ten swords along the back, a red cloak over the legs. The sky is black, but on the horizon, over still water, golden dawn is rising. The image is deliberately theatrical: this is the end, beyond doubt. The card is about something finishing completely, and the odd quiet that follows.",
    },
    upright: {
      he: 'הקלף עשר חרבות מסמן סיום שאי אפשר להתווכח איתו: מצב, קשר או דרך חשיבה שהגיעו לקצה. זה יכול לכאוב, ולפעמים מתלווה לכך תחושה של בגידה או של תשישות. הקלף מדבר על סיומים בחיים, ולא על פגיעה בגוף. יחד עם הכאב מגיעה הקלה: נראה שהגרוע כבר מאחור, והשחר שבאופק אמיתי.',
      en: "The Ten of Swords marks an ending that cannot be argued with: a situation, a bond or a way of thinking at its limit. It can hurt, sometimes with a sense of betrayal or exhaustion. It speaks of endings in life, not of bodily harm. With the pain comes relief: the worst is likely behind and the dawn is real.",
    },
    reversed: {
      he: 'בהיפוך, מתחילים לקום. החרבות נושרות, הכוחות חוזרים לאט, ומה שנראה כסוף מתגלה כנקודת מפנה. לעיתים ההיפוך מראה התנגדות לסיום: ניסיון להחיות משהו שמיצה את עצמו, או חזרה לאותו כאב. הקלף שואל מה לימדה הנפילה, ומה כדאי להשאיר מחוץ לפרק הבא.',
      en: "Reversed, the rising begins. The swords fall away, strength returns slowly, and what looked like an end proves a turning point. At times it shows resistance to ending: trying to revive something spent, or returning to the same pain. The card asks what the fall taught, and what to leave out of the next chapter.",
    },
    love: {
      upright: {
        he: 'קשר, או שלב בקשר, שהגיע לסופו, לפעמים עם תחושת בגידה. קשה, אבל ברור. כדאי לאפשר לעצמך להתאבל בלי לחפש אשמים.',
        en: "A relationship or a phase of it reaching its end, sometimes with a sense of betrayal. Hard, but clear. Allow grief without hunting for blame.",
      },
      reversed: {
        he: 'התאוששות אחרי שברון לב, והלב נפתח שוב בזהירות. כדאי לוודא שלא מחיים קשר שהסתיים רק מתוך פחד מהריק שנשאר.',
        en: "Recovery after heartbreak, with the heart opening again cautiously. Make sure a finished relationship is not being revived only out of fear of the empty space.",
      },
    },
    career: {
      upright: {
        he: 'סיום של תפקיד, פרויקט או שותפות, לפעמים בצורה חדה. שחיקה שהגיעה לקצה. אחרי שהאבק שוקע, מתפנה מקום לכיוון שמתאים יותר.',
        en: "The end of a role, project or partnership, sometimes abruptly. Burnout at its limit. Once the dust settles, room opens for a direction that fits better.",
      },
      reversed: {
        he: 'קימה אחרי כישלון מקצועי. אפשר להתחיל מחדש עם מה שנלמד, בצעדים קטנים. חשוב לא לחזור לאותם תנאים שהובילו לשחיקה.',
        en: "Getting up after a professional failure. A fresh start is possible with what was learned, in small steps. Avoid returning to the conditions that caused the burnout.",
      },
    },
    growth: {
      he: 'יש חופש מסוים בנקודה הנמוכה: לא נשאר על מה להגן. הקלף מזמין לקבל את הסיום, להפסיק להיאבק במה שכבר קרה, ולהפנות את המבט אל האופק.',
      en: "The low point holds a certain freedom: nothing is left to defend. The card invites accepting the ending, no longer fighting what happened, and looking to the horizon.",
    },
    symbols: [
      {
        name: { he: 'עשר החרבות', en: 'The ten swords' },
        meaning: {
          he: 'עודף מוחלט: מחשבה או מאבק שמיצו את עצמם עד הסוף. אי אפשר להוסיף עוד.',
          en: "Total excess: a thought or struggle played out to the end, with nothing left to add.",
        },
      },
      {
        name: { he: 'השחר באופק', en: 'The dawn on the horizon' },
        meaning: {
          he: 'האור שמגיע אחרי הלילה הארוך. הסיום הוא גם פתח ליום חדש.',
          en: "Light arriving after the longest night. The ending is also an opening to a new day.",
        },
      },
      {
        name: { he: 'המים השקטים', en: 'The still water' },
        meaning: {
          he: 'רוגע שחוזר אחרי הסערה. הרגש כבר אינו גועש, והוא מוכן להחלים.',
          en: "Calm returning after the storm. Feeling no longer churns and is ready to mend.",
        },
      },
      {
        name: { he: 'השמיים השחורים', en: 'The black sky' },
        meaning: {
          he: 'הרגע החשוך ביותר, שמגיע לפי הפתגם ממש לפני עלות השחר.',
          en: "The darkest moment, which by the old saying comes right before the dawn.",
        },
      },
    ],
    advice: {
      he: 'לתת למה שנגמר להיגמר, ולהפנות את הפנים אל האור שבאופק.',
      en: "Let what is over be over, and turn to face the light on the horizon.",
    },
    question: {
      he: 'מה כבר הסתיים בחיי, ועדיין לא קיבל ממני הכרה בכך שנגמר?',
      en: "What has already ended in my life that I have not yet admitted is over?",
    },
    yesNo: 'no',
    deeper: {
      he: 'עשר סוגר מחזור, וביסוד האוויר זהו גבול השכל: הנקודה שבה אי אפשר לחשוב את הדרך החוצה. השמש בתאומים מאירה את הסצנה באור מפתיע: הבהירות חוזרת דווקא כאן. יש קוראים ששמים לב ליד הדמות, שאצבעותיה מקופלות כמו בברכה. הצל הוא הנטייה לראות בכל קושי את סוף העולם. לצד קלף אס, הסיום וההתחלה נוגעים זה בזה.',
      en: "Ten closes a cycle, and in air that is the limit of intellect, where no one thinks their way out. The Sun in Gemini throws a surprising light: clarity returns here. Some readers note the hand, fingers folded as in blessing. The shadow is dramatizing every hardship as the end of the world. Beside an ace, ending and beginning touch.",
    },
    combos: [
      {
        with: 'major-16',
        meaning: {
          he: 'עם המגדל, סיום חד של מבנה שלא החזיק. קשה, אבל זה מפנה שטח לבנייה כנה יותר.',
          en: "With the Tower, a sharp end to a structure that did not hold. Hard, yet it clears ground for more honest building.",
        },
      },
      {
        with: 'major-21',
        meaning: {
          he: 'עם העולם, סגירת מעגל שלמה. מה שהסתיים הושלם באמת, ואפשר לצאת לפרק חדש בלי חשבונות פתוחים.',
          en: "With the World, a circle fully closed. What ended is truly complete, and a new chapter can begin without open accounts.",
        },
      },
      {
        with: 'wands-01',
        meaning: {
          he: 'עם אס המטות, ניצוץ חדש מיד אחרי הסיום. האנרגיה חוזרת, ואיתה רצון להתחיל משהו אחר לגמרי.',
          en: "With the Ace of Wands, a new spark right after the ending. Energy returns, with a wish to start something different.",
        },
      },
    ],
  },

  'swords-11': {
    summary: {
      he: 'סקרנות ערנית וחדה: רוח צעירה שלומדת, שואלת, צופה ומוכנה להגיב.',
      en: "Alert, sharp curiosity: a young spirit who studies, asks, watches and stands ready to respond.",
    },
    keywords: {
      upright: {
        he: ['סקרנות', 'ערנות', 'רעיונות חדשים', 'למידה', 'ישירות'],
        en: ['curiosity', 'alertness', 'new ideas', 'learning', 'directness'],
      },
      reversed: {
        he: ['רכילות', 'פזיזות בדיבור', 'ציניות', 'דיבורים בלי מעשים'],
        en: ['gossip', 'careless speech', 'cynicism', 'all talk'],
      },
    },
    description: {
      he: 'דמות צעירה עומדת על קרקע גבעית ואוחזת חרב מורמת בשתי ידיה. גופה פונה לכיוון אחד ומבטה לכיוון אחר, כמו בודקת מה קורה מאחור. הרוח פורעת את שערה, העננים נערמים, העצים נוטים, ולהקת ציפורים חגה גבוה בשמיים. הנסיך הוא התלמיד של יסוד האוויר: ערני, סקרן, מהיר מחשבה, חסר ניסיון אבל להוט להבין.',
      en: "A young figure stands on hilly ground holding a raised sword in both hands. The body faces one way and the gaze another, as if checking what happens behind. Wind tosses the hair, clouds pile up, trees lean and a flock of birds circles high above. The Page is the student of air: alert, curious, quick-minded, short on experience but eager to understand.",
    },
    upright: {
      he: 'נסיך החרבות מביא רוח רעננה של מחשבה. הוא מופיע כשמתעורר רעיון, כשמתחילים ללמוד תחום חדש, או כשצריך לשאול שאלות שאחרים נמנעים מהן. לפעמים הוא מייצג אדם צעיר וחד לשון, ולפעמים חדשות או מידע שמגיעים. הקלף מעודד סקרנות, בדיקת עובדות ואמירת אמת פשוטה. חדות בלי ניסיון זקוקה גם להקשבה.',
      en: "The Page of Swords brings a fresh wind of thought. It appears when an idea stirs, when study of a new field begins, or when questions others avoid need asking. Sometimes it stands for a young, sharp-tongued person, sometimes for news or information arriving. The card encourages curiosity, fact-checking and plain truth. Sharpness without experience also needs listening.",
    },
    reversed: {
      he: 'בהיפוך, החדות מתפזרת: דיבור מהיר מדי, רכילות, ביקורת מתנשאת או הבטחות שאין מאחוריהן מעשים. לפעמים זו חשדנות יתר, שרואה איומים במקום שאין. הקלף מציע לעצור לרגע לפני ששולחים הודעה או אומרים משפט חד, ולשאול אם המילים האלה באמת נכונות, נחוצות והוגנות.',
      en: "Reversed, the sharpness scatters: speaking too fast, gossip, condescending criticism or promises with no action behind them. Sometimes it is excess suspicion, seeing threats where there are none. The card suggests pausing before sending a message or saying something cutting, and asking whether the words are true, needed and fair.",
    },
    love: {
      upright: {
        he: 'שלב של היכרות דרך שיחה: שאלות, התכתבויות, סקרנות הדדית. הקשר שכלי וקליל. כדאי לשים לב שהסקרנות אינה הופכת לחקירה או לבחינה של הצד השני.',
        en: "A getting-to-know stage through talk: questions, messages, mutual curiosity. The bond is light and mental. Watch that curiosity does not turn into interrogating or testing the other person.",
      },
      reversed: {
        he: 'עקיצות, משחקי מילים או חשדנות שמובילה לבילוש אחרי הצד השני. אמון לא נבנה מבדיקות. עדיף לשאול ישירות, ולומר בפשטות מה מפריע.',
        en: "Barbs, word games or suspicion that leads to snooping on the other person. Trust is not built by checking. Better to ask directly and say plainly what bothers.",
      },
    },
    career: {
      upright: {
        he: 'התחלה של לימודים, התמחות או תפקיד שדורש חשיבה מהירה. מתאים למחקר, לכתיבה ולניתוח. יש הרבה מה ללמוד, וכדאי לשאול שאלות בלי להתבייש.',
        en: "The start of studies, an internship or a role that needs quick thinking. Suited to research, writing and analysis. There is much to learn, so ask questions freely.",
      },
      reversed: {
        he: 'רעיונות רבים וביצוע מועט, או דיבור מאחורי הגב במקום העבודה. כדאי להתרחק מרכילות, לסיים משימה אחת לפני הבאה, ולבדוק עובדות לפני שמעבירים אותן הלאה.',
        en: "Many ideas and little follow-through, or talk behind backs at work. Stay out of gossip, finish one task before the next, and check facts before passing them on.",
      },
    },
    growth: {
      he: 'הנסיך מזמין לחזור לעמדה של למידה: לא לדעת, לשאול, לבחון מחדש דעה ישנה. סקרנות כלפי המחשבות עצמן, בלי למהר לשפוט אותן, היא תחילתה של בהירות.',
      en: "The Page invites a return to the learner's seat: not knowing, asking, re-examining an old opinion. Curiosity about one's thoughts, without rushing to judge them, is where clarity begins.",
    },
    symbols: [
      {
        name: { he: 'החרב המורמת', en: 'The raised sword' },
        meaning: {
          he: 'מחשבה מוכנה לפעולה, שעדיין נבדקת ונלמדת. הנכונות קיימת, הניסיון עוד בדרך.',
          en: "Thought ready for action and still being tested: the willingness is there, the experience is coming.",
        },
      },
      {
        name: { he: 'הרוח והעננים', en: 'The wind and clouds' },
        meaning: {
          he: 'תנועה מתמדת של רעיונות. האוויר סביב הנסיך אינו שקט, וגם הראש לא.',
          en: "Constant movement of ideas. The air around the Page is restless, and so is the mind.",
        },
      },
      {
        name: { he: 'להקת הציפורים', en: 'The flock of birds' },
        meaning: {
          he: 'מחשבות והודעות שעפות גבוה: מידע שנמצא בתנועה ועוד לא נחת.',
          en: "Thoughts and messages flying high: information in motion that has not landed yet.",
        },
      },
      {
        name: { he: 'המבט מעבר לכתף', en: 'The glance over the shoulder' },
        meaning: {
          he: 'ערנות ודריכות, ולפעמים חשדנות: בדיקה מתמדת של מה שקורה גם מאחור.',
          en: "Alertness and readiness, sometimes suspicion: always checking what is going on behind as well.",
        },
      },
    ],
    advice: {
      he: 'לשאול, לבדוק ולהקשיב לפני שחורצים דעה, ולדבר בכנות ובעדינות.',
      en: "Ask, check and listen before forming a verdict, and speak honestly and gently.",
    },
    question: {
      he: 'על מה מתעוררת בי סקרנות עכשיו, ואיזו שאלה עוד לא העזתי לשאול?',
      en: "What am I curious about now, and which question have I not dared to ask?",
    },
    yesNo: 'yes',
    deeper: {
      he: 'כנסיך, הקלף הוא אדמה של אוויר: ניסיון ראשון לתת לרעיון צורה מוחשית. לכן הוא עוסק בטיוטות, בהודעות ובבדיקות. הצל הוא שכל שעוד לא פגש תוצאות, ולכן חותך בקלות. בקריאה הוא יכול להיות אדם, מסר או גישה, והמיקום מכריע. לצד מלכת החרבות או מלך החרבות, הוא התלמיד שמול המורה.',
      en: "As a page, the card is earth of air: a first attempt to give an idea tangible form, hence drafts, messages and checks. The shadow is a mind untested by consequences, cutting easily. It can be a person, a message or an attitude; position decides. Beside the Queen or King of Swords it is the pupil.",
    },
    combos: [
      {
        with: 'swords-13',
        meaning: {
          he: 'עם מלכת החרבות, תלמיד ומורה. חדות צעירה פוגשת ניסיון, ויש הזדמנות ללמוד לומר אמת בתבונה.',
          en: "With the Queen of Swords, pupil and mentor. Young sharpness meets experience, a chance to learn how to tell the truth wisely.",
        },
      },
      {
        with: 'wands-08',
        meaning: {
          he: 'עם שמונה מטות, חדשות שמגיעות במהירות. הודעות, תשובות ומידע זורמים, וכדאי לקרוא בעיון לפני שמגיבים.',
          en: "With the Eight of Wands, news arriving fast. Messages, answers and information pour in; read carefully before replying.",
        },
      },
      {
        with: 'major-05',
        meaning: {
          he: 'עם הכוהן הגדול, לימוד במסגרת מסודרת: שאלות טובות בתוך מסורת או מוסד, ולעיתים ערעור בריא על המקובל.',
          en: "With the Hierophant, formal study: good questions inside a tradition or institution, and at times a healthy challenge to convention.",
        },
      },
    ],
  },

  'swords-12': {
    summary: {
      he: 'מחשבה שהופכת מיד לפעולה: נחישות, מהירות וישירות, לפעמים בלי בלמים.',
      en: "Thought turned straight into action: drive, speed and bluntness, sometimes without brakes.",
    },
    keywords: {
      upright: {
        he: ['נחישות', 'מהירות', 'ישירות', 'אמביציה', 'פעולה נמרצת'],
        en: ['determination', 'speed', 'directness', 'ambition', 'swift action'],
      },
      reversed: {
        he: ['פזיזות', 'תוקפנות', 'חוסר סבלנות', 'פיזור', 'מילים חפוזות'],
        en: ['recklessness', 'aggression', 'impatience', 'scattered energy', 'rash words'],
      },
    },
    description: {
      he: 'אביר בשריון מלא דוהר על סוס לבן, חרבו מונפת קדימה וגופו נוטה אל תוך הרוח. העננים קרועים, העצים מתכופפים, ועל רתמת הסוס מעוטרים פרפרים וציפורים. הסוס מביט לאחור בעיניים פקוחות לרווחה, כאילו אינו בטוח לאן ממהרים. זהו אחד הקלפים המהירים בחפיסה: רעיון שיצא לדרך במלוא הכוח, עם מעט מאוד סבלנות לעיכובים.',
      en: "A knight in full armor charges on a white horse, sword thrust forward, body leaning into the wind. The clouds are torn, the trees bend, and the harness is decorated with butterflies and birds. The horse glances back wide-eyed, as if unsure where the rush is headed. One of the deck's fastest cards: an idea launched at full force, with little patience for delay.",
    },
    upright: {
      he: 'אביר החרבות מופיע כשמשהו דורש פעולה מהירה ונחושה. יש רעיון, יש מטרה, ואין רצון לחכות. הקלף מביא אומץ לומר את הדברים ישירות, להסתער על בעיה ולחתוך היסוסים. הוא יכול לייצג אדם חד, שאפתן ומהיר דיבור. הכוח גדול, ולכן כדאי לבדוק את היעד, ולוודא שאיש לא נרמס בדרך.',
      en: "The Knight of Swords appears when something calls for fast, decisive action. There is an idea, a goal and no wish to wait. The card brings courage to speak directly, charge at a problem and cut through hesitation. It can stand for a sharp, ambitious, fast-talking person. The force is great; check the target, and that nobody gets trampled.",
    },
    reversed: {
      he: 'בהיפוך, המהירות הופכת לפזיזות. מילים נאמרות לפני שנחשבו, החלטות מתקבלות בלהט, והכוח מתפזר לכל עבר. לפעמים זו תוקפנות מילולית או ויכוח לשם הוויכוח. לפעמים ההפך: רעיון שלא יוצא לדרך, דהירה במקום. הקלף מציע להאט את הסוס, לנשום, ולבדוק שוב את המפה.',
      en: "Reversed, speed becomes recklessness. Words come out before they are thought through, decisions are made in heat and energy scatters. Sometimes it is verbal aggression or arguing for its own sake. Sometimes the opposite: an idea that never launches, galloping in place. The card suggests slowing the horse, breathing and checking the map.",
    },
    love: {
      upright: {
        he: 'חיזור נמרץ ושיחות ישירות, בלי משחקים. הקצב מהיר והכוונות נאמרות בגלוי. כדאי להשאיר מקום גם לרגש, ולקצב של הצד השני.',
        en: "Energetic pursuit and direct talk, no games. The pace is fast and intentions are stated. Leave room for feeling and for the other person's pace.",
      },
      reversed: {
        he: 'ויכוחים סוערים, מילים חדות שנאמרות ברגע של כעס, או כניסה ויציאה מהירה מקשרים. לפני שמגיבים, כדאי לחכות עד שהסערה שוככת.',
        en: "Heated arguments, sharp words said in anger, or rushing in and out of relationships. Before reacting, it is worth waiting until the storm dies down.",
      },
    },
    career: {
      upright: {
        he: 'תנופה מקצועית: פרויקט שמתקדם מהר, יוזמה נועזת, יכולת להכריע ולהוביל אחרים. חשוב לעדכן את הצוות לאורך הדרך, ולא לרוץ קדימה לבד.',
        en: "Professional momentum: a fast-moving project, a bold initiative, the ability to decide and lead. Keep the team informed; do not run ahead alone.",
      },
      reversed: {
        he: 'קפיצה למסקנות, התפטרות בלהט הרגע או עימות מיותר עם עמיתים. כדאי להמתין יום לפני ששולחים מייל חריף, ולבדוק את הנתונים פעם נוספת.',
        en: "Jumping to conclusions, quitting in the heat of the moment or a needless clash with colleagues. Wait a day before sending a sharp email, and recheck the data.",
      },
    },
    growth: {
      he: 'האביר מלמד על היחס בין מהירות לכיוון. אומץ מחשבתי הוא מתנה, כשיש מי שמחזיק את המושכות. לפני כל הסתערות כדאי לשאול בשביל מה היא, ולא רק נגד מה.',
      en: "The Knight teaches about speed and direction. Mental courage is a gift when someone holds the reins. Before any charge, ask what it is for, not only against.",
    },
    symbols: [
      {
        name: { he: 'הסוס הלבן הדוהר', en: 'The galloping white horse' },
        meaning: {
          he: 'כוח המחשבה במלוא מהירותו. המבט שלו לאחור מרמז שהגוף לא תמיד מסכים לקצב.',
          en: "Thought at full speed. Its backward look hints the body may not agree with the pace.",
        },
      },
      {
        name: { he: 'החרב המונפת', en: 'The raised sword' },
        meaning: {
          he: 'כוונה חדה ומוצהרת. ההחלטה כבר התקבלה, ועכשיו נשאר רק לבצע.',
          en: "A sharp, declared intent. The decision is already made; only carrying it out remains.",
        },
      },
      {
        name: { he: 'הפרפרים והציפורים', en: 'The butterflies and birds' },
        meaning: {
          he: 'סמלי האוויר על הרתמה: מחשבה קלה, משתנה ומעופפת, שנרתמה לדהירה.',
          en: "Emblems of air on the harness: light, changeable, flying thought, hitched to a charge.",
        },
      },
      {
        name: { he: 'העצים הכפופים והעננים', en: 'The bent trees and clouds' },
        meaning: {
          he: 'רוח חזקה: כל מה שמסביב מושפע מהעוצמה, וקשה לשמור מולה על שקט.',
          en: "A strong wind: everything around is shaped by its force, and calm is hard.",
        },
      },
    ],
    advice: {
      he: 'לפעול בנחישות, אחרי שבודקים את הכיוון, ולשמור על אחיזה במושכות.',
      en: "Act with resolve once the direction is checked, and keep hold of the reins.",
    },
    question: {
      he: 'לאן יש כרגע דהירה, והאם נעצרתי לבדוק שזה אכן הכיוון הרצוי?',
      en: "Where am I charging right now, and have I stopped to check it is the right direction?",
    },
    yesNo: 'yes',
    deeper: {
      he: 'כאביר, הקלף הוא אש של אוויר: רוח שהתלהטה, ומכאן הסערה. זהו השכל במצב של משימה, מבריק וחד צדדי. הצל הוא אידיאולוגיה שדורסת אנשים. הכיוון חשוב: הקלף שאליו האביר דוהר הוא היעד, והקלף שמאחוריו הוא מה שנעזב. לצד אביר המטבעות האיטי, דחיפות פוגשת סבלנות.',
      en: "As a knight, the card is fire of air: heated wind, hence a storm. This is the mind on a mission, brilliant and one-sided. The shadow is ideology that runs people over. Direction matters: the card he rides toward is the target, the one behind is what was left. Beside the slow Knight of Pentacles, urgency meets patience.",
    },
    combos: [
      {
        with: 'major-07',
        meaning: {
          he: 'עם המרכבה, תנופה כפולה. ההתקדמות מהירה מאוד, וכדאי לוודא שיש שליטה גם בהגה ולא רק במהירות.',
          en: "With the Chariot, doubled momentum. Progress is very fast, so check there is control of steering as well as speed.",
        },
      },
      {
        with: 'pentacles-12',
        meaning: {
          he: 'עם אביר המטבעות, מהירות מול יסודיות. שילוב טוב כשהרעיון הנועז מקבל תוכנית עבודה סבלנית ומעשית.',
          en: "With the Knight of Pentacles, speed against thoroughness. A good match when the bold idea gets a patient, practical work plan.",
        },
      },
      {
        with: 'major-14',
        meaning: {
          he: 'עם המתינות, הזמנה למתן את הקצב. הלהט נשאר, אבל מקבל מינון נכון ועיתוי מחושב יותר.',
          en: "With Temperance, an invitation to moderate the pace. The drive stays, but gets the right dose and better timing.",
        },
      },
    ],
  },

  'swords-13': {
    summary: {
      he: 'ראייה צלולה ועצמאית: אמת שנאמרת בלי קישוטים, מתוך ניסיון חיים.',
      en: "Clear, independent sight: truth told without decoration, out of lived experience.",
    },
    keywords: {
      upright: {
        he: ['צלילות', 'עצמאות', 'כנות', 'גבולות ברורים', 'תבונה מניסיון'],
        en: ['clear sight', 'independence', 'honesty', 'firm boundaries', 'earned wisdom'],
      },
      reversed: {
        he: ['קרירות', 'מרירות', 'ביקורתיות', 'ריחוק רגשי'],
        en: ['coldness', 'bitterness', 'harsh judgment', 'emotional distance'],
      },
    },
    description: {
      he: 'מלכה יושבת בצדודית על כס אבן, חרב זקופה בידה הימנית וידה השמאלית מושטת קדימה, כמזמינה או כשופטת. על הכס מגולפים ראש של ילד מכונף ופרפרים, ופרפרים מעטרים גם את הכתר שלה. העננים נמוכים, השמיים מעל ראשה בהירים, וציפור אחת חגה למעלה. היא ראתה הרבה, ויודעת להבחין בין רגש לעובדה.',
      en: "A queen sits in profile on a stone throne, an upright sword in her right hand, her left extended as if inviting or judging. The throne is carved with a winged child's head and butterflies, which also adorn her crown. Clouds sit low, the sky over her head is clear and one bird flies above. She has seen much and can tell feeling from fact.",
    },
    upright: {
      he: 'מלכת החרבות מביאה בהירות שנקנתה בניסיון. היא רואה את הדברים כפי שהם, אומרת אותם בפשטות ושומרת על גבולות. הקלף מופיע כשנדרשים שיקול דעת עצמאי, שיחה כנה או החלטה שאינה מושפעת מלחץ. לפעמים הוא מייצג דמות ישירה וחכמה, שידעה אובדן ויצאה ממנו מפוכחת ולא מרירה. האמת שלה חדה, והיא מוגשת בכבוד.',
      en: "The Queen of Swords brings clarity earned through experience. She sees things as they are, says them simply and keeps boundaries. The card appears when independent judgment, an honest talk or an unpressured decision is needed. Sometimes it is a direct, wise person who has known loss and come out sober, not bitter. Her truth is sharp, delivered with respect.",
    },
    reversed: {
      he: 'בהיפוך, החדות מתקררת או מתעקמת: ביקורת שהופכת לעוקצנות, ריחוק ששומר על פצע ישן, מרירות שצובעת את השיפוט. לעיתים זה הכיוון ההפוך: רגש שמציף את שיקול הדעת, וגבולות שמיטשטשים. הקלף מזמין לשאול אם החרב משמשת כדי לראות בבהירות, או כדי למנוע מכולם להתקרב.',
      en: "Reversed, the sharpness cools or bends: criticism turning into sarcasm, distance guarding an old wound, bitterness coloring judgment. At times it runs the other way: feeling floods judgment and boundaries blur. The card invites asking whether the sword serves to see clearly, or to keep everyone from coming close.",
    },
    love: {
      upright: {
        he: 'קשר שמבוסס על כנות ועל כבוד לעצמאות של כל צד. המלכה יודעת להיות לבד, ולכן בוחרת בזוגיות מתוך חופש. שיחה גלויה על ציפיות וגבולות.',
        en: "A bond built on honesty and respect for each side's independence. She can be alone, so she chooses partnership freely. An open talk about expectations and boundaries.",
      },
      reversed: {
        he: 'חומות גבוהות מדי: ביקורת שמרחיקה, קושי לסמוך אחרי אכזבה, רף שאיש אינו עומד בו. מה יקרה אם החרב תונח בצד לרגע?',
        en: "Walls built too high: criticism that pushes away, trouble trusting after a letdown, standards nobody meets. What would happen if the sword were set down briefly?",
      },
    },
    career: {
      upright: {
        he: 'שיקול דעת מקצועי, עריכה, ייעוץ, ניהול שמבוסס על הגינות ועל דיוק. זמן טוב לתת משוב ישיר ולקבל החלטה עניינית, בלי להיגרר לפוליטיקה.',
        en: "Professional judgment, editing, consulting, management based on fairness and precision. A good time to give direct feedback and make a businesslike decision, staying out of politics.",
      },
      reversed: {
        he: 'ביקורת נוקשה מדי, כלפי אחרים או כלפי העבודה שלך. פרפקציוניזם שמעכב, או תקשורת קרה שפוגעת בצוות. רף גבוה וטון אנושי יכולים לדור יחד.',
        en: "Harsh criticism of others or of one's own work. Perfectionism that stalls, or cold communication that hurts the team. High standards and a human tone can coexist.",
      },
    },
    growth: {
      he: 'המלכה מלמדת להפוך כאב לתבונה. ניסיון קשה יכול לחדד את הראייה בלי להקשיח את הלב. גבולות ברורים הם צורה של כבוד, לעצמך ולאחרים.',
      en: "The Queen teaches turning pain into wisdom. Hard experience can sharpen sight without hardening the heart. Clear boundaries are a form of respect, for oneself and others.",
    },
    symbols: [
      {
        name: { he: 'החרב הזקופה', en: 'The upright sword' },
        meaning: {
          he: 'אמת ישרה, בלי הטיה. היא מוחזקת בביטחון, מוכנה להכריע ולא לאיים.',
          en: "Straight truth with no tilt, held with confidence: ready to decide, not to threaten.",
        },
      },
      {
        name: { he: 'היד המושטת', en: 'The extended hand' },
        meaning: {
          he: 'פתיחות לשמוע. מי שניגש אליה בכנות יתקבל, גם אם לא יקבל הנחות.',
          en: "Openness to listen. Whoever approaches honestly is received, though not given an easy pass.",
        },
      },
      {
        name: { he: 'הפרפרים', en: 'The butterflies' },
        meaning: {
          he: 'סמל של יסוד האוויר ושל שינוי צורה: נפש שעברה תמורה ויצאה קלה יותר.',
          en: "A sign of air and of transformation: a soul that changed form and came out lighter.",
        },
      },
      {
        name: { he: 'העננים והשמיים הבהירים', en: 'The clouds and clear sky' },
        meaning: {
          he: 'הראש שלה מעל העננים. הקשיים קיימים, אבל אינם מסתירים לה את התמונה.',
          en: "Her head is above the clouds. Difficulties exist but do not hide the picture.",
        },
      },
    ],
    advice: {
      he: 'לומר את האמת בבהירות ובכבוד, ולשמור על הגבולות בלי לסגור את הלב.',
      en: "Tell the truth clearly and respectfully, and hold boundaries without closing the heart.",
    },
    question: {
      he: 'איפה נדרשת ממני עכשיו כנות מלאה, ואיך אפשר לומר אותה בלי לפצוע?',
      en: "Where is full honesty needed from me now, and how can it be said without wounding?",
    },
    yesNo: 'maybe',
    deeper: {
      he: 'כמלכה, הקלף הוא מים של אוויר: רגש שהתגבש לכדי הבנה. מכאן הדימוי המסורתי של מי שידעה צער, שכאן פירושו עומק. הצל הוא בדידות שהפכה לעמדה. בפריסה כדאי לשים לב למי פונה היד המושטת: הקלף שמולה הוא מי שמוזמן לדבר אמת. לצד שלוש חרבות היא מראה מה אפשר ללמוד מכאב.',
      en: "As a queen, the card is water of air: feeling settled into understanding. Hence the traditional image of one who has known sorrow: depth. The shadow is solitude hardened into a stance. Notice whom the extended hand addresses: the card facing her is invited to speak truth. Beside the Three of Swords she shows what pain can teach.",
    },
    combos: [
      {
        with: 'cups-14',
        meaning: {
          he: 'עם מלך הגביעים, איזון בין שכל ללב. שיחה שבה יש גם כנות חדה וגם הכלה רגשית בוגרת.',
          en: "With the King of Cups, a balance of mind and heart: a conversation with both sharp honesty and mature emotional holding.",
        },
      },
      {
        with: 'swords-03',
        meaning: {
          he: 'עם שלוש חרבות, כאב שהופך להבנה. הניסיון הקשה מקבל מילים, ומתוכן נולדת ראייה מפוכחת יותר.',
          en: "With the Three of Swords, pain turning into understanding. The hard experience finds words, and a more sober view grows from them.",
        },
      },
      {
        with: 'major-11',
        meaning: {
          he: 'עם הצדק, שיפוט הוגן וחסר פניות. החלטה שמתקבלת בראש צלול, על סמך עובדות ולא מתוך לחץ.',
          en: "With Justice, fair and impartial judgment: a decision made with a clear head, on facts and not under pressure.",
        },
      },
    ],
  },

  'swords-14': {
    summary: {
      he: 'סמכות של שכל: שיקול דעת, הגינות ויכולת להכריע מתוך ראייה רחבה.',
      en: "Authority of the mind: judgment, fairness and the ability to decide from a wide view.",
    },
    keywords: {
      upright: {
        he: ['סמכות', 'שיקול דעת', 'הגינות', 'חשיבה בהירה', 'מומחיות'],
        en: ['authority', 'sound judgment', 'fairness', 'clear thinking', 'expertise'],
      },
      reversed: {
        he: ['נוקשות', 'שתלטנות', 'מניפולציה', 'קור רגשי', 'ניצול כוח'],
        en: ['rigidity', 'domineering', 'manipulation', 'coldness', 'misuse of power'],
      },
    },
    description: {
      he: 'מלך יושב על כס גבוה ופניו פונות ישר אל הצופה. בידו הימנית חרב גדולה, מוטה מעט הצידה. גב הכס מעוטר בפרפרים, בסהרונים ובדמות מכונפת. הוא לבוש גלימה כחולה ושכמייה סגולה, ומאחוריו עצים, עננים ושתי ציפורים. המלך הוא יסוד האוויר במלוא בשלותו: שכל שהתנסה, למד לשקול, ויודע להחליט.',
      en: "A king sits on a high throne facing the viewer, a large sword in his right hand tilted slightly aside. The throne back shows butterflies, crescents and a winged figure. He wears a blue robe and a purple cape; behind him are trees, clouds and two birds. He is air fully ripened: a mind that has learned to weigh and to decide.",
    },
    upright: {
      he: 'מלך החרבות מופיע כשנדרשת החלטה שקולה ואחראית. הוא מייצג חשיבה בהירה, יושר אינטלקטואלי ויכולת לראות את התמונה כולה. לפעמים זו דמות בעלת סמכות או מומחיות, שמייעצת, שופטת או מנהלת, ולפעמים זה הצד הפנימי שיודע להכריע. הקלף מזמין להסתמך על עובדות, לנסח כללים ברורים ולעמוד מאחורי מילה שניתנה.',
      en: "The King of Swords appears when a measured, responsible decision is needed. He stands for clear thinking, intellectual honesty and the ability to see the whole picture. Sometimes a person of authority or expertise who advises, judges or manages; sometimes the inner part that can decide. Rely on facts, set clear rules and stand behind a given word.",
    },
    reversed: {
      he: 'בהיפוך, הסמכות מאבדת את ההגינות שלה: שכל חד שמשמש לשליטה, כללים נוקשים שאינם משאירים מקום לאנשים, או דיבור משכנע שמסתיר אינטרס. לעיתים זו ביקורתיות קרה, כלפי אחרים או כלפי עצמך. הקלף מציע לשאול אם ההיגיון משרת את האמת, או רק את הרצון להיות למעלה.',
      en: "Reversed, authority loses its fairness: a sharp mind used for control, rigid rules that leave no room for people, or persuasive talk hiding an interest. At times it is cold criticism, of others or of oneself. The card suggests asking whether the logic serves the truth, or only the wish to be on top.",
    },
    love: {
      upright: {
        he: 'זוגיות שמבוססת על שיחה, על כבוד הדדי ועל הסכמות ברורות. כדאי לוודא שלצד ההיגיון יש מקום גם לחום, ולרגש שאינו צריך נימוקים.',
        en: "A partnership based on conversation, mutual respect and clear agreements. Make sure that beside reason there is room for warmth and unargued feeling.",
      },
      reversed: {
        he: 'ויכוחים שבהם מנצחים בטיעונים ומפסידים בקרבה. שליטה, ביקורת או ריחוק רגשי. קשר איננו בית משפט, והצד השני איננו עד שצריך לחקור.',
        en: "Arguments won on points and lost in closeness. Control, criticism or emotional distance. A relationship is no courtroom, and the other person is not a witness to cross-examine.",
      },
    },
    career: {
      upright: {
        he: 'מנהיגות מקצועית, ייעוץ, משפט, מחקר או כל תחום שדורש חשיבה מסודרת. זמן טוב לקבוע מדיניות, לנהל משא ומתן הוגן ולהתייעץ עם גורם מומחה.',
        en: "Professional leadership, consulting, law, research or any field that needs orderly thinking. A good time to set policy, negotiate fairly and consult an expert.",
      },
      reversed: {
        he: 'ניהול נוקשה, סמכות שמופעלת בלי הקשבה, או החלטות שמתקבלות מרחוק מדי. אם מעורבת דמות כזאת, כדאי לתעד, לנסח עניינית ולשמור על גבולות.',
        en: "Rigid management, authority used without listening, or decisions made from too far away. If such a figure is involved, document things, phrase them factually and keep boundaries.",
      },
    },
    growth: {
      he: 'המלך מזמין לקחת אחריות על המחשבות ועל המילים. שיקול דעת בוגר יודע גם להטיל ספק בעצמו. חוכמה היא שכל שזוכר שיש לו גם לב.',
      en: "The King invites responsibility for one's thoughts and words. Mature judgment also knows how to doubt itself. Wisdom is a mind that remembers it has a heart.",
    },
    symbols: [
      {
        name: { he: 'החרב המוטה', en: 'The tilted sword' },
        meaning: {
          he: 'שיפוט מעשי ולא תיאורטי. ההטיה הקלה מרמזת שההכרעה כבר נוטה לצד מסוים.',
          en: "Judgment in use, not theory. The slight tilt hints the ruling already leans one way.",
        },
      },
      {
        name: { he: 'הכס הגבוה', en: 'The high throne' },
        meaning: {
          he: 'נקודת תצפית רחבה. מי שיושב גבוה רואה רחוק, ועלול גם להתרחק מהאנשים.',
          en: "A wide vantage point. Whoever sits high sees far, and may also drift from people.",
        },
      },
      {
        name: { he: 'הפרפרים והסהרונים', en: 'The butterflies and crescents' },
        meaning: {
          he: 'שינוי ואינטואיציה שמאחורי השכל. גם ההיגיון הצלול ביותר נשען על משהו עדין.',
          en: "Change and intuition behind the intellect. Even the clearest logic rests on something subtle.",
        },
      },
      {
        name: { he: 'המבט הישיר', en: 'The direct gaze' },
        meaning: {
          he: 'אין מה להסתיר ואין איך להתחמק. המלך מבקש עובדות ונותן תשובה ברורה.',
          en: "Nothing to hide, no way to dodge. He asks for facts and answers clearly.",
        },
      },
    ],
    advice: {
      he: 'להחליט על סמך עובדות והגינות, ולעמוד מאחורי ההחלטה באחריות.',
      en: "Decide on facts and fairness, and stand behind the decision responsibly.",
    },
    question: {
      he: 'איזו החלטה מחכה שאכריע בה בראש צלול, ומה העובדות שעומדות לרשותי?',
      en: "Which decision is waiting for my clear-headed ruling, and what facts do I have?",
    },
    yesNo: 'yes',
    deeper: {
      he: 'כמלך, הקלף הוא אוויר של אוויר: היסוד במצבו הטהור. מכאן גדולתו וגם הסכנה שבו, כי שכל טהור יכול להצדיק כמעט כל דבר. הוא החוק כפי שנכתב, ומלכת החרבות היא החוק כפי שנחווה. בקריאה כדאי לבדוק אם המלך משרת עיקרון או את עצמו. לצד הקיסר הסמכות מוכפלת ומתקשחת, ולצד קלפי גביעים היא מתרככת ומקשיבה.',
      en: "As a king, the card is air of air, the element in pure form. Hence its greatness and danger: pure intellect can justify almost anything. He is the law as written; the Queen of Swords is the law as lived. Ask whether he serves a principle or himself. Beside the Emperor authority stiffens; beside cups it softens and listens.",
    },
    combos: [
      {
        with: 'major-04',
        meaning: {
          he: 'עם הקיסר, סמכות כפולה: מבנה, חוק וסדר. יעיל מאוד, אבל כדאי לוודא שנשאר מקום לגמישות.',
          en: "With the Emperor, doubled authority: structure, law and order. Very effective, though it helps to check that room for flexibility remains.",
        },
      },
      {
        with: 'wands-14',
        meaning: {
          he: 'עם מלך המטות, חזון פוגש תוכנית. הלהט מקבל ניסוח מדויק, ושיתוף פעולה כזה יכול להוביל מיזם רחוק.',
          en: "With the King of Wands, vision meets plan. Passion gets exact wording, and such a partnership can take a venture far.",
        },
      },
      {
        with: 'major-12',
        meaning: {
          he: 'עם התלוי, הזמנה לבחון את הדברים מזווית הפוכה. גם דעה מנומקת היטב מרוויחה מהשהיה לפני פסיקה.',
          en: "With the Hanged Man, an invitation to view things upside down. Even a well-argued opinion gains from a pause before ruling.",
        },
      },
    ],
  },
};
