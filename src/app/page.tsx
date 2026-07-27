"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, BarChart3, Box, Check, ChevronRight, CircleDollarSign, Cloud, CreditCard,
  Gauge, Gift, Globe2, Headphones, Layers3, Menu, PackageCheck, Rocket, ShieldCheck,
  ShoppingBag, Sparkles, Store, Tag, Truck, Users, X, Zap, Boxes, ClipboardList
} from "lucide-react";
import { Accordion, CountUp, Cursor, Loader, MagneticButton, MotionProvider, TiltCard } from "@/components/Motion";
import { Dashboard } from "@/components/Dashboard";

const features = [
  [Boxes, "Inventory", "Stock real-time di semua channel, tanpa spreadsheet.", "purple"],
  [ShoppingBag, "Product", "Produk, varian, gambar, harga dalam satu alur.", "cyan"],
  [Layers3, "Category", "Katalog rapi yang mudah ditemukan pelanggan.", "pink"],
  [ClipboardList, "Order", "Proses order dari masuk sampai selesai otomatis.", "orange"],
  [Users, "Customer", "Kenali dan bangun relasi dengan pelanggan terbaik.", "green"],
  [CreditCard, "Payment", "Pembayaran aman via gateway favorit Indonesia.", "blue"],
  [Truck, "Shipping", "Cek ongkir, resi, dan tracking tanpa pindah tab.", "yellow"],
  [Gift, "Voucher", "Campaign dan promo yang membuat pelanggan kembali.", "pink"],
  [BarChart3, "Analytics", "Keputusan lebih tajam dari data yang mudah dibaca.", "purple"],
  [Users, "Employee", "Role dan akses tim, aman sesuai tanggung jawab.", "cyan"],
  [Store, "Multi Store", "Kelola banyak brand dari satu pusat kendali.", "orange"],
  [Gauge, "Reports", "Laporan penjualan otomatis, siap kapan pun.", "green"],
] as const;

const previews = [
  { type: "FASHION", name: "Élan Atelier", line: "Quiet luxury, everyday.", color: "fashion", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1100&q=85" },
  { type: "ELECTRONICS", name: "Nōva Tech", line: "Designed around you.", color: "tech", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1100&q=85" },
  { type: "FOOD", name: "Krema", line: "Small bites. Big joy.", color: "food", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1100&q=85" },
  { type: "FURNITURE", name: "Ruang.", line: "Live beautifully.", color: "home", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1100&q=85" },
  { type: "BEAUTY", name: "LUMA", line: "Your skin, illuminated.", color: "beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1100&q=85" },
];

function Logo() { return <a href="#" className="logo"><span className="logo-mark">A</span><span>ALURELAB</span></a>; }

function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 24);
      setHidden(!open && current > 120 && current > previous + 4);
      if (current < previous - 4 || current < 120) setHidden(false);
      previous = current;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);
  return <nav className={`navbar ${hidden ? "nav-hidden" : ""} ${scrolled ? "nav-scrolled" : ""}`}><div className="nav-inner"><Logo/><div className="nav-links"><a href="#features">Fitur</a><a href="#showcase">Showcase</a><a href="#pricing">Harga</a><a href="#faq">FAQ</a></div><div className="nav-actions"><a href="#">Masuk</a><MagneticButton>Mulai Sekarang <ArrowRight size={15}/></MagneticButton></div><button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X/> : <Menu/>}</button></div><AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><a href="#features" onClick={() => setOpen(false)}>Fitur</a><a href="#showcase" onClick={() => setOpen(false)}>Showcase</a><a href="#pricing" onClick={() => setOpen(false)}>Harga</a><a href="#faq" onClick={() => setOpen(false)}>FAQ</a></motion.div>}</AnimatePresence></nav>;
}

