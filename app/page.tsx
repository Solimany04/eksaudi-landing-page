import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTitle } from "@/components/LangProvider";
import { T } from "@/components/T";
import { WaIcon, WaLink } from "@/components/WaLink";
import { site } from "@/lib/site";

const storeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.nameAr,
  alternateName: [site.nameEn, site.brand],
  url: `${site.url}/`,
  telephone: site.phoneE164,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  areaServed: "EG",
  description:
    "بطاطين الشتا وملابس وأحذية في القاهرة. Winter blankets, clothes and shoes; blankets for giving to people in need, delivered across Egypt.",
};

const giveReasons = [
  {
    titleAr: "بنقولك الحقيقة",
    titleEn: "We tell you the truth",
    textAr: "المقاس الحقيقي والخامة زي ما هي، من غير تكبير. وبنرشحلك أدفى بطانية تناسب ميزانيتك.",
    textEn: "The real size and the real material, no exaggeration. We recommend the warmest blanket for your budget.",
  },
  {
    titleAr: "من بطانية لمئات",
    titleEn: "From one to hundreds",
    textAr: "اطلب بالقطعة أو بالربطة (5 بطاطين)، وبنأكدلك السعر النهائي على واتساب قبل أي حاجة.",
    textEn: "Order by the piece or by the bundle of 5. We confirm the final price on WhatsApp before anything else.",
  },
  {
    titleAr: "نوصّلها مكان ما تحب",
    titleEn: "Delivered where you want",
    textAr: "لبيتك، أو لجمعية أو عنوان تختاره أنت، في كل محافظات مصر.",
    textEn: "To your home, or to a charity or address you choose, in every governorate of Egypt.",
  },
  {
    titleAr: "عينة قبل الكمية",
    titleEn: "A sample before bulk",
    textAr: "هتطلب كمية كبيرة؟ اطلب عينة الأول وشوف الخامة بنفسك.",
    textEn: "Ordering in bulk? Ask for a sample first and check the material yourself.",
  },
];

