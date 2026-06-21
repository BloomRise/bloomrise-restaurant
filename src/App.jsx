import { useState, useEffect } from "react";
import {
  Menu as MenuIcon,
  X,
  Leaf,
  Phone,
  MapPin,
  Clock,
  Mail,
  Star,
  ChevronRight,
  Instagram,
  Facebook,
  Twitter,
  MessageCircle,
} from "lucide-react";

// ---- Config -------------------------------------------------
const WHATSAPP_NUMBER = "919876543210"; // <-- replace with your number
const waLink = (msg) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const NAV = ["Menu", "Gallery", "Reservations", "Contact"];

const MENU = {
  "Morning Blooms": [
    ["Garden Avocado Toast", "Sourdough, poached egg, microgreens, chili oil", "₹320"],
    ["Honeycomb Pancakes", "Buttermilk stack, whipped honey, seasonal berries", "₹290"],
    ["Sunrise Bowl", "Coconut yogurt, granola, mango, passionfruit", "₹260"],
  ],
  "Petals & Plates": [
    ["Roasted Beet Carpaccio", "Whipped feta, candied walnuts, citrus", "₹340"],
    ["Wild Mushroom Risotto", "Truffle cream, parmesan crisp, thyme", "₹460"],
    ["Charred Corn Ribs", "Smoked paprika, lime aioli, cotija", "₹280"],
  ],
  "Sweet Endings": [
    ["Rose Pistachio Cake", "Cardamom cream, dried petals, gold leaf", "₹240"],
    ["Burnt Basque Cheesecake", "Caramelised top, berry compote", "₹260"],
    ["Affogato Bloom", "Espresso, vanilla bean gelato, biscotti", "₹220"],
  ],
};

const GALLERY = [
  "photo-1414235077428-338989a2e8c0",
  "photo-1517248135467-4c7edcad34c4",
  "photo-1555396273-367ea4eb4db5",
  "photo-1559339352-11d035aa65de",
  "photo-1551782450-a2132b4ba21d",
  "photo-1565958011703-44f9829ba187",
  "photo-1481931098730-318b6f776db0",
  "photo-1467003909585-2f8a72700288",
];

// ---- Small UI helpers --------------------------------------
function Fallback({ className }) {
  return (
    <div
      className={`bg-gradient-to-br from-rose-200 via-orange-100 to-emerald-100 ${className}`}
    />
  );
}

function SafeImg({ id, w, alt, className }) {
  const [err, setErr] = useState(false);
  if (err) return <Fallback className={className} />;
  return (
    <img
      src={img(id, w)}
      alt={alt}
      loading="lazy"
      onError={() => setErr(true)}
      className={className}
    />
  );
}

