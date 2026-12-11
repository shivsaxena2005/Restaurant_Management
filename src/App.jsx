import { useEffect, useMemo, useState } from "react";
import { restaurant as r } from "./config/restaurant.js";
import Chatbot from "./Chatbot.jsx";

const links = [["Home", "#home"], ["About Us", "#about"], ["Menu", "#menu"], ["Gallery", "#gallery"], ["Reservations", "#reserve"], ["Contact Us", "#contact"]];
const fallback = (e) => { e.currentTarget.style.visibility = "hidden"; };

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 60);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`nav ${scrolled || open ? "solid" : ""}`}>
      <a href="#home" className="logo">✦ {r.name}</a>
      <button className={`burger ${open ? "x" : ""}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      <nav className={open ? "open" : ""}>
        {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a href="#reserve" className="btn gold sm" onClick={() => setOpen(false)}>Book a Table</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `linear-gradient(rgba(20,20,18,.55),rgba(20,20,18,.7)),url(${r.hero})` }}>
      <div className="hero-in">
        <p className="eyebrow">Kota · Indian &amp; Chinese Fine Dining</p>
        <h1>{r.tagline.split(" ").map((w, i) => <span key={i} style={{ animationDelay: `${0.15 * i}s` }}>{w} </span>)}</h1>
        <p className="lead">Seasonal ingredients, slow-cooked flavours and a room made for long evenings.</p>
        <div className="row"><a className="btn gold" href="#menu">Explore Menu</a><a className="btn ghost" href="#reserve">Book a Table</a></div>
        <p className="meta">{r.hours[0].days}: {r.hours[0].time} · {r.address}</p>
      </div>
      <a href="#offers" className="scroll" aria-label="Scroll down">↓</a>
    </section>
  );
}

function Offers() {
  const chef = r.menu.filter((m) => m.cat === "Chef's Specials");
  return (
    <section id="offers" className="sec cream">
      <div className="wrap reveal">
        <p className="eyebrow dark">Chef recommends</p><h2>Signature dishes &amp; offers</h2>
        <div className="feat">
          {chef.map((m) => (
            <figure key={m.name}><img src={m.img} alt={m.name} loading="lazy" onError={fallback} /><figcaption><b>{m.name}</b><span>₹{m.price}</span></figcaption></figure>
          ))}
        </div>
        <ul className="offers">{r.offers.map((o) => <li key={o.title}><b>{o.title}</b><span>{o.text}</span></li>)}</ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="sec olive">
      <div className="wrap split reveal">
        <div><p className="eyebrow">Our story</p><h2>Patient food, honest ingredients</h2>
          {r.story.map((p, i) => <p key={i}>{p}</p>)}
          <p className="chef"><b>{r.chef.name}</b><br />{r.chef.bio}</p></div>
        <div className="collage"><img src={r.gallery[1].src} alt="Our dining room" loading="lazy" onError={fallback} /><img src={r.gallery[2].src} alt="Seasonal plate" loading="lazy" onError={fallback} /></div>
      </div>
    </section>
  );
}

function Menu() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [diet, setDiet] = useState("all");
  const items = useMemo(() => r.menu.filter((m) =>
    (cat === "All" || m.cat === cat) &&
    (diet === "all" || (diet === "veg") === m.veg) &&
    (m.name + m.desc).toLowerCase().includes(q.toLowerCase())), [cat, q, diet]);
  return (
    <section id="menu" className="sec cream">
      <div className="wrap">
        <p className="eyebrow dark">The menu</p><h2>Crafted to share</h2>
        <div className="tools">
          <input type="search" placeholder="Search dishes…" aria-label="Search dishes" value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label="Dietary filter" value={diet} onChange={(e) => setDiet(e.target.value)}>
            <option value="all">All</option><option value="veg">Vegetarian</option><option value="nonveg">Non-vegetarian</option>
          </select>
        </div>
        <div className="tabs" role="tablist">
          {["All", ...r.categories].map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="grid" key={cat + diet}>
          {items.map((m) => (
            <article key={m.name} className={`dish ${m.available ? "" : "off"}`}>
              <img src={m.img} alt={m.name} loading="lazy" onError={fallback} />
              <div className="dish-b">
                <div className="dish-t"><span className={`dot ${m.veg ? "v" : "n"}`} title={m.veg ? "Vegetarian" : "Non-vegetarian"} /><h3>{m.name}</h3><b>₹{m.price}</b></div>
                <p>{m.desc}</p>
                <small>{"🌶".repeat(m.spice) || "Mild"} · {m.available ? "Available" : "Currently unavailable"}</small>
              </div>
            </article>
          ))}
          {!items.length && <p className="empty">No dishes match your filters.</p>}
        </div>
        {r.orderLinks.length > 0 && <div className="row center">{r.orderLinks.map((l) => <a key={l.url} className="btn dark" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}</div>}
      </div>
    </section>
  );
}

function Gallery() {
  const cats = ["All", ...new Set(r.gallery.map((g) => g.cat))];
  const [c, setC] = useState("All");
  const [view, setView] = useState(null);
  useEffect(() => { const k = (e) => e.key === "Escape" && setView(null); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (
    <section id="gallery" className="sec dark">
      <div className="wrap">
        <p className="eyebrow">Gallery</p><h2>A taste of the atmosphere</h2>
        <div className="tabs">{cats.map((x) => <button key={x} className={c === x ? "on" : ""} onClick={() => setC(x)}>{x}</button>)}</div>
        <div className="gal">
          {r.gallery.filter((g) => c === "All" || g.cat === c).map((g) => (
            <button key={g.src + g.alt} onClick={() => setView(g)} aria-label={`Open ${g.alt}`}><img src={g.src} alt={g.alt} loading="lazy" onError={fallback} /></button>
          ))}
        </div>
      </div>
      {view && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setView(null)}><img src={view.src.replace("w=800", "w=1600")} alt={view.alt} /><button aria-label="Close">×</button></div>}
    </section>
  );
}

function Reserve() {
  const empty = { name: "", email: "", phone: "", date: "", time: "", guests: "2", occasion: "None", notes: "" };
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Enter a valid email";
    if (!/^[+\d\s-]{10,15}$/.test(f.phone)) x.phone = "Enter a valid phone number";
    if (!f.date || f.date < today) x.date = "Choose today or a future date";
    if (!f.time) x.time = "Choose a time";
    if (+f.guests < 1 || +f.guests > 30) x.guests = "1 to 30 guests";
    setErr(x);
    if (Object.keys(x).length) return;
    // No booking backend configured: send as a WhatsApp reservation REQUEST.
    const msg = `Reservation request\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nDate: ${f.date} at ${f.time}\nGuests: ${f.guests}\nOccasion: ${f.occasion}\nNotes: ${f.notes || "-"}`;
    window.open(`https://wa.me/${r.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true); setF(empty);
  };
  const field = (k, label, type = "text", extra = {}) => (
    <label>{label}<input type={type} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} {...extra} />{err[k] && <em>{err[k]}</em>}</label>
  );
  return (
    <section id="reserve" className="sec olive">
      <div className="wrap narrow reveal">
        <p className="eyebrow">Reservations</p><h2>Request a table</h2>
        <p>Send us your preferred slot. This is a <b>request</b>, not a confirmed booking; we confirm by call or WhatsApp.</p>
        {sent && <div className="ok" role="status">Your request is ready in WhatsApp. Please press send there. We will confirm your table shortly.</div>}
        <form onSubmit={submit} noValidate className="form">
          {field("name", "Full name")}{field("email", "Email", "email")}{field("phone", "Phone", "tel")}
          {field("date", "Date", "date", { min: today })}{field("time", "Preferred time", "time")}{field("guests", "Guests", "number", { min: 1, max: 30 })}
          <label>Occasion<select value={f.occasion} onChange={set("occasion")}>{["None", "Birthday", "Anniversary", "Business meeting", "Other"].map((o) => <option key={o}>{o}</option>)}</select></label>
          <label className="full">Special requests<textarea rows="3" value={f.notes} onChange={set("notes")} maxLength={300} /></label>
          <button className="btn gold full" type="submit">Send reservation request</button>
        </form>
      </div>
    </section>
  );
}

