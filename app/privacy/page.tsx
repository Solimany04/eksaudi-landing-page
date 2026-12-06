import type { Metadata } from "next";
import { LegalPage, WaNumber } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | إكرامي سعودي",
  description: "سياسة الخصوصية لإكرامي سعودي (eksaudi). Privacy policy.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      titleAr="سياسة الخصوصية"
      titleEn="Privacy Policy"
      ar={
        <>
          <h2>من نحن</h2>
          <p>
            إكرامي سعودي (<span className="ltr">eksaudi</span>) متجر في القاهرة، مصر، يبيع البطاطين والملابس والأحذية. توضح هذه
            السياسة البيانات التي نجمعها عند تواصلك معنا أو طلبك منا، وكيف نستخدمها.
          </p>

          <h2>البيانات التي نجمعها</h2>
          <ul>
            <li>الاسم ورقم الهاتف وعنوان التوصيل.</li>
            <li>تفاصيل الطلب والرسائل التي ترسلها لنا على واتساب أو فيسبوك أو إنستجرام أو تيك توك.</li>
            <li>اسم حسابك وصورته كما تعرضها المنصة عند مراسلتنا.</li>
          </ul>
          <p>
            هذا الموقع لا يستخدم ملفات تعريف الارتباط (الكوكيز) أو أدوات تتبع. يحفظ فقط اختيارك للغة داخل متصفحك. قد يعالج مزود
            الاستضافة بيانات تقنية مثل عنوان IP لأغراض الأمان.
          </p>

          <h2>كيف نستخدم بياناتك</h2>
          <ul>
            <li>لتنفيذ طلبك وتوصيله.</li>
            <li>للرد على أسئلتك وخدمة ما بعد البيع.</li>
            <li>لإبلاغك بحالة طلبك.</li>
            <li>لإرسال العروض، فقط إذا وافقت على ذلك.</li>
          </ul>

          <h2>مع من نشارك بياناتك</h2>
          <ul>
            <li>شركات الشحن والتوصيل: الاسم ورقم الهاتف والعنوان فقط، لتوصيل طلبك.</li>
            <li>مقدمو الخدمات الذين نستخدمهم للمراسلة وخدمة العملاء، مثل Meta (واتساب وفيسبوك وإنستجرام) وبرنامج خدمة العملاء الخاص بنا.</li>
            <li>الجهات الرسمية عندما يلزمنا القانون بذلك.</li>
          </ul>
          <p>لا نبيع بياناتك لأي جهة.</p>

          <h2>مدة الاحتفاظ بالبيانات</h2>
          <p>نحتفظ ببياناتك طوال المدة اللازمة لتنفيذ طلباتك وخدمتك والوفاء بالتزاماتنا القانونية والمحاسبية، ثم نحذفها.</p>

          <h2>حقوقك</h2>
          <p>
            يمكنك أن تطلب معرفة البيانات التي نحتفظ بها عنك، أو تصحيحها، أو حذفها. راسلنا على واتساب: <WaNumber />.
          </p>

          <h2>طلب حذف البيانات</h2>
          <p>
            لحذف البيانات التي وصلتنا عن طريق فيسبوك أو إنستجرام أو واتساب، أرسل لنا رسالة &quot;احذف بياناتي&quot; على واتساب أو على
            صفحتنا. سنؤكد لك الحذف خلال 30 يومًا.
          </p>

          <h2>التغييرات على هذه السياسة</h2>
          <p>قد نحدّث هذه السياسة. سننشر أي تغيير في هذه الصفحة مع تاريخ التحديث.</p>
        </>
      }
      en={
        <>
          <h2>Who we are</h2>
          <p>
            Ekrami Saudi (eksaudi) is a store in Cairo, Egypt, selling blankets, clothes and shoes. This policy explains what data
            we collect when you contact us or order from us, and how we use it.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>Your name, phone number and delivery address.</li>
            <li>Your order details and the messages you send us on WhatsApp, Facebook, Instagram or TikTok.</li>
            <li>Your account name and picture, as the platform shows them when you message us.</li>
          </ul>
          <p>
            This website uses no cookies or tracking tools. It only saves your language choice in your browser. Our hosting
            provider may process technical data, such as your IP address, for security.
          </p>

          <h2>How we use it</h2>
          <ul>
            <li>To fulfil and deliver your order.</li>
            <li>To answer your questions and provide after-sales service.</li>
            <li>To update you on your order.</li>
            <li>To send offers, only if you agree.</li>
          </ul>

          <h2>Who we share it with</h2>
          <ul>
            <li>Shipping and delivery companies: only your name, phone number and address, to deliver your order.</li>
            <li>Service providers we use for messaging and customer service, such as Meta (WhatsApp, Facebook, Instagram) and our customer-service software.</li>
            <li>Authorities, when the law requires it.</li>
          </ul>
          <p>We never sell your data.</p>

          <h2>How long we keep it</h2>
          <p>We keep your data for as long as we need it to fulfil your orders, serve you, and meet our legal and accounting duties. Then we delete it.</p>

          <h2>Your rights</h2>
          <p>
            You can ask what data we hold about you, ask us to correct it, or ask us to delete it. Message us on WhatsApp: <WaNumber />.
          </p>

          <h2>Data deletion requests</h2>
          <p>
            To delete data we received through Facebook, Instagram or WhatsApp, send us &quot;Delete my data&quot; on WhatsApp or on our
            page. We will confirm the deletion within 30 days.
          </p>

          <h2>Changes to this policy</h2>
          <p>We may update this policy. Any change will be posted on this page with its date.</p>
        </>
      }
    />
  );
}
