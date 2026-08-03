"use client";

import { useMemo, useState } from "react";

const categories = [
  ["Fresh food", "🥬", "Produce & deli"], ["Electronics", "💻", "Smart tech"],
  ["Home", "🛋️", "Comfort & style"], ["Appliances", "☕", "Everyday helpers"],
  ["Health", "🧴", "Wellness picks"], ["Outdoor", "⛺", "Ready for adventure"],
];

const products = [
  { id: 1, name: "Organic Essentials Box", category: "Fresh food", price: 36.99, old: 45.99, rating: 4.9, reviews: 842, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80", badge: "Member deal" },
  { id: 2, name: "Studio Wireless Headphones", category: "Electronics", price: 79.99, old: 119.99, rating: 4.8, reviews: 1204, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80", badge: "Save $40" },
  { id: 3, name: "Cloud Linen Lounge Chair", category: "Home", price: 289.99, old: 349.99, rating: 4.7, reviews: 316, image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80", badge: "Online only" },
  { id: 4, name: "Barista Pro Coffee Maker", category: "Appliances", price: 149.99, old: 199.99, rating: 4.9, reviews: 679, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80", badge: "Hot buy" },
];

export default function Home() {
  const [cart, setCart] = useState<number[]>([]);
  const [liked, setLiked] = useState<number[]>([]);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const [toast, setToast] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const shown = useMemo(() => products.filter(p => (active === "All" || p.category === active) && p.name.toLowerCase().includes(query.toLowerCase())), [active, query]);
  const total = cart.reduce((sum, id) => sum + (products.find(p => p.id === id)?.price || 0), 0);
  const add = (id: number) => { setCart(v => [...v, id]); setToast("Added to your cart"); setTimeout(() => setToast(""), 1800); };

  return <main>
    <div className="promo">Free delivery on orders $75+ <span>Explore membership benefits →</span></div>
    <header>
      <a className="logo" href="#top" aria-label="Cartwell home"><b>CART</b><em>WELL</em><small>WHOLESALE CLUB</small></a>
      <div className="search"><span>⌕</span><input aria-label="Search products" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, brands and categories"/><button>Search</button></div>
      <nav><button>♙<span>Account</span></button><button>♡<span>Lists</span></button><button onClick={() => setCartOpen(true)}>▱<span>Cart</span>{cart.length > 0 && <i>{cart.length}</i>}</button></nav>
    </header>
    <div className="subnav"><button className="shop">☰ &nbsp; Shop</button><div><a href="#deals">Deals</a><a href="#categories">Grocery</a><a href="#categories">Same-day</a><a href="#products">New arrivals</a><a href="#membership">Membership</a></div><button className="location">⌖ Deliver to <b>10001</b></button></div>

    <section className="hero" id="top">
      <div className="hero-copy"><div className="eyebrow">MEMBER EXCLUSIVE · THIS WEEK</div><h1>More for your cart.<br/><span>Less from your wallet.</span></h1><p>Stock up on everyday favorites and surprising finds—all at member-only prices.</p><div className="hero-actions"><a href="#products">Shop this week’s deals</a><button>View all savings →</button></div><div className="trust"><span>✓ Satisfaction guaranteed</span><span>✓ Fast, flexible delivery</span></div></div>
      <div className="hero-art"><div className="saving"><small>SAVE UP TO</small><strong>$80</strong><span>on home & tech</span></div><img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=85" alt="Shopping bags and weekly essentials"/></div>
    </section>

    <section className="benefits"><div><b>♢</b><span><strong>Quality you can trust</strong><small>Carefully selected brands</small></span></div><div><b>↻</b><span><strong>Easy returns</strong><small>Hassle-free guarantee</small></span></div><div><b>⚡</b><span><strong>Same-day delivery</strong><small>In select areas</small></span></div><div><b>◎</b><span><strong>Member rewards</strong><small>Earn on every order</small></span></div></section>

    <section className="section" id="categories"><div className="section-head"><div><small>SHOP YOUR WAY</small><h2>Everything you need, all in one place</h2></div><a href="#products">Browse all categories →</a></div><div className="categories">{categories.map(c => <button key={c[0]} onClick={() => {setActive(c[0]); document.querySelector("#products")?.scrollIntoView({behavior:"smooth"})}}><i>{c[1]}</i><strong>{c[0]}</strong><span>{c[2]}</span><b>→</b></button>)}</div></section>

    <section className="dealband" id="deals"><div><span>48 HOURS ONLY</span><h2>Weekend stock-up</h2><p>Extra savings on pantry must-haves, fresh picks and home essentials.</p><button onClick={() => document.querySelector("#products")?.scrollIntoView({behavior:"smooth"})}>Shop the event</button></div><div className="deal-number"><small>UP TO</small><strong>30%</strong><em>OFF</em></div></section>

    <section className="section products" id="products"><div className="section-head"><div><small>POPULAR RIGHT NOW</small><h2>Member favorites</h2></div><div className="filters">{["All","Fresh food","Electronics","Home","Appliances"].map(x => <button className={active===x?"active":""} onClick={() => setActive(x)} key={x}>{x}</button>)}</div></div><div className="product-grid">{shown.map(p => <article key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/><span>{p.badge}</span><button aria-label="Add to favorites" onClick={() => setLiked(v => v.includes(p.id) ? v.filter(x=>x!==p.id) : [...v,p.id])}>{liked.includes(p.id) ? "♥" : "♡"}</button></div><small>{p.category}</small><h3>{p.name}</h3><div className="rating">★★★★★ <span>{p.rating} ({p.reviews})</span></div><div className="price"><strong>${p.price}</strong><del>${p.old}</del></div><button className="add" onClick={() => add(p.id)}>Add to cart <span>＋</span></button></article>)}</div>{shown.length===0 && <div className="empty">No products found. Try another search.</div>}</section>

    <section className="membership" id="membership"><div><small>CARTWELL MEMBERSHIP</small><h2>Good finds feel even better<br/>when they give back.</h2><p>Earn 2% rewards on qualifying purchases, access member-only pricing and unlock free delivery.</p><button>Join for $60/year</button></div><div className="card"><div className="card-logo">CART<b>WELL</b></div><span>EXECUTIVE MEMBER</span><strong>•••• &nbsp; 4278</strong><small>MEMBER SINCE 2024</small></div></section>

    <footer><div className="footer-logo"><div className="logo light"><b>CART</b><em>WELL</em><small>WHOLESALE CLUB</small></div><p>Better value. Better living.<br/>Built around our members.</p></div><div><strong>Shop</strong><a>Grocery</a><a>Electronics</a><a>Home & kitchen</a></div><div><strong>Help</strong><a>Customer service</a><a>Orders & returns</a><a>Shipping</a></div><div><strong>Membership</strong><a>Join Cartwell</a><a>Member benefits</a><a>Rewards</a></div><div className="newsletter"><strong>Get the good stuff</strong><p>Weekly finds and member-only savings.</p><label><input placeholder="Email address"/><button>→</button></label></div></footer>
    <div className="copyright">© 2026 Cartwell Wholesale Club. Concept marketplace experience.</div>
    {toast && <div className="toast">✓ {toast}</div>}
    {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setCartOpen(false)}>×</button><h2>Your cart <span>{cart.length}</span></h2>{cart.length===0?<div className="cart-empty">Your cart is ready for something good.<button onClick={()=>setCartOpen(false)}>Start shopping</button></div>:<>{cart.map((id,idx)=>{const p=products.find(x=>x.id===id)!;return <div className="cart-item" key={`${id}-${idx}`}><img src={p.image} alt=""/><div><b>{p.name}</b><span>${p.price}</span></div><button onClick={()=>setCart(v=>v.filter((_,i)=>i!==idx))}>×</button></div>})}<div className="cart-total"><span>Estimated total</span><strong>${total.toFixed(2)}</strong></div><button className="checkout">Checkout securely →</button></>}</aside></div>}
  </main>
}
