import { useState } from 'react';
import { Link } from 'react-router-dom';

const translations = {
  en: {
    title: 'Zero-Click Account Takeover Through Profile Update Parameter Tampering',
    category: 'Web Security',
    back: 'Back to writeups',
    sections: [
      {
        heading: 'Introduction',
        paragraphs: [
          'Profile editing is one of my favorite places to look for security issues. Developers often give account creation careful attention, while profile updates can enforce a different set of rules.',
          'On an insurance platform, that difference led me to a zero-click account takeover. It took about an hour to find.',
        ],
      },
      {
        heading: 'The Discovery',
        paragraphs: [
          'The profile form let me change ordinary contact details and kept sensitive identity fields read-only. That made me ask where the application actually enforced account ownership.',
          'The review showed that the backend could associate one account with another user’s identity. The affected user did not have to take any action.',
        ],
      },
      {
        heading: 'Root Cause',
        paragraphs: [
          'The profile update flow trusted identity data from the client without verifying the relationship between that identity and the authenticated account. The interface restricted edits, but the server lacked an independent authorization check.',
        ],
      },
      {
        heading: 'Impact',
        paragraphs: [
          'The account takeover exposed private insurance and banking history and allowed changes to the affected profile. It could also have disrupted the account owner’s access.',
        ],
      },
      {
        heading: 'Lessons Learned',
        items: [
          'Enforce write permissions on the server for every profile field. Treat a read-only input as an interface setting.',
          'Review account creation and profile updates separately. Both need their own validation and authorization checks.',
          'Bind private records to the authenticated account using a server-controlled identifier. Handle identity changes through a dedicated flow that verifies ownership.',
          'Add regression tests that confirm each account can read and modify only its own records.',
        ],
      },
      {
        heading: 'Final Thoughts',
        paragraphs: [
          'I received a $375 bounty for this finding. The question I still carry into reviews is simple: where does the server verify that the signed-in user owns the data involved in an update?',
        ],
      },
    ],
  },
  fa: {
    title: 'Zero-Click Account Takeover از طریق دست‌کاری پارامترهای Profile Update',
    category: 'امنیت وب',
    back: 'بازگشت به نوشته‌ها',
  },
};

