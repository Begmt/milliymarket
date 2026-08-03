"use client";

import { useEffect, useMemo, useState } from "react";

type Lang = "ru" | "uz";
type CategoryKey =
  | "all"
  | "fresh"
  | "electronics"
  | "home"
  | "appliances"
  | "health"
  | "outdoor";

const copy = {
  ru: {
    promo: "Бесплатная доставка от $75",
    benefitsLink: "Все преимущества →",
    searchPlaceholder: "Поиск товаров, брендов и категорий",
    search: "Найти",
    account: "Профиль",
    lists: "Избранное",
    cart: "Корзина",
    shop: "Каталог",
    deals: "Акции",
    grocery: "Продукты",
    sameDay: "Сегодня",
    newItems: "Новинки",
    membership: "Членство",
    deliver: "Доставка:",
    heroTag: "ТОЛЬКО ДЛЯ УЧАСТНИКОВ · НА ЭТОЙ НЕДЕЛЕ",
    hero1: "Больше в корзине.",
    hero2: "Меньше в чеке.",
    heroText:
      "Покупайте любимые товары и интересные новинки по специальным клубным ценам.",
    shopDeals: "Смотреть акции недели",
    allSavings: "Все скидки →",
    guarantee: "Гарантия качества",
    fastDelivery: "Быстрая доставка",
    saveUpTo: "ЭКОНОМИЯ ДО",
    homeTech: "на товары для дома",
    quality: "Проверенное качество",
    qualitySub: "Только отборные бренды",
    returns: "Лёгкий возврат",
    returnsSub: "Без лишних вопросов",
    delivery: "Доставка сегодня",
    deliverySub: "В выбранных районах",
    rewards: "Бонусы участникам",
    rewardsSub: "С каждой покупки",
    shopWay: "ПОКУПАЙТЕ КАК УДОБНО",
    everything: "Всё необходимое в одном месте",
    browse: "Все категории →",
    only48: "ТОЛЬКО 48 ЧАСОВ",
    weekend: "Большая закупка на выходные",
    weekendText:
      "Дополнительные скидки на продукты, свежие товары и всё для дома.",
    event: "К покупкам",
    upTo: "ДО",
    off: "СКИДКА",
    popular: "СЕЙЧАС ПОПУЛЯРНО",
    favorites: "Выбор участников",
    add: "В корзину",
    added: "Товар добавлен в корзину",
    noProducts: "Ничего не найдено. Попробуйте изменить запрос.",
    favLabel: "Добавить в избранное",
    memberTag: "ЧЛЕНСТВО MILLIY MARKET",
    memberTitle1: "Выгодные покупки становятся",
    memberTitle2: "ещё приятнее с бонусами.",
    memberText:
      "Получайте 2% бонусами, специальные цены и бесплатную доставку для участников.",
    join: "Вступить за $60 в год",
    executive: "ПРЕМИУМ УЧАСТНИК",
    since: "УЧАСТНИК С 2024 ГОДА",
    better: "Больше выгоды. Лучше жизнь.\nВсё для наших покупателей.",
    help: "Помощь",
    service: "Поддержка",
    orders: "Заказы и возврат",
    shipping: "Доставка",
    joinMarket: "Стать участником",
    memberBenefits: "Преимущества",
    rewardsShort: "Бонусы",
    newsletter: "Получайте лучшее",
    newsletterText: "Новинки недели и специальные цены.",
    email: "Ваш email",
    copyright: "© 2026 Milliy Market. Концепт клубного маркетплейса.",
    yourCart: "Ваша корзина",
    emptyCart: "В корзине пока пусто — самое время найти что-нибудь полезное.",
    start: "Начать покупки",
    total: "Итого",
    checkout: "Перейти к оформлению →",
  },
  uz: {
    promo: "$75 dan yuqori buyurtmalarga bepul yetkazib berish",
    benefitsLink: "Barcha imtiyozlar →",
    searchPlaceholder: "Mahsulotlar, brendlar va toifalarni qidiring",
    search: "Qidirish",
    account: "Profil",
    lists: "Sevimlilar",
    cart: "Savat",
    shop: "Katalog",
    deals: "Chegirmalar",
    grocery: "Oziq-ovqat",
    sameDay: "Bugun",
    newItems: "Yangiliklar",
    membership: "A’zolik",
    deliver: "Yetkazish:",
    heroTag: "FAQAT A’ZOLAR UCHUN · SHU HAFTADA",
    hero1: "Savatingizda ko‘proq.",
    hero2: "Chekingizda kamroq.",
    heroText:
      "Sevimli mahsulotlar va qiziqarli yangiliklarni maxsus klub narxlarida xarid qiling.",
    shopDeals: "Haftalik chegirmalar",
    allSavings: "Barcha chegirmalar →",
    guarantee: "Sifat kafolati",
    fastDelivery: "Tez yetkazib berish",
    saveUpTo: "TEJAMKORLIK",
    homeTech: "uy jihozlarida",
    quality: "Ishonchli sifat",
    qualitySub: "Saralangan brendlar",
    returns: "Oson qaytarish",
    returnsSub: "Ortiqcha savollarsiz",
    delivery: "Bugun yetkazamiz",
    deliverySub: "Tanlangan hududlarda",
    rewards: "A’zolar uchun bonus",
    rewardsSub: "Har bir xariddan",
    shopWay: "QULAY XARID QILING",
    everything: "Kerakli barcha narsa bir joyda",
    browse: "Barcha toifalar →",
    only48: "FAQAT 48 SOAT",
    weekend: "Dam olish kunlari uchun katta xarid",
    weekendText:
      "Oziq-ovqat, yangi mahsulotlar va uy jihozlariga qo‘shimcha chegirmalar.",
    event: "Xarid qilish",
    upTo: "GACHA",
    off: "CHEGIRMA",
    popular: "HOZIR OMMABOP",
    favorites: "A’zolar tanlovi",
    add: "Savatga",
    added: "Mahsulot savatga qo‘shildi",
    noProducts: "Hech narsa topilmadi. Boshqa so‘rovni sinab ko‘ring.",
    favLabel: "Sevimlilarga qo‘shish",
    memberTag: "MILLIY MARKET A’ZOLIGI",
    memberTitle1: "Foydali xarid bonuslar bilan",
    memberTitle2: "yanada yoqimli bo‘ladi.",
    memberText:
      "2% bonus, maxsus narxlar va a’zolar uchun bepul yetkazib berishdan foydalaning.",
    join: "Yiliga $60 ga a’zo bo‘ling",
    executive: "PREMIUM A’ZO",
    since: "2024-YILDAN BERI A’ZO",
    better: "Ko‘proq foyda. Yaxshi hayot.\nBarchasi xaridorlarimiz uchun.",
    help: "Yordam",
    service: "Qo‘llab-quvvatlash",
    orders: "Buyurtma va qaytarish",
    shipping: "Yetkazish",
    joinMarket: "A’zo bo‘lish",
    memberBenefits: "Imtiyozlar",
    rewardsShort: "Bonuslar",
    newsletter: "Eng yaxshilarini oling",
    newsletterText: "Haftalik yangilik va maxsus narxlar.",
    email: "Email manzilingiz",
    copyright: "© 2026 Milliy Market. Klub marketpleysi konsepti.",
    yourCart: "Savatingiz",
    emptyCart: "Savat hozircha bo‘sh — foydali mahsulot topish vaqti keldi.",
    start: "Xaridni boshlash",
    total: "Jami",
    checkout: "Rasmiylashtirish →",
  },
};

