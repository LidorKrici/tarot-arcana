import { Navigate, useParams } from 'react-router-dom';
import { BRAND } from '../config/brand';
import type { L } from '../data/types';
import { useSettings } from '../lib/settings';

interface Doc {
  title: L;
  updated: L;
  sections: { heading: L; body: L }[];
}

const NAME = BRAND.name;
const MAIL = BRAND.supportEmail;

const PRIVACY: Doc = {
  title: { he: 'מדיניות פרטיות', en: 'Privacy policy' },
  updated: { he: 'עדכון אחרון: דצמבר 2026', en: 'Last updated: December 2026' },
  sections: [
    {
      heading: { he: 'בקצרה', en: 'In short' },
      body: {
        he: `${NAME.he} שומרת את הקריאות שלך כדי שיהיו זמינות לך. אין באפליקציה פרסומות, אין מעקב לצורכי פרסום, והמידע שלך לא נמכר לאף אחד.`,
        en: `${NAME.en} stores your readings so that they are available to you. The app has no advertising and no ad tracking, and your information is not sold to anyone.`,
      },
    },
    {
      heading: { he: 'מה נשמר על המכשיר', en: 'What is stored on your device' },
      body: {
        he: 'בלי חשבון, הכול נשאר על המכשיר שלך: הקריאות, השאלות, ההערות, הצילומים, ההתקדמות בשיעורים וההגדרות. מחיקת האפליקציה או ניקוי נתוני הדפדפן מוחקים אותם.',
        en: 'Without an account, everything stays on your device: readings, questions, notes, photos, lesson progress and settings. Removing the app or clearing the browser data erases them.',
      },
    },
    {
      heading: { he: 'מה נשמר בענן כשיש חשבון', en: 'What is stored in the cloud when you have an account' },
      body: {
        he: 'עם חשבון נשמרים בשרת כתובת האימייל שלך, הקריאות (כולל שאלות, הערות, פירושים ושיחות), הצילומים שצירפת וההתקדמות בלימוד. המידע נגיש לחשבון שלך בלבד, ומשמש רק כדי לסנכרן בין המכשירים שלך. האחסון נעשה אצל ספק תשתית הענן Supabase.',
        en: 'With an account, the server holds your email address, your readings (with their questions, notes, interpretations and conversations), the photos you attached and your learning progress. This data is reachable by your account only and is used only to sync your devices. It is hosted with the cloud infrastructure provider Supabase.',
      },
    },
    {
      heading: { he: 'בינה מלאכותית', en: 'Artificial intelligence' },
      body: {
        he: 'כשמבקשים זיהוי קלפים מצילום, פירוש אישי או שיחת המשך, הצילום או פרטי הקריאה (השאלה, הקלפים, ההערות וההודעות בשיחה) נשלחים לעיבוד אצל Anthropic, מפתחת המודל Claude. המידע נשלח רק כשמבקשים זאת במפורש, ואינו כולל את כתובת האימייל שלך. כדאי לא לכתוב בשאלות פרטים מזהים של אנשים אחרים.',
        en: 'When you ask for card identification from a photo, a personal interpretation or a follow-up conversation, the photo or the reading details (question, cards, notes and chat messages) are sent for processing to Anthropic, the maker of the Claude model. This happens only when you ask for it, and does not include your email address. It is wise not to write identifying details of other people in your questions.',
      },
    },
    {
      heading: { he: 'תשלומים', en: 'Payments' },
      body: {
        he: 'רכישת מנוי נעשית דרך חנות האפליקציות או ספק התשלומים. פרטי אמצעי התשלום אינם מגיעים אלינו. אנחנו מקבלים רק את מצב המנוי (פעיל או לא, ועד מתי), באמצעות שירות ניהול המנויים RevenueCat.',
        en: 'A subscription is bought through the app store or the payment provider. Your payment details never reach us. We receive only the state of the subscription (active or not, and until when), through the subscription service RevenueCat.',
      },
    },
    {
      heading: { he: 'מצלמה ותמונות', en: 'Camera and photos' },
      body: {
        he: 'הגישה למצלמה ולגלריה משמשת רק לצירוף צילום של פריסה לקריאה. האפליקציה לא ניגשת לתמונות אחרות.',
        en: 'Camera and photo library access is used only to attach a photo of a spread to a reading. The app does not look at any other pictures.',
      },
    },
    {
      heading: { he: 'מחיקה וייצוא', en: 'Deleting and exporting' },
      body: {
        he: 'אפשר למחוק כל קריאה בנפרד, לייצא את כל הקריאות לקובץ מתוך ההגדרות, ולמחוק את החשבון כולו מתוך מסך החשבון. מחיקת חשבון מוחקת את כל המידע שנשמר בענן.',
        en: 'You can delete any single reading, export all readings to a file from Settings, and delete the whole account from the Account screen. Deleting the account erases everything stored in the cloud.',
      },
    },
    {
      heading: { he: 'גיל', en: 'Age' },
      body: {
        he: 'האפליקציה אינה מיועדת לילדים מתחת לגיל 16.',
        en: 'The app is not intended for children under 16.',
      },
    },
    {
      heading: { he: 'יצירת קשר', en: 'Contact' },
      body: {
        he: `לשאלות על פרטיות או לבקשות בנוגע למידע שלך: ${MAIL}`,
        en: `For privacy questions or requests about your data: ${MAIL}`,
      },
    },
  ],
};

