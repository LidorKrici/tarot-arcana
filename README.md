# טארוט ארקנה / Tarot Arcana

אפליקציה ללימוד 78 קלפי הטארוט ולתיעוד קריאות: מדריך קלפים, שיעורים, תרגול, יומן קריאות עם צילום, פירוש אישי ומפות. בסיס קוד אחד משמש את האתר ואת האפליקציות לאנדרואיד ולאייפון.

## הרצה מקומית

```powershell
npm install
```

```powershell
npm run dev
```

בלי קובץ `.env.local` האפליקציה עובדת כולה על המכשיר: אין חשבונות, אין סנכרון, אין בינה מלאכותית ואין רכישות. כל השאר עובד, כולל היומן והמפות. בהגדרות יש מתג "מצב תצוגה מקדימה" שמראה את האפליקציה עם מנוי ובלעדיו.

פקודות נוספות:

| פקודה | מה היא עושה |
|---|---|
| `npm run build` | בדיקת טיפוסים ובנייה לתיקיית `dist` |
| `npm test` | בדיקות אוטומטיות (תוכן הקלפים, סטטיסטיקות, חזרה מרווחת) |
| `npm run typecheck` | בדיקת טיפוסים של האפליקציה ושל פונקציות השרת |
| `npm run fetch-cards` | הורדה מחדש של ציורי הקלפים מ-Wikimedia Commons |
| `npm run icons` | יצירה מחדש של האייקונים מתוך `public/icon.svg` |

## מה צריך לחבר כדי לעלות לאוויר

כל שלב כאן דורש חשבון שרק בעל המוצר יכול לפתוח.

### 1. Supabase (חשבונות, סנכרון, אחסון תמונות)

1. פותחים פרויקט ב-supabase.com.
2. מריצים את `supabase/migrations/0001_init.sql` (ב-SQL Editor, או עם `supabase db push`).
3. ב-Authentication מפעילים התחברות באימייל (קוד חד פעמי) ו-Google. ברשימת כתובות החזרה מוסיפים את כתובת האתר עם `/account` ואת `app.tarotarcana://auth`.
4. מעתיקים את `.env.example` ל-`.env.local` וממלאים את `VITE_SUPABASE_URL` ואת `VITE_SUPABASE_ANON_KEY`.

### 2. Claude (זיהוי קלפים, פירוש אישי, שיחת המשך)

1. יוצרים מפתח API ב-Claude Console.
2. שומרים אותו כסוד בשרת, לא בקוד: `supabase secrets set ANTHROPIC_API_KEY=...`
3. מעלים את הפונקציות: `supabase functions deploy ai delete-account revenuecat-webhook`

המודל נקבע במשתנה `AI_MODEL` (ברירת מחדל `claude-opus-5-5`). מכסת הקריאות החינמיות ומגבלת השימוש היומית נקבעות ב-`AI_FREE_READINGS` וב-`AI_DAILY_LIMIT`.

### 3. RevenueCat (מנויים)

1. פותחים פרויקט ב-RevenueCat ומגדירים הרשאה (entitlement) בשם `premium` ומוצרי מנוי חודשי ושנתי.
2. ממלאים ב-`.env.local` את שלושת מפתחות ה-SDK הציבוריים (אתר, אייפון, אנדרואיד).
3. מגדירים webhook לכתובת הפונקציה `revenuecat-webhook`, עם כותרת Authorization, ושומרים את אותו ערך: `supabase secrets set REVENUECAT_WEBHOOK_SECRET=...`

### 4. חנויות

- **Google Play:** חשבון מפתח, ואז `npm run cap:sync` ופתיחת תיקיית `android` ב-Android Studio לבניית חבילה חתומה.
- **App Store:** חשבון מפתח של אפל. בנייה לאייפון דורשת מק או שירות בנייה בענן. הקובץ `.github/workflows/mobile.yml` בונה את שתי החבילות ב-GitHub Actions, אחרי שמגדירים בו את הסודות (מפתח חתימה לאנדרואיד, מפתח App Store Connect ומזהה צוות לאפל). הוא עוד לא הורץ בפועל.
- לפני הגשה: להחליף את כתובת התמיכה ב-`src/config/brand.ts`, ולתת לעורך דין לעבור על מדיניות הפרטיות ותנאי השימוש שב-`src/pages/Legal.tsx`.

## מבנה הפרויקט

| תיקייה | תוכן |
|---|---|
| `src/data` | הקלפים, הפריסות והשיעורים, בעברית ובאנגלית |
| `src/lib` | שמירה מקומית, סנכרון, סטטיסטיקות, חזרה מרווחת, חיבור לשרת |
| `src/pages`, `src/components` | המסכים והרכיבים |
| `src/styles` | מערכת העיצוב: צבעים, טיפוגרפיה, רכיבים, מסכים |
| `supabase` | מסד הנתונים ופונקציות השרת |
| `android`, `ios` | פרויקטי העטיפה לחנויות |
| `public/cards` | ציורי ריידר-וייט מ-1909 (נחלת הכלל) |

שם המוצר מוגדר במקום אחד, `src/config/brand.ts`. מזהה האפליקציה לחנויות מופיע גם ב-`capacitor.config.ts`.