const categoryData: {
  key: Exclude<CategoryKey, "all">;
  icon: string;
  ru: [string, string];
  uz: [string, string];
}[] = [
  {
    key: "fresh",
    icon: "🥬",
    ru: ["Свежие продукты", "Овощи и деликатесы"],
    uz: ["Yangi mahsulotlar", "Sabzavot va delikateslar"],
  },
  {
    key: "electronics",
    icon: "💻",
    ru: ["Электроника", "Умные технологии"],
    uz: ["Elektronika", "Aqlli texnologiyalar"],
  },
  {
    key: "home",
    icon: "🛋️",
    ru: ["Для дома", "Уют и стиль"],
    uz: ["Uy uchun", "Qulaylik va uslub"],
  },
  {
    key: "appliances",
    icon: "☕",
    ru: ["Бытовая техника", "Помощники на каждый день"],
    uz: ["Maishiy texnika", "Kundalik yordamchilar"],
  },
  {
    key: "health",
    icon: "🧴",
    ru: ["Красота и здоровье", "Забота о себе"],
    uz: ["Go‘zallik va salomatlik", "O‘zingizga g‘amxo‘rlik"],
  },
  {
    key: "outdoor",
    icon: "⛺",
    ru: ["Отдых", "Всё для приключений"],
    uz: ["Dam olish", "Sarguzasht uchun barcha narsa"],
  },
];