// ---- Sections ----------------------------------------------
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-stone-50 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-emerald-600 text-white">
            <Leaf size={18} />
          </span>
          <span className="text-xl font-bold tracking-tight text-stone-800">
            Bloom<span className="text-rose-500">rise</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n}
              href={`#${n.toLowerCase()}`}
              className="text-sm font-medium text-stone-600 hover:text-rose-500 transition-colors"
            >
              {n}
            </a>
          ))}
          <a
            href={waLink("Hi Bloomrise! I'd like to make a reservation.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 transition-colors"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
        </nav>

        <button
          className="md:hidden text-stone-700"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-stone-50 border-t border-stone-200 mt-3">
          <div className="px-5 py-4 flex flex-col gap-4">
            {NAV.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-stone-700 font-medium"
              >
                {n}
              </a>
            ))}
            <a
              href={waLink("Hi Bloomrise! I'd like to make a reservation.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 text-white font-semibold px-4 py-2"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* soft decorative blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rose-200 blur-3xl" />
      <div className="absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-emerald-200 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 text-rose-600 text-xs font-semibold px-3 py-1 mb-6">
            <Star size={14} className="fill-rose-500 text-rose-500" /> Garden-to-table since 2021
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-stone-800">
            Where every
            <span className="block text-rose-500">plate blooms.</span>
          </h1>
          <p className="mt-6 text-lg text-stone-600 max-w-md">
            A sunlit neighbourhood kitchen serving bright, seasonal food made
            from things grown close to home. Brunch, plates & sweet things.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#reservations"
              className="inline-flex items-center gap-2 rounded-full bg-stone-800 hover:bg-stone-900 text-white font-semibold px-6 py-3 transition-colors"
            >
              Reserve a table <ChevronRight size={18} />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border-2 border-stone-300 hover:border-rose-400 text-stone-700 font-semibold px-6 py-3 transition-colors"
            >
              View menu
            </a>
          </div>
          <div className="mt-10 flex items-center gap-8">
            <div>
              <p className="text-2xl font-bold text-stone-800">4.9★</p>
              <p className="text-xs text-stone-500">2,400+ reviews</p>
            </div>
            <div className="h-10 w-px bg-stone-200" />
            <div>
              <p className="text-2xl font-bold text-stone-800">40+</p>
              <p className="text-xs text-stone-500">seasonal dishes</p>
            </div>
            <div className="h-10 w-px bg-stone-200" />
            <div>
              <p className="text-2xl font-bold text-stone-800">100%</p>
              <p className="text-xs text-stone-500">locally sourced</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
            <SafeImg
              id="photo-1504674900247-0877df9cc836"
              w={900}
              alt="Signature dish at Bloomrise"
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 w-56 -rotate-3">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-emerald-100 text-emerald-600">
              <Leaf size={20} />
            </span>
            <div>
              <p className="text-sm font-bold text-stone-800">Fresh today</p>
              <p className="text-xs text-stone-500">Picked this morning</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const cats = Object.keys(MENU);
  const [active, setActive] = useState(cats[0]);
  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-rose-500 font-semibold tracking-wide uppercase text-sm">
            Our Kitchen
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-stone-800 mt-2">
            The seasonal menu
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                active === c
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 max-w-4xl mx-auto">
          {MENU[active].map(([name, desc, price]) => (
            <div
              key={name}
              className="group flex items-start justify-between gap-4 border-b border-dashed border-stone-200 pb-5"
            >
              <div>
                <h3 className="text-lg font-bold text-stone-800 group-hover:text-rose-500 transition-colors">
                  {name}
                </h3>
                <p className="text-sm text-stone-500 mt-1">{desc}</p>
              </div>
              <span className="shrink-0 font-bold text-emerald-600">{price}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={waLink("Hi Bloomrise! Can you share the full menu?")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-rose-500 font-semibold hover:gap-3 transition-all"
          >
            Ask for today's specials <ChevronRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-rose-500 font-semibold tracking-wide uppercase text-sm">
            A peek inside
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-stone-800 mt-2">
            The Bloomrise gallery
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY.map((id, i) => (
            <div
              key={id}
              className="relative overflow-hidden rounded-2xl group h-44 sm:h-56"
            >
              <SafeImg
                id={id}
                w={600}
                alt={`Bloomrise gallery ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-stone-900 opacity-0 group-hover:opacity-20 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reservations() {
  const [form, setForm] = useState({
    name: "",
    guests: "2",
    date: "",
    time: "19:00",
    notes: "",
  });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const msg = `Hi Bloomrise! I'd like to book a table.%0A• Name: ${form.name}%0A• Guests: ${form.guests}%0A• Date: ${form.date}%0A• Time: ${form.time}%0A• Notes: ${form.notes}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,
      "_blank",
      "noopener"
    );
  };

  const field =
    "w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-stone-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition";

  return (
    <section id="reservations" className="py-24 bg-emerald-700 relative overflow-hidden">
      <div className="absolute -top-20 -left-16 w-80 h-80 rounded-full bg-emerald-600 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 w-80 h-80 rounded-full bg-rose-400 blur-3xl" />
      <div className="relative max-w-5xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
        <div className="text-emerald-50">
          <p className="font-semibold tracking-wide uppercase text-sm text-rose-200">
            Reservations
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-2 text-white">
            Save your seat at the table
          </h2>
          <p className="mt-4 text-emerald-100 max-w-sm">
            Pick a time and we'll confirm instantly over WhatsApp. Walk-ins
            welcome too — but weekends fill up fast.
          </p>
          <div className="mt-8 space-y-3 text-emerald-100">
            <p className="flex items-center gap-3">
              <Clock size={18} className="text-rose-200" /> Mon–Sun · 8:00 AM – 11:00 PM
            </p>
            <p className="flex items-center gap-3">
              <MapPin size={18} className="text-rose-200" /> 12 Garden Lane, Indiranagar
            </p>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-4"
        >
          <input
            required
            placeholder="Your name"
            value={form.name}
            onChange={update("name")}
            className={field}
          />
          <div className="grid grid-cols-2 gap-4">
            <select value={form.guests} onChange={update("guests")} className={field}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
            <input
              type="time"
              value={form.time}
              onChange={update("time")}
              className={field}
            />
          </div>
          <input
            required
            type="date"
            value={form.date}
            onChange={update("date")}
            className={field}
          />
          <textarea
            placeholder="Any notes? (allergies, occasion...)"
            value={form.notes}
            onChange={update("notes")}
            rows={2}
            className={field}
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 transition-colors"
          >
            <MessageCircle size={18} /> Confirm on WhatsApp
          </button>
          <p className="text-center text-xs text-stone-400">
            No account needed · Instant confirmation
          </p>
        </form>
      </div>
    </section>
  );
}

function Contact() {
  const items = [
    { icon: Phone, label: "Call us", value: "+91 98765 43210" },
    { icon: Mail, label: "Email", value: "hello@bloomrise.cafe" },
    { icon: MapPin, label: "Visit", value: "12 Garden Lane, Indiranagar, Bengaluru" },
    { icon: Clock, label: "Hours", value: "Mon–Sun · 8 AM – 11 PM" },
  ];
  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-rose-500 font-semibold tracking-wide uppercase text-sm">
            Say hello
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-stone-800 mt-2">
            Find us & reach out
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="grid sm:grid-cols-2 gap-4">
            {items.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-md transition"
              >
                <span className="grid place-items-center w-11 h-11 rounded-full bg-rose-100 text-rose-500 mb-4">
                  <Icon size={20} />
                </span>
                <p className="text-xs uppercase tracking-wide text-stone-400 font-semibold">
                  {label}
                </p>
                <p className="text-stone-800 font-medium mt-1">{value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm border border-stone-100 h-80 md:h-full">
            <iframe
              title="Bloomrise location"
              className="w-full h-full"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.62%2C12.96%2C77.65%2C12.98&layer=mapnik"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-14">
      <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-emerald-600 text-white">
              <Leaf size={18} />
            </span>
            <span className="text-xl font-bold text-white">
              Bloom<span className="text-rose-400">rise</span>
            </span>
          </div>
          <p className="text-sm text-stone-400 max-w-xs">
            A sunlit, garden-to-table kitchen. Made fresh, served warm, every
            single day.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white mb-4">Explore</p>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n}>
                <a href={`#${n.toLowerCase()}`} className="hover:text-rose-400 transition-colors">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white mb-4">Follow along</p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid place-items-center w-10 h-10 rounded-full bg-stone-800 hover:bg-rose-500 text-white transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
          <a
            href={waLink("Hi Bloomrise!")}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 transition-colors"
          >
            <MessageCircle size={16} /> Chat with us
          </a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 mt-10 pt-6 border-t border-stone-800 text-xs text-stone-500 flex flex-col sm:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} Bloomrise. All rights reserved.</p>
        <p>Designed with care · A Bloomrise portfolio project</p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi Bloomrise! I have a question.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid place-items-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg transition-transform hover:scale-110"
    >
      <MessageCircle size={26} />
      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
    </a>
  );
}

export default function App() {
  return (
    <div className="font-sans bg-white text-stone-800 selection:bg-rose-200 selection:text-stone-900">
      <Nav />
      <Hero />
      <Menu />
      <Gallery />
      <Reservations />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
