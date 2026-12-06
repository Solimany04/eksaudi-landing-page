import type { Metadata } from "next";
import { LegalPage, WaNumber } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "الشروط والأحكام | إكرامي سعودي",
  description: "الشروط والأحكام لإكرامي سعودي (eksaudi). Terms of service.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      titleAr="الشروط والأحكام"
      titleEn="Terms of Service"
      ar={
        <>
          <h2>نطاق هذه الشروط</h2>
          <p>
            تنطبق هذه الشروط على هذا الموقع وعلى الطلبات التي تتم مع إكرامي سعودي (<span className="ltr">eksaudi</span>) عبر واتساب أو
            صفحاتنا على مواقع التواصل.
          </p>

          <h2>الطلبات</h2>
          <p>يُعتبر الطلب مؤكدًا عندما نرسل لك رسالة تأكيد بالأصناف والسعر وتفاصيل التوصيل.</p>

          <h2>الأسعار والتوفر</h2>
          <p>قد تتغير الأسعار والكميات المتاحة دون إشعار مسبق. السعر المعتمد هو المذكور في رسالة تأكيد طلبك. قد تختلف الألوان قليلًا عن الصور.</p>

          <h2>الدفع</h2>
          <p>نتفق معك على طريقة الدفع عند تأكيد الطلب.</p>

          <h2>التوصيل</h2>
          <p>نؤكد لك موعد التوصيل ورسومه مع الطلب. نوصّل إلى العنوان الذي تعطيه لنا، لذا يرجى إبقاء هاتفك متاحًا.</p>

          <h2>الاستبدال والاسترجاع</h2>
          <p>
            يمكنك استبدال المنتجات أو استرجاعها وفقًا لما يتيحه قانون حماية المستهلك المصري. راسلنا على واتساب بتفاصيل طلبك. يجب أن
            يكون المنتج غير مستخدم وفي عبوته الأصلية.
          </p>

          <h2>محتوى الموقع</h2>
          <p>
            اسم إكرامي سعودي و<span className="ltr">eksaudi</span> ومحتوى هذا الموقع ملك لنا، ولا يجوز استخدامها دون إذن.
          </p>

          <h2>المسؤولية</h2>
          <p>في الحدود التي يسمح بها القانون، لا نتحمل مسؤولية أي أضرار غير مباشرة ناتجة عن استخدام هذا الموقع.</p>

          <h2>القانون المطبق</h2>
          <p>تخضع هذه الشروط للقانون المصري، وتختص محاكم القاهرة بأي نزاع.</p>

          <h2>تواصل معنا</h2>
          <p>
            واتساب: <WaNumber />
          </p>
        </>
      }
      en={
        <>
          <h2>Scope</h2>
          <p>These terms apply to this website and to orders placed with Ekrami Saudi (eksaudi) through WhatsApp or our social media pages.</p>

          <h2>Orders</h2>
          <p>An order is confirmed when we send you a confirmation message with the items, price and delivery details.</p>

          <h2>Prices and availability</h2>
          <p>Prices and stock may change without notice. The price that applies is the one in your order confirmation. Colours may differ slightly from photos.</p>

          <h2>Payment</h2>
          <p>We agree the payment method with you when we confirm the order.</p>

          <h2>Delivery</h2>
          <p>We confirm the delivery time and fee with your order. We deliver to the address you give us, so please keep your phone reachable.</p>

          <h2>Exchanges and returns</h2>
          <p>
            You can exchange or return items as Egyptian consumer protection law allows. Message us on WhatsApp with your order
            details. Items must be unused and in their original packaging.
          </p>

          <h2>Website content</h2>
          <p>The Ekrami Saudi and eksaudi names and the content of this website belong to us and may not be used without permission.</p>

          <h2>Liability</h2>
          <p>To the extent the law allows, we are not liable for indirect damages arising from use of this website.</p>

          <h2>Governing law</h2>
          <p>These terms are governed by Egyptian law. The courts of Cairo have jurisdiction over any dispute.</p>

          <h2>Contact</h2>
          <p>
            WhatsApp: <WaNumber />
          </p>
        </>
      }
    />
  );
}