function PersianArticle() {
  return (
    <>
      <section>
        <h2>مقدمه</h2>
        <p>یکی از بخش‌های موردعلاقه من برای پیدا کردن آسیب‌پذیری، قابلیت <strong>Edit</strong> یا ویرایش اطلاعاته.</p>
        <p>معمولاً برنامه‌نویس‌ها توجه زیادی به فرآیند ایجاد حساب کاربری دارن؛ اینکه چه اطلاعاتی دریافت می‌شه، چطور اعتبارسنجی می‌شه و حساب کاربری چطور ساخته می‌شه. اما گاهی همین میزان توجه به فرآیند ویرایش اطلاعات وجود نداره.</p>
        <p>بارها در برنامه‌های مختلف دیدم که فیلدهایی که در زمان ثبت‌نام یا در Frontend محدود شده بودن، در درخواست‌های مربوط به ویرایش اطلاعات همچنان توسط Backend پذیرفته می‌شدن.</p>
        <p>این بار همین موضوع منجر به کشف یک آسیب‌پذیری <strong>Zero-Click Account Takeover</strong> در یک پلتفرم بیمه شد.</p>
      </section>

      <section>
        <h2>شروع بررسی و کشف</h2>
        <p>بعد از حدود یک ساعت Recon، به قابلیت ویرایش پروفایل کاربر رسیدم.</p>
        <p>دو فیلد خیلی زود توجهم رو جلب کردن:</p>
        <ul>
          <li>National ID</li>
          <li>Phone Number</li>
        </ul>
        <p>هر دو فیلد در Frontend امکان ویرایش نداشتن.</p>
        <p>همین موضوع باعث شد یک سؤال برام مطرح بشه:</p>
        <p><strong>آیا این فیلدها واقعاً در Backend محافظت شدن یا فقط در رابط کاربری غیرفعال هستن؟</strong></p>
        <p>از طرف دیگه، به این فکر کردم که برنامه چطور هویت اصلی یک حساب کاربری رو تشخیص می‌ده؟ آیا از یک Internal User ID استفاده می‌کنه یا Phone Number و National ID نقش اصلی رو در شناسایی حساب دارن؟</p>
      </section>

      <section>
        <h2>کشف آسیب‌پذیری</h2>
        <p>اینجا تصمیم گرفتم بررسی کنم که آیا Backend هم محدودیت‌هایی که در Frontend وجود داشتن رو اعمال می‌کنه یا نه.</p>
        <p><strong>و نتیجه؟ Account Takeover!</strong></p>
        <p>در نتیجه، حساب کاربری من به هویت کاربر دیگری متصل شد و امکان دسترسی به اطلاعات خصوصی اون حساب فراهم شد.</p>
        <p>بعد از Refresh کردن حساب، اطلاعات قبلی قربانی، از جمله سوابق بیمه و اطلاعات بانکی، در حساب مهاجم قابل مشاهده بودن. در کنار اون، اطلاعات پروفایل تحت کنترل مهاجم هم روی حساب قرار گرفته بود.</p>
        <p>در واقع، برنامه اجازه داده بود با تغییر یک پارامتر در درخواست و بدون نیاز به هیچ‌گونه تعامل از طرف قربانی، مالکیت حساب به خطر بیفته.</p>
      </section>

      <section>
        <h2>دلیل اصلی آسیب‌پذیری (Root Cause)</h2>
        <p>مشکل اصلی، نبود اعتبارسنجی مناسب در سمت سرور برای حفظ یکپارچگی هویت و مالکیت حساب کاربری بود.</p>
        <p>برنامه برای جلوگیری از تغییر اطلاعات حساس به محدودیت‌های Frontend متکی بود، اما همین محدودیت‌ها به‌درستی در Backend اعمال نشده بودن.</p>
        <p>همچنین، Endpoint مربوط به Profile Update به پارامترهای هویتی ارسال‌شده توسط کاربر اعتماد می‌کرد، بدون اینکه ارتباط اون‌ها با حساب احراز هویت‌شده رو به شکل امن بررسی کنه.</p>
        <p>در نهایت، این ضعف باعث ایجاد یک مشکل جدی در مدیریت هویت و مالکیت حساب‌های کاربری شد.</p>
      </section>

      <section>
        <h2>تأثیر آسیب‌پذیری (Impact)</h2>
        <p>این آسیب‌پذیری به مهاجم اجازه می‌داد:</p>
        <ul>
          <li>بدون نیاز به هیچ تعاملی از طرف قربانی، حساب کاربری اون رو تصاحب کنه.</li>
          <li>به اطلاعات خصوصی و سوابق بیمه و بانکی قربانی دسترسی پیدا کنه.</li>
          <li>اطلاعات پروفایل مرتبط با حساب قربانی رو تغییر بده.</li>
          <li>دسترسی قربانی به حساب اصلی خودش رو مختل کنه.</li>
        </ul>
        <p>اهمیت این آسیب‌پذیری به‌خصوص به دلیل نگهداری اطلاعات شخصی و مالی حساس در این پلتفرم بسیار بالا بود.</p>
      </section>

      <section>
        <h2>نکاتی که از این آسیب‌پذیری یاد گرفتم</h2>
        <p><strong>۱. هیچ‌وقت به محدودیت‌های Frontend اعتماد نکن.</strong></p>
        <p>یک Input غیرفعال، Security Control محسوب نمی‌شه. همیشه درخواست واقعی رو بررسی کن و ببین آیا Backend هم به‌صورت مستقل محدودیت‌ها رو اعمال می‌کنه یا نه.</p>
        <p><strong>۲. روی درخواست‌های Update حساس باش.</strong></p>
        <p>فقط روی Registration و Creation Endpointها تمرکز نکن. درخواست‌های PATCH، PUT و حتی درخواست‌های POST جداگانه برای Update ممکنه مشکلات متفاوتی در Validation و Authorization داشته باشن.</p>
        <p><strong>۳. ساختار هویت حساب کاربری رو بشناس.</strong></p>
        <p>از خودت بپرس دقیقاً چه چیزی یک حساب کاربری رو شناسایی می‌کنه:</p>
        <ul>
          <li>Internal User ID؟</li>
          <li>Phone Number؟</li>
          <li>National ID؟</li>
          <li>یا یک شناسه منحصربه‌فرد دیگه؟</li>
        </ul>
        <p>درک نحوه استفاده از این مقادیر می‌تونه ضعف‌های مربوط به مالکیت و اتصال هویت به حساب کاربری رو آشکار کنه.</p>
        <p><strong>۴. یک قدم فراتر از تست‌های معمول برو.</strong></p>
        <p>وقتی به قابلیت Profile Edit رسیدم، می‌تونستم به‌سادگی نتیجه بگیرم که چون National ID و Phone Number در Frontend غیرفعال هستن، پس امکان تغییرشون وجود نداره.</p>
        <p>اما اگر هانترهای دیگه هم دقیقاً همین فرض رو کرده باشن چی؟</p>
        <p>گاهی تفاوت بین یک تست معمولی و کشف یک آسیب‌پذیری Critical، فقط پرسیدن یک سؤال اضافه و بررسی یک لایه عمیق‌تره.</p>
      </section>

      <section>
        <h2>حرف آخر</h2>
        <p>پیدا کردن این آسیب‌پذیری حدود یک ساعت زمان برد و در نهایت مبلغ <strong>375 دلار</strong> به‌عنوان Bounty دریافت کردم.</p>
        <p>اما مهم‌ترین چیزی که از این تجربه یاد گرفتم، Payload یا Endpoint خاصی نبود؛ بلکه طرز فکرم در زمان بررسی قابلیت‌های برنامه بود.</p>
        <p><strong>فقط چیزی رو تست نکن که برنامه بهت اجازه می‌ده انجام بدی؛ چیزی رو تست کن که Backend واقعاً اجازه انجامش رو می‌ده.</strong></p>
        <p>گاهی خطرناک‌ترین آسیب‌پذیری‌ها دقیقاً پشت قابلیت‌هایی پنهان شدن که در نگاه اول کاملاً عادی و امن به نظر می‌رسن.</p>
      </section>
    </>
  );
}