function SectionHead({ eyebrow, title, body, center = true }: { eyebrow: string; title: React.ReactNode; body?: string; center?: boolean }) {
  return <div className={`section-head ${center ? "center" : ""}`} data-reveal><span className="eyebrow"><Sparkles size={13}/>{eyebrow}</span><h2>{title}</h2>{body && <p>{body}</p>}</div>;
}

function Hero() {
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!window.matchMedia("(pointer:fine)").matches) return;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const d = Number(el.dataset.parallax || 1); el.style.transform = `translate3d(${(e.clientX / innerWidth - .5) * d}px, ${(e.clientY / innerHeight - .5) * d}px, 0)`;
      });
    };
    window.addEventListener("mousemove", move); return () => window.removeEventListener("mousemove", move);
  }, []);
  return <section className="hero">
    <div className="aurora a1"/><div className="aurora a2"/><div className="hero-grid"/>
    <div className="hero-copy">
      <div className="launch-pill" data-reveal><span>New</span> Your business deserves better <ChevronRight size={14}/></div>
      <h1 data-reveal>Build Your Online Store.<br/><span>Run Everything.</span><br/>Grow Without Limits.</h1>
      <p data-reveal>Launch your ecommerce business in minutes. Manage products, orders, payments, shipping, inventory, reports, and customers from one beautiful dashboard.</p>
      <div className="hero-actions" data-reveal><MagneticButton>Start From Rp 199K / Month <ArrowRight size={17}/></MagneticButton><MagneticButton href="#dashboard" secondary><span className="play">▶</span> View Demo</MagneticButton></div>
      <div className="hero-proof" data-reveal><div className="avatar-stack"><span>NA</span><span>RA</span><span>MS</span><span>+2k</span></div><div><b>★★★★★</b><small>Loved by 2,000+ business owners</small></div></div>
    </div>
    <div className="hero-visual" data-parallax="13">
      <div className="hero-dashboard" data-float><Dashboard compact/></div>
      <div className="float-card float-order" data-float><div className="mini-icon purple"><ShoppingBag size={17}/></div><div><small>New order</small><strong>#AL-20242</strong></div><b>+ Rp 680K</b></div>
      <div className="float-card float-sales" data-float><div className="mini-icon green"><BarChart3 size={17}/></div><div><small>Today&apos;s sales</small><strong>Rp 12.8M</strong></div><em>+24.5%</em></div>
      <div className="float-card float-ship" data-float><div className="mini-icon orange"><Truck size={17}/></div><div><strong>Package shipped!</strong><small>Arriving tomorrow</small></div><Check size={16}/></div>
      <div className="float-card float-pay" data-float><CreditCard size={18}/><div><small>Payment success</small><strong>Rp 1.240.000</strong></div></div>
    </div>
    <div className="scroll-cue"><span>Scroll to explore</span><i/></div>
  </section>;
}

function Trust() {
  const logos = ["NŌRMA", "KREMA", "ADARA", "RUANG.", "MONO", "KINÉ", "SAVANA", "LŪMA"];
  return <section className="trust"><p>TRUSTED BY AMBITIOUS BUSINESSES</p><div className="marquee"><div>{[...logos,...logos].map((x,i) => <span key={i}>{x}</span>)}</div></div><div className="stats"><div><strong><CountUp end={2400} suffix="+"/></strong><span>Active Stores</span></div><div><strong><CountUp end={8} suffix="M+"/></strong><span>Orders Processed</span></div><div><strong><CountUp end={420} suffix="K+"/></strong><span>Products Managed</span></div><div><strong><CountUp end={99} suffix=".9%"/></strong><span>Platform Uptime</span></div></div></section>;
}