function Contact() {
  const [open, setOpen] = useState(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section id="contact" className="sec cream">
      <div className="wrap">
        <p className="eyebrow dark">Visit us</p><h2>Contact &amp; hours</h2>
        <div className="split">
          <div>
            <p>{r.address}</p>
            <p><a href={`tel:${r.phone.replace(/\s/g, "")}`}>📞 {r.phone}</a><br /><a href={`mailto:${r.email}`}>✉ {r.email}</a></p>
            {r.hours.map((h) => <p key={h.days}><b>{h.days}</b><br />{h.time}</p>)}
            <p>{r.facilities.join(" · ")}</p>
            <h3>FAQ</h3>
            {r.faqs.map((x, i) => (
              <div key={x.q} className="faq"><button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{x.q}<span>{open === i ? "−" : "+"}</span></button>{open === i && <p>{x.a}</p>}</div>
            ))}
          </div>
          <iframe title="Restaurant location" loading="lazy" className="map" src={`https://maps.google.com/maps?q=${encodeURIComponent(r.address)}&output=embed`} />
        </div>
        {r.reviews.length > 0 && <div className="grid">{r.reviews.map((v) => <blockquote key={v.name}>{v.text}<cite>— {v.name} {"★".repeat(v.rating)}</cite></blockquote>)}</div>}
      </div>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <footer className="foot">
      <div className="wrap row between">
        <div><b className="logo">✦ {r.name}</b><p>© {new Date().getFullYear()} {r.name}. Sample data for demo.</p>
          <p><a href={r.social.instagram} target="_blank" rel="noreferrer">Instagram</a> · <a href={r.social.facebook} target="_blank" rel="noreferrer">Facebook</a></p></div>
        <form onSubmit={(e) => { e.preventDefault(); if (/^\S+@\S+\.\S+$/.test(email)) { window.location.href = `mailto:${r.email}?subject=Newsletter%20signup&body=Please%20add%20${encodeURIComponent(email)}`; setDone(true); } }}>
          <label>Newsletter<input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <button className="btn gold sm">{done ? "Email opened ✓" : "Subscribe"}</button>
        </form>
      </div>
    </footer>
  );
}

function Floating() {
  const [top, setTop] = useState(false);
  useEffect(() => { const f = () => setTop(window.scrollY > 600); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <>
      <a className="fab wa" href={`https://wa.me/${r.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WA</a>
      <a className="fab call" href={`tel:${r.phone.replace(/\s/g, "")}`} aria-label="Call us">☎</a>
      {top && <button className="fab up" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}>↑</button>}
    </>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 500); return () => clearTimeout(t); }, []);
  useReveal();
  return (
    <>
      <div className={`loader ${loaded ? "gone" : ""}`} aria-hidden="true">✦</div>
      <Nav /><main><Hero /><Offers /><About /><Menu /><Gallery /><Reserve /><Contact /></main><Footer /><Floating /><Chatbot />
    </>
  );
}
