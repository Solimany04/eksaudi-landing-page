import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTitle } from "@/components/LangProvider";
import { T } from "@/components/T";
import { WaIcon, WaLink } from "@/components/WaLink";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Phone } from "lucide-react";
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

const steps = [
  {
    titleAr: "ابعتلنا",
    titleEn: "Message us",
    textAr: "على واتساب أو صفحاتنا، وقول عايز إيه وكام قطعة.",
    textEn: "On WhatsApp or our pages. Tell us what you need and how many.",
  },
  {
    titleAr: "بنأكدلك",
    titleEn: "We confirm",
    textAr: "الأصناف والسعر وتفاصيل التوصيل في رسالة.",
    textEn: "Items, price and delivery details, in one message.",
  },
  {
    titleAr: "استلم أو وزّع",
    titleEn: "Receive or give",
    textAr: "طلبك يوصلك، أو يوصل للعنوان أو الجمعية اللي تختارها.",
    textEn: "Delivered to you, or to the address or charity you choose.",
  },
];

const eyebrow = "mb-1.5 text-[15px] font-bold text-eyebrow";
const sectionTitle = "text-title font-medium text-heading";
const socialLink =
  "flex min-h-[52px] items-center gap-3.5 rounded-md border bg-background px-[18px] py-3.5 font-medium hover:border-wine dark:hover:border-blush [&_svg]:size-[22px] [&_svg]:shrink-0 [&_svg]:text-heading";