function Problem() {
  const old = ["Manual stock updates", "Too many disconnected apps", "Late order processing", "Reports that take hours", "Sales slipping through gaps"];
  const fresh = ["Stock syncs automatically", "Everything in one workspace", "Orders flow instantly", "Live reports, always ready", "Every opportunity captured"];
  return <section className="problem section-pad"><SectionHead eyebrow="A BETTER WAY" title={<>Your business shouldn&apos;t feel<br/>like <span className="scribble">busywork.</span></>} body="The old way steals your time. ALURELAB gives it back."/><div className="compare" data-reveal><div className="old-way"><div className="compare-title"><span className="old-icon">×</span><div><small>THE OLD WAY</small><h3>Scattered & stressful</h3></div></div>{old.map((x,i) => <div className="compare-row" key={x}><span>{i+1}</span><p>{x}</p><X size={15}/></div>)}</div><div className="new-way"><div className="new-glow"/><div className="compare-title"><span className="new-icon"><Sparkles size={18}/></span><div><small>WITH ALURELAB</small><h3>Simple & in control</h3></div></div>{fresh.map((x,i) => <div className="compare-row" key={x}><span>{i+1}</span><p>{x}</p><Check size={15}/></div>)}<div className="saved"><Zap size={17}/><span><b>10+ hours</b> saved every week</span></div></div></div></section>;
}

