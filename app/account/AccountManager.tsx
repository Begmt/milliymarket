"use client";
import { useEffect, useState } from "react";
type Profile = {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  locale: string;
  role: string;
};
type Address = {
  id: number;
  label: string;
  city: string;
  street: string;
  details: string;
};
type Order = {
  id: number;
  orderNumber: string;
  status: string;
  total: number;
  createdAt: string;
};
export default function AccountManager({
  initialProfile,
}: {
  initialProfile: Profile;
}) {
  const [profile, setProfile] = useState(initialProfile);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState("");
  const [address, setAddress] = useState({
    label: "Дом",
    city: "Ташкент",
    street: "",
    details: "",
  });
  useEffect(() => {
    Promise.all([
      fetch("/api/addresses").then((r) => r.json()),
      fetch("/api/orders").then((r) => r.json()),
    ]).then(([a, o]) => {
      setAddresses(a.addresses || []);
      setOrders(o.orders || []);
    });
  }, []);
  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    const d = await r.json();
    if (d.profile) setProfile(d.profile);
    setMessage(r.ok ? "Профиль сохранён" : "Не удалось сохранить");
  };
  const addAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch("/api/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(address),
    });
    const d = await r.json();
    if (d.address) {
      setAddresses((v) => [...v, d.address]);
      setAddress({ ...address, street: "", details: "" });
    }
    setMessage(r.ok ? "Адрес добавлен" : "Проверьте адрес");
  };
  const removeAddress = async (id: number) => {
    const r = await fetch(`/api/addresses?id=${id}`, { method: "DELETE" });
    if (r.ok) setAddresses((v) => v.filter((x) => x.id !== id));
  };
  const active = orders.filter(
    (o) => !["delivered", "cancelled"].includes(o.status),
  ).length;
  return (
    <>
      <div className="account-grid">
        <article className="profile-card">
          <div className="avatar">
            {(profile.fullName || profile.email)[0].toUpperCase()}
          </div>
          <div>
            <small>ПРОФИЛЬ</small>
            <h2>{profile.fullName}</h2>
            <p>{profile.email}</p>
            <span className="role">
              {profile.role === "admin" ? "Администратор" : "Покупатель"}
            </span>
          </div>
        </article>
        <article className="quick-card">
          <small>БОНУСНЫЙ БАЛАНС</small>
          <strong>0</strong>
          <p>Бонусы появятся после первой покупки.</p>
        </article>
        <article className="quick-card">
          <small>АКТИВНЫЕ ЗАКАЗЫ</small>
          <strong>{active}</strong>
          <p>Актуальные заказы и статусы доставки.</p>
        </article>
      </div>
      {message && <div className="form-message">{message}</div>}
      <div className="account-workspace">
        <form className="portal-panel portal-form" onSubmit={saveProfile}>
          <h2>Персональные данные</h2>
          <label>
            Имя
            <input
              value={profile.fullName}
              onChange={(e) =>
                setProfile({ ...profile, fullName: e.target.value })
              }
            />
          </label>
          <label>
            Email
            <input value={profile.email} disabled />
          </label>
          <label>
            Телефон
            <input
              value={profile.phone}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
              placeholder="+998 90 123 45 67"
            />
          </label>
          <label>
            Язык
            <select
              value={profile.locale}
              onChange={(e) =>
                setProfile({ ...profile, locale: e.target.value })
              }
            >
              <option value="ru">Русский</option>
              <option value="uz">O‘zbekcha</option>
            </select>
          </label>
          <button>Сохранить профиль</button>
        </form>
        <form className="portal-panel portal-form" onSubmit={addAddress}>
          <h2>Новый адрес</h2>
          <label>
            Название
            <input
              value={address.label}
              onChange={(e) =>
                setAddress({ ...address, label: e.target.value })
              }
            />
          </label>
          <label>
            Город
            <input
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
            />
          </label>
          <label>
            Улица и дом
            <input
              required
              value={address.street}
              onChange={(e) =>
                setAddress({ ...address, street: e.target.value })
              }
            />
          </label>
          <label>
            Квартира / ориентир
            <input
              value={address.details}
              onChange={(e) =>
                setAddress({ ...address, details: e.target.value })
              }
            />
          </label>
          <button>Добавить адрес</button>
        </form>
      </div>
      <section className="portal-panel">
        <div className="panel-head">
          <h2>Адреса доставки</h2>
          <span>{addresses.length}</span>
        </div>
        {addresses.length === 0 ? (
          <p className="muted">Сохранённых адресов пока нет.</p>
        ) : (
          <div className="address-list">
            {addresses.map((a) => (
              <article key={a.id}>
                <div>
                  <b>{a.label}</b>
                  <p>
                    {a.city}, {a.street}
                    {a.details ? `, ${a.details}` : ""}
                  </p>
                </div>
                <button onClick={() => removeAddress(a.id)}>Удалить</button>
              </article>
            ))}
          </div>
        )}
      </section>
      <section className="portal-panel">
        <div className="panel-head">
          <h2>История заказов</h2>
          <span>{orders.length}</span>
        </div>
        {orders.length === 0 ? (
          <p className="muted">
            Заказов пока нет. Добавьте товары в корзину и оформите первый заказ.
          </p>
        ) : (
          <div className="orders-list">
            {orders.map((o) => (
              <article key={o.id}>
                <div>
                  <b>{o.orderNumber}</b>
                  <small>
                    {new Date(o.createdAt).toLocaleDateString("ru-RU")}
                  </small>
                </div>
                <span className={`status ${o.status}`}>{o.status}</span>
                <strong>${o.total.toFixed(2)}</strong>
                <a href="/">Повторить</a>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