const TERMS: Doc = {
  title: { he: 'תנאי שימוש', en: 'Terms of use' },
  updated: { he: 'עדכון אחרון: דצמבר 2026', en: 'Last updated: December 2026' },
  sections: [
    {
      heading: { he: 'מה האפליקציה נותנת', en: 'What the app provides' },
      body: {
        he: `${NAME.he} היא אפליקציה ללימוד קלפי הטארוט ולתיעוד קריאות. השימוש בה מהווה הסכמה לתנאים האלה.`,
        en: `${NAME.en} is an app for learning the tarot cards and keeping a record of readings. Using it means you accept these terms.`,
      },
    },
    {
      heading: { he: 'טארוט הוא כלי להתבוננות', en: 'Tarot is a tool for reflection' },
      body: {
        he: 'התוכן באפליקציה, כולל משמעויות הקלפים והפירושים האישיים, נועד ללמידה, להתבוננות ולהנאה. הוא אינו ניבוי של העתיד, ואינו ייעוץ רפואי, נפשי, משפטי, כלכלי או מקצועי מכל סוג. אין לקבל החלטות חשובות על סמך קריאה בלבד. במצב חירום או מצוקה יש לפנות לגורם מקצועי או לשירותי החירום.',
        en: 'The content in the app, including card meanings and personal interpretations, is for learning, reflection and enjoyment. It is not a prediction of the future and is not medical, mental health, legal, financial or professional advice of any kind. Do not make important decisions on the basis of a reading alone. In an emergency or in distress, turn to a professional or to the emergency services.',
      },
    },
    {
      heading: { he: 'פירושים של בינה מלאכותית', en: 'AI-written interpretations' },
      body: {
        he: 'הפירוש האישי, שיחת ההמשך וזיהוי הקלפים נוצרים על ידי מודל בינה מלאכותית. הם עלולים להיות שגויים או לא מדויקים, וזיהוי קלפים מצילום דורש בדיקה שלך. האחריות לשימוש בהם היא שלך.',
        en: 'The personal interpretation, the follow-up conversation and card identification are produced by an AI model. They may be wrong or imprecise, and cards identified from a photo need your review. How you use them is your responsibility.',
      },
    },
    {
      heading: { he: 'החשבון שלך', en: 'Your account' },
      body: {
        he: 'החשבון אישי. יש לשמור על הגישה לכתובת האימייל שאיתה נרשמת. אפשר למחוק את החשבון בכל עת מתוך האפליקציה.',
        en: 'Your account is personal. Keep control of the email address you signed up with. You can delete the account at any time from inside the app.',
      },
    },
    {
      heading: { he: 'מנוי וחיובים', en: 'Subscription and billing' },
      body: {
        he: 'חלק מהתכונות זמינות למנויים בלבד. המנוי מתחדש אוטומטית בסוף כל תקופה עד שמבטלים אותו, והביטול נעשה בהגדרות החשבון בחנות שבה נרכש. ביטול נכנס לתוקף בסוף התקופה ששולמה. החזרים כספיים ניתנים לפי מדיניות החנות ולפי הדין החל.',
        en: 'Some features are for subscribers only. The subscription renews automatically at the end of each period until you cancel it, and cancelling is done in the account settings of the store where it was bought. A cancellation takes effect at the end of the paid period. Refunds follow the policy of the store and the applicable law.',
      },
    },
    {
      heading: { he: 'התוכן שלך', en: 'Your content' },
      body: {
        he: 'הקריאות, ההערות והצילומים שלך נשארים שלך. ההרשאה שניתנת לנו היא רק לאחסן ולעבד אותם כדי לספק לך את השירות.',
        en: 'Your readings, notes and photos remain yours. You allow us only to store and process them in order to provide the service to you.',
      },
    },
    {
      heading: { he: 'שימוש הוגן', en: 'Fair use' },
      body: {
        he: 'אין להשתמש באפליקציה כדי לפגוע באחרים, לעקוף את מגבלות השימוש, או להפיק ממנה תוכן באופן אוטומטי. אנחנו רשאים להגביל או לחסום חשבון שעושה זאת.',
        en: 'Do not use the app to harm others, to get around usage limits, or to extract content from it automatically. We may limit or close an account that does.',
      },
    },
    {
      heading: { he: 'התוכן באפליקציה', en: 'Content in the app' },
      body: {
        he: 'ציורי הקלפים הם ציוריה של פמלה קולמן סמית לחפיסת ריידר-וייט משנת 1909, שנמצאים בנחלת הכלל. הטקסטים, השיעורים והעיצוב של האפליקציה מוגנים בזכויות יוצרים.',
        en: 'The card pictures are Pamela Colman Smith\'s drawings for the Rider-Waite deck of 1909, which are in the public domain. The texts, lessons and design of the app are protected by copyright.',
      },
    },
    {
      heading: { he: 'שינויים וזמינות', en: 'Changes and availability' },
      body: {
        he: 'האפליקציה ניתנת כמות שהיא. אנחנו עשויים לשנות תכונות או את התנאים האלה, ונודיע על שינוי מהותי בתוך האפליקציה.',
        en: 'The app is provided as it is. We may change features or these terms, and will announce a material change inside the app.',
      },
    },
    {
      heading: { he: 'יצירת קשר', en: 'Contact' },
      body: { he: `לכל שאלה: ${MAIL}`, en: `For any question: ${MAIL}` },
    },
  ],
};

export function Legal() {
  const { doc } = useParams();
  const { tl } = useSettings();
  const content = doc === 'privacy' ? PRIVACY : doc === 'terms' ? TERMS : null;
  if (!content) return <Navigate to="/settings" replace />;
  return (
    <article className="legal">
      <header className="page-head">
        <h1>{tl(content.title)}</h1>
        <span className="faint small">{tl(content.updated)}</span>
      </header>
      {content.sections.map((s) => (
        <section key={s.heading.en}>
          <h2>{tl(s.heading)}</h2>
          <p className="prose">{tl(s.body)}</p>
        </section>
      ))}
    </article>
  );
}
