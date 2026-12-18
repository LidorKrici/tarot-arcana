import type { Lesson } from '../types';

export const beginnerLessons: Lesson[] = [
  {
    id: 'b01',
    track: 'beginner',
    order: 1,
    title: { he: 'מה זה טארוט, ומה זה לא', en: "What Tarot Is, and What It Is Not" },
    intro: {
      he: 'לפני שהופכים את הקלף הראשון, כדאי לדעת מה מחזיקים ביד. בשיעור הזה נכיר את המקור של הטארוט, נבין מה הוא יכול לתת, ונאמר בכנות גם מה הוא לא יכול לעשות.',
      en: "Before the first card is turned, it helps to know what we are holding. This lesson looks at where tarot came from, what it can offer, and what it honestly cannot do.",
    },
    minutes: 5,
    sections: [
      {
        heading: { he: 'חפיסה של תמונות', en: "A deck of pictures" },
        body: {
          he: `חפיסת טארוט היא 78 קלפים, ועל כל אחד מהם יש ציור. נווד צעיר על שפת צוק. אישה שמוזגת מים מתחת לשמיים מלאי כוכבים. שלוש חברות שמרימות גביעים באוויר.\n\nכל ציור מראה מצב אנושי: התחלה, אובדן, חגיגה, בחירה קשה. יחד הקלפים יוצרים מעין אוצר מילים חזותי לכל הדברים שאנשים עוברים בחיים.\n\nזה לב העניין. לא צריך כוחות מיוחדים כדי להשתמש בטארוט. צריך שאלה, קלף, וסבלנות להסתכל על התמונה ולשאול מה היא מזכירה לנו מהחיים שלנו.`,
          en: `A tarot deck is a set of 78 cards, and every one of them carries a picture. A young traveller at the edge of a cliff. A woman pouring water under a sky full of stars. Three friends raising their cups.\n\nEach picture shows a human situation: a beginning, a loss, a celebration, a hard choice. Together the cards form a kind of visual vocabulary for the things people go through.\n\nThat is the heart of it. We do not need special powers to use tarot. We need a question, a card, and the patience to look at the picture and ask what it reminds us of.`,
        },
        cardIds: ['major-00', 'major-17', 'cups-03'],
      },
      {
        heading: { he: 'היסטוריה קצרה', en: "A short history" },
        body: {
          he: `הטארוט התחיל כמשחק. בצפון איטליה של המאה ה-15 הזמינו משפחות אמידות חפיסות מצוירות ביד, ושיחקו בהן משחק קלפים. במשך כשלוש מאות שנה, זה כל מה שהקלפים היו.\n\nרק במאה ה-18, בעיקר בצרפת, התחילו לקרוא בקלפים משמעויות ולקשור אותם למסורות סמליות עתיקות יותר.\n\nהחפיסה שנלמד כאן יצאה בלונדון בשנת 1909. החוקר א. א. וייט תכנן אותה, והציירת פמלה קולמן סמית ציירה את כל 78 הקלפים. הרעיון הגדול שלה היה לתת לכל קלף סצנה שלמה, גם לקלפי המספרים. החפיסה מוכרת בשם ריידר-וייט-סמית, וריידר הוא שם המוציא לאור.`,
          en: `Tarot began as a game. In northern Italy in the 15th century, wealthy families ordered hand-painted decks and played a card game with them. For about three hundred years, that is all the cards were.\n\nOnly in the 18th century, mostly in France, did people start reading the cards for meaning and linking them to older symbolic traditions.\n\nThe deck used in this course appeared in London in 1909. The scholar A. E. Waite planned it, and the artist Pamela Colman Smith painted all 78 cards. Her great idea was to give every card a full scene, including the numbered cards. It is known as the Rider-Waite-Smith deck, Rider being the publisher.`,
        },
        cardIds: ['major-01', 'cups-06', 'swords-06'],
      },
      {
        heading: { he: 'כלי להתבוננות', en: "A tool for reflection" },
        body: {
          he: `איך תמונה יכולה לעזור בשאלה אמיתית? נחשוב על הרגע שבו תצלום, שיר או שורה בספר פתאום אומרים משהו על החיים שלנו. קלף טארוט פועל באותה דרך.\n\nשואלים שאלה, שולפים קלף, ומסתכלים. התמונה נותנת למחשבה משהו להיאחז בו. היא מציעה זווית שלא חשבנו עליה, או נותנת שם לרגש שהתחמקנו ממנו.\n\nהתובנה לא מגיעה מהקלף לבדו. היא נולדת במפגש בין התמונה לבין מי שמסתכל עליה. הטארוט הוא מראה, ומה שמביאים אליה חשוב לא פחות ממה שרואים בה.`,
          en: `So how can a picture help with a real question? Think of the way a photograph, a song or a line in a book can suddenly say something about our own life. A tarot card works in the same way.\n\nWe ask a question, draw a card, and look. The picture gives the mind something to hold. It suggests an angle we had not considered, or names a feeling we had been avoiding.\n\nThe insight does not come from the card alone. It comes from the meeting between the picture and the person looking at it. Tarot is a mirror, and what we bring to it matters.`,
        },
      },
      {
        heading: { he: 'מה הטארוט איננו', en: "What tarot is not" },
        body: {
          he: `כדאי לומר ביושר גם מה הגבולות. הטארוט לא חוזה את העתיד. אף קלף לא יודע מה יקרה בחודש הבא, ואף אחד לא יכול להבטיח שכן.\n\nהטארוט גם לא מחליף עזרה מקצועית. שאלות על בריאות שייכות לרופאה או לרופא. שאלות משפטיות שייכות לעורכי דין. החלטות כספיות דורשות מידע אמיתי וייעוץ מוסמך.\n\nמה שהקלפים כן יכולים לעשות הוא לעזור לנו לחשוב. הם מאטים אותנו, מראים לנו את ההנחות שלנו, ופותחים שיחה פנימית. ההחלטה תמיד נשארת בידיים שלנו. קריאה טובה מסתיימת עם יותר בהירות ויותר אפשרויות, אף פעם לא עם פחות.`,
          en: `It is worth being honest about the limits. Tarot does not predict the future. No card can say what will happen next month, and nobody can promise that it will.\n\nTarot also does not replace professional help. Questions about health belong with a doctor. Legal questions belong with a lawyer. Money decisions deserve real information and qualified advice.\n\nWhat the cards can do is help us think. They slow us down, show us our own assumptions, and open a conversation with ourselves. The decision always stays in our hands. A good reading ends with more clarity and more choice, never with less.`,
        },
      },
    ],
    takeaways: {
      he: [
        'טארוט הוא חפיסה של 78 קלפים מצוירים, שהתחילה כמשחק קלפים באיטליה של המאה ה-15.',
        'חפיסת ריידר-וייט-סמית יצאה בשנת 1909: א. א. וייט תכנן, ופמלה קולמן סמית ציירה.',
        'הקלפים הם כלי להתבוננות ולמחשבה, ולא דרך לחזות את העתיד.',
        'שאלות של בריאות, משפט וכסף שייכות לאנשי מקצוע מוסמכים.',
      ],
      en: [
        "Tarot is a deck of 78 picture cards that began as a card game in 15th century Italy.",
        "The Rider-Waite-Smith deck appeared in 1909: A. E. Waite planned it and Pamela Colman Smith painted it.",
        "The cards are a tool for reflection and thought, not a way to predict the future.",
        "Health, legal and money matters belong with qualified professionals.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'איפה ומתי הופיעו קלפי הטארוט לראשונה?', en: "Where and when did tarot cards first appear?" },
        options: [
          { he: 'בצרפת של המאה ה-18, ככלי לחיזוי', en: "In 18th century France, as a fortune-telling tool" },
          { he: 'באיטליה של המאה ה-15, כמשחק קלפים', en: "In 15th century Italy, as a card game" },
          { he: 'בלונדון בשנת 1909, כחפיסת לימוד', en: "In London in 1909, as a study deck" },
        ],
        correct: 1,
        explain: {
          he: 'החפיסות הראשונות נוצרו בצפון איטליה במאה ה-15 ושימשו למשחק קלפים.',
          en: "The first decks were made in northern Italy in the 15th century and were used for a card game.",
        },
      },
      {
        prompt: { he: 'מי ציירה את קלפי החפיסה משנת 1909?', en: "Who painted the cards of the 1909 deck?" },
        options: [
          { he: 'א. א. וייט', en: "A. E. Waite" },
          { he: 'משפחה אמידה מאיטליה', en: "A wealthy Italian family" },
          { he: 'פמלה קולמן סמית', en: "Pamela Colman Smith" },
        ],
        correct: 2,
        explain: {
          he: 'וייט תכנן את החפיסה, ופמלה קולמן סמית ציירה את כל 78 הקלפים.',
          en: "Waite planned the deck, and Pamela Colman Smith painted all 78 cards.",
        },
      },
      {
        prompt: { he: 'לפי השיעור, למה הטארוט מתאים במיוחד?', en: "According to the lesson, what is tarot best suited for?" },
        options: [
          { he: 'להתבוננות ולחשיבה על שאלה', en: "Reflecting on a question and thinking it through" },
          { he: 'לקביעה מה יקרה בחודש הבא', en: "Determining what will happen next month" },
          { he: 'להחלפת ייעוץ רפואי או משפטי', en: "Replacing medical or legal advice" },
        ],
        correct: 0,
        explain: {
          he: 'הטארוט מוצג כמראה שעוזרת לחשוב, וההחלטה נשארת תמיד בידיים שלנו.',
          en: "Tarot is presented as a mirror that helps us think, and the decision always stays in our hands.",
        },
      },
      {
        prompt: { he: 'מה היה הרעיון הגדול של פמלה קולמן סמית?', en: "What was Pamela Colman Smith's great idea?" },
        options: [
          { he: 'להקטין את החפיסה ל-22 קלפים', en: "To reduce the deck to 22 cards" },
          { he: 'להוציא את קלפי המספרים מהחפיסה', en: "To remove the numbered cards from the deck" },
          { he: 'לצייר את הקלפים בשחור ולבן בלבד', en: "To paint the cards in black and white only" },
          { he: 'לתת לכל קלף סצנה שלמה, גם לקלפי המספרים', en: "To give every card a full scene, including the numbered cards" },
        ],
        correct: 3,
        explain: {
          he: 'בחפיסה שלה גם קלפי המספרים מראים סצנה שלמה, ולכן קל לקרוא אותם דרך התמונה.',
          en: "In her deck even the numbered cards show a full scene, which makes them easy to read through the picture.",
        },
      },
    ],
  },
  {
    id: 'b02',
    track: 'beginner',
    order: 2,
    title: { he: 'איך בנויה החפיסה', en: "How the Deck Is Built" },
    intro: {
      he: '78 קלפים יכולים להרגיש כמו קהל גדול. בשיעור הזה נמיין אותם לקבוצות ברורות, כך שלכל קלף יהיה מקום משלו, ויהיה קל להתמצא בחפיסה כולה כבר מהמבט הראשון.',
      en: "Seventy-eight cards can feel like a crowd. In this lesson we sort them into clear groups, so that every card has a place and the whole deck becomes easy to find our way around.",
    },
    minutes: 5,
    sections: [
      {
        heading: { he: '78 קלפים, שתי משפחות', en: "78 cards, two families" },
        body: {
          he: `בחפיסת טארוט יש 78 קלפים. זה נשמע הרבה ללמוד, אבל לחפיסה יש מבנה ברור, וברגע שרואים אותו הקלפים מפסיקים להיות ערימה והופכים למפה.\n\nהחפיסה מתחלקת לשתי קבוצות. בראשונה יש 22 קלפים, והיא נקראת הארקנה הגדולה. בשנייה יש 56 קלפים, והיא נקראת הארקנה הקטנה. המילה ארקנה פירושה פשוט סודות.\n\nדרך נוחה לדמיין את זה: הארקנה הגדולה היא כותרות הפרקים בסיפור חיים, והארקנה הקטנה היא הסצנות שבתוך כל פרק. צריך את שתיהן, ובקריאה הן מעורבבות יחד באותה חפיסה.`,
          en: `A tarot deck has 78 cards. That sounds like a lot to learn, but the deck has a clear structure, and once we see it the cards stop being a pile and become a map.\n\nThe deck divides into two groups. The first has 22 cards and is called the major arcana. The second has 56 cards and is called the minor arcana. The word arcana simply means secrets.\n\nA helpful way to picture it: the major arcana are the chapter titles of a life story, and the minor arcana are the scenes inside each chapter. Both are needed, and in a reading they are shuffled together.`,
        },
        cardIds: ['major-00', 'major-21', 'cups-01', 'pentacles-10'],
      },
      {
        heading: { he: 'הארקנה הגדולה: הנושאים הגדולים', en: "The major arcana: the big themes" },
        body: {
          he: `22 הקלפים של הארקנה הגדולה ממוספרים מ-0 עד 21. הראשון הוא השוטה והאחרון הוא העולם. לכל אחד מהם יש שם במקום סדרה: הקוסם, הקיסרית, המוות, הכוכב.\n\nהקלפים האלה מדברים על הכוחות הגדולים בחיים. יציאה לדרך. מפגש עם סמכות. התאהבות. אובדן. מציאת תקווה מחדש. הם מתארים נקודות מפנה יותר מאשר ימים רגילים.\n\nכשקלף מהארקנה הגדולה מופיע בקריאה, כדאי להאט. בדרך כלל הוא מצביע על נושא עמוק יותר מאירועי השבוע, משהו שאולי ניפגש איתו יותר מפעם אחת.`,
          en: `The 22 cards of the major arcana are numbered from 0 to 21. The first is The Fool and the last is The World. Each has a name instead of a suit: The Magician, The Empress, Death, The Star.\n\nThese cards speak about the large forces in a life. Starting out. Meeting authority. Falling in love. Losing something. Finding hope again. They describe turning points more than ordinary days.\n\nWhen a major arcana card shows up in a reading, it is worth slowing down. It usually points to a theme that runs deeper than this week's events, something we may meet more than once.`,
        },
        cardIds: ['major-00', 'major-01', 'major-03', 'major-13', 'major-17', 'major-21'],
      },
      {
        heading: { he: 'הארקנה הקטנה: חיי היומיום', en: "The minor arcana: everyday life" },
        body: {
          he: `56 הקלפים של הארקנה הקטנה עוסקים בחיי היומיום: שיחה, יום עבודה, דאגה בלילה, ניצחון קטן.\n\nהם מחולקים לארבע סדרות, קצת כמו קלפי משחק רגילים. הסדרות הן מטות, גביעים, חרבות ומטבעות, ובכל אחת מהן 14 קלפים. ארבע כפול 14 הם 56.\n\nכל סדרה אחראית על תחום אחד בחיים. המטות עוסקים בדחף ובעשייה. הגביעים ברגשות ובקשרים. החרבות במחשבות ובמילים. המטבעות בעבודה, בגוף ובעולם החומרי. נכיר כל אחת מהן כמו שצריך בשיעור השישי.`,
          en: `The 56 cards of the minor arcana deal with daily life: a conversation, a workday, a worry at night, a small win.\n\nThey are divided into four suits, a little like ordinary playing cards. The suits are Wands, Cups, Swords and Pentacles, and each has 14 cards. Four times 14 gives 56.\n\nEvery suit looks after one area of life. Wands are about drive and action. Cups are about feelings and relationships. Swords are about thoughts and words. Pentacles are about work, the body and the material world. We will get to know each of them properly in lesson six.`,
        },
        cardIds: ['wands-01', 'cups-01', 'swords-01', 'pentacles-01'],
      },
      {
        heading: { he: 'מספרים וקלפי חצר', en: "Numbers and court cards" },
        body: {
          he: `בתוך כל סדרה יש שני סוגי קלפים. עשרה מהם ממוספרים, מהאס (אחת) ועד עשר. הם מספרים סיפור קטן שמתחיל בזרע ונגמר במחזור שלם.\n\nארבעת האחרים הם קלפי החצר: הנסיך, האביר, המלכה והמלך. הם מציגים דמויות, ומתארים אנשים או דרכי התנהגות.\n\nכך לכל קלף בארקנה הקטנה יש כתובת בת שני חלקים: הסדרה והדרגה. שלושה גביעים. אביר החרבות. ברגע שיודעים מה אומרת הסדרה ומה אומרת הדרגה, כבר יש לנו קריאה ראשונה של הקלף, עוד לפני ששיננו משהו.`,
          en: `Inside each suit there are two kinds of cards. Ten of them are numbered, from the ace (one) up to ten. They tell a small story that starts with a seed and ends with a full cycle.\n\nThe other four are the court cards: the page, the knight, the queen and the king. They show characters, and they describe people or ways of behaving.\n\nSo every minor card has an address made of two parts: its suit and its rank. The Three of Cups. The Knight of Swords. Once we know what the suit means and what the rank means, we already have a first reading of the card.`,
        },
        cardIds: ['cups-03', 'cups-10', 'swords-11', 'swords-12', 'swords-13', 'swords-14'],
      },
    ],
    takeaways: {
      he: [
        'בחפיסה 78 קלפים: 22 בארקנה הגדולה ו-56 בארקנה הקטנה.',
        'הארקנה הגדולה ממוספרת מ-0 (השוטה) עד 21 (העולם) ועוסקת בנושאים הגדולים של החיים.',
        'בארקנה הקטנה ארבע סדרות של 14 קלפים: מטות, גביעים, חרבות ומטבעות.',
        'בכל סדרה עשרה קלפי מספרים (אס עד עשר) וארבעה קלפי חצר: נסיך, אביר, מלכה ומלך.',
      ],
      en: [
        "The deck has 78 cards: 22 in the major arcana and 56 in the minor arcana.",
        "The major arcana runs from 0 (The Fool) to 21 (The World) and deals with life's big themes.",
        "The minor arcana has four suits of 14 cards: Wands, Cups, Swords and Pentacles.",
        "Each suit has ten numbered cards (ace to ten) and four court cards: page, knight, queen and king.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'כמה קלפים יש בארקנה הגדולה?', en: "How many cards are in the major arcana?" },
        options: [
          { he: '14', en: "14" },
          { he: '56', en: "56" },
          { he: '22', en: "22" },
          { he: '78', en: "78" },
        ],
        correct: 2,
        explain: {
          he: 'בארקנה הגדולה 22 קלפים, מהשוטה (0) ועד העולם (21).',
          en: "The major arcana has 22 cards, from The Fool (0) to The World (21).",
        },
      },
      {
        prompt: { he: 'מהן ארבע הסדרות של הארקנה הקטנה?', en: "What are the four suits of the minor arcana?" },
        options: [
          { he: 'מטות, גביעים, חרבות ומטבעות', en: "Wands, Cups, Swords and Pentacles" },
          { he: 'נסיכים, אבירים, מלכות ומלכים', en: "Pages, Knights, Queens and Kings" },
          { he: 'שמש, ירח, כוכב ועולם', en: "Sun, Moon, Star and World" },
        ],
        correct: 0,
        explain: {
          he: 'הסדרות הן מטות, גביעים, חרבות ומטבעות. נסיך, אביר, מלכה ומלך הם דרגות החצר שבתוך כל סדרה.',
          en: "The suits are Wands, Cups, Swords and Pentacles. Page, knight, queen and king are the court ranks inside each suit.",
        },
      },
      {
        prompt: { he: 'כמה קלפים יש בכל סדרה?', en: "How many cards does each suit have?" },
        options: [
          { he: '10', en: "10" },
          { he: '14', en: "14" },
          { he: '22', en: "22" },
        ],
        correct: 1,
        explain: {
          he: 'בכל סדרה 14 קלפים: עשרה קלפי מספרים וארבעה קלפי חצר.',
          en: "Each suit has 14 cards: ten numbered cards and four court cards.",
        },
      },
      {
        prompt: { he: 'איזה מהקלפים הבאים שייך לארקנה הקטנה?', en: "Which of these cards belongs to the minor arcana?" },
        options: [
          { he: 'הכוכב', en: "The Star" },
          { he: 'אביר החרבות', en: "Knight of Swords" },
          { he: 'השוטה', en: "The Fool" },
          { he: 'העולם', en: "The World" },
        ],
        correct: 1,
        explain: {
          he: 'לאביר החרבות יש סדרה ודרגה, ולכן הוא שייך לארקנה הקטנה. שלושת האחרים הם קלפים של הארקנה הגדולה.',
          en: "The Knight of Swords has a suit and a rank, so it belongs to the minor arcana. The other three are major arcana cards.",
        },
      },
    ],
  },
  {
    id: 'b03',
    track: 'beginner',
    order: 3,
    title: { he: 'הארקנה הגדולה, חלק ראשון: מסע השוטה יוצא לדרך', en: "The Major Arcana, Part One: The Fool's Journey Begins" },
    intro: {
      he: 'את הארקנה הגדולה אפשר לקרוא כסיפור אחד ארוך על התבגרות. נתחיל בתחילת הדרך, עם השוטה ועם שבע הדמויות הראשונות שהוא פוגש, מהקוסם ועד המרכבה, ונראה מה כל אחת מלמדת.',
      en: "The major arcana can be read as one long story about growing up. We begin at the start of the road, with The Fool and the first seven figures met along the way.",
    },
    minutes: 6,
    sections: [
      {
        heading: { he: 'מסע השוטה', en: "The Fool's journey" },
        body: {
          he: `אחת הדרכים היפות ללמוד את הארקנה הגדולה היא לקרוא אותה כסיפור אחד. הגיבור הוא השוטה, קלף מספר 0, ו-21 הקלפים האחרים הם הדמויות והחוויות שפוגשים לאורך הדרך. הראשון שבהם הוא הקוסם.\n\nנסתכל על התמונה של השוטה. נווד צעיר פוסע אל שפת צוק, והפנים מורמות לשמיים. צרור קטן, ורד לבן, וכלב קטן שמקפץ לצידו.\n\nהשוטה איננו טיפש. השוטה חדש. אפס הוא המספר שלפני כל ספירה, הרגע שבו הכול עוד אפשרי. בקריאה הקלף מדבר על התחלות, על אמון, ועל צעד שעושים בלי לדעת איך הוא ייגמר.`,
          en: `One of the nicest ways to learn the major arcana is to read them as a single story. The hero is The Fool, card number 0, and the other 21 cards are the people and experiences met along the road. The first of them is The Magician.\n\nLook at The Fool's picture. A young traveller steps toward the edge of a cliff, face lifted to the sky. A small bundle, a white rose, a little dog jumping alongside.\n\nThe Fool is not stupid. The Fool is new. Zero is the number before all counting, when everything is still possible. In a reading the card speaks of beginnings, trust, and a step taken without knowing how it ends.`,
        },
        cardIds: ['major-00', 'major-01'],
      },
      {
        heading: { he: 'הקוסם והכוהנת הגדולה: לעשות ולדעת', en: "The Magician and The High Priestess: doing and knowing" },
        body: {
          he: `שתי הדמויות הראשונות בדרך הן סוג של מורים. הקוסם, קלף 1, עומד ליד שולחן שעליו מטה, גביע, חרב ומטבע: הכלים של כל ארבע הסדרות. יד אחת מצביעה למעלה, והשנייה למטה. המסר פשוט: הכלים כבר כאן, אפשר להשתמש בהם. זה קלף של רצון, מיומנות ועשייה ממוקדת.\n\nהכוהנת הגדולה, קלף 2, יושבת בשקט בין עמוד שחור לעמוד לבן, מגילה בחיקה ופרוכת מאחוריה. היא לא פועלת. היא מקשיבה. הקלף שלה עוסק באינטואיציה, בידיעה שקטה, ובדברים שעוד לא בשלים להיאמר בקול.`,
          en: `The first two figures on the road are teachers of a kind. The Magician, card 1, stands at a table with a wand, a cup, a sword and a pentacle: the tools of all four suits. One hand points up, the other down. The message is simple: the tools are here, use them. This card is about will, skill and focused action.\n\nThe High Priestess, card 2, sits still between a black pillar and a white one, with a scroll in her lap and a veil behind her. She does not act. She listens. Her card is about intuition, quiet knowledge, and things that are not yet ready to be said.`,
        },
        cardIds: ['major-01', 'major-02'],
      },
      {
        heading: { he: 'הקיסרית, הקיסר והכוהן הגדול', en: "The Empress, The Emperor and The Hierophant" },
        body: {
          he: `אחר כך מגיעות שלוש דמויות שמעצבות כל ילדות. הקיסרית, קלף 3, נחה בגן, ולרגליה חיטה בשלה. היא מייצגת טיפול, שפע, את הגוף, ואת כל מה שצומח כשמזינים אותו.\n\nהקיסר, קלף 4, יושב על כס אבן שמעוטר בראשי אילים. הוא מביא מבנה, גבולות ואחריות. במקום שבו הקיסרית נותנת לדברים לצמוח, הקיסר נותן להם מסגרת.\n\nהכוהן הגדול, קלף 5, מרים יד בברכה מול שני תלמידים. הוא מייצג מסורת, לימוד וערכים משותפים: כל מה שמקבלים ממורים, מקהילה, וממי שהיו כאן לפנינו.`,
          en: `Next come three figures who shape every childhood. The Empress, card 3, rests in a garden with ripe wheat at her feet. She stands for care, abundance, the body, and everything that grows when it is nourished.\n\nThe Emperor, card 4, sits on a stone throne decorated with rams' heads. He brings structure, boundaries and responsibility. Where The Empress lets things grow, The Emperor gives them a frame.\n\nThe Hierophant, card 5, raises a hand in blessing before two students. He represents tradition, learning and shared values: the things we receive from teachers, communities and the people who came before us.`,
        },
        cardIds: ['major-03', 'major-04', 'major-05'],
      },
      {
        heading: { he: 'האוהבים והמרכבה: לבחור ולצאת לדרך', en: "The Lovers and The Chariot: choosing and setting out" },
        body: {
          he: `עם האוהבים, קלף 6, הנווד עושה בחירה אמיתית ראשונה. גבר ואישה עומדים מתחת למלאך, גלויים ובלי הסתרה. הקלף מדבר על אהבה, אבל גם על ערכים: לבחור במה ובמי אנחנו באמת עומדים.\n\nהמרכבה, קלף 7, מראה מה בא אחרי בחירה. דמות בשריון עומדת במרכבה שרתומים אליה שני ספינקסים, אחד שחור ואחד לבן. כל אחד מהם יכול למשוך לכיוון אחר, ונדרש כוח רצון כדי להחזיק אותם יחד.\n\nהמרכבה סוגרת את החלק הראשון של המסע. הנווד הצעיר למד, בחר ויצא לדרך, עם כיוון ועם נחישות.`,
          en: `With The Lovers, card 6, the traveller makes a first real choice. A man and a woman stand beneath an angel, open and unhidden. The card is about love, but also about values: choosing what and whom we truly stand with.\n\nThe Chariot, card 7, shows what comes after a choice. An armoured driver stands in a chariot drawn by two sphinxes, one black and one white. They could pull in different directions, and it takes will to keep them together.\n\nThe Chariot closes the first part of the journey. The young traveller has learned, chosen and set out, with direction and determination.`,
        },
        cardIds: ['major-06', 'major-07'],
      },
    ],
    takeaways: {
      he: [
        'את הארקנה הגדולה אפשר לקרוא כסיפור אחד: מסע השוטה.',
        'השוטה הוא קלף 0: התחלה, אמון, וצעד אל הלא נודע.',
        'הקוסם פועל והכוהנת הגדולה מקשיבה. הקיסרית מצמיחה, הקיסר נותן מסגרת, והכוהן הגדול מעביר מסורת.',
        'האוהבים עוסקים בבחירה ובערכים, והמרכבה ביציאה לדרך בכוח הרצון.',
      ],
      en: [
        "The major arcana can be read as one story: the Fool's journey.",
        "The Fool is card 0: a beginning, trust, and a step into the unknown.",
        "The Magician acts and The High Priestess listens. The Empress nurtures, The Emperor gives structure, and The Hierophant passes on tradition.",
        "The Lovers are about choice and values, and The Chariot is about setting out with willpower.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'מה המספר של קלף השוטה?', en: "What is the number of The Fool?" },
        options: [
          { he: '1', en: "1" },
          { he: '0', en: "0" },
          { he: '21', en: "21" },
        ],
        correct: 1,
        explain: {
          he: 'השוטה הוא קלף 0, המספר שלפני כל ספירה, כשהכול עוד אפשרי.',
          en: "The Fool is card 0, the number before all counting, when everything is still possible.",
        },
      },
      {
        prompt: { he: 'באיזה קלף מונחים על השולחן הכלים של כל ארבע הסדרות?', en: "Which card shows the tools of all four suits on a table?" },
        options: [
          { he: 'הכוהנת הגדולה', en: "The High Priestess" },
          { he: 'הקיסר', en: "The Emperor" },
          { he: 'הקוסם', en: "The Magician" },
          { he: 'המרכבה', en: "The Chariot" },
        ],
        correct: 2,
        explain: {
          he: 'על השולחן של הקוסם מונחים מטה, גביע, חרב ומטבע.',
          en: "The Magician's table holds a wand, a cup, a sword and a pentacle.",
        },
      },
      {
        prompt: { he: 'מה מייצג הקיסר בעיקר?', en: "What does The Emperor mainly stand for?" },
        options: [
          { he: 'מבנה, גבולות ואחריות', en: "Structure, boundaries and responsibility" },
          { he: 'אינטואיציה וידיעה שקטה', en: "Intuition and quiet knowledge" },
          { he: 'שפע וצמיחה', en: "Abundance and growth" },
        ],
        correct: 0,
        explain: {
          he: 'הקיסר נותן לדברים מסגרת: מבנה, גבולות ואחריות.',
          en: "The Emperor gives things a frame: structure, boundaries and responsibility.",
        },
      },
      {
        prompt: { he: 'איזה קלף סוגר את החלק הראשון של המסע?', en: "Which card closes the first part of the journey?" },
        options: [
          { he: 'האוהבים', en: "The Lovers" },
          { he: 'הכוהן הגדול', en: "The Hierophant" },
          { he: 'הקיסרית', en: "The Empress" },
          { he: 'המרכבה', en: "The Chariot" },
        ],
        correct: 3,
        explain: {
          he: 'המרכבה, קלף 7, מסיימת את החלק הראשון: הנווד יוצא לדרך עם כיוון ונחישות.',
          en: "The Chariot, card 7, ends the first part: the traveller sets out with direction and determination.",
        },
      },
    ],
  },
  {
    id: 'b04',
    track: 'beginner',
    order: 4,
    title: { he: 'הארקנה הגדולה, חלק שני: הדרך פונה פנימה', en: "The Major Arcana, Part Two: The Road Turns Inward" },
    intro: {
      he: 'באמצע המסע הדרך פונה פנימה. שבעת הקלפים האלה, מהכוח ועד המתינות, עוסקים באומץ, בהתבודדות, בשינוי, בסיומים ובאיזון, וביניהם גם הקלף שהכי קל לטעות בהבנה שלו בכל החפיסה.',
      en: "In the middle of the journey the road turns inward. These seven cards, from Strength to Temperance, deal with courage, solitude, change, endings and balance, and include the most misunderstood card in the deck.",
    },
    minutes: 6,
    sections: [
      {
        heading: { he: 'הכוח והנזיר: המבט פנימה', en: "Strength and The Hermit: looking inward" },
        body: {
          he: `שבעת הקלפים הראשונים עסקו בעולם שבחוץ. עכשיו המסע פונה פנימה.\n\nהכוח, קלף 8, מראה אישה שמניחה בשלווה את ידיה על לסתות של אריה. אין בתמונה מאבק. זה סוג אחר של עוצמה: סבלנות, עדינות, ואומץ שלא צריך לצעוק. האריה הוא הפחד או הכעס שלנו, והקלף מציע להתיידד איתו במקום להילחם בו.\n\nהנזיר, קלף 9, עומד לבדו על פסגת הר ומחזיק פנס. הנווד מתרחק מהרעש כדי למצוא תשובה משלו. הקלף מדבר על בדידות מבחירה, על התבוננות, ועל אור קטן אבל אישי.`,
          en: `The first seven cards dealt with the outer world. Now the journey turns inward.\n\nStrength, card 8, shows a woman calmly resting her hands on a lion's jaws. There is no struggle in the picture. This is a different kind of power: patience, gentleness and courage that does not need to shout. The lion is our own fear or temper, and the card suggests befriending it.\n\nThe Hermit, card 9, stands alone on a mountain top, holding a lantern. The traveller steps back from the noise to find a personal answer. The card speaks of chosen solitude, reflection, and a light that is small but one's own.`,
        },
        cardIds: ['major-08', 'major-09'],
      },
      {
        heading: { he: 'גלגל המזל והצדק: מה תלוי בנו ומה לא', en: "Wheel of Fortune and Justice: what is ours and what is not" },
        body: {
          he: `קלף 10, גלגל המזל, הוא גלגל גדול שמסתובב בשמיים. דמויות עולות בצד אחד ויורדות בצד השני. הוא מזכיר שהחיים נעים במחזורים, ושיש שינויים שמגיעים בלי לשאול אותנו. תקופות טובות חולפות, וגם הקשות.\n\nהצדק, קלף 11, עונה מהצד השני. דמות יושבת מחזיקה חרב זקופה ביד אחת ומאזניים ביד השנייה. כאן הנושא הוא מה שכן תלוי בנו: יושר, הגינות, ולקיחת אחריות על התוצאות של הבחירות שלנו.\n\nכשקוראים את שני הקלפים יחד, עולה שאלה שימושית. מה כאן לא בשליטתנו, ועל מה האחריות כן שלנו?`,
          en: `Card 10, the Wheel of Fortune, is a great wheel turning in the sky. Figures rise on one side and descend on the other. It reminds us that life moves in cycles, and that some changes arrive without asking us. Good times pass, and so do hard ones.\n\nJustice, card 11, answers from the other side. A seated figure holds a raised sword in one hand and a pair of scales in the other. Here the subject is what does depend on us: honesty, fairness, and owning the results of our choices.\n\nRead together, the two cards ask a useful question. What here is outside our control, and what is ours to answer for?`,
        },
        cardIds: ['major-10', 'major-11'],
      },
      {
        heading: { he: 'התלוי והמוות: לעצור ולסיים', en: "The Hanged Man and Death: pausing and ending" },
        body: {
          he: `התלוי, קלף 12, תלוי הפוך מרגל אחת, ופניו שלוות. זה לא עונש. הוא עצר, ומהתנוחה הזאת העולם נראה אחרת. הקלף מדבר על השהיה, על ויתור על שליטה, ועל מבט חדש בבעיה ישנה.\n\nהמוות, קלף 13, הוא הקלף שמתחילים הכי חוששים ממנו, והוא לא מדבר על מוות פיזי. שלד בשריון רוכב על סוס לבן, ובמרחק השמש זורחת. הקלף עוסק בסיומים: פרק שנסגר, תפקיד שכבר קטן עלינו, הרגל שהגיע הזמן להיפרד ממנו. משהו נגמר כדי שמשהו אחר יוכל להתחיל.`,
          en: `The Hanged Man, card 12, hangs upside down by one foot, and his face is calm. He is not being punished. He has stopped, and from this position the world looks different. The card speaks of pause, letting go of control, and seeing an old problem from a new angle.\n\nDeath, card 13, is the card beginners fear most, and it does not mean physical death. A skeleton in armour rides a white horse while the sun rises in the distance. The card is about endings: a chapter that closes, a role we have outgrown, a habit we are ready to drop. Something ends so that something else can begin.`,
        },
        cardIds: ['major-12', 'major-13'],
      },
      {
        heading: { he: 'המתינות: למצוא את המידה', en: "Temperance: finding the measure" },
        body: {
          he: `אחרי הסיום של קלף 13 מגיע קלף שקט. במתינות, קלף 14, מלאך מוזג מים מגביע לגביע, רגל אחת על היבשה ורגל אחת במים.\n\nהקלף עוסק במיזוג ובאיזון. לא יותר מדי ולא פחות מדי. שני דברים שנראו מנוגדים מתערבבים לאט, עד שהם עובדים יחד. הוא מדבר גם על סבלנות, כי מיזוג טוב לוקח זמן.\n\nכאן נסגר החלק האמצעי של המסע. הנווד מצא כוח פנימי, קיבל את השינוי, נתן למשהו להסתיים, ולמד מידה. העבודה של שבעת הקלפים האלה נעשית בעיקר בפנים, במקום שאף אחד אחר לא רואה.`,
          en: `After the ending of card 13 comes a quiet card. In Temperance, card 14, an angel pours water from one cup to another, with one foot on land and one in the water.\n\nThe card is about blending and balance. Not too much and not too little. Two things that seemed opposed are mixed, slowly, until they work together. It also speaks of patience, because good mixing takes time.\n\nThis closes the middle part of the journey. The traveller has found inner strength, accepted change, let something end, and learned moderation. The work of these seven cards happens mostly on the inside, where nobody else can see it.`,
        },
        cardIds: ['major-13', 'major-14'],
      },
    ],
    takeaways: {
      he: [
        'קלפים 8 עד 14 מתארים עבודה פנימית: כוח, התבודדות, שינוי, סיום ואיזון.',
        'הכוח הוא עוצמה עדינה וסבלנית, והנזיר הוא חיפוש של תשובה אישית בשקט.',
        'גלגל המזל מדבר על מה שלא בשליטתנו, והצדק על האחריות שכן שלנו.',
        'קלף המוות עוסק בסיומים ובמעבר, ולא במוות פיזי.',
      ],
      en: [
        "Cards 8 to 14 describe inner work: strength, solitude, change, ending and balance.",
        "Strength is gentle, patient power, and The Hermit is a quiet search for a personal answer.",
        "The Wheel of Fortune speaks of what is outside our control, and Justice of what we are responsible for.",
        "The Death card is about endings and transition, not physical death.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'על מה מדבר בדרך כלל קלף המוות?', en: "What does the Death card usually speak about?" },
        options: [
          { he: 'על מוות פיזי', en: "Physical death" },
          { he: 'על סיום של פרק ומעבר לשלב חדש', en: "The end of a chapter and a move to a new stage" },
          { he: 'על מזל רע שאי אפשר לשנות', en: "Bad luck that cannot be changed" },
        ],
        correct: 1,
        explain: {
          he: 'הקלף עוסק בסיומים: משהו נגמר כדי שמשהו אחר יוכל להתחיל.',
          en: "The card is about endings: something ends so that something else can begin.",
        },
      },
      {
        prompt: { he: 'באיזה קלף אישה מניחה את ידיה על לסתות של אריה?', en: "In which card does a woman rest her hands on a lion's jaws?" },
        options: [
          { he: 'הנזיר', en: "The Hermit" },
          { he: 'הצדק', en: "Justice" },
          { he: 'המתינות', en: "Temperance" },
          { he: 'הכוח', en: "Strength" },
        ],
        correct: 3,
        explain: {
          he: 'זה קלף הכוח, קלף 8, שמדבר על עוצמה עדינה ועל אומץ שקט.',
          en: "This is Strength, card 8, which speaks of gentle power and quiet courage.",
        },
      },
      {
        prompt: { he: 'מה המספר של קלף הצדק בחפיסה שלנו?', en: "What number is Justice in our deck?" },
        options: [
          { he: '11', en: "11" },
          { he: '8', en: "8" },
          { he: '14', en: "14" },
        ],
        correct: 0,
        explain: {
          he: 'בחפיסת ריידר-וייט-סמית הצדק הוא קלף 11, והכוח הוא קלף 8.',
          en: "In the Rider-Waite-Smith deck Justice is card 11, and Strength is card 8.",
        },
      },
      {
        prompt: { he: 'מה המסר המרכזי של התלוי?', en: "What is the main message of The Hanged Man?" },
        options: [
          { he: 'עונש על טעות', en: "Punishment for a mistake" },
          { he: 'צריך למהר ולפעול', en: "Hurry up and act" },
          { he: 'עצירה ומבט חדש על המצב', en: "A pause and a new view of the situation" },
        ],
        correct: 2,
        explain: {
          he: 'התלוי עצר מבחירה, ומהתנוחה ההפוכה הוא רואה את העולם אחרת.',
          en: "The Hanged Man has stopped by choice, and from his upside-down position he sees the world differently.",
        },
      },
    ],
  },
  {
    id: 'b05',
    track: 'beginner',
    order: 5,
    title: { he: 'הארקנה הגדולה, חלק שלישי: מהצל אל האור', en: "The Major Arcana, Part Three: From Shadow to Light" },
    intro: {
      he: 'שבעת הקלפים האחרונים מעבירים את הנווד דרך צל וטלטלה אל האור, ולבסוף הביתה. נכיר אותם אחד אחד, ואחר כך נסתכל מלמעלה על הדרך כולה, מהשוטה ועד העולם.',
      en: "The last seven cards take the traveller through shadow and upheaval into light, and finally home. We will meet them one by one, and then look back at the whole road from above.",
    },
    minutes: 6,
    sections: [
      {
        heading: { he: 'השטן והמגדל: שרשראות ושבירה', en: "The Devil and The Tower: chains and breaking" },
        body: {
          he: `החלק האחרון של המסע מתחיל בחושך. בקלף השטן, קלף 15, גבר ואישה עומדים כבולים לאבן מתחת לדמות בעלת קרניים. כדאי להסתכל מקרוב: השרשראות שעל הצוואר שלהם רפויות. אפשר פשוט להסיר אותן.\n\nהקלף עוסק במה שמחזיק אותנו: הרגלים, פחדים, תלות, סיפורים שאנחנו מספרים לעצמנו על כך שאין ברירה. הוא שואל איפה אנחנו חופשיים יותר ממה שנדמה לנו.\n\nהמגדל, קלף 16, הוא הרגע שבו מבנה מזויף נשבר. ברק מכה, כתר נופל, אנשים צונחים החוצה. זה פתאומי ולא נעים. אבל מה שנופל נבנה בדרך כלל על יסוד חלש, והאמת שמתגלה מפנה את השטח.`,
          en: `The last part of the journey begins in the dark. In The Devil, card 15, a man and a woman stand chained to a block beneath a horned figure. Look closely: the chains around their necks are loose. They could lift them off.\n\nThe card is about what holds us: habits, fears, attachments, stories we tell ourselves about having no choice. It asks where we are more free than we think.\n\nThe Tower, card 16, is the moment a false structure breaks. Lightning strikes, a crown falls, people tumble out. It is sudden and uncomfortable. Yet what falls is usually something built on a weak foundation, and the truth it reveals clears the ground.`,
        },
        cardIds: ['major-15', 'major-16'],
      },
      {
        heading: { he: 'הכוכב, הירח והשמש: שלושה אורות', en: "The Star, The Moon and The Sun: three lights" },
        body: {
          he: `אחרי הסערה מגיעים שלושה אורות בשמיים, וכל אחד בהיר מקודמו. הכוכב, קלף 17, מראה אישה שמוזגת מים מתחת לשמי לילה פתוחים. זה קלף של תקווה, של התחדשות, ושל אמון שקט אחרי תקופה קשה.\n\nהירח, קלף 18, מאיר שביל בין שני מגדלים, וכלב וזאב מייללים אליו. אור הירח עמום, והדברים נראים לא ברורים. הקלף מדבר על חלומות, על פחדים, על דמיון, ועל המשך ההליכה גם כשלא רואים טוב.\n\nהשמש, קלף 19, היא אור יום מלא. ילד רוכב על סוס לבן מתחת לשמש ענקית, ומאחוריו חמניות. שמחה, חום, חיוניות, וההקלה הפשוטה של לראות דברים כמו שהם.`,
          en: `After the storm come three lights in the sky, each brighter than the last. The Star, card 17, shows a woman pouring water under an open night sky. It is the card of hope, renewal and quiet trust after a hard time.\n\nThe Moon, card 18, lights a path between two towers while a dog and a wolf howl. Moonlight is dim and things look uncertain. The card speaks of dreams, fears, imagination, and walking on without seeing clearly.\n\nThe Sun, card 19, is full daylight. A child rides a white horse under a huge sun, with sunflowers behind. Joy, warmth, vitality, and the simple relief of seeing things as they are.`,
        },
        cardIds: ['major-17', 'major-18', 'major-19'],
      },
      {
        heading: { he: 'יום הדין והעולם: התעוררות והשלמה', en: "Judgement and The World: awakening and completion" },
        body: {
          he: `ביום הדין, קלף 20, מלאך תוקע בחצוצרה ואנשים קמים בזרועות פתוחות. הקלף לא עוסק בשיפוט של אחרים כלפינו. זו קריאת השכמה: רגע שבו מסתכלים ביושר על הדרך שעברנו, סולחים על מה שצריך לסלוח, ונענים למה שקורא לנו הלאה.\n\nהעולם, קלף 21, הוא הקלף האחרון. רקדנית נעה בתוך זר ירוק, וארבע דמויות מביטות מהפינות. המסע הושלם. הקלף מייצג שלמות, הישג, והתחושה של להיות במקום הנכון.\n\nומה אחר כך? הזר הוא גם פתח. אחרי העולם הסיפור חוזר ל-0, והשוטה יוצא שוב לדרך, קצת יותר חכם.`,
          en: `In Judgement, card 20, an angel sounds a trumpet and people rise with open arms. The card is not about being judged by others. It is a wake-up call: a moment of looking honestly at the road behind us, forgiving what needs forgiving, and answering what calls us next.\n\nThe World, card 21, is the last card. A dancer moves inside a green wreath, and four creatures watch from the corners. The journey is complete. The card stands for wholeness, achievement, and the feeling of being in the right place.\n\nAnd then? The wreath is also a doorway. After The World, the story returns to 0, and The Fool sets out again, a little wiser.`,
        },
        cardIds: ['major-20', 'major-21', 'major-00'],
      },
      {
        heading: { he: 'המסע כולו במבט אחד', en: "The whole journey at a glance" },
        body: {
          he: `עכשיו אפשר לראות את הסיפור המלא. קלפים 1 עד 7 עוסקים בעולם שבחוץ: לימוד, משפחה, מסורת, בחירה, יציאה לדרך. קלפים 8 עד 14 פונים פנימה: כוח, התבודדות, שינוי, סיום, איזון. קלפים 15 עד 21 עוסקים בשחרור ובהתעוררות: מפגש עם הצל, אובדן אשליות, מציאת האור.\n\nאין צורך לשנן את זה כחוק. זה סיפור שאפשר להישען עליו. כשקלף מהארקנה הגדולה מופיע בקריאה, אפשר לשאול: איפה הוא נמצא על הדרך? מה בא לפניו, ומה בא אחריו?\n\nהשאלה הזאת לבדה אומרת לעיתים קרובות משהו נכון על המקום שבו אנחנו עומדים עכשיו.`,
          en: `Now the full story can be seen. Cards 1 to 7 are about the outer world: learning, family, tradition, choice, setting out. Cards 8 to 14 turn inward: strength, solitude, change, endings, balance. Cards 15 to 21 are about release and awakening: facing the shadow, losing illusions, finding the light.\n\nThere is no need to memorise this as a rule. It is a story to lean on. When a major arcana card appears in a reading, we can ask: where on the road is this? What came before it, and what follows?\n\nThat question alone often says something true about where we stand right now.`,
        },
        cardIds: ['major-00', 'major-07', 'major-14', 'major-21'],
      },
    ],
    takeaways: {
      he: [
        'השטן שואל מה כובל אותנו, והשרשראות בתמונה רפויות.',
        'המגדל הוא שבירה פתאומית של מבנה שנבנה על יסוד חלש.',
        'הכוכב, הירח והשמש הם שלושה אורות: תקווה, אי ודאות ובהירות מלאה.',
        'יום הדין הוא קריאת השכמה, והעולם הוא השלמה. אחריו השוטה יוצא שוב לדרך.',
      ],
      en: [
        "The Devil asks what binds us, and the chains in the picture are loose.",
        "The Tower is the sudden collapse of a structure built on a weak foundation.",
        "The Star, The Moon and The Sun are three lights: hope, uncertainty and full clarity.",
        "Judgement is a wake-up call and The World is completion. After it The Fool sets out again.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'איזה פרט חשוב אפשר לראות בשרשראות שבקלף השטן?', en: "What important detail can be seen in the chains of The Devil?" },
        options: [
          { he: 'הן רפויות, ואפשר להסיר אותן', en: "They are loose and could be lifted off" },
          { he: 'הן נעולות במנעול כבד', en: "They are locked with a heavy padlock" },
          { he: 'אין בקלף שרשראות בכלל', en: "There are no chains in the card at all" },
        ],
        correct: 0,
        explain: {
          he: 'השרשראות רפויות, והקלף שואל איפה אנחנו חופשיים יותר ממה שנדמה לנו.',
          en: "The chains are loose, and the card asks where we are more free than we think.",
        },
      },
      {
        prompt: { he: 'אילו שלושה קלפים נקראים בשיעור "שלושה אורות"?', en: "Which three cards does the lesson call the three lights?" },
        options: [
          { he: 'השטן, המגדל והכוכב', en: "The Devil, The Tower and The Star" },
          { he: 'השמש, יום הדין והעולם', en: "The Sun, Judgement and The World" },
          { he: 'הכוכב, הירח והשמש', en: "The Star, The Moon and The Sun" },
        ],
        correct: 2,
        explain: {
          he: 'הכוכב (17), הירח (18) והשמש (19) באים זה אחרי זה, וכל אחד בהיר מקודמו.',
          en: "The Star (17), The Moon (18) and The Sun (19) follow one another, each brighter than the last.",
        },
      },
      {
        prompt: { he: 'מהו הקלף האחרון בארקנה הגדולה?', en: "What is the last card of the major arcana?" },
        options: [
          { he: 'יום הדין', en: "Judgement" },
          { he: 'העולם', en: "The World" },
          { he: 'השמש', en: "The Sun" },
        ],
        correct: 1,
        explain: {
          he: 'העולם, קלף 21, מסיים את המסע ומייצג שלמות והשלמה.',
          en: "The World, card 21, ends the journey and stands for wholeness and completion.",
        },
      },
      {
        prompt: { he: 'מה מתאר קלף המגדל?', en: "What does The Tower describe?" },
        options: [
          { he: 'שבירה פתאומית של מבנה רעוע', en: "The sudden collapse of a shaky structure" },
          { he: 'צמיחה איטית ובטוחה', en: "Slow and steady growth" },
          { he: 'חגיגה עם חברים', en: "A celebration with friends" },
          { he: 'מנוחה שקטה', en: "A quiet rest" },
        ],
        correct: 0,
        explain: {
          he: 'במגדל ברק מכה והמבנה נשבר, ומה שנופל נבנה בדרך כלל על יסוד חלש.',
          en: "In The Tower lightning strikes and the structure breaks, and what falls was usually built on a weak foundation.",
        },
      },
    ],
  },
  {
    id: 'b06',
    track: 'beginner',
    order: 6,
    title: { he: 'ארבע סדרות, ארבעה יסודות', en: "Four Suits, Four Elements" },
    intro: {
      he: 'אש, מים, אוויר ואדמה. כל אחת מארבע הסדרות שייכת ליסוד אחד, ומי שמבין איך היסוד מתנהג מקבל את הדרך הקצרה ביותר להבין את כל ארבעה עשר הקלפים של הסדרה.',
      en: "Fire, water, air and earth. Each of the four suits belongs to one element, and knowing how the element behaves is the quickest way to understand all fourteen cards of its suit.",
    },
    minutes: 7,
    sections: [
      {
        heading: { he: 'ארבע סדרות, ארבעה תחומי חיים', en: "Four suits, four areas of life" },
        body: {
          he: `הארקנה הקטנה מחולקת לארבע סדרות, וכל סדרה קשורה לאחד מארבעת היסודות הקלאסיים. המטות שייכים לאש. הגביעים שייכים למים. החרבות שייכות לאוויר. המטבעות שייכים לאדמה.\n\nהיסודות האלה אינם כימיה. הם דימויים. אש מחממת ושורפת. מים זורמים ומקבלים את צורת הכלי. אוויר נע בלי להיראות ונושא קול. אדמה מוצקה ואיטית, ודברים צומחים ממנה.\n\nאם זוכרים איך כל יסוד מתנהג, כבר יודעים איך הסדרה שלו מתנהגת. נסתכל על ארבעת האסים: בכל אחד מהם יד מושיטה חפץ אחד, המתנה הנקייה של אותו יסוד.`,
          en: `The minor arcana is divided into four suits, and each suit is linked to one of the four classical elements. Wands belong to fire. Cups belong to water. Swords belong to air. Pentacles belong to earth.\n\nThe elements are not chemistry. They are images. Fire warms and burns. Water flows and takes the shape of its container. Air moves unseen and carries sound. Earth is solid and slow, and things grow from it.\n\nIf we remember how each element behaves, we already know how its suit behaves. Look at the four aces: in each one a hand offers a single object, the pure gift of that element.`,
        },
        cardIds: ['wands-01', 'cups-01', 'swords-01', 'pentacles-01'],
      },
      {
        heading: { he: 'מטות: אש', en: "Wands: fire" },
        body: {
          he: `המטות הם סדרת האש. הקלפים שלהם מדברים על אנרגיה, תשוקה, יצירתיות, אומץ, ועל הדחף לעשות משהו. בכל פעם שאומרים "אני רוצה" או "יאללה, יוצאים", אנחנו בארץ המטות.\n\nאש מתחילה דברים. בשלושה מטות דמות משקיפה אל הים ומחכה לספינות שנשלחו לדרך. בשמונה מטות שמונה מקלות עפים באוויר: מהירות, חדשות, תנופה.\n\nלאש יש גם צד קשה. היא יכולה לבעור מהר מדי, לאבד סבלנות, או להישאר בלי חומר בעירה. קריאה מלאה במטות עוסקת לעיתים קרובות במוטיבציה: מה מדליק אותנו, ואיך שומרים על הלהבה.`,
          en: `Wands are the suit of fire. Their cards speak about energy, desire, creativity, courage and the urge to do something. Whenever we say 'I want' or 'let's go', we are in the land of wands.\n\nFire starts things. In the Three of Wands a figure looks out over the sea, waiting for ships that were sent out. In the Eight of Wands, eight staffs fly through the air: speed, news, momentum.\n\nFire also has a difficult side. It can burn too fast, lose patience, or run out of fuel. A reading full of wands is often about motivation: what lights us up, and how to keep the flame going.`,
        },
        cardIds: ['wands-01', 'wands-03', 'wands-08'],
      },
      {
        heading: { he: 'גביעים: מים', en: "Cups: water" },
        body: {
          he: `הגביעים הם סדרת המים. הם עוסקים ברגשות, בקשרים, באינטואיציה ובדמיון. אהבה, חברות, געגוע, צער ושמחה גרים כולם כאן.\n\nגביע הוא כלי שמחזיק, וזה המפתח לסדרה: מה אנחנו מחזיקים בפנים, ומה אנחנו חולקים עם אחרים? בשני גביעים שני אנשים מושיטים זה לזה גביע, תמונה של מפגש ושל כבוד הדדי. בשלושה גביעים שלוש חברות מרימות גביעים בחגיגה.\n\nגם למים יש צד קשה. הם יכולים להציף, או לעמוד במקום ולהתעפש. קלפי גביעים יכולים להצביע על מצבי רוח שסוחפים אותנו, או על רגשות שלא היה להם לאן לזרום.`,
          en: `Cups are the suit of water. They deal with feelings, relationships, intuition and imagination. Love, friendship, longing, grief and joy all live here.\n\nA cup is something that holds, and that is the key to the suit: what are we holding inside, and what do we share with others? In the Two of Cups two people offer each other a cup, a picture of meeting and mutual respect. In the Three of Cups, three friends lift their cups in celebration.\n\nWater also has its harder side. It can flood, or stand still and grow stale. Cups cards may point to moods that carry us away, or to feelings that have had nowhere to go.`,
        },
        cardIds: ['cups-01', 'cups-02', 'cups-03'],
      },
      {
        heading: { he: 'חרבות: אוויר', en: "Swords: air" },
        body: {
          he: `החרבות הן סדרת האוויר. זה עולם המחשבה: רעיונות, מילים, החלטות, אמת ועימות. חרב חותכת, וגם מחשבה חותכת. היא מפרידה בין דבר לדבר, ואומרת כן לזה ולא לזה.\n\nבמיטבה הסדרה מביאה בהירות ודיבור ישר. אס החרבות הוא להב אחד זקוף, רעיון ברור.\n\nבסדרה יש הרבה תמונות מתוחות, כי המחשבה היא גם המקום שבו גרה הדאגה. בשתי חרבות דמות בעיניים מכוסות מחזיקה שני להבים מוצלבים ולא מצליחה להכריע. בשש חרבות סירה נושאת את נוסעיה אל מים שקטים יותר. קלפי החרבות שואלים מה אנחנו חושבים, והאם זה נכון.`,
          en: `Swords are the suit of air. This is the world of the mind: thoughts, words, decisions, truth and conflict. A sword cuts, and thinking cuts too. It separates one thing from another and says yes to this and no to that.\n\nAt its best the suit brings clarity and honest speech. The Ace of Swords is a single blade held upright, a clear idea.\n\nThe suit has many tense pictures, because the mind is also where worry lives. In the Two of Swords a blindfolded figure holds two crossed blades, unable to decide. In the Six of Swords a boat carries its passengers toward calmer water. Swords cards ask what we are thinking, and whether it is true.`,
        },
        cardIds: ['swords-01', 'swords-02', 'swords-06'],
      },
      {
        heading: { he: 'מטבעות: אדמה', en: "Pentacles: earth" },
        body: {
          he: `המטבעות הם סדרת האדמה. הם עוסקים בכל מה שאפשר לגעת בו: הגוף, הבית, העבודה, הכסף, האוכל, הטבע, והדברים שבונים בידיים לאורך זמן.\n\nאדמה היא איטית ואמינה. בשלושה מטבעות בעל מלאכה עובד על בניין, ושניים אחרים בוחנים את התוכנית: מיומנות ושיתוף פעולה. בשמונה מטבעות אומן מכין מטבע אחרי מטבע, תמונה של תרגול ושל סבלנות.\n\nהצד הקשה של האדמה הוא כבדות: להיתקע, להחזיק חזק מדי, או למדוד כל דבר לפי השווי שלו. קלפי המטבעות מורידים את הקריאה לקרקע ושואלים שאלה מעשית. מה הצעד הממשי הבא?`,
          en: `Pentacles are the suit of earth. They cover everything we can touch: the body, the home, work, money, food, nature, and the things we build with our hands over time.\n\nEarth is slow and reliable. In the Three of Pentacles a craftsman works on a building while two others study the plan: skill and cooperation. In the Eight of Pentacles a worker makes one coin after another, a picture of practice and patience.\n\nThe difficult side of earth is heaviness: getting stuck, holding on too tightly, or measuring everything by what it is worth. Pentacles cards bring a reading down to the ground and ask a practical question. What is the next real step?`,
        },
        cardIds: ['pentacles-01', 'pentacles-03', 'pentacles-08'],
      },
    ],
    takeaways: {
      he: [
        'מטות הם אש: דחף, תשוקה, יצירה ועשייה.',
        'גביעים הם מים: רגשות, קשרים, אינטואיציה ודמיון.',
        'חרבות הן אוויר: מחשבה, מילים, החלטות ואמת.',
        'מטבעות הם אדמה: גוף, בית, עבודה והעולם החומרי.',
      ],
      en: [
        "Wands are fire: drive, desire, creativity and action.",
        "Cups are water: feelings, relationships, intuition and imagination.",
        "Swords are air: thought, words, decisions and truth.",
        "Pentacles are earth: the body, home, work and the material world.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'איזה יסוד שייך לסדרת החרבות?', en: "Which element belongs to the suit of Swords?" },
        options: [
          { he: 'מים', en: "Water" },
          { he: 'אדמה', en: "Earth" },
          { he: 'אוויר', en: "Air" },
          { he: 'אש', en: "Fire" },
        ],
        correct: 2,
        explain: {
          he: 'החרבות הן סדרת האוויר, עולם המחשבה והמילים.',
          en: "Swords are the suit of air, the world of thought and words.",
        },
      },
      {
        prompt: { he: 'קריאה שרוב הקלפים בה הם גביעים עוסקת כנראה ב:', en: "A reading in which most cards are Cups is probably about:" },
        options: [
          { he: 'רגשות וקשרים', en: "Feelings and relationships" },
          { he: 'עבודה וכסף', en: "Work and money" },
          { he: 'תוכניות וויכוחים', en: "Plans and arguments" },
        ],
        correct: 0,
        explain: {
          he: 'הגביעים הם סדרת המים, והיא עוסקת ברגשות ובקשרים.',
          en: "Cups are the suit of water, which deals with feelings and relationships.",
        },
      },
      {
        prompt: { he: 'איזו סדרה שייכת ליסוד האש?', en: "Which suit belongs to the element of fire?" },
        options: [
          { he: 'מטבעות', en: "Pentacles" },
          { he: 'מטות', en: "Wands" },
          { he: 'גביעים', en: "Cups" },
        ],
        correct: 1,
        explain: {
          he: 'המטות הם סדרת האש: אנרגיה, תשוקה ודחף לעשות.',
          en: "Wands are the suit of fire: energy, desire and the urge to act.",
        },
      },
      {
        prompt: { he: 'במה עוסקים קלפי המטבעות?', en: "What do Pentacles cards deal with?" },
        options: [
          { he: 'במחשבות ובמילים', en: "Thoughts and words" },
          { he: 'בחלומות ובדמיון', en: "Dreams and imagination" },
          { he: 'בתשוקה ובהתלהבות', en: "Passion and enthusiasm" },
          { he: 'בגוף, בעבודה ובעולם החומרי', en: "The body, work and the material world" },
        ],
        correct: 3,
        explain: {
          he: 'המטבעות הם סדרת האדמה, והיא עוסקת בכל מה שאפשר לגעת בו.',
          en: "Pentacles are the suit of earth, which covers everything we can touch.",
        },
      },
    ],
  },
  {
    id: 'b07',
    track: 'beginner',
    order: 7,
    title: { he: 'המספרים, מאס ועד עשר', en: "The Numbers, Ace to Ten" },
    intro: {
      he: 'ארבעים קלפים ממוספרים נשמעים כמו הרבה לזכור. בשיעור הזה נלמד קיצור דרך: עשרה רעיונות פשוטים, אחד לכל מספר, שמתחברים עם ארבע הסדרות ופותחים את כל הקלפים האלה בבת אחת.',
      en: "Forty numbered cards sound like a lot to remember. This lesson offers a shortcut: ten simple ideas, one for each number, that combine with the four suits to unlock every one of them.",
    },
    minutes: 8,
    sections: [
      {
        heading: { he: 'מספר ועוד סדרה', en: "Number plus suit" },
        body: {
          he: `בארקנה הקטנה יש ארבעים קלפים ממוספרים, עשרה בכל סדרה. ללמוד ארבעים משמעויות נפרדות זו עבודה קשה. למזלנו יש קיצור דרך.\n\nלכל מספר, מהאס ועד עשר, יש רעיון אחד שנשאר זהה בכל ארבע הסדרות. הסדרה אומרת באיזה תחום בחיים מדובר. המספר אומר באיזה שלב של הסיפור אנחנו. מחברים את שניהם, ומתקבלת משמעות.\n\nניקח את המספר שתיים, שעוסק בזוגיות, בבחירה ובאיזון. במטות דמות מחזיקה גלובוס ושוקלת לאן לפנות. בגביעים שני אנשים נפגשים. בחרבות החלטה נתקעת. במטבעות להטוטן שומר שני מטבעות בתנועה. רעיון אחד, ארבעה עולמות שונים.`,
          en: `There are forty numbered cards in the minor arcana, ten in each suit. Learning forty separate meanings is hard work. Luckily there is a shortcut.\n\nEvery number, from ace to ten, carries one idea that stays the same in all four suits. The suit tells us the area of life. The number tells us the stage of the story. Put them together and a meaning appears.\n\nTake the number two, which is about pairing, choice and balance. In Wands a figure holds a globe and considers where to go. In Cups two people meet. In Swords a decision is stuck. In Pentacles a juggler keeps two coins moving. One idea, four different lives.`,
        },
        cardIds: ['wands-02', 'cups-02', 'swords-02', 'pentacles-02'],
      },
      {
        heading: { he: 'אס, שתיים, שלוש: משהו מתחיל', en: "Ace, two, three: something begins" },
        body: {
          he: `האס הוא המספר אחת: זרע. זה פוטנציאל גולמי, מתנה שעוד לא קיבלה צורה. אס המטות הוא ניצוץ של התלהבות, ואס הגביעים הוא רגש חדש.\n\nבשתיים מצטרף כוח שני. עכשיו יש שותף, בחירה, או שני צדדים שמחפשים איזון. הזרע כבר לא לבד.\n\nשלוש הוא צמיחה ראשונה. משהו מתחיל להיראות, לעיתים קרובות כי אנשים עובדים יחד. בשלושה מטבעות בעל מלאכה ושני מתכננים בונים זה לצד זה, ובשלושה גביעים חברות חוגגות. שלושת המספרים האלה מספרים את הפתיחה של כל סיפור: רעיון, מפגש, תוצאה ראשונה.`,
          en: `The ace is number one: a seed. It is raw potential, a gift that has not taken shape yet. The Ace of Wands is a spark of enthusiasm, and the Ace of Cups is a new feeling.\n\nTwo brings a second force. Now there is a partner, a choice, or two sides looking for balance. The seed is no longer alone.\n\nThree is first growth. Something starts to show, often because people work together. In the Three of Pentacles a craftsman and two planners build side by side, and in the Three of Cups friends celebrate. These three numbers tell the opening of any story: an idea, a meeting, a first result.`,
        },
        cardIds: ['wands-01', 'cups-01', 'cups-02', 'pentacles-03', 'cups-03'],
      },
      {
        heading: { he: 'ארבע, חמש, שש: לבנות, לטלטל, לתקן', en: "Four, five, six: building, shaking, mending" },
        body: {
          he: `ארבע הוא יציבות. ארבע רגליים לשולחן, ארבעה קירות לחדר. הדברים מתיישבים ומקבלים מבנה מוצק, ויש עצירה כדי לבסס. בארבע חרבות אביר שוכב במנוחה ואוסף כוחות.\n\nחמש מזעזע את המבנה. זה המספר של טלטלה ושל קונפליקט. בחמישה מטות חמישה צעירים מתנגשים במקלות, וכל אחד מושך לכיוון אחר. החמישיות לא נעימות, אבל הן לא נותנות לסיפור לקפוא במקום.\n\nשש מחזיר את ההרמוניה. אחרי הטלטלה בא תיקון, עם נתינה וקבלה. בשישה מטבעות סוחר מחלק מטבעות לנזקקים, ומאזניים בידו. האיזון חוזר, ברמה גבוהה יותר מקודם.`,
          en: `Four is stability. Four legs of a table, four walls of a room. Things settle and take a firm structure, and there is a pause to consolidate. In the Four of Swords a knight lies at rest, gathering strength.\n\nFive shakes the structure. It is the number of disruption and conflict. In the Five of Wands five young people clash with their staffs, each pulling a different way. Fives are uncomfortable, but they keep a story from freezing.\n\nSix restores harmony. After the shake comes repair, with giving and receiving. In the Six of Pentacles a merchant shares coins with people in need, scales in hand. Balance returns, at a higher level than before.`,
        },
        cardIds: ['swords-04', 'wands-05', 'pentacles-06'],
      },
      {
        heading: { he: 'שבע עד עשר: מבחן, מאמץ, בשלות, סיום', en: "Seven to ten: test, effort, ripeness, completion" },
        body: {
          he: `שבע הוא מבחן. החלק הקל מאחורינו, והגיע הזמן להעריך מחדש. בשבעה גביעים דמות עומדת מול שבעה חזיונות מפתים, וצריכה להבין מה מהם אמיתי. שמונה הוא תנועה ומאמץ ממוקד. המיומנות גדלה מתוך חזרה, כמו בשמונה מטבעות, שם אומן מעצב מטבע אחרי מטבע.\n\nתשע הוא בשלות. כמעט הכול כבר נאסף. בתשעה גביעים דמות מרוצה יושבת לפני שורה מלאה של גביעים. עשר הוא סוף המחזור: שיא, ולפעמים גם משא. בעשרה מטות דמות סוחבת את כל עשרת המטות בבת אחת. אחרי עשר הסיפור חוזר לאס חדש.`,
          en: `Seven is a test. The easy part is over and it is time to reassess. In the Seven of Cups a figure faces seven tempting visions and has to work out which are real. Eight is movement and focused effort. Skill grows through repetition, as in the Eight of Pentacles, where a craftsman shapes coin after coin.\n\nNine is ripeness. Almost everything has been gathered. In the Nine of Cups a contented figure sits in front of a full row of cups. Ten is the end of the cycle: a peak, and sometimes a load. In the Ten of Wands a figure carries all ten staffs at once. After ten the story returns to a new ace.`,
        },
        cardIds: ['cups-07', 'pentacles-08', 'cups-09', 'wands-10'],
      },
      {
        heading: { he: 'מנסים את הנוסחה', en: "Trying the formula" },
        body: {
          he: `נתרגל. נניח שיצא הקלף חמישה גביעים. חמש הוא טלטלה. גביעים הם רגשות. יחד: זעזוע רגשי, אובדן או אכזבה. עכשיו נסתכל על התמונה. דמות עטופה בגלימה בוהה בשלושה גביעים שנשפכו, ומאחוריה עומדים שני גביעים מלאים. התמונה מוסיפה משהו שהנוסחה לא יכלה לתת: לא הכול אבד.\n\nועוד אחד: ארבעה מטבעות. ארבע הוא יציבות, והמטבעות הם העולם החומרי. יחד: ביטחון, שמירה על מה שיש. בתמונה דמות לופתת מטבע בחוזקה, אולי בחוזקה רבה מדי.\n\nזו השיטה לכל ארבעים הקלפים. מספר, סדרה, ואחר כך התמונה, שלה תמיד שמורה המילה האחרונה.`,
          en: `Let's practise. Suppose the Five of Cups appears. Five is disruption. Cups are feelings. Together: an emotional upset, a loss or a disappointment. Now look at the picture. A cloaked figure stares at three spilled cups, while two full ones stand behind. The picture adds something the formula could not: not everything is lost.\n\nAnother one: the Four of Pentacles. Four is stability, pentacles are the material world. Together: security, holding on to what we have. In the picture a figure clutches a coin tightly, perhaps too tightly.\n\nThis is the method for all forty cards. Number, suit, and then the picture, which always has the last word.`,
        },
        cardIds: ['cups-05', 'pentacles-04'],
      },
    ],
    takeaways: {
      he: [
        'הסדרה אומרת באיזה תחום מדובר, והמספר אומר באיזה שלב של הסיפור אנחנו.',
        'אס, שתיים, שלוש: זרע, זוגיות ובחירה, צמיחה ראשונה.',
        'ארבע, חמש, שש: יציבות, טלטלה, הרמוניה שחוזרת.',
        'שבע עד עשר: מבחן, מאמץ ממוקד, בשלות וסוף מחזור. התמונה תמיד משלימה את הנוסחה.',
      ],
      en: [
        "The suit tells us the area of life, and the number tells us the stage of the story.",
        "Ace, two, three: a seed, pairing and choice, first growth.",
        "Four, five, six: stability, disruption, harmony restored.",
        "Seven to ten: a test, focused effort, ripeness and the end of a cycle. The picture always completes the formula.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'מה אומר לנו המספר של קלף בארקנה הקטנה?', en: "What does the number of a minor arcana card tell us?" },
        options: [
          { he: 'באיזה תחום בחיים מדובר', en: "The area of life involved" },
          { he: 'באיזה שלב של הסיפור אנחנו', en: "The stage of the story we are at" },
          { he: 'מי האדם שהקלף מתאר', en: "The person the card describes" },
        ],
        correct: 1,
        explain: {
          he: 'המספר מראה את השלב בסיפור, והסדרה מראה את התחום בחיים.',
          en: "The number shows the stage of the story, and the suit shows the area of life.",
        },
      },
      {
        prompt: { he: 'איזה מספר קשור לטלטלה ולקונפליקט?', en: "Which number is linked to disruption and conflict?" },
        options: [
          { he: 'ארבע', en: "Four" },
          { he: 'שש', en: "Six" },
          { he: 'חמש', en: "Five" },
          { he: 'תשע', en: "Nine" },
        ],
        correct: 2,
        explain: {
          he: 'חמש מזעזע את המבנה היציב של ארבע ומביא שינוי ועימות.',
          en: "Five shakes the stable structure of four and brings change and conflict.",
        },
      },
      {
        prompt: { he: 'מה מייצג האס?', en: "What does the ace stand for?" },
        options: [
          { he: 'זרע, התחלה ופוטנציאל גולמי', en: "A seed, a beginning and raw potential" },
          { he: 'סוף של מחזור', en: "The end of a cycle" },
          { he: 'מבחן והערכה מחדש', en: "A test and a reassessment" },
        ],
        correct: 0,
        explain: {
          he: 'האס הוא המספר אחת: זרע של היסוד, לפני שקיבל צורה.',
          en: "The ace is number one: the seed of its element, before it takes shape.",
        },
      },
      {
        prompt: { he: 'לפי הנוסחה, מה אומר הקלף ארבעה מטבעות?', en: "According to the formula, what does the Four of Pentacles say?" },
        options: [
          { he: 'אובדן רגשי', en: "An emotional loss" },
          { he: 'יציבות וביטחון בעולם החומרי', en: "Stability and security in the material world" },
          { he: 'רעיון חדש לגמרי', en: "A brand new idea" },
          { he: 'ויכוח בין כמה אנשים', en: "An argument among several people" },
        ],
        correct: 1,
        explain: {
          he: 'ארבע הוא יציבות והמטבעות הם העולם החומרי, ולכן הקלף מדבר על ביטחון ועל שמירה על מה שיש.',
          en: "Four is stability and pentacles are the material world, so the card speaks of security and holding on to what we have.",
        },
      },
    ],
  },
  {
    id: 'b08',
    track: 'beginner',
    order: 8,
    title: { he: 'קלפי החצר', en: "The Court Cards" },
    intro: {
      he: 'נסיכים, אבירים, מלכות ומלכים הם הפנים של החפיסה. נלמד מה מייצגת כל דרגה, ונכיר שלוש דרכים שונות לקרוא קלף חצר כשהוא מופיע בקריאה: כאדם, כחלק מאיתנו, או כגישה.',
      en: "Pages, knights, queens and kings are the faces of the deck. We will learn what each rank stands for, and three different ways to read a court card when it appears.",
    },
    minutes: 6,
    sections: [
      {
        heading: { he: 'שש עשרה דמויות', en: "Sixteen characters" },
        body: {
          he: `כל סדרה מסתיימת בארבעה קלפי חצר: הנסיך, האביר, המלכה והמלך. ארבע דרגות בארבע סדרות נותנות שש עשרה דמויות בסך הכול.\n\nהרבה מתחילים מרגישים שאלה הקלפים הקשים ביותר. קלפי המספרים מראים מצבים, והארקנה הגדולה מראה נושאים גדולים, אבל קלפי החצר מראים אדם שפשוט עומד, רוכב או יושב. מה עושים עם זה?\n\nהתשובה היא להתייחס אליהם כאל אישיויות. לכל אחת יש מזג, סגנון, ודרך משלה להיכנס לחדר. כשמכירים את הדמות, אפשר לזהות אותה באנשים שסביבנו, וגם בעצמנו.`,
          en: `Each suit ends with four court cards: the page, the knight, the queen and the king. Four ranks in four suits give sixteen characters in all.\n\nMany beginners find these cards the hardest. The numbered cards show situations, and the major arcana show big themes, but the court cards show a person simply standing, riding or sitting. What are we supposed to do with that?\n\nThe answer is to treat them as personalities. Each one has a temperament, a style, a way of entering a room. When we know the character, we can recognise it in the people around us, and also in ourselves.`,
        },
        cardIds: ['wands-11', 'wands-12', 'wands-13', 'wands-14'],
      },
      {
        heading: { he: 'ארבע דרגות, ארבעה שלבים', en: "Four ranks, four stages" },
        body: {
          he: `את ארבע הדרגות אפשר לקרוא כארבעה שלבים של צמיחה לתוך תחום. הנסיך הוא התלמיד. סקרן, פתוח, קצת לא בטוח, מביא חדשות ומבט רענן של מי שרק מתחיל. האביר הוא תנועה. יש לו מטרה והוא דוהר אליה, באנרגיה שלפעמים יציבה ולפעמים מהירה מדי.\n\nהמלכה היא שליטה פנימית. היא מכירה את הסדרה שלה מבפנים, מחזיקה אותה בבגרות, ומפנה מקום לאחרים. המלך הוא שליטה חיצונית. הוא לוקח אחריות, מקבל החלטות ומוביל.\n\nאלה תפקידים, לא מגדר ולא גיל. כל אחד ואחת יכולים להיות מלכה בתחום אחד בחיים ונסיך בתחום אחר.`,
          en: `The four ranks can be read as four stages of growing into something. The page is the student. Curious, open, a little unsure, bringing news and a beginner's fresh eyes. The knight is movement. The knight has a goal and rides toward it, with energy that is sometimes steady and sometimes too fast.\n\nThe queen is inner mastery. She knows her suit from the inside, holds it with maturity, and makes room for others. The king is outer mastery. He takes responsibility, makes decisions and leads.\n\nThese are roles, not genders or ages. Anyone can be a queen in one part of life and a page in another.`,
        },
        cardIds: ['cups-11', 'cups-12', 'cups-13', 'cups-14'],
      },
      {
        heading: { he: 'שלוש דרכים לקרוא קלף חצר', en: "Three ways to read a court card" },
        body: {
          he: `כשקלף חצר מופיע, יש שלוש שאלות טובות שכדאי לנסות. הראשונה: האם זה אדם? אולי מישהו בחיים שלנו מתנהג כמו הקלף הזה. קולגה חדה וישרה יכולה להיות מלכת החרבות.\n\nהשנייה: האם זה חלק ממני? הקלף יכול לתאר איך אנחנו מתנהגים כרגע, או צד בתוכנו שמבקש תשומת לב. השלישית: האם זו גישה? הקלף יכול להיות עצה איך לפעול. אביר המטבעות מציע להתקדם לאט ובעקביות, צעד זהיר אחרי צעד.\n\nאין צורך לבחור מראש. מנסים כל שאלה, ושמים לב איזו מהן מתיישבת עם הקריאה.`,
          en: `When a court card appears, there are three good questions to try. First: is this a person? Perhaps someone in our life acts like this card. A sharp, honest colleague might be the Queen of Swords.\n\nSecond: is this a part of me? The card may describe how we are behaving right now, or a side of ourselves that wants attention. Third: is this an approach? The card may be advice about how to act. The Knight of Pentacles suggests moving slowly and steadily, one careful step at a time.\n\nThere is no need to pick in advance. We try each question, and notice which one fits the reading.`,
        },
        cardIds: ['swords-13', 'pentacles-12'],
      },
      {
        heading: { he: 'דרגה ועוד סדרה', en: "Rank plus suit" },
        body: {
          he: `הנוסחה משיעור המספרים עובדת גם כאן. הדרגה נותנת את התפקיד, והסדרה נותנת את היסוד.\n\nאביר החרבות הוא תנועה ועוד אוויר: מישהו שמסתער קדימה עם רעיון, מהיר ולפעמים פזיז. מלכת הגביעים היא שליטה פנימית ועוד מים: רגש עמוק שמחזיקים בעדינות. נסיך המטבעות הוא תלמיד של האדמה, שלומד משהו מעשי בריכוז מלא. מלך המטות הוא סמכות ועוד אש: מנהיג שמעורר השראה.\n\nכדאי להסתכל גם על התמונות. נשווה בין הסוסים של האבירים. אחד דוהר, ואחד כמעט לא זז. שפת הגוף של כל דמות אומרת הרבה על מי שהיא.`,
          en: `The formula from the numbers lesson works here too. The rank gives the role, and the suit gives the element.\n\nThe Knight of Swords is movement plus air: someone charging ahead with an idea, quick and sometimes hasty. The Queen of Cups is inner mastery plus water: deep feeling held with care. The Page of Pentacles is a student of earth, studying something practical with full attention. The King of Wands is authority plus fire: a leader who inspires.\n\nLook at the pictures as well. Compare the knights' horses. One gallops, one barely moves. The body language of each character says a lot about who they are.`,
        },
        cardIds: ['swords-12', 'pentacles-12', 'cups-13', 'pentacles-11', 'wands-14'],
      },
    ],
    takeaways: {
      he: [
        'בחפיסה שישה עשר קלפי חצר: נסיך, אביר, מלכה ומלך בכל אחת מארבע הסדרות.',
        'הנסיך לומד, האביר נע, המלכה שולטת מבפנים, והמלך מוביל כלפי חוץ.',
        'קלף חצר אפשר לקרוא כאדם, כחלק מאיתנו, או כגישה לפעולה.',
        'הדרגה נותנת את התפקיד והסדרה נותנת את היסוד. אלה תפקידים, לא מגדר ולא גיל.',
      ],
      en: [
        "The deck has sixteen court cards: page, knight, queen and king in each of the four suits.",
        "The page learns, the knight moves, the queen masters from within, and the king leads outwardly.",
        "A court card can be read as a person, as a part of ourselves, or as an approach.",
        "The rank gives the role and the suit gives the element. These are roles, not genders or ages.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'כמה קלפי חצר יש בחפיסה כולה?', en: "How many court cards are there in the whole deck?" },
        options: [
          { he: '4', en: "4" },
          { he: '12', en: "12" },
          { he: '16', en: "16" },
          { he: '22', en: "22" },
        ],
        correct: 2,
        explain: {
          he: 'ארבע דרגות בכל אחת מארבע הסדרות נותנות שישה עשר קלפי חצר.',
          en: "Four ranks in each of the four suits give sixteen court cards.",
        },
      },
      {
        prompt: { he: 'איזו דרגה מתוארת כתלמיד סקרן שמביא חדשות?', en: "Which rank is described as a curious student who brings news?" },
        options: [
          { he: 'הנסיך', en: "The page" },
          { he: 'האביר', en: "The knight" },
          { he: 'המלך', en: "The king" },
        ],
        correct: 0,
        explain: {
          he: 'הנסיך הוא התלמיד: סקרן, פתוח, עם מבט רענן של התחלה.',
          en: "The page is the student: curious, open, with a beginner's fresh eyes.",
        },
      },
      {
        prompt: { he: 'מה מהבאים איננו אחת משלוש הדרכים לקרוא קלף חצר?', en: "Which of these is not one of the three ways to read a court card?" },
        options: [
          { he: 'כאדם בחיים שלנו', en: "As a person in our life" },
          { he: 'כתאריך קבוע בלוח השנה', en: "As a fixed date on the calendar" },
          { he: 'כחלק מעצמנו', en: "As a part of ourselves" },
          { he: 'כגישה או כעצה לפעולה', en: "As an approach or advice on how to act" },
        ],
        correct: 1,
        explain: {
          he: 'שלוש הדרכים הן אדם, חלק מעצמנו, או גישה. קלפי החצר לא קובעים תאריכים.',
          en: "The three ways are a person, a part of ourselves, or an approach. Court cards do not set dates.",
        },
      },
      {
        prompt: { he: 'איך אפשר לתאר את אביר החרבות לפי הנוסחה של דרגה ועוד סדרה?', en: "How can the Knight of Swords be described by the rank plus suit formula?" },
        options: [
          { he: 'תלמיד של האדמה', en: "A student of earth" },
          { he: 'רגש עמוק שמחזיקים בעדינות', en: "Deep feeling held with care" },
          { he: 'סמכות ועוד אש', en: "Authority plus fire" },
          { he: 'תנועה ועוד אוויר', en: "Movement plus air" },
        ],
        correct: 3,
        explain: {
          he: 'האביר הוא תנועה והחרבות הן אוויר, ולכן הוא מסתער קדימה עם רעיון.',
          en: "The knight is movement and swords are air, so he charges ahead with an idea.",
        },
      },
    ],
  },
  {
    id: 'b09',
    track: 'beginner',
    order: 9,
    title: { he: 'קלפים הפוכים', en: "Reversed Cards" },
    intro: {
      he: 'לפעמים קלף יוצא כשהוא הפוך. בשיעור הזה נבין מה זה יכול לומר, נכיר ארבע דרכים עדינות לקרוא קלף כזה, ונראה שגם לוותר לגמרי על קלפים הפוכים זו בחירה טובה ומקובלת.',
      en: "Sometimes a card comes out upside down. This lesson explains what that can mean, offers four gentle ways to read it, and makes clear that skipping reversals altogether is a perfectly good choice.",
    },
    minutes: 6,
    sections: [
      {
        heading: { he: 'כשקלף יוצא הפוך', en: "When a card lands upside down" },
        body: {
          he: `כשמערבבים חפיסה, חלק מהקלפים מסתובבים. בפריסה הם מופיעים כשהתמונה הפוכה, ולכן הם נקראים קלפים הפוכים. קלף שמופיע בכיוון הרגיל נקרא קלף ישר.\n\nהדבר הראשון שכדאי לדעת: קלף הפוך איננו קלף רע. הוא לא הופך את המשמעות לניגוד שלה, והוא לא אזהרה.\n\nדימוי שימושי יותר הוא ברז. כשהקלף ישר, האנרגיה שלו זורמת בחופשיות. כשהוא הפוך, אותה אנרגיה עדיין שם, אבל משהו בזרימה השתנה. היא יכולה להיות חלשה יותר, נסתרת, מוגזמת או מאחרת. התפקיד שלנו הוא להבין מה מהם, ויש לכך כמה דרכים טובות.`,
          en: `When a deck is shuffled, some cards turn around. In a spread they appear upside down, and these are called reversed cards. A card that appears the normal way is called upright.\n\nThe first thing to know: a reversed card is not a bad card. It does not flip the meaning into its opposite, and it is not a warning.\n\nA more useful picture is a tap. Upright, the energy of the card runs freely. Reversed, the same energy is still there, but something about the flow has changed. It may be weaker, hidden, overdone or late. Our job is to work out which, and there are several good ways to do that.`,
        },
      },
      {
        heading: { he: 'חסום, או מתעכב', en: "Blocked, or delayed" },
        body: {
          he: `הדרך הראשונה היא לקרוא קלף הפוך כחסום. האיכות של הקלף רוצה לצאת, ומשהו עומד בדרכה. אס המטות ישר הוא ניצוץ של התלהבות. כשהוא הפוך, הניצוץ קיים אבל לא נדלק. השאלה שעוזרת כאן היא: מה עומד בדרך?\n\nהדרך השנייה היא עיכוב. הנושא של הקלף בדרך, רק עוד לא עכשיו. שמונה מטות ישר הוא תנועה מהירה. כשהוא הפוך, הדברים זזים לאט יותר ממה שקיווינו, ונדרשת סבלנות.\n\nשתי הקריאות האלה עדינות. הן לא אומרות "לא". הן אומרות "עוד לא זורם", ומזמינות לחפש את הסיבה.`,
          en: `The first way is to read a reversed card as blocked. The quality of the card wants to come through, and something stands in the way. The Ace of Wands upright is a spark of enthusiasm. Reversed, the spark is there but does not catch. The helpful question is: what is in the way?\n\nThe second way is delay. The card's theme is on its way, only not yet. The Eight of Wands upright is fast movement. Reversed, things move more slowly than hoped, and patience is needed.\n\nBoth readings are gentle. They do not say 'no'. They say 'not flowing yet', and they invite us to look for the reason.`,
        },
        cardIds: ['wands-01', 'wands-08'],
      },
      {
        heading: { he: 'פנימי, יותר מדי או פחות מדי', en: "Turned inward, too much or too little" },
        body: {
          he: `הדרך השלישית היא לקרוא את הקלף כפנימי. קלפים ישרים מתבטאים לרוב בעולם שבחוץ. כשהקלף הפוך, אותו נושא מתרחש בפנים. שלושה גביעים ישר הוא חגיגה עם חברים. כשהוא הפוך, זו יכולה להיות שמחה שקטה ופרטית, או רצון בחברה שעוד לא נאמר בקול.\n\nהדרך הרביעית היא עודף או חוסר. כל איכות אפשר להגזים בה או להחסיר ממנה. הקיסר ישר הוא מבנה בריא. כשהוא הפוך, אולי יש יותר מדי שליטה, ואולי פחות מדי סדר. הכוח הפוך יכול להיות כוח שלוחץ חזק מדי, או ביטחון שהתרוקן.\n\nהמשמעות הישרה נשארת המרכז. ההיפוך שואל: יותר, פחות, או בפנים?`,
          en: `The third way is to read the card as internal. Upright cards often show up in the outer world. Reversed, the same theme happens inside. The Three of Cups upright is a celebration with friends. Reversed, it could be a quiet, private joy, or a wish for company that has not been spoken.\n\nThe fourth way is excess or lack. Every quality can be overdone or underdone. The Emperor upright is healthy structure. Reversed, there may be too much control, or too little order. Strength reversed might be force that pushes too hard, or confidence that has run low.\n\nThe upright meaning stays the centre. The reversal asks: more, less, or inside?`,
        },
        cardIds: ['cups-03', 'major-04', 'major-08'],
      },
      {
        heading: { he: 'איך בוחרים, ואיך קוראים בלי הפוכים', en: "Choosing, and reading without reversals" },
        body: {
          he: `איך בוחרים בין ארבע הדרכים? מסתכלים על השאלה ועל הקלפים השכנים, ומנסים כל קריאה לרגע. בדרך כלל אחת מהן פשוט מתיישבת. עם התרגול הבחירה נעשית מהירה.\n\nלגיטימי לגמרי גם לקרוא בלי קלפים הפוכים בכלל. הרבה קוראים מנוסים משאירים את כל הקלפים ישרים. 78 הקלפים כבר מכילים אור וצל, וכל תמונה אפשר לקרוא בצד הקל שלה או בצד הקשה שלה, לפי ההקשר.\n\nלמי שמתחיל, הגיוני לפתוח בקלפים ישרים בלבד. את ההפוכים אפשר להוסיף בהמשך, ואפשר גם אף פעם. הכלל היחיד הוא להחליט לפני הערבוב, ולהישאר עקביים לאורך כל הקריאה.`,
          en: `How do we choose among the four? Look at the question and at the neighbouring cards, and try each reading for a moment. Usually one of them simply makes sense. With practice the choice becomes quick.\n\nIt is also completely legitimate to read without reversals. Many experienced readers keep every card upright. The 78 cards already contain light and shadow, and each picture can be read in its easier or harder sense according to the context.\n\nFor a beginner, starting with upright cards only is a sensible choice. Reversals can be added later, or never. The one rule is to decide before shuffling, and to stay consistent through the reading.`,
        },
      },
    ],
    takeaways: {
      he: [
        'קלף הפוך איננו קלף רע ואיננו הניגוד של הקלף הישר. זו אותה אנרגיה, בזרימה אחרת.',
        'ארבע דרכים לקרוא קלף הפוך: חסום, מתעכב, פנימי, או עודף וחוסר.',
        'השאלה והקלפים השכנים עוזרים לבחור איזו דרך מתאימה.',
        'לגיטימי לקרוא בלי קלפים הפוכים. מחליטים לפני הערבוב ונשארים עקביים.',
      ],
      en: [
        "A reversed card is not a bad card and not the opposite of the upright one. It is the same energy with a different flow.",
        "Four ways to read a reversal: blocked, delayed, internal, or excess and lack.",
        "The question and the neighbouring cards help us choose which way fits.",
        "Reading without reversals is legitimate. Decide before shuffling and stay consistent.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'לפי השיעור, מהו קלף הפוך?', en: "According to the lesson, what is a reversed card?" },
        options: [
          { he: 'קלף רע שמזהיר מפני סכנה', en: "A bad card that warns of danger" },
          { he: 'הניגוד המדויק של הקלף הישר', en: "The exact opposite of the upright card" },
          { he: 'אותה אנרגיה, כשמשהו בזרימה שלה השתנה', en: "The same energy, with something changed in its flow" },
        ],
        correct: 2,
        explain: {
          he: 'האנרגיה של הקלף נשארת, אבל היא יכולה להיות חסומה, מאחרת, פנימית, מוגזמת או חסרה.',
          en: "The card's energy remains, but it may be blocked, late, internal, overdone or lacking.",
        },
      },
      {
        prompt: { he: 'מה מהבאים איננו אחת מארבע הדרכים לקרוא קלף הפוך?', en: "Which of these is not one of the four ways to read a reversed card?" },
        options: [
          { he: 'הנושא מתרחש בפנים', en: "The theme is happening inside" },
          { he: 'הקלף מבוטל ומתעלמים ממנו', en: "The card is cancelled and ignored" },
          { he: 'יש עודף או חוסר', en: "There is too much or too little" },
          { he: 'הנושא מתעכב', en: "The theme is delayed" },
        ],
        correct: 1,
        explain: {
          he: 'ארבע הדרכים הן חסום, מתעכב, פנימי, ועודף או חוסר. קלף הפוך לא מבוטל.',
          en: "The four ways are blocked, delayed, internal, and excess or lack. A reversed card is never cancelled.",
        },
      },
      {
        prompt: { he: 'האם אפשר לקרוא טארוט בלי קלפים הפוכים?', en: "Is it possible to read tarot without reversed cards?" },
        options: [
          { he: 'כן, זו בחירה לגיטימית לגמרי', en: "Yes, it is a completely legitimate choice" },
          { he: 'לא, הקריאה לא תהיה תקפה', en: "No, the reading would not be valid" },
          { he: 'רק אחרי שנים רבות של ניסיון', en: "Only after many years of experience" },
        ],
        correct: 0,
        explain: {
          he: 'הרבה קוראים מנוסים משאירים את כל הקלפים ישרים, וזו גם התחלה הגיונית למתחילים.',
          en: "Many experienced readers keep every card upright, and it is also a sensible start for beginners.",
        },
      },
      {
        prompt: { he: 'מתי מחליטים אם קוראים עם קלפים הפוכים או בלעדיהם?', en: "When do we decide whether to read with or without reversals?" },
        options: [
          { he: 'אחרי שרואים אילו קלפים יצאו', en: "After seeing which cards came up" },
          { he: 'באמצע הקריאה, לפי התחושה', en: "In the middle of the reading, by feel" },
          { he: 'לפני שמערבבים את החפיסה', en: "Before shuffling the deck" },
          { he: 'זה לא משנה מתי', en: "It does not matter when" },
        ],
        correct: 2,
        explain: {
          he: 'הכלל היחיד הוא להחליט לפני הערבוב ולהישאר עקביים לאורך הקריאה.',
          en: "The one rule is to decide before shuffling and to stay consistent through the reading.",
        },
      },
    ],
  },
  {
    id: 'b10',
    track: 'beginner',
    order: 10,
    title: { he: 'שאלה טובה וקריאה ראשונה', en: "A Good Question and a First Reading" },
    intro: {
      he: 'הגיע הזמן לקרוא. נלמד איך לנסח שאלה שהקלפים באמת יכולים לעבוד איתה, ואחר כך ננסה שתי פריסות פשוטות: קלף אחד ליום, ושלושה קלפים בשורה בשתי גרסאות שונות.',
      en: "Time to read. We will learn how to phrase a question the cards can really work with, and then try two simple spreads: a single card, and three cards in a row.",
    },
    minutes: 7,
    sections: [
      {
        heading: { he: 'מה הופך שאלה לטובה', en: "What makes a good question" },
        body: {
          he: `קריאה טובה מתחילה בשאלה טובה. שאלה סגורה, כזאת שעונים עליה בכן או לא, משאירה לקלפים מעט מאוד מה לומר. היא גם מעבירה את ההחלטה לחפיסה, וזה לא מה שהטארוט נועד לעשות.\n\nשאלה פתוחה מתחילה ב"מה" או ב"איך", ומשאירה אותנו במרכז. במקום "האם אקבל את העבודה?" אפשר לשאול "מה אפשר להביא לריאיון הזה?". במקום "האם הקשר הזה יחזיק?" אפשר לשאול "מה חשוב לי בקשר הזה?".\n\nשאלה טובה עוסקת במשהו שיש לנו השפעה עליו. היא ממוקדת וכנה, ומשאירה מקום לתשובה שלא ציפינו לה.`,
          en: `A reading is only as good as its question. A closed question, one that can be answered with yes or no, leaves the cards very little to say. It also hands the decision to the deck, and that is not what tarot is for.\n\nAn open question starts with 'what' or 'how' and keeps us at the centre. Instead of 'Will I get the job?' we can ask 'What can I bring to this interview?' Instead of 'Will this relationship last?' we can ask 'What do I need in this relationship?'\n\nA good question is about something we can influence. It is specific and honest, and it leaves room for an answer we did not expect.`,
        },
      },
      {
        heading: { he: 'שליפה של קלף אחד', en: "The one-card draw" },
        body: {
          he: `הקריאה הפשוטה ביותר היא בקלף אחד, והיא גם התרגול היומי הטוב ביותר שיש. מוצאים דקה שקטה. מנסחים את השאלה במילים, בקול או בכתב. שאלה טובה לכל יום היא: "למה כדאי לשים לב היום?". מערבבים בכל דרך שנוחה, ושולפים קלף אחד.\n\nעכשיו מסתכלים, לפני שמחפשים פירוש. מה קורה בתמונה? מה בולט ראשון? רק אחר כך קוראים את הטקסט על הקלף.\n\nמסיימים במשפט אחד שמחבר בין הקלף לשאלה. נניח שיצא ארבע חרבות, דמות ששוכבת במנוחה. המשפט יכול להיות: "היום כדאי להשאיר מקום להתאוששות". קלף אחד, משפט אחד, וזהו.`,
          en: `The simplest reading uses one card, and it is the best daily practice there is. Find a quiet minute. Put the question into words, out loud or in writing. A good one for every day is: 'What deserves my attention today?' Shuffle in any way that feels comfortable, and draw one card.\n\nNow look before reaching for a meaning. What is happening in the picture? What stands out first? Only then read the card's text.\n\nFinish by writing one sentence that links the card to the question. Suppose the Four of Swords appeared, a figure lying at rest. The sentence might be: 'Today I should leave space to recover.' One card, one sentence, done.`,
        },
      },
      {
        heading: { he: 'שלושה קלפים: עבר, הווה, עתיד', en: "Three cards: past, present, future" },
        body: {
          he: `השלב הבא הוא שלושה קלפים בשורה. בגרסה הקלאסית הקלף הראשון הוא העבר, השני הוא ההווה, והשלישי הוא העתיד.\n\nמילה על הקלף השלישי. הוא לא מראה מה יקרה. הוא מראה לאן הדברים נוטים כרגע, וכיוון הוא דבר שאפשר לשנות.\n\nדוגמה. שמונה גביעים בעבר: עזיבה של משהו שכבר לא סיפק. שתי חרבות בהווה: החלטה שנמנעים ממנה. אס המטבעות ככיוון: פתח מעשי חדש. כשקוראים את שלושת הקלפים לפי הסדר, הם הופכים למשפט אחד, והמשפט הזה הוא הקריאה.`,
          en: `The next step is three cards in a row. In the classic version the first card is the past, the second is the present, and the third is the future.\n\nA word about that third card. It does not show what will happen. It shows the direction things are leaning in right now, and directions can change.\n\nAn example. The Eight of Cups in the past: walking away from something that no longer satisfied. The Two of Swords in the present: a decision that is being avoided. The Ace of Pentacles as the direction: a practical new opening. Read in order, the three cards become one sentence, and that sentence is the reading.`,
        },
        cardIds: ['cups-08', 'swords-02', 'pentacles-01'],
      },
      {
        heading: { he: 'שלושה קלפים: מצב, מכשול, עצה', en: "Three cards: situation, obstacle, advice" },
        body: {
          he: `אותם שלושה קלפים יכולים לענות גם על סדרה אחרת של מיקומים: המצב, המכשול והעצה. הגרסה הזאת מעשית מאוד, כי היא מסתיימת במשהו שאפשר לעשות.\n\nננסה אותה עם השאלה "איך אפשר לעבוד טוב יותר עם הצוות שלי?". המצב הוא שלושה מטבעות: יש עבודה משותפת אמיתית ויש מיומנות. המכשול הוא חמישה מטות: כל אחד מושך לכיוון אחר. העצה היא מלכת החרבות: לדבר ברור, לומר ביושר מה נדרש, ולהציב גבולות.\n\nנשים לב ששום דבר כאן לא מנבא דבר. הקלפים סידרו את מה שבחלקו כבר ידענו, והציעו צעד הבא שאפשר לשקול.`,
          en: `The same three cards can answer a different set of positions: the situation, the obstacle, and the advice. This version is very practical, because it ends with something to do.\n\nLet's try it with the question 'How can I work better with my team?' The situation is the Three of Pentacles: there is real shared work and real skill. The obstacle is the Five of Wands: everyone pulls in a different direction. The advice is the Queen of Swords: speak clearly, say honestly what is needed, and set boundaries.\n\nNotice that nothing here predicts anything. The cards arranged what we partly knew, and offered a next step to consider.`,
        },
        cardIds: ['pentacles-03', 'wands-05', 'swords-13'],
      },
    ],
    takeaways: {
      he: [
        'שאלה פתוחה, שמתחילה ב"מה" או ב"איך", נותנת לקלפים הרבה יותר מה לומר משאלת כן או לא.',
        'שליפה של קלף אחד היא תרגול יומי פשוט: שאלה, קלף, מבט בתמונה, משפט אחד.',
        'בפריסת עבר, הווה, עתיד הקלף השלישי מראה כיוון ולא הבטחה.',
        'פריסת מצב, מכשול, עצה מסתיימת בצעד מעשי שאפשר לשקול.',
      ],
      en: [
        "An open question that starts with 'what' or 'how' gives the cards far more to say than a yes or no question.",
        "The one-card draw is a simple daily practice: a question, a card, a look at the picture, one sentence.",
        "In the past, present, future spread the third card shows a direction, not a promise.",
        "The situation, obstacle, advice spread ends with a practical step to consider.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'איזו מהשאלות הבאות היא שאלה פתוחה?', en: "Which of these is an open question?" },
        options: [
          { he: 'האם אקבל את העבודה?', en: "Will I get the job?" },
          { he: 'האם כדאי לומר כן?', en: "Should I say yes?" },
          { he: 'מה אפשר להביא לריאיון הזה?', en: "What can I bring to this interview?" },
        ],
        correct: 2,
        explain: {
          he: 'שאלה פתוחה מתחילה ב"מה" או ב"איך" ואי אפשר לענות עליה בכן או לא.',
          en: "An open question starts with 'what' or 'how' and cannot be answered with yes or no.",
        },
      },
      {
        prompt: { he: 'מה מראה הקלף השלישי בפריסת עבר, הווה, עתיד?', en: "What does the third card show in the past, present, future spread?" },
        options: [
          { he: 'את הכיוון שאליו הדברים נוטים כרגע', en: "The direction things are leaning in right now" },
          { he: 'עובדה קבועה שאי אפשר לשנות', en: "A fixed fact that cannot be changed" },
          { he: 'תשובה של כן או לא', en: "A yes or no answer" },
        ],
        correct: 0,
        explain: {
          he: 'הקלף השלישי מראה כיוון ולא הבטחה, וכיוון אפשר לשנות.',
          en: "The third card shows a direction, not a promise, and directions can change.",
        },
      },
      {
        prompt: { he: 'מהם שלושת המיקומים בפריסה המעשית של שלושה קלפים?', en: "What are the three positions in the practical three-card spread?" },
        options: [
          { he: 'גוף, נפש, רוח', en: "Body, mind, spirit" },
          { he: 'מצב, מכשול, עצה', en: "Situation, obstacle, advice" },
          { he: 'בוקר, צהריים, ערב', en: "Morning, noon, evening" },
        ],
        correct: 1,
        explain: {
          he: 'הפריסה המעשית שלמדנו היא מצב, מכשול ועצה, והיא מסתיימת במשהו שאפשר לעשות.',
          en: "The practical spread in this lesson is situation, obstacle and advice, and it ends with something to do.",
        },
      },
      {
        prompt: { he: 'מה עושים קודם כול אחרי ששולפים קלף?', en: "What comes first after drawing a card?" },
        options: [
          { he: 'מסתכלים על התמונה', en: "Looking at the picture" },
          { he: 'קוראים את הפירוש הכתוב', en: "Reading the written meaning" },
          { he: 'שולפים עוד קלף', en: "Drawing another card" },
          { he: 'מערבבים שוב', en: "Shuffling again" },
        ],
        correct: 0,
        explain: {
          he: 'קודם מסתכלים על התמונה ועל מה שבולט בה, ורק אחר כך קוראים את הטקסט.',
          en: "First we look at the picture and what stands out, and only then read the text.",
        },
      },
    ],
  },
  {
    id: 'b11',
    track: 'beginner',
    order: 11,
    title: { he: 'לקרוא את התמונה, לנהל יומן', en: "Reading the Picture, Keeping a Journal" },
    intro: {
      he: 'השיעור האחרון עוסק בשני הרגלים שמשפרים כל קריאה: להסתכל היטב על התמונה לפני שמחפשים פירוש, ולנהל יומן פשוט של שאלות וקלפים, שאליו חוזרים שוב אחרי זמן.',
      en: "The last lesson is about two habits that make every reader better: looking carefully at the picture before reaching for a meaning, and keeping a simple journal of questions and cards.",
    },
    minutes: 6,
    sections: [
      {
        heading: { he: 'להסתכל לפני שמשננים', en: "Look before memorising" },
        body: {
          he: `אף אחד לא צריך לשנן 78 פירושים לפני שמתחילים לקרוא. התמונות צוירו כדי שיקראו אותן, והמיומנות החשובה ביותר בטארוט היא פשוט להסתכל.\n\nתרגיל ראשון טוב הוא לתאר את הקלף בקול, כאילו מתארים אותו למי שלא רואה אותו. ניקח את חמישה מטבעות. שתי דמויות הולכות בשלג, בלבוש דל, ואחת מהן על קביים. מעליהן זורח חלון מואר. הן לא מרימות את המבט.\n\nלא פתחנו שום ספר, וכבר יש לנו סיפור: קושי, ועזרה שנמצאת קרוב אבל לא רואים אותה. אפשר לנסות את אותו תרגיל עם שש חרבות: מי יושב בסירה, ולאן היא שטה?`,
          en: `No one needs to memorise 78 meanings before reading. The pictures were painted to be read, and the most important skill in tarot is simply looking.\n\nA good first exercise is to describe the card aloud, as if to someone who cannot see it. Take the Five of Pentacles. Two figures walk through snow, poorly dressed, one on crutches. Above them glows a lit window. They do not look up.\n\nWe have not opened a book, and we already have a story: hardship, and help that is close but unnoticed. The same exercise works with the Six of Swords: who is sitting in the boat, and where is it heading?`,
        },
        cardIds: ['pentacles-05', 'swords-06'],
      },
      {
        heading: { he: 'שלוש שאלות לכל תמונה', en: "Three questions for any picture" },
        body: {
          he: `שלוש שאלות פותחות כמעט כל קלף. מה קורה כאן? נותנים שם לדמויות, למה שהן עושות, ולכיוון שאליו הן מביטות. בשני מטבעות דמות צעירה מלהטטת בשני מטבעות, ומאחוריה ספינות עולות ויורדות על גלים גבוהים.\n\nמה האווירה? הצבעים, מזג האוויר והתנוחה מספרים אותה. הלהטוטן נראה קליל, אבל הים סוער. בתשע חרבות דמות יושבת במיטה בלילה, והפנים בתוך כפות הידיים. לא צריך הסבר.\n\nמאיפה זה מוכר לי? זה השלב שהופך תמונה לקריאה. להחזיק שני דברים באוויר בבת אחת, או לשכב ערים עם דאגות: כמעט כל אחד יכול לזהות את הרגע הזה בחיים שלו.`,
          en: `Three questions open almost any card. What is happening? Name the figures, what they are doing, and where they are looking. In the Two of Pentacles a young figure juggles two coins while ships ride high waves behind.\n\nWhat is the mood? Colours, weather and posture tell us. The juggler seems light on his feet, yet the sea is rough. In the Nine of Swords, a figure sitting up in bed at night with face in hands needs no explanation.\n\nWhere do I know this from? This is the step that turns a picture into a reading. Juggling two things at once, or lying awake with worries: most of us can name the moment.`,
        },
        cardIds: ['pentacles-02', 'swords-09'],
      },
      {
        heading: { he: 'יומן טארוט', en: "Keeping a journal" },
        body: {
          he: `יומן טארוט הוא המורה הטוב ביותר שיש, והוא לא צריך להיות מפואר. בכל קריאה כותבים ארבעה דברים: התאריך, השאלה בדיוק כפי שנשאלה, הקלפים שיצאו והמיקום של כל אחד, והרושם הראשון, במשפט או שניים.\n\nאת הרושם כותבים לפני שבודקים פירושים. תגובה ראשונה היא תגובה כנה, ומעניין להשוות אותה אחר כך למה שכתוב בספרים.\n\nבאפליקציה אפשר לשמור את הקריאה יחד עם השאלה ועם צילום של הקלפים, כך ששום דבר לא הולך לאיבוד. מה שחשוב הוא ההרגל. קריאה שלא נכתבה מתפוגגת מהזיכרון בתוך ימים ספורים.`,
          en: `A tarot journal is the best teacher there is, and it does not need to be fancy. For every reading, write four things: the date, the question exactly as it was asked, the cards that came up and their positions, and the first impression, in one or two sentences.\n\nWrite the impression before checking any meanings. A first reaction is honest, and it is interesting to compare it later with what the books say.\n\nIn this app the reading can be saved together with its question and a photo of the cards, so nothing gets lost. What matters is the habit. A reading that is not written down fades within days.`,
        },
      },
      {
        heading: { he: 'לחזור, ולשים לב למה שחוזר', en: "Coming back, and noticing what repeats" },
        body: {
          he: `היומן נעשה באמת שווה כשחוזרים אליו. אחרי שבוע או חודש קוראים שוב רשומה ישנה. מה קרה מאז? מה הקלף הראה ולא שמנו לב אליו בזמנו? מוסיפים שורה או שתיים. כך נבנות משמעויות אישיות, מהסוג ששום ספר לא יכול לתת.\n\nעם הזמן מתגלים דפוסים. אותו קלף יכול לחזור שוב ושוב, או שסדרה אחת ממלאת קריאה אחרי קריאה. קלף שחוזר איננו אות או סימן. זה נושא שמבקש תשומת לב, כמו חבר שמעלה שוב ושוב את אותו עניין.\n\nכשזה קורה, השאלה המועילה פשוטה: על מה עוד לא הסתכלנו כאן?`,
          en: `The journal becomes valuable when we return to it. After a week or a month, reread an old entry. What happened since? What did the card show that was missed at the time? Add a line or two. This is how personal meanings grow, the kind no book can give.\n\nOver time, patterns appear. The same card may turn up again and again, or one suit may fill reading after reading. A repeating card is not an omen. It is a theme asking for attention, like a friend who keeps raising the same subject.\n\nWhen that happens, the useful question is simple: what have I not yet looked at here?`,
        },
      },
    ],
    takeaways: {
      he: [
        'קודם מסתכלים על התמונה ומתארים אותה, ורק אחר כך פונים לפירושים.',
        'שלוש שאלות לכל קלף: מה קורה כאן, מה האווירה, ומאיפה זה מוכר לי.',
        'ביומן כותבים תאריך, שאלה, קלפים ומיקומים, ורושם ראשון.',
        'קלף שחוזר שוב ושוב הוא נושא שמבקש תשומת לב, לא אות ולא סימן.',
      ],
      en: [
        "Look at the picture and describe it first, and only then turn to the meanings.",
        "Three questions for any card: what is happening, what is the mood, and where do I know this from.",
        "In the journal, write the date, the question, the cards and positions, and a first impression.",
        "A card that keeps repeating is a theme asking for attention, not an omen.",
      ],
    },
    quiz: [
      {
        prompt: { he: 'לפי השיעור, מה הצעד הראשון מול קלף חדש?', en: "According to the lesson, what is the first step with a new card?" },
        options: [
          { he: 'לתאר מה רואים בתמונה', en: "Describing what is seen in the picture" },
          { he: 'לשנן את הפירוש בעל פה', en: "Memorising the meaning by heart" },
          { he: 'לחפש את הקלף בספר', en: "Looking the card up in a book" },
        ],
        correct: 0,
        explain: {
          he: 'המיומנות החשובה ביותר היא להסתכל: קודם מתארים את התמונה, והמשמעות עולה ממנה.',
          en: "The most important skill is looking: first we describe the picture, and the meaning rises from it.",
        },
      },
      {
        prompt: { he: 'מה מהבאים לא צריך לכתוב ביומן הטארוט?', en: "Which of these does not need to go in the tarot journal?" },
        options: [
          { he: 'התאריך', en: "The date" },
          { he: 'השאלה כפי שנשאלה', en: "The question as it was asked" },
          { he: 'המחיר של החפיסה', en: "The price of the deck" },
          { he: 'הקלפים והמיקומים שלהם', en: "The cards and their positions" },
        ],
        correct: 2,
        explain: {
          he: 'ביומן כותבים תאריך, שאלה, קלפים ומיקומים, ורושם ראשון.',
          en: "The journal holds the date, the question, the cards and positions, and a first impression.",
        },
      },
      {
        prompt: { he: 'איך כדאי להבין קלף שחוזר שוב ושוב בקריאות?', en: "How should a card that keeps repeating in readings be understood?" },
        options: [
          { he: 'כאות לכך שמשהו רע עומד לקרות', en: "As an omen that something bad is coming" },
          { he: 'כנושא שמבקש תשומת לב', en: "As a theme asking for attention" },
          { he: 'כטעות בערבוב החפיסה', en: "As a mistake in shuffling the deck" },
        ],
        correct: 1,
        explain: {
          he: 'קלף שחוזר איננו אות או סימן, אלא נושא שעוד לא הסתכלנו עליו עד הסוף.',
          en: "A repeating card is not an omen, but a theme we have not fully looked at yet.",
        },
      },
      {
        prompt: { he: 'מתי כותבים את הרושם הראשון מהקריאה?', en: "When should the first impression of a reading be written down?" },
        options: [
          { he: 'אחרי שקוראים את כל הפירושים', en: "After reading all the meanings" },
          { he: 'לפני שבודקים פירושים', en: "Before checking any meanings" },
          { he: 'חודש אחרי הקריאה', en: "A month after the reading" },
          { he: 'אין צורך לכתוב אותו', en: "There is no need to write it" },
        ],
        correct: 1,
        explain: {
          he: 'תגובה ראשונה היא כנה, ולכן כותבים אותה לפני שפונים לפירושים.',
          en: "A first reaction is honest, so it is written down before turning to the meanings.",
        },
      },
    ],
  },
];