export default function ZeroClickAccountTakeover() {
  const [language, setLanguage] = useState('en');
  const isPersian = language === 'fa';
  const { title, category, back, sections } = translations[language];

  return (
    <main lang={language} dir={isPersian ? 'rtl' : 'ltr'}>
      <header className="border-b border-gray-200 pb-12 pt-10 dark:border-gray-800">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link to="/write-up" className="text-blue-700 underline dark:text-blue-300">
              {back}
            </Link>
            <button
              type="button"
              onClick={() => setLanguage(isPersian ? 'en' : 'fa')}
              className="rounded-full border border-gray-300 bg-gray-100 px-5 py-2.5 text-sm font-medium hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <span lang={isPersian ? 'en' : 'fa'}>{isPersian ? 'English' : 'فارسی'}</span>
            </button>
          </div>
          <p className="mb-3 font-semibold text-blue-700 dark:text-blue-300">{category}</p>
          <h1 className="break-words text-3xl font-bold leading-tight md:text-4xl">{title}</h1>
        </div>
      </header>

      <article className="mx-auto max-w-4xl space-y-8 px-6 py-12 leading-relaxed md:text-lg [&>section]:space-y-3 [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:ps-6">
        {isPersian ? <PersianArticle /> : sections.map(({ heading, paragraphs, items }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {items && (
              <ul>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