const fallbackProducts = [
  {
    id: 1,
    category: "fresh" as CategoryKey,
    price: 36.99,
    old: 45.99,
    rating: 4.9,
    reviews: 842,
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
    ru: ["Набор органических продуктов", "Цена для участников"],
    uz: ["Organik mahsulotlar to‘plami", "A’zolar narxi"],
  },
  {
    id: 2,
    category: "electronics" as CategoryKey,
    price: 79.99,
    old: 119.99,
    rating: 4.8,
    reviews: 1204,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    ru: ["Беспроводные наушники Studio", "Экономия $40"],
    uz: ["Studio simsiz quloqchinlari", "$40 tejang"],
  },
  {
    id: 3,
    category: "home" as CategoryKey,
    price: 289.99,
    old: 349.99,
    rating: 4.7,
    reviews: 316,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    ru: ["Льняное кресло Cloud", "Только онлайн"],
    uz: ["Cloud zig‘ir kreslosi", "Faqat onlayn"],
  },
  {
    id: 4,
    category: "appliances" as CategoryKey,
    price: 149.99,
    old: 199.99,
    rating: 4.9,
    reviews: 679,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    ru: ["Кофеварка Barista Pro", "Горячая цена"],
    uz: ["Barista Pro qahva mashinasi", "Qaynoq narx"],
  },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("ru");
  const t = copy[lang];
  const [productData, setProductData] = useState(fallbackProducts);
  const [cart, setCart] = useState<number[]>([]);
  const [liked, setLiked] = useState<number[]>([]);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<CategoryKey>("all");
  const [toast, setToast] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [payment, setPayment] = useState("click");
  const [delivery, setDelivery] = useState("courier");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState(
    "Ташкент, ул. Амира Темура, 15",
  );
  const categoryName = (key: CategoryKey) =>
    key === "all"
      ? lang === "ru"
        ? "Все"
        : "Barchasi"
      : categoryData.find((c) => c.key === key)?.[lang][0] || "";
  useEffect(() => {
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(({ products }) =>
        setProductData(
          products.map(
            (p: {
              id: number;
              category: CategoryKey;
              price: number;
              oldPrice: number;
              rating: number;
              reviews: number;
              image: string;
              nameRu: string;
              nameUz: string;
              badgeRu: string;
              badgeUz: string;
            }) => ({
              id: p.id,
              category: p.category,
              price: p.price,
              old: p.oldPrice,
              rating: p.rating,
              reviews: p.reviews,
              image: p.image,
              ru: [p.nameRu, p.badgeRu],
              uz: [p.nameUz, p.badgeUz],
            }),
          ),
        ),
      )
      .catch(() => {});
  }, []);
  useEffect(() => {
    fetch("/api/favorites")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setLiked(data.favorites || []))
      .catch(() => {});
  }, []);
  const shown = useMemo(
    () =>
      productData.filter(
        (p) =>
          (active === "all" || p.category === active) &&
          p[lang][0].toLowerCase().includes(query.toLowerCase()),
      ),
    [active, query, lang, productData],
  );
  const total = cart.reduce(
    (sum, id) => sum + (productData.find((p) => p.id === id)?.price || 0),
    0,
  );
  const cartLines = [...new Set(cart)].map((id) => ({ id, quantity: cart.filter((itemId) => itemId === id).length }));
  const discount = appliedPromo === "MILLIY10" ? total * 0.1 : appliedPromo === "WELCOME" ? Math.min(5, total) : 0;
  const changeQuantity = (id: number, delta: number) => setCart((current) => { if (delta > 0) return [...current, id]; const index = current.lastIndexOf(id); return index < 0 ? current : current.filter((_, i) => i !== index); });
  const applyPromo = () => { const normalized = promoCode.trim().toUpperCase(); if (["MILLIY10", "WELCOME"].includes(normalized)) { setAppliedPromo(normalized); setToast(lang === "ru" ? "Промокод применён" : "Promokod qo‘llandi"); } else { setAppliedPromo(""); setToast(lang === "ru" ? "Промокод не найден" : "Promokod topilmadi"); } setTimeout(() => setToast(""), 2000); };
  const add = (id: number) => {
    setCart((v) => [...v, id]);
    setToast(t.added);
    setTimeout(() => setToast(""), 1800);
  };
  const toggleLike = async (id: number) => {
    const removing = liked.includes(id);
    setLiked((v) => (removing ? v.filter((x) => x !== id) : [...v, id]));
    const response = await fetch(
      removing ? `/api/favorites?productId=${id}` : "/api/favorites",
      {
        method: removing ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: removing ? undefined : JSON.stringify({ productId: id }),
      },
    );
    if (!response.ok)
      setLiked((v) => (removing ? [...v, id] : v.filter((x) => x !== id)));
  };
  const switchLang = (next: Lang) => {
    setLang(next);
    setQuery("");
    document.documentElement.lang = next;
  };
  const checkout = async () => {
    setOrdering(true);
    try {
      const quantities = new Map<number, number>();
      cart.forEach((id) => quantities.set(id, (quantities.get(id) ?? 0) + 1));
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale: lang,
          promoCode: appliedPromo,
          items: [...quantities].map(([productId, quantity]) => ({
            productId,
            quantity,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setCart([]);
      setCartOpen(false);
      setToast(
        lang === "ru"
          ? `Заказ ${data.order.orderNumber} создан`
          : `${data.order.orderNumber} buyurtma yaratildi`,
      );
      setTimeout(() => setToast(""), 3000);
    } catch {
      setToast(
        lang === "ru" ? "Не удалось создать заказ" : "Buyurtma yaratilmadi",
      );
      setTimeout(() => setToast(""), 3000);
    } finally {
      setOrdering(false);
    }
  };

  return (
    <main>
      <div className="promo">
        {t.promo} <span>{t.benefitsLink}</span>
      </div>
      <header>
        <a className="logo" href="#top" aria-label="Milliy Market">
          <b>MILLIY</b>
          <em>MARKET</em>
          <small>MARKETPLACE</small>
        </a>
        <div className="search">
          <span>⌕</span>
          <input
            aria-label={t.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
          <button>{t.search}</button>
        </div>
        <div className="lang-switch" aria-label="Til / Язык">
          <button
            className={lang === "ru" ? "active" : ""}
            onClick={() => switchLang("ru")}
          >
            RU
          </button>
          <button
            className={lang === "uz" ? "active" : ""}
            onClick={() => switchLang("uz")}
          >
            UZ
          </button>
        </div>
        <nav>
          <a href="/account">
            ♙<span>{t.account}</span>
          </a>
          <button>
            ♡<span>{t.lists}</span>
          </button>
          <button onClick={() => setCartOpen(true)}>
            ▱<span>{t.cart}</span>
            {cart.length > 0 && <i>{cart.length}</i>}
          </button>
        </nav>
      </header>
      <div className="subnav">
        <button className="shop">☰ &nbsp; {t.shop}</button>
        <div>
          <a href="#deals">{t.deals}</a>
          <a href="#categories">{t.grocery}</a>
          <a href="#categories">{t.sameDay}</a>
          <a href="#products">{t.newItems}</a>
          <a href="#membership">{t.membership}</a>
        </div>
        <button className="location">
          ⌖ {t.deliver} <b>10001</b>
        </button>
      </div>
      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">{t.heroTag}</div>
          <h1>
            {t.hero1}
            <br />
            <span>{t.hero2}</span>
          </h1>
          <p>{t.heroText}</p>
          <div className="hero-actions">
            <a href="#products">{t.shopDeals}</a>
            <button>{t.allSavings}</button>
          </div>
          <div className="trust">
            <span>✓ {t.guarantee}</span>
            <span>✓ {t.fastDelivery}</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="saving">
            <small>{t.saveUpTo}</small>
            <strong>$80</strong>
            <span>{t.homeTech}</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=85"
            alt="Milliy Market"
          />
        </div>
      </section>
      <section className="benefits">
        {[
          ["♢", t.quality, t.qualitySub],
          ["↻", t.returns, t.returnsSub],
          ["⚡", t.delivery, t.deliverySub],
          ["◎", t.rewards, t.rewardsSub],
        ].map((x) => (
          <div key={x[1]}>
            <b>{x[0]}</b>
            <span>
              <strong>{x[1]}</strong>
              <small>{x[2]}</small>
            </span>
          </div>
        ))}
      </section>
      <section className="section" id="categories">
        <div className="section-head">
          <div>
            <small>{t.shopWay}</small>
            <h2>{t.everything}</h2>
          </div>
          <a href="#products">{t.browse}</a>
        </div>
        <div className="categories">
          {categoryData.map((c) => (
            <button
              key={c.key}
              onClick={() => {
                setActive(c.key);
                document
                  .querySelector("#products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <i>{c.icon}</i>
              <strong>{c[lang][0]}</strong>
              <span>{c[lang][1]}</span>
              <b>→</b>
            </button>
          ))}
        </div>
      </section>
      <section className="dealband" id="deals">
        <div>
          <span>{t.only48}</span>
          <h2>{t.weekend}</h2>
          <p>{t.weekendText}</p>
          <button
            onClick={() =>
              document
                .querySelector("#products")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {t.event}
          </button>
        </div>
        <div className="deal-number">
          <small>{t.upTo}</small>
          <strong>30%</strong>
          <em>{t.off}</em>
        </div>
      </section>
      <section className="section products" id="products">
        <div className="section-head">
          <div>
            <small>{t.popular}</small>
            <h2>{t.favorites}</h2>
          </div>
          <div className="filters">
            {(
              [
                "all",
                "fresh",
                "electronics",
                "home",
                "appliances",
              ] as CategoryKey[]
            ).map((x) => (
              <button
                className={active === x ? "active" : ""}
                onClick={() => setActive(x)}
                key={x}
              >
                {categoryName(x)}
              </button>
            ))}
          </div>
        </div>
        <div className="product-grid">
          {shown.map((p) => (
            <article key={p.id}>
              <div className="product-image">
                <img src={p.image} alt={p[lang][0]} />
                <span>{p[lang][1]}</span>
                <button
                  aria-label={t.favLabel}
                  onClick={() => toggleLike(p.id)}
                >
                  {liked.includes(p.id) ? "♥" : "♡"}
                </button>
              </div>
              <small>{categoryName(p.category)}</small>
              <h3><a href={`/product/${p.id}`}>{p[lang][0]}</a></h3>
              <div className="rating">
                ★★★★★{" "}
                <span>
                  {p.rating} ({p.reviews})
                </span>
              </div>
              <div className="price">
                <strong>${p.price}</strong>
                <del>${p.old}</del>
              </div>
              <button className="add" onClick={() => add(p.id)}>
                {t.add} <span>＋</span>
              </button>
            </article>
          ))}
        </div>
        {shown.length === 0 && <div className="empty">{t.noProducts}</div>}
      </section>
      <section className="membership" id="membership">
        <div>
          <small>{t.memberTag}</small>
          <h2>
            {t.memberTitle1}
            <br />
            {t.memberTitle2}
          </h2>
          <p>{t.memberText}</p>
          <button>{t.join}</button>
        </div>
        <div className="card">
          <div className="card-logo">
            MILLIY <b>MARKET</b>
          </div>
          <span>{t.executive}</span>
          <strong>•••• &nbsp; 4278</strong>
          <small>{t.since}</small>
        </div>
      </section>
      <footer>
        <div className="footer-logo">
          <div className="logo light">
            <b>MILLIY</b>
            <em>MARKET</em>
            <small>MARKETPLACE</small>
          </div>
          <p>
            {t.better.split("\n").map((s, i) => (
              <span key={s}>
                {s}
                {i === 0 && <br />}
              </span>
            ))}
          </p>
        </div>
        <div>
          <strong>{t.shop}</strong>
          <a>{t.grocery}</a>
          <a>{categoryName("electronics")}</a>
          <a>{categoryName("home")}</a>
        </div>
        <div>
          <strong>{t.help}</strong>
          <a>{t.service}</a>
          <a>{t.orders}</a>
          <a>{t.shipping}</a>
        </div>
        <div>
          <strong>{t.membership}</strong>
          <a>{t.joinMarket}</a>
          <a>{t.memberBenefits}</a>
          <a>{t.rewardsShort}</a>
        </div>
        <div className="newsletter">
          <strong>{t.newsletter}</strong>
          <p>{t.newsletterText}</p>
          <label>
            <input placeholder={t.email} />
            <button>→</button>
          </label>
        </div>
      </footer>
      <div className="copyright">{t.copyright}</div>
      {toast && <div className="toast">✓ {toast}</div>}
      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside
            className={checkoutStep ? "checkout-panel" : ""}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => {
                setCartOpen(false);
                setCheckoutStep(0);
              }}
            >
              ×
            </button>
            {checkoutStep === 0 ? (
              <>
                <h2>
                  {t.yourCart} <span>{cart.length}</span>
                </h2>
                {cart.length === 0 ? (
                  <div className="cart-empty">
                    {t.emptyCart}
                    <button onClick={() => setCartOpen(false)}>
                      {t.start}
                    </button>
                  </div>
                ) : (
                  <>
                    {cartLines.map(({ id, quantity }) => {
                      const p = productData.find((x) => x.id === id)!;
                      return (
                        <div className="cart-item" key={id}>
                          <img src={p.image} alt="" />
                          <div>
                            <b>{p[lang][0]}</b>
                            <span>${(p.price * quantity).toFixed(2)}</span>
                            <div className="quantity-control" aria-label="Количество">
                              <button onClick={() => changeQuantity(id, -1)}>−</button>
                              <strong>{quantity}</strong>
                              <button onClick={() => changeQuantity(id, 1)}>+</button>
                            </div>
                          </div>
                          <button
                            aria-label={lang === "ru" ? "Удалить" : "O‘chirish"}
                            onClick={() => setCart((v) => v.filter((itemId) => itemId !== id))}
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                    <div className="cart-total">
                      <span>{t.total}</span>
                      <strong>${total.toFixed(2)}</strong>
                    </div>
                    <button
                      className="checkout"
                      onClick={() => setCheckoutStep(1)}
                    >
                      {t.checkout}
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <div className="checkout-head">
                  <button onClick={() => setCheckoutStep(0)}>←</button>
                  <div>
                    <small>
                      {lang === "ru"
                        ? "ОФОРМЛЕНИЕ ЗАКАЗА"
                        : "BUYURTMANI RASMIYLASHTIRISH"}
                    </small>
                    <h2>
                      {lang === "ru"
                        ? "Доставка и оплата"
                        : "Yetkazish va to‘lov"}
                    </h2>
                  </div>
                </div>
                <div className="demo-note">
                  ●{" "}
                  {lang === "ru"
                    ? "Демонстрационный режим — списания не будет"
                    : "Demo rejim — pul yechilmaydi"}
                </div>
                <section className="checkout-section">
                  <h3>
                    1. {lang === "ru" ? "Адрес доставки" : "Yetkazish manzili"}
                  </h3>
                  <label className="checkout-input">
                    ⌖
                    <input
                      value={checkoutAddress}
                      onChange={(e) => setCheckoutAddress(e.target.value)}
                    />
                  </label>
                </section>
                <section className="checkout-section">
                  <h3>
                    2. {lang === "ru" ? "Способ получения" : "Olish usuli"}
                  </h3>
                  <div className="choice-grid">
                    <button
                      className={delivery === "courier" ? "selected" : ""}
                      onClick={() => setDelivery("courier")}
                    >
                      <b>🚚 {lang === "ru" ? "Курьер" : "Kuryer"}</b>
                      <span>
                        {lang === "ru"
                          ? "Сегодня, 18:00–20:00"
                          : "Bugun, 18:00–20:00"}
                      </span>
                      <em>$4.99</em>
                    </button>
                    <button
                      className={delivery === "pickup" ? "selected" : ""}
                      onClick={() => setDelivery("pickup")}
                    >
                      <b>🏬 {lang === "ru" ? "Самовывоз" : "Olib ketish"}</b>
                      <span>
                        {lang === "ru" ? "Через 2 часа" : "2 soatdan keyin"}
                      </span>
                      <em>{lang === "ru" ? "Бесплатно" : "Bepul"}</em>
                    </button>
                  </div>
                </section>
                <section className="checkout-section">
                  <h3>3. {lang === "ru" ? "Способ оплаты" : "To‘lov usuli"}</h3>
                  <div className="payment-grid">
                    {[
                      ["click", "CLICK", "#159bdb"],
                      ["payme", "payme", "#35b7ae"],
                      ["cash", lang === "ru" ? "Наличными" : "Naqd", "#073b69"],
                    ].map((x) => (
                      <button
                        key={x[0]}
                        className={payment === x[0] ? "selected" : ""}
                        onClick={() => setPayment(x[0])}
                      >
                        <i style={{ background: x[2] }}>
                          {x[1] === "Наличными" || x[1] === "Naqd" ? "₽" : x[1]}
                        </i>
                        <span>
                          {x[0] === "cash"
                            ? lang === "ru"
                              ? "При получении"
                              : "Olganda"
                            : lang === "ru"
                              ? "Тестовая оплата"
                              : "Sinov to‘lovi"}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
                <section className="checkout-section promo-code">
                  <h3>4. {lang === "ru" ? "Промокод" : "Promokod"}</h3>
                  <div><input value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="MILLIY10"/><button onClick={applyPromo}>{lang === "ru" ? "Применить" : "Qo‘llash"}</button></div>
                  <small>{lang === "ru" ? "Попробуйте MILLIY10 или WELCOME" : "MILLIY10 yoki WELCOME kodini sinab ko‘ring"}</small>
                </section>
                <div className="checkout-summary">
                  <div>
                    <span>{lang === "ru" ? "Товары" : "Mahsulotlar"}</span>
                    <b>${total.toFixed(2)}</b>
                  </div>
                  <div>
                    <span>{lang === "ru" ? "Доставка" : "Yetkazish"}</span>
                    <b>{delivery === "courier" ? "$4.99" : "$0.00"}</b>
                  </div>
                  {discount > 0 && <div className="discount-row"><span>{lang === "ru" ? "Скидка" : "Chegirma"} ({appliedPromo})</span><b>−${discount.toFixed(2)}</b></div>}
                  <div className="grand">
                    <span>{t.total}</span>
                    <strong>
                      $
                      {(total - discount + (delivery === "courier" ? 4.99 : 0)).toFixed(2)}
                    </strong>
                  </div>
                </div>
                <button
                  className="checkout"
                  disabled={ordering || !checkoutAddress.trim()}
                  onClick={checkout}
                >
                  {ordering
                    ? lang === "ru"
                      ? "Оформляем…"
                      : "Rasmiylashtirilmoqda…"
                    : lang === "ru"
                      ? "Подтвердить тестовый заказ"
                      : "Sinov buyurtmasini tasdiqlash"}
                </button>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