function Features() {
  return <section id="features" className="features section-pad"><SectionHead eyebrow="EVERYTHING YOU NEED" title={<>One platform.<br/><span className="gradient-text">Infinite possibility.</span></>} body="Less juggling. More growing. Every tool your ecommerce needs, beautifully connected."/><div className="bento">{features.map(([Icon,title,body,color],i) => <TiltCard className={`feature-card feature-${i} ${color}`} key={title}><div className="feature-icon"><Icon size={22}/></div><span className="feature-num">{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{body}</p><a href="#dashboard">Explore <ArrowRight size={14}/></a></TiltCard>)}</div></section>;
}

function DashboardSection() {
  return <section id="dashboard" className="dashboard-section section-pad"><div className="dash-aurora"/><SectionHead eyebrow="YOUR COMMAND CENTER" title={<>See everything.<br/><span>Control anything.</span></>} body="A dashboard designed to make complex business feel beautifully simple."/><div className="laptop-wrap"><div className="laptop-top"><div className="camera"/><Dashboard/></div><div className="laptop-base"/></div><div className="dash-floater df1" data-float><PackageCheck size={18}/><div><small>Low stock alert</small><b>Classic Linen Shirt · 4 left</b></div></div><div className="dash-floater df2" data-float><CircleDollarSign size={18}/><div><small>Payout received</small><b>Rp 8.420.000</b></div></div></section>;
}

function How() {
  const steps = [[CreditCard,"Subscribe","Choose a plan that fits where your business is today."],[Zap,"Receive access","Your admin account is ready instantly. No waiting."],[Sparkles,"Make it yours","Add products, colors, domain, and your unique brand."],[Rocket,"Start selling","Publish your store and turn every visitor into a customer."]];
  return <section className="how section-pad"><div className="how-title"><SectionHead center={false} eyebrow="FROM ZERO TO SELLING" title={<>Your store,<br/>live in <span>four steps.</span></>} body="No code. No installation. No weeks of setup."/></div><div className="steps">{steps.map(([Icon,title,body],i) => { const I = Icon as typeof CreditCard; return <div className="step" key={title as string}><div className="step-number">0{i+1}</div><div className="step-icon"><I size={24}/></div><h3>{title as string}</h3><p>{body as string}</p>{i<3 && <div className="connector"><ArrowRight/></div>}</div>})}</div></section>;
}

function Why() {
  const items = [[Zap,"Fast by default","Every click, page, and checkout engineered for speed."],[ShieldCheck,"Safe & sound","Enterprise-grade security watches your store 24/7."],[Cloud,"Always online","Your business never sleeps. Neither does our cloud."],[Sparkles,"Always improving","Fresh features arrive automatically. No update buttons."],[Globe2,"Scale freely","From first order to first million, we grow with you."],[Headphones,"Humans who care","Real experts. Real answers. Whenever you need us."]];
  return <section className="why section-pad"><SectionHead eyebrow="BUILT DIFFERENT" title={<>All the power.<br/><span className="gradient-text-warm">None of the headache.</span></>}/><div className="why-grid">{items.map(([Icon,title,body],i) => { const I=Icon as typeof Zap; return <div className={`why-card why-${i}`} data-reveal key={title as string}><div><I size={26}/></div><h3>{title as string}</h3><p>{body as string}</p></div>})}</div></section>;
}

function Showcase() {
  return <section id="showcase" className="showcase section-pad"><div className="showcase-head"><SectionHead center={false} eyebrow="MADE WITH ALURELAB" title={<>Beautiful stores.<br/><span>Built for real brands.</span></>} body="Your business is unique. Your storefront should be too."/><div className="drag-label">DRAG TO EXPLORE <ArrowRight size={16}/></div></div><div className="store-track">{previews.map((p,i) => <TiltCard className={`store-preview ${p.color}`} key={p.name}><div className="browser"><i/><i/><i/><span>{p.name.toLowerCase().replace(" ","")}.store</span></div><div className="store-image" style={{backgroundImage:`url(${p.image})`}}><div className="store-nav"><b>{p.name}</b><span>Shop &nbsp; Collections &nbsp; About</span><ShoppingBag size={16}/></div><div className="store-copy"><small>{p.type}</small><h3>{p.line}</h3><button>Shop collection</button></div><span className="slide-count">0{i+1}</span></div></TiltCard>)}</div></section>;
}

function Testimonials() {
  const quotes = [["ALURELAB made us feel like a big brand from day one. Orders that used to take hours now practically handle themselves.","Nadia Anwar","Founder, Élan Atelier","NA"],["Kami bisa melihat stok, order, dan performa tiga toko sekaligus. Tim jadi jauh lebih fokus untuk tumbuh.","Raka Mahendra","CEO, Nōva Retail","RM"],["Setup-nya surprisingly cepat. Sore daftar, malam itu juga toko kami sudah menerima order pertama.","Maya Santoso","Owner, Krema Bakehouse","MS"]];
  return <section className="testimonials section-pad"><SectionHead eyebrow="CUSTOMER STORIES" title={<>Don&apos;t take our word for it.<br/><span>Take theirs.</span></>}/><div className="quote-grid">{quotes.map((q,i)=><TiltCard className={`quote quote-${i}`} key={q[1]}><div className="stars">★★★★★</div><blockquote>“{q[0]}”</blockquote><div className="quote-person"><span>{q[3]}</span><div><b>{q[1]}</b><small>{q[2]}</small></div></div></TiltCard>)}</div></section>;
}

function Pricing() {
  const plans = [
    {name:"Starter",desc:"For new ideas ready to launch.",price:"199K",features:["1 online store","Up to 500 products","Unlimited orders","Payment & shipping","Essential analytics"],cta:"Start free",popular:false},
    {name:"Business",desc:"For brands ready to move faster.",price:"499K",features:["Everything in Starter","Up to 5,000 products","Advanced analytics","Employee accounts","Vouchers & automation","Priority support"],cta:"Start growing",popular:true},
    {name:"Scale",desc:"For ambitious, complex commerce.",price:"Custom",features:["Everything in Business","Unlimited products","Multiple stores","Custom integrations","Dedicated success manager"],cta:"Talk to us",popular:false},
  ];
  return <section id="pricing" className="pricing section-pad"><SectionHead eyebrow="SIMPLE PRICING" title={<>Invest in growth.<br/><span>Not complexity.</span></>} body="Start small. Upgrade whenever. No hidden fees, no long-term contracts."/><div className="price-toggle"><span>Monthly</span><b>Yearly <em>Save 20%</em></b></div><div className="plans">{plans.map((p)=><div className={`plan ${p.popular?"popular":""}`} data-reveal key={p.name}>{p.popular&&<div className="popular-label">MOST LOVED</div>}<h3>{p.name}</h3><p>{p.desc}</p><div className="price">{p.price!=="Custom"&&<small>Rp</small>}<strong>{p.price}</strong>{p.price!=="Custom"&&<span>/month</span>}</div><a href="#">{p.cta}<ArrowRight size={16}/></a><div className="plan-list">{p.features.map(f=><div key={f}><Check size={15}/>{f}</div>)}</div></div>)}</div><p className="pricing-note"><ShieldCheck size={16}/> 14-day money-back guarantee. Cancel anytime.</p></section>;
}

function FAQ() {
  const faqs = [["Do I need technical or coding skills?","Not at all. ALURELAB is designed for business owners, not developers. Everything works through an intuitive visual dashboard."],["How quickly can I launch my store?","Most stores launch the same day. After subscribing, your admin account is instantly ready. Add your products, customize your storefront, and publish."],["Can I use my own domain?","Yes. Connect an existing domain or register a new one. SSL security is included automatically."],["Which payment and shipping providers are supported?","We integrate with leading Indonesian payment gateways and shipping providers, including bank transfer, e-wallets, QRIS, and major couriers."],["Can ALURELAB handle a growing business?","Absolutely. Infrastructure scales automatically from your first order through high-volume campaigns without migration or downtime."],["What kind of support do I get?","Every plan includes friendly human support. Business and Scale plans receive priority support and onboarding assistance."]];
  return <section id="faq" className="faq section-pad"><div className="faq-layout"><SectionHead center={false} eyebrow="QUESTIONS, ANSWERED" title={<>Still curious?<br/><span>Let&apos;s clear things up.</span></>} body="Can't find what you need? Our team is one click away."/><div>{faqs.map(([q,a])=><Accordion question={q} key={q}>{a}</Accordion>)}</div></div></section>;
}

function FinalCTA() { return <section className="final-wrap section-pad"><div className="final-cta"><div className="final-orb fo1"/><div className="final-orb fo2"/><span className="eyebrow light"><Sparkles size={13}/> YOUR NEXT CHAPTER</span><h2>Ready to turn your<br/><em>idea into impact?</em></h2><p>Your online store is closer than you think. Start building today.</p><div><MagneticButton>Start From Rp 199K / Month <ArrowRight size={17}/></MagneticButton><a href="#">Talk to our team</a></div><small><Check size={14}/> No credit card &nbsp; <Check size={14}/> Ready in minutes &nbsp; <Check size={14}/> Cancel anytime</small></div></section> }

function Footer() { return <footer><div className="footer-main"><div className="footer-brand"><Logo/><p>Commerce made beautiful.<br/>Growth made simple.</p><div className="socials"><a href="#">ig</a><a href="#">in</a><a href="#">tk</a><a href="#">yt</a></div></div><div><b>Product</b><a href="#features">Features</a><a href="#dashboard">Dashboard</a><a href="#showcase">Storefront</a><a href="#pricing">Pricing</a></div><div><b>Company</b><a href="#">About</a><a href="#">Careers</a><a href="#">Partners</a><a href="#">Contact</a></div><div><b>Resources</b><a href="#">Help Center</a><a href="#">Guides</a><a href="#">Status</a><a href="#">API Docs</a></div><div><b>Stay inspired</b><p>Fresh ideas for modern commerce.</p><form><input type="email" aria-label="Email" placeholder="you@email.com"/><button aria-label="Subscribe"><ArrowRight size={16}/></button></form></div></div><div className="footer-bottom"><span>© 2026 ALURELAB. Made with care in Indonesia.</span><div><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div><b><i/> All systems operational</b></div><div className="footer-word">ALURELAB</div></footer> }

export default function Home() {
  return <MotionProvider><Loader/><Cursor/><div className="noise"/><Navbar/><main><Hero/><Trust/><Problem/><Features/><DashboardSection/><How/><Why/><Showcase/><Testimonials/><Pricing/><FAQ/><FinalCTA/></main><Footer/></MotionProvider>;
}