export default function Home() {
  return (
    <>
      <PageTitle ar={`${site.nameAr} | ${site.descriptorAr}`} en={`${site.nameEn} | ${site.descriptorEn}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }} />
      <Header />

      <main>
        <section className="wrap hero">
          <div>
            <a className="season" href="#winter">
              <T ar="موسم بطاطين الشتا بدأ" en="Winter blanket season is here" />
            </a>
            <p className="descriptor">
              <T ar={site.descriptorAr} en={site.descriptorEn} />
            </p>
            <h1>
              <T ar={site.nameAr} en={site.nameEn} />
            </h1>
            <p className="pitch">
              <T
                ar="بطاطين وملابس وأحذية للعيلة كلها، بأسعار مناسبة وبأمانة. من محلنا في القاهرة من أكتر من 27 سنة."
                en="Blankets, clothes and shoes for the whole family, at fair prices and sold honestly. From our shop in Cairo for over 27 years."
              />
            </p>
            <div className="actions">
              <WaLink className="btn btn-primary" ar="أهلاً، عايز أطلب" en="Hi, I would like to order">
                <WaIcon />
                <T ar="اطلب على واتساب" en="Order on WhatsApp" />
              </WaLink>
              <a className="btn btn-ghost" href="#winter">
                <T ar="بطاطين الشتا" en="Winter blankets" />
              </a>
            </div>
            <ul className="facts">
              <li>
                <strong className="ltr">27+</strong>
                <T ar="سنة في القاهرة" en="years in Cairo" />
              </li>
              <li>
                <strong>
                  <T ar="كل مصر" en="All Egypt" />
                </strong>
                <T ar="بنوصّل لكل المحافظات" en="delivery to every governorate" />
              </li>
              <li>
                <strong>
                  <T ar="رسالة" en="1 message" />
                </strong>
                <T ar="واحدة وطلبك يوصل" en="is all it takes to order" />
              </li>
            </ul>
          </div>

          <figure className="portrait">
            <div className="portrait-frame">
              <picture>
                <source srcSet="/assets/owner.webp" type="image/webp" />
                <img
                  src="/assets/owner.png"
                  width={760}
                  height={1387}
                  alt="الشيخ إكرامي سعودي، صاحب المحل — Ekrami Saudi, the shop's owner"
                  fetchPriority="high"
                />
              </picture>
            </div>
            <figcaption>
              <strong>
                <T ar="الشيخ إكرامي سعودي" en="Sheikh Ekrami Saudi" />
              </strong>
              <span>
                <T ar="في خدمتكم من أكتر من 27 سنة" en="Serving you for over 27 years" />
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="winter" id="winter" aria-labelledby="winter-title">
          <div className="wrap winter-grid">
            <div>
              <p className="eyebrow">
                <T ar="بطاطين الشتا" en="Winter blankets" />
              </p>
              <h2 id="winter-title">
                <T
                  ar={
                    <>
                      الأمانة علينا،
                      <br />
                      والدفا عليك
                    </>
                  }
                  en={
                    <>
                      We bring the honesty,
                      <br />
                      you bring the warmth
                    </>
                  }
                />
              </h2>
              <p className="lead">
                <T
                  ar="الشتا ده فيه بيوت كتير مفيهاش بطانية تكفي. لو ربنا موسّع عليك، اشتري بطاطين الشتا من عندنا ووزّعها على اللي محتاجها: أهل قريتك، جيرانك، العمّال اللي معاك، أو جمعية بتثق فيها. بطانية واحدة ممكن تدفّي أسرة الشتا كله."
                  en="This winter, many homes don't have enough blankets. If you've been blessed with plenty, buy winter blankets from us and give them to people who need them: your village, your neighbours, the people who work with you, or a charity you trust. One blanket can keep a family warm all winter."
                />
              </p>
              <ul className="winter-who">
                <li>
                  <T ar="أفراد ومتبرعين" en="Individual givers" />
                </li>
                <li>
                  <T ar="جمعيات خيرية" en="Charities" />
                </li>
                <li>
                  <T ar="شركات ومؤسسات" en="Companies and organizations" />
                </li>
              </ul>
              <div className="actions">
                <WaLink
                  className="btn btn-accent"
                  ar="أهلاً، عايز أطلب بطاطين الشتا عشان أوزّعها"
                  en="Hi, I'd like to order winter blankets to give away"
                >
                  <WaIcon />
                  <T ar="اطلب بطاطين الشتا" en="Order winter blankets" />
                </WaLink>
                <WaLink
                  className="btn btn-ivory-ghost"
                  ar="أهلاً، عايز عينة من البطاطين قبل ما أطلب كمية"
                  en="Hi, I'd like a sample blanket before ordering in bulk"
                >
                  <T ar="اطلب عينة الأول" en="Ask for a sample first" />
                </WaLink>
              </div>
              <p className="honest-note">
                <T
                  ar={
                    <>
                      <strong>إحنا محل، مش جمعية.</strong> شغلتنا نبيعلك بطانية كويسة بسعر أمين ونقولك الحقيقة عنها، وأنت
                      اللي بتوصّل الدفا بإيدك.
                    </>
                  }
                  en={
                    <>
                      <strong>We&apos;re a shop, not a charity.</strong> Our job is to sell you a good blanket at an honest
                      price and tell you the truth about it. The giving is yours.
                    </>
                  }
                />
              </p>
            </div>

            <ol className="give-list">
              {giveReasons.map((r, i) => (
                <li key={r.titleEn}>
                  <span className="num">{i + 1}</span>
                  <h3>
                    <T ar={r.titleAr} en={r.titleEn} />
                  </h3>
                  <p>
                    <T ar={r.textAr} en={r.textEn} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap section" id="shop" aria-labelledby="shop-title">
          <div className="section-head">
            <p className="eyebrow">
              <T ar="الأقسام" en="Departments" />
            </p>
            <h2 id="shop-title">
              <T ar="كل اللي البيت والعيلة محتاجينه" en="Everything for the home and the family" />
            </h2>
          </div>
          <div className="cards">
            <article className="card featured">
              <div className="card-band" aria-hidden="true" />
              <div className="card-body">
                <span className="badge">
                  <T ar="موسم الشتا" en="Winter season" />
                </span>
                <h3>
                  <T ar="بطاطين" en="Blankets" />
                </h3>
                <p>
                  <T
                    ar="بطاطين الشتا بخامات ومقاسات مختلفة، للبيت أو للتوزيع على اللي محتاجها."
                    en="Winter blankets in different materials and sizes, for your home or to give to people in need."
                  />
                </p>
                <a className="card-link" href="#winter">
                  <T ar="شوف بطاطين الشتا ←" en="See winter blankets →" />
                </a>
              </div>
            </article>
            <article className="card">
              <div className="card-band" aria-hidden="true" />
              <div className="card-body">
                <h3>
                  <T ar="ملابس" en="Clothes" />
                </h3>
                <p>
                  <T ar="ملابس للعيلة كلها." en="Clothes for the whole family." />
                </p>
                <WaLink className="card-link" ar="عايز أعرف المتاح في الملابس" en="Hi, what clothes do you have?">
                  <T ar="اسأل عن المتاح ←" en="Ask what's available →" />
                </WaLink>
              </div>
            </article>
            <article className="card">
              <div className="card-band" aria-hidden="true" />
              <div className="card-body">
                <h3>
                  <T ar="أحذية" en="Shoes" />
                </h3>
                <p>
                  <T ar="أحذية لكل يوم." en="Everyday shoes." />
                </p>
                <WaLink className="card-link" ar="عايز أعرف المتاح في الأحذية" en="Hi, what shoes do you have?">
                  <T ar="اسأل عن المتاح ←" en="Ask what's available →" />
                </WaLink>
              </div>
            </article>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="how-title">
          <div className="section-head">
            <p className="eyebrow">
              <T ar="لحد ما المتجر الإلكتروني يجهز" en="Until our online store opens" />
            </p>
            <h2 id="how-title">
              <T ar="اطلب في 3 خطوات" en="Order in 3 steps" />
            </h2>
          </div>
          <ol className="steps">
            <li>
              <strong>
                <T ar="ابعتلنا" en="Message us" />
              </strong>
              <p>
                <T ar="على واتساب أو صفحاتنا، وقول عايز إيه وكام قطعة." en="On WhatsApp or our pages. Tell us what you need and how many." />
              </p>
            </li>
            <li>
              <strong>
                <T ar="بنأكدلك" en="We confirm" />
              </strong>
              <p>
                <T ar="الأصناف والسعر وتفاصيل التوصيل في رسالة." en="Items, price and delivery details, in one message." />
              </p>
            </li>
            <li>
              <strong>
                <T ar="استلم أو وزّع" en="Receive or give" />
              </strong>
              <p>
                <T ar="طلبك يوصلك، أو يوصل للعنوان أو الجمعية اللي تختارها." en="Delivered to you, or to the address or charity you choose." />
              </p>
            </li>
          </ol>
        </section>

        <section className="wrap section" id="contact">
          <div className="contact-box">
            <div>
              <h2>
                <T ar="كلمنا على واتساب" en="Message us on WhatsApp" />
              </h2>
              <p>
                <T ar="بنرد على الطلبات والاستفسارات." en="We answer orders and questions." />
              </p>
              <WaLink className="phone">{site.phoneDisplay}</WaLink>
            </div>

            <ul className="socials">
              <li>
                <WaLink>
                  <WaIcon />
                  <T ar="واتساب" en="WhatsApp" />
                </WaLink>
              </li>
              <li>
                <a href={`tel:${site.phoneE164}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <T ar="اتصل بينا" en="Call us" />
                </a>
              </li>
              {site.socials.instagram && (
                <li>
                  <a href={site.socials.instagram} target="_blank" rel="noopener">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <T ar="إنستجرام" en="Instagram" />
                  </a>
                </li>
              )}
              <li>
                <a href={site.socials.facebook} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <T ar="فيسبوك" en="Facebook" />
                </a>
              </li>
              <li>
                <a href={site.socials.tiktok} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                  <T ar="تيك توك" en="TikTok" />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />

      <WaLink className="fab" ar="أهلاً، عايز أطلب" en="Hi, I would like to order" ariaLabel="WhatsApp">
        <WaIcon />
      </WaLink>
    </>
  );
}