function SectionHead({ id, eyebrowAr, eyebrowEn, titleAr, titleEn }: { id: string; eyebrowAr: string; eyebrowEn: string; titleAr: string; titleEn: string }) {
  return (
    <div className="mb-7">
      <p className={eyebrow}>
        <T ar={eyebrowAr} en={eyebrowEn} />
      </p>
      <h2 id={id} className={sectionTitle}>
        <T ar={titleAr} en={titleEn} />
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <PageTitle ar={`${site.nameAr} | ${site.descriptorAr}`} en={`${site.nameEn} | ${site.descriptorEn}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }} />
      <Header />

      <main>
        {/* Hero */}
        <section className="wrap grid items-center gap-10 pt-8 pb-12 min-[900px]:grid-cols-[1.15fr_0.85fr] min-[900px]:gap-14 min-[900px]:pt-14 min-[900px]:pb-[72px]">
          <div>
            <Badge asChild className="mb-4 gap-2 rounded-md py-1.5 ps-2.5 pe-3.5 text-[15px] hover:bg-wine-pressed">
              <a href="#winter">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-honey" />
                <T ar="موسم بطاطين الشتا بدأ" en="Winter blanket season is here" />
              </a>
            </Badge>
            <p className="mb-2 font-medium text-heading">
              <T ar={site.descriptorAr} en={site.descriptorEn} />
            </p>
            <h1 className="text-display font-bold text-heading">
              <T ar={site.nameAr} en={site.nameEn} />
            </h1>
            <p className="mt-4 max-w-[34ch] text-[clamp(19px,2.4vw,22px)] leading-[1.6]">
              <T
                ar="بطاطين وملابس وأحذية للعيلة كلها، بأسعار مناسبة وبأمانة. من محلنا في القاهرة من أكتر من 27 سنة."
                en="Blankets, clothes and shoes for the whole family, at fair prices and sold honestly. From our shop in Cairo for over 27 years."
              />
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild>
                <WaLink ar="أهلاً، عايز أطلب" en="Hi, I would like to order">
                  <WaIcon />
                  <T ar="اطلب على واتساب" en="Order on WhatsApp" />
                </WaLink>
              </Button>
              <Button asChild variant="outline">
                <a href="#winter">
                  <T ar="بطاطين الشتا" en="Winter blankets" />
                </a>
              </Button>
            </div>
            <ul className="mt-9 grid max-w-[540px] grid-cols-3 gap-4 border-t pt-6">
              <Fact value={<>27+</>} ar="سنة في القاهرة" en="years in Cairo" />
              <Fact value={<T ar="كل مصر" en="All Egypt" />} ar="بنوصّل لكل المحافظات" en="delivery to every governorate" />
              <Fact value={<T ar="رسالة" en="1 message" />} ar="واحدة وطلبك يوصل" en="is all it takes to order" />
            </ul>
          </div>

          <figure className="relative w-full max-w-[440px] justify-self-center">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[220px] rounded-b-xl bg-weave-portrait">
              <picture className="absolute inset-x-0 top-[7%] mx-auto w-[88%]">
                <source srcSet="/assets/owner.webp" type="image/webp" />
                <img
                  className="block h-auto w-full"
                  src="/assets/owner.png"
                  width={760}
                  height={1387}
                  alt="الشيخ إكرامي سعودي، صاحب المحل — Ekrami Saudi, the shop's owner"
                  fetchPriority="high"
                />
              </picture>
            </div>
            <figcaption className="absolute inset-x-0 bottom-[18px] mx-auto w-max max-w-[calc(100%-32px)] rounded-md bg-ivory px-[18px] py-2.5 text-center leading-[1.4] text-cocoa shadow-[0_1px_2px_rgb(59_42_36/0.06),0_8px_24px_rgb(59_42_36/0.08)]">
              <strong className="block text-base font-bold text-wine">
                <T ar="الشيخ إكرامي سعودي" en="Sheikh Ekrami Saudi" />
              </strong>
              <span className="block text-sm text-[#6b5850]">
                <T ar="في خدمتكم من أكتر من 27 سنة" en="Serving you for over 27 years" />
              </span>
            </figcaption>
          </figure>
        </section>

        {/* Winter blankets */}
        <section className="bg-weave-winter py-12 text-ivory md:py-20" id="winter" aria-labelledby="winter-title">
          <div className="wrap grid gap-8 min-[960px]:grid-cols-[0.95fr_1.05fr] min-[960px]:items-start min-[960px]:gap-14">
            <div>
              <p className="mb-1.5 text-[17px] font-bold text-honey">
                <T ar="بطاطين الشتا" en="Winter blankets" />
              </p>
              <h2 id="winter-title" className="text-winter font-bold text-ivory">
                <T
                  ar={
                    <>
                      الدفا عليك،
                      <br />
                      والأمانة علينا
                    </>
                  }
                  en={
                    <>
                      You bring the warmth,
                      <br />
                      we bring the honesty
                    </>
                  }
                />
              </h2>
              <p className="mt-5 max-w-[40ch] text-[clamp(18px,2.2vw,21px)] leading-[1.7]">
                <T
                  ar="الشتا ده فيه بيوت كتير مفيهاش بطانية تكفي. لو ربنا موسّع عليك، اشتري بطاطين الشتا من عندنا ووزّعها على اللي محتاجها: أهل قريتك، جيرانك، العمّال اللي معاك، أو جمعية بتثق فيها. بطانية واحدة ممكن تدفّي أسرة الشتا كله."
                  en="This winter, many homes don't have enough blankets. If you've been blessed with plenty, buy winter blankets from us and give them to people who need them: your village, your neighbours, the people who work with you, or a charity you trust. One blanket can keep a family warm all winter."
                />
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {[
                  ["أفراد ومتبرعين", "Individual givers"],
                  ["جمعيات خيرية", "Charities"],
                  ["شركات ومؤسسات", "Companies and organizations"],
                ].map(([ar, en]) => (
                  <li key={en}>
                    <Badge variant="onWine">
                      <T ar={ar} en={en} />
                    </Badge>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="honey">
                  <WaLink ar="أهلاً، عايز أطلب بطاطين الشتا عشان أوزّعها" en="Hi, I'd like to order winter blankets to give away">
                    <WaIcon />
                    <T ar="اطلب بطاطين الشتا" en="Order winter blankets" />
                  </WaLink>
                </Button>
                <Button asChild variant="onWine">
                  <WaLink ar="أهلاً، عايز عينة من البطاطين قبل ما أطلب كمية" en="Hi, I'd like a sample blanket before ordering in bulk">
                    <T ar="اطلب عينة الأول" en="Ask for a sample first" />
                  </WaLink>
                </Button>
              </div>
              <p className="mt-7 max-w-[46ch] rounded-sm border-s-4 border-honey bg-ivory/8 px-[18px] py-4 text-base leading-[1.6] [&_strong]:text-honey">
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

            <ol className="grid gap-3 min-[600px]:grid-cols-2">
              {giveReasons.map((r, i) => (
                <li key={r.titleEn}>
                  <Card className="h-full border-0 bg-ivory p-5 text-cocoa dark:bg-card dark:text-card-foreground">
                    <span className="mb-2.5 inline-grid size-9 place-items-center rounded-full bg-blush font-bold text-wine">
                      {i + 1}
                    </span>
                    <CardTitle className="mb-1.5 text-card-title text-wine dark:text-blush">
                      <T ar={r.titleAr} en={r.titleEn} />
                    </CardTitle>
                    <CardDescription className="text-base text-[#6b5850] dark:text-muted-foreground">
                      <T ar={r.textAr} en={r.textEn} />
                    </CardDescription>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Departments */}
        <section className="wrap py-10 md:py-16" id="shop" aria-labelledby="shop-title">
          <SectionHead
            id="shop-title"
            eyebrowAr="الأقسام"
            eyebrowEn="Departments"
            titleAr="كل اللي البيت والعيلة محتاجينه"
            titleEn="Everything for the home and the family"
          />
          <div className="grid gap-4 min-[720px]:grid-cols-3">
            <Card className="overflow-hidden border-2 border-wine dark:border-blush/60">
              <div className="h-[88px] bg-wine bg-weave" aria-hidden="true" />
              <CardContent className="flex flex-1 flex-col pt-5 pb-6">
                <Badge variant="honey" className="mb-2.5">
                  <T ar="موسم الشتا" en="Winter season" />
                </Badge>
                <CardTitle className="mb-1.5 text-card-title-lg">
                  <T ar="بطاطين" en="Blankets" />
                </CardTitle>
                <CardDescription>
                  <T
                    ar="بطاطين الشتا بخامات ومقاسات مختلفة، للبيت أو للتوزيع على اللي محتاجها."
                    en="Winter blankets in different materials and sizes, for your home or to give to people in need."
                  />
                </CardDescription>
                <a className="mt-auto pt-4 text-base font-bold text-heading hover:underline" href="#winter">
                  <T ar="شوف بطاطين الشتا ←" en="See winter blankets →" />
                </a>
              </CardContent>
            </Card>
            <DeptCard band="bg-blush" titleAr="ملابس" titleEn="Clothes" textAr="ملابس للعيلة كلها." textEn="Clothes for the whole family." waAr="عايز أعرف المتاح في الملابس" waEn="Hi, what clothes do you have?" />
            <DeptCard band="bg-cocoa" titleAr="أحذية" titleEn="Shoes" textAr="أحذية لكل يوم." textEn="Everyday shoes." waAr="عايز أعرف المتاح في الأحذية" waEn="Hi, what shoes do you have?" />
          </div>
        </section>

        {/* How to order */}
        <section className="wrap py-10 md:py-16" aria-labelledby="how-title">
          <SectionHead id="how-title" eyebrowAr="لحد ما المتجر الإلكتروني يجهز" eyebrowEn="Until our online store opens" titleAr="اطلب في 3 خطوات" titleEn="Order in 3 steps" />
          <ol className="grid gap-4 min-[720px]:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.titleEn} className="rounded-md bg-panel p-6">
                <span className="mb-3.5 inline-grid size-9 place-items-center rounded-full bg-wine font-bold text-ivory">{i + 1}</span>
                <strong className="mb-1 block text-[19px] font-bold text-heading">
                  <T ar={s.titleAr} en={s.titleEn} />
                </strong>
                <p>
                  <T ar={s.textAr} en={s.textEn} />
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section className="wrap py-10 md:py-16" id="contact">
          <Card className="grid gap-7 rounded-xl px-5 py-7 md:grid-cols-[1.2fr_1fr] md:items-center md:p-12">
            <div>
              <h2 className={`${sectionTitle} mb-2 ar:leading-[1.4]`}>
                <T ar="كلمنا على واتساب" en="Message us on WhatsApp" />
              </h2>
              <p className="text-muted-foreground">
                <T ar="بنرد على الطلبات والاستفسارات." en="We answer orders and questions." />
              </p>
              <WaLink className="ltr mt-4 inline-block text-[clamp(28px,4vw,34px)] font-bold text-heading hover:underline">
                {site.phoneDisplay}
              </WaLink>
            </div>

            <ul className="grid gap-2.5">
              <li>
                <WaLink className={socialLink}>
                  <WaIcon />
                  <T ar="واتساب" en="WhatsApp" />
                </WaLink>
              </li>
              <li>
                <a className={socialLink} href={`tel:${site.phoneE164}`}>
                  <Phone aria-hidden="true" />
                  <T ar="اتصل بينا" en="Call us" />
                </a>
              </li>
              {site.socials.instagram && (
                <li>
                  <a className={socialLink} href={site.socials.instagram} target="_blank" rel="noopener">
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
                <a className={socialLink} href={site.socials.facebook} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <T ar="فيسبوك" en="Facebook" />
                </a>
              </li>
              <li>
                <a className={socialLink} href={site.socials.tiktok} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                  <T ar="تيك توك" en="TikTok" />
                </a>
              </li>
            </ul>
          </Card>
        </section>
      </main>

      <Footer />

      <WaLink
        className="fixed end-4 bottom-4 z-10 grid size-14 place-items-center rounded-full border-2 border-ivory bg-wine text-ivory shadow-[0_6px_20px_rgb(59_42_36/0.3)] md:hidden"
        ar="أهلاً، عايز أطلب"
        en="Hi, I would like to order"
        aria-label="WhatsApp"
      >
        <WaIcon className="size-[26px]" />
      </WaLink>
    </>
  );
}

function Fact({ value, ar, en }: { value: ReactNode; ar: string; en: string }) {
  return (
    <li>
      <strong className="block text-[22px] leading-[1.2] font-bold text-heading">{value}</strong>
      <span className="mt-1 block text-sm leading-[1.4] text-muted-foreground">
        <T ar={ar} en={en} />
      </span>
    </li>
  );
}

function DeptCard({
  band,
  titleAr,
  titleEn,
  textAr,
  textEn,
  waAr,
  waEn,
}: {
  band: string;
  titleAr: string;
  titleEn: string;
  textAr: string;
  textEn: string;
  waAr: string;
  waEn: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className={`h-[88px] bg-weave ${band}`} aria-hidden="true" />
      <CardContent className="flex flex-1 flex-col pt-5 pb-6">
        <CardTitle className="mb-1.5 text-card-title-lg">
          <T ar={titleAr} en={titleEn} />
        </CardTitle>
        <CardDescription>
          <T ar={textAr} en={textEn} />
        </CardDescription>
        <WaLink className="mt-auto pt-4 text-base font-bold text-heading hover:underline" ar={waAr} en={waEn}>
          <T ar="اسأل عن المتاح ←" en="Ask what's available →" />
        </WaLink>
      </CardContent>
    </Card>
  );
}
