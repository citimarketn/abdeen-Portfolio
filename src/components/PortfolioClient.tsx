"use client";
import { useEffect, useRef, useState } from "react";
import {
  MapPin, Mail, Phone, Send, MessageCircle,
  Code2, TrendingUp, Target, Megaphone, ShoppingBag, Calculator,
  Share2, Star, Sparkles, ArrowUp, Menu, X, Moon, Sun, ExternalLink, Globe,
  Briefcase, Award, Users, CheckCircle2, LayoutDashboard
} from "lucide-react";
import { GithubIcon as Github, FacebookIcon as Facebook, InstagramIcon as Instagram, YoutubeIcon as Youtube, XIcon as Twitter, WhatsappIcon, TelegramIcon, TiktokIcon } from "./icons";

const iconMap: Record<string, any> = {
  megaphone: Megaphone, trending: TrendingUp, code: Code2, target: Target,
  shopping: ShoppingBag, calculator: Calculator, share: Share2, star: Star,
  sparkles: Sparkles, briefcase: Briefcase, award: Award, users: Users,
};

function socialIcon(platform: string) {
  const p = platform.toLowerCase();
  if (p.includes("face")) return Facebook;
  if (p.includes("insta")) return Instagram;
  if (p.includes("whats")) return WhatsappIcon;
  if (p.includes("tele")) return TelegramIcon;
  if (p.includes("tik")) return TiktokIcon;
  if (p.includes("you")) return Youtube;
  if (p.includes("git")) return Github;
  if (p === "x" || p.includes("twitter")) return Twitter;
  return Globe;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) (e.target as HTMLElement).style.opacity = "1", (e.target as HTMLElement).style.transform = "translateY(0)"; });
    }, { threshold: 0.12 });
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function PortfolioClient({ data, isOwner }: { data: any; isOwner: boolean }) {
  const s = data.settings;
  const sections = [...data.sections].sort((a: any, b: any) => a.order - b.order).filter((x: any) => x.visible);
  const [dark, setDark] = useState(s.theme_dark === "true");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("الكل");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const wrapRef = useReveal();

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", s.theme_primary || "#0f2a5c");
    document.documentElement.style.setProperty("--accent", s.theme_accent || "#d4a017");
    document.documentElement.style.setProperty("--teal", s.theme_teal || "#0ea5a4");
    document.body.classList.toggle("dark", dark);
  }, [dark, s.theme_primary, s.theme_accent, s.theme_teal]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categories: string[] = ["الكل", ...Array.from(new Set<string>(data.gallery.map((g: any) => String(g.category || "أعمال"))))];
  const filteredGallery = galleryFilter === "الكل" ? data.gallery : data.gallery.filter((g: any) => g.category === galleryFilter);

  const submit = async (e: any) => {
    e.preventDefault(); setSending(true);
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSending(false);
    if (r.ok) { setSent(true); setForm({ name: "", email: "", subject: "", message: "" }); setTimeout(() => setSent(false), 4000); }
  };

  const navSections = sections.filter((x: any) => x.id !== "custom");
  const renderSection = (sec: any) => {
    if (sec.id === "about") return (
      <section key="about" id="about" className="py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 text-center">
            <span className="inline-flex items-center gap-2 text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--teal) 14%, transparent)", color: "var(--teal)" }}>{s.about_subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4">{s.about_title}</h2>
            <div className="w-24 h-1.5 rounded-full mx-auto mt-5" style={{ background: "linear-gradient(90deg, var(--accent), var(--teal))" }} />
          </div>
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 mt-10 grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3 text-lg leading-[2.1] opacity-90 text-justify">{s.profile_about}</div>
            <div className="md:col-span-2 grid grid-cols-2 gap-4">
              {[
                { n: s.profile_experience, l: "سنوات خبرة" },
                { n: s.profile_projects, l: "مشروع منجز" },
                { n: s.profile_clients, l: "عميل سعيد" },
                { n: s.profile_satisfaction, l: "نسبة الرضا" },
              ].map((x: any, i: number) => (
                <div key={i} className="glass rounded-3xl p-6 text-center card-hover">
                  <div className="text-3xl font-black text-gradient">{x.n}</div>
                  <div className="text-sm mt-1 opacity-70 font-semibold">{x.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
    if (sec.id === "skills") return (
      <section key="skills" id="skills" className="py-24 px-5" style={{ background: dark ? "rgba(255,255,255,.03)" : "rgba(15,42,92,.04)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 text-center">
            <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent)" }}>{s.skills_subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4">{s.skills_title}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {data.skills.map((sk: any, i: number) => {
              const Icon = iconMap[sk.icon] || Star;
              return (
                <div key={sk.id || i} className="reveal opacity-0 translate-y-8 transition-all duration-700 glass rounded-[28px] p-7 card-hover">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg, var(--primary), var(--teal))" }}><Icon size={26} /></div>
                    <span className="text-2xl font-black text-gradient">{sk.level}%</span>
                  </div>
                  <h3 className="font-extrabold text-xl mt-5">{sk.name}</h3>
                  <p className="opacity-70 mt-2 leading-relaxed text-sm">{sk.description}</p>
                  <div className="h-2.5 rounded-full mt-5 overflow-hidden" style={{ background: dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.08)" }}>
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${sk.level}%`, background: "linear-gradient(90deg, var(--accent), var(--teal))" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
    if (sec.id === "services") return (
      <section key="services" id="services" className="py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 text-center">
            <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--teal) 14%, transparent)", color: "var(--teal)" }}>{s.services_subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4">{s.services_title}</h2>
            <p className="opacity-70 mt-4 max-w-2xl mx-auto">حلول رقمية متكاملة مصممة لتنمية أعمالك وزيادة حضورك الرقمي</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-12">
            {data.services.map((sv: any, i: number) => (
              <article key={sv.id || i} className="reveal opacity-0 translate-y-8 transition-all duration-700 rounded-[30px] overflow-hidden card-hover group" style={{ background: dark ? "#0f1e3d" : "#fff", border: dark ? "1px solid rgba(255,255,255,.08)" : "1px solid rgba(0,0,0,.06)" }}>
                <div className="h-52 overflow-hidden relative">
                  <img src={sv.imageUrl} alt={sv.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(7,13,31,.55), transparent)" }} />
                  <span className="absolute bottom-4 right-4 text-white/90 text-xs font-bold bg-black/40 backdrop-blur px-3 py-1 rounded-full">0{i + 1}</span>
                </div>
                <div className="p-7">
                  <h3 className="font-black text-xl">{sv.title}</h3>
                  <p className="opacity-70 mt-3 leading-[1.9] text-sm">{sv.description}</p>
                  <a href="#contact" className="inline-flex items-center gap-2 mt-5 font-bold text-sm" style={{ color: "var(--teal)" }}>اطلب الخدمة <ExternalLink size={16} /></a>
                </div>
              </article>
            ))}
          </div>
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 mt-12 rounded-[32px] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white relative overflow-hidden" style={{ background: "linear-gradient(120deg, var(--primary), #0b1e42)" }}>
            <div className="absolute -left-20 -top-20 w-64 h-64 rounded-full opacity-20" style={{ background: "var(--accent)" }} />
            <div className="relative">
              <h3 className="text-2xl md:text-3xl font-black">{s.github_title}</h3>
              <p className="opacity-80 mt-2">{s.github_description}</p>
            </div>
            <a href={s.profile_github} target="_blank" rel="noreferrer" className="relative inline-flex items-center gap-2 bg-white text-slate-900 font-black px-7 py-3.5 rounded-2xl hover:scale-105 transition"><Github size={22} /> زيارة GitHub</a>
          </div>
        </div>
      </section>
    );
    if (sec.id === "gallery") return data.gallery?.length ? (
      <section key="gallery" id="gallery" className="py-24 px-5" style={{ background: dark ? "rgba(255,255,255,.03)" : "rgba(15,42,92,.04)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 text-center">
            <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent)" }}>{s.gallery_subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4">{s.gallery_title}</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {categories.map((c) => (
              <button key={c} onClick={() => setGalleryFilter(c)} className="px-5 py-2 rounded-full font-bold text-sm transition" style={galleryFilter === c ? { background: "var(--primary)", color: "#fff" } : { background: dark ? "rgba(255,255,255,.08)" : "#fff", border: "1px solid rgba(0,0,0,.08)" }}>{c}</button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {filteredGallery.map((g: any, i: number) => (
              <div key={g.id || i} className="reveal opacity-0 translate-y-8 transition-all duration-700 rounded-[28px] overflow-hidden card-hover group relative" style={{ background: dark ? "#0f1e3d" : "#fff" }}>
                {g.type === "video" ? (
                  <video src={g.url} controls className="w-full h-56 object-cover" />
                ) : (
                  <img src={g.url} alt={g.title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700" />
                )}
                <div className="p-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "color-mix(in srgb, var(--teal) 14%, transparent)", color: "var(--teal)" }}>{g.category}</span>
                  <h3 className="font-extrabold text-lg mt-3">{g.title}</h3>
                  <p className="opacity-70 text-sm mt-1">{g.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    ) : null;
    if (sec.id === "partners") return data.partners?.length ? (
      <section key="partners" id="partners" className="py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 text-center">
            <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--teal) 14%, transparent)", color: "var(--teal)" }}>{s.partners_subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4">{s.partners_title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7 mt-12">
            {data.partners.map((p: any, i: number) => (
              <article key={p.id || i} className="reveal opacity-0 translate-y-8 transition-all duration-700 glass rounded-[30px] p-8 card-hover flex flex-col">
                {p.logoUrl ? <img src={p.logoUrl} alt={p.name} className="w-20 h-20 object-contain rounded-2xl mb-5 bg-white p-2" /> : <div className="w-20 h-20 rounded-2xl mb-5 flex items-center justify-center text-white font-black text-2xl" style={{ background: "linear-gradient(135deg, var(--primary), var(--teal))" }}>{p.name?.[0]}</div>}
                <h3 className="font-black text-xl">{p.name}</h3>
                <p className="opacity-70 mt-3 leading-[1.9] text-sm flex-1">{p.description}</p>
                <div className="flex gap-3 mt-6">
                  {p.website && <a href={p.website} target="_blank" rel="noreferrer" className="flex-1 text-center py-2.5 rounded-xl font-bold text-sm border hover:opacity-80 transition"><Globe size={16} className="inline ml-1" /> الموقع</a>}
                  {p.facebook && <a href={p.facebook} target="_blank" rel="noreferrer" className="flex-1 text-center py-2.5 rounded-xl font-bold text-sm text-white" style={{ background: "#1877f2" }}><Facebook size={16} className="inline ml-1" /> فيسبوك</a>}
                  {p.instagram && <a href={p.instagram} target="_blank" rel="noreferrer" className="flex-1 text-center py-2.5 rounded-xl font-bold text-sm text-white" style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}><Instagram size={16} className="inline ml-1" /> إنستجرام</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    ) : null;
    if (sec.id === "custom") return data.customSections?.filter((c: any) => c.visible).map((c: any, idx: number) => (
      <section key={c.id || idx} id={`custom-${c.id || idx}`} className="py-24 px-5" style={{ background: idx % 2 ? (dark ? "rgba(255,255,255,.03)" : "rgba(15,42,92,.04)") : "transparent" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700">
            {c.subtitle && <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent)" }}>{c.subtitle}</span>}
            <h2 className="text-4xl font-black mt-4">{c.title}</h2>
            <p className="opacity-80 mt-5 leading-[2.1] text-lg whitespace-pre-line">{c.content}</p>
          </div>
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700">
            {c.imageUrl ? <img src={c.imageUrl} alt={c.title} className="rounded-[32px] w-full h-80 object-cover shadow-2xl" /> : (
              <div className="rounded-[32px] h-80 flex items-center justify-center text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--primary), var(--teal))" }}>
                <Sparkles size={90} className="opacity-30" />
                <span className="absolute font-black text-2xl px-8 text-center">{c.title}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    ));
    if (sec.id === "contact") return (
      <section key="contact" id="contact" className="py-24 px-5" style={{ background: dark ? "rgba(255,255,255,.03)" : "rgba(15,42,92,.04)" }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700">
            <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: "color-mix(in srgb, var(--teal) 14%, transparent)", color: "var(--teal)" }}>{s.contact_subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4">{s.contact_title}</h2>
            <p className="opacity-75 mt-5 leading-[2] text-lg">{s.contact_description}</p>
            <div className="space-y-4 mt-8">
              {s.profile_email1 && <a href={`mailto:${s.profile_email1}`} className="flex items-center gap-3 font-bold" style={{ color: "var(--teal)" }}><Mail /> <span dir="ltr">{s.profile_email1}</span></a>}
              {s.profile_email2 && <a href={`mailto:${s.profile_email2}`} className="flex items-center gap-3 font-bold" style={{ color: "var(--teal)" }}><Mail /> <span dir="ltr">{s.profile_email2}</span></a>}
              {s.profile_phone && <a href={`tel:${s.profile_phone}`} className="flex items-center gap-3 font-bold"><Phone /> <span dir="ltr">{s.profile_phone}</span></a>}
              <div className="flex items-center gap-3 opacity-80"><MapPin /> {s.profile_address}</div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-10">
              {data.socials.map((so: any, i: number) => {
                const Icon = socialIcon(so.platform);
                return (
                  <a key={so.id || i} href={so.url} target="_blank" rel="noreferrer" className="glass rounded-2xl p-4 text-center card-hover">
                    <Icon size={26} className="mx-auto" style={{ color: "var(--teal)" }} />
                    <div className="text-sm font-bold mt-2">{so.label}</div>
                  </a>
                );
              })}
            </div>
          </div>
          <form onSubmit={submit} className="reveal opacity-0 translate-y-8 transition-all duration-700 glass rounded-[32px] p-8 space-y-4 h-fit">
            <h3 className="font-black text-2xl">أرسل رسالة</h3>
            {sent && <div className="flex items-center gap-2 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-4 py-3 rounded-2xl"><CheckCircle2 /> تم إرسال رسالتك بنجاح، سأتواصل معك قريباً.</div>}
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="الاسم الكامل" className="w-full px-5 py-3.5 rounded-2xl border bg-transparent" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="البريد الإلكتروني" className="w-full px-5 py-3.5 rounded-2xl border bg-transparent" />
            <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="الموضوع" className="w-full px-5 py-3.5 rounded-2xl border bg-transparent" />
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="اكتب رسالتك هنا..." className="w-full px-5 py-3.5 rounded-2xl border bg-transparent resize-none" />
            <button disabled={sending} className="w-full py-4 rounded-2xl text-white font-black text-lg hover:opacity-90 transition disabled:opacity-50" style={{ background: "linear-gradient(120deg, var(--primary), var(--teal))" }}>{sending ? "جارٍ الإرسال..." : "إرسال الرسالة"}</button>
          </form>
        </div>
      </section>
    );
    return null;
  };

  return (
    <div ref={wrapRef} className="min-h-screen">
      {/* NAV */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "glass shadow-lg" : ""}`}>
        <div className="max-w-7xl mx-auto px-5 h-[76px] flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            {s.profile_logo_url ? <img src={s.profile_logo_url} alt="logo" className="w-11 h-11 rounded-2xl object-cover" /> : <span className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-black text-xl" style={{ background: "linear-gradient(135deg, var(--primary), var(--teal))" }}>{s.profile_name?.[0]}</span>}
            <span className="font-black text-lg leading-tight">{s.profile_name}<span className="block text-[11px] font-bold opacity-60" dir="ltr">{s.profile_name_en}</span></span>
          </a>
          <nav className="hidden lg:flex items-center gap-7 font-bold text-[15px]">
            {navSections.map((x: any) => <a key={x.id} href={`#${x.id}`} className="hover:opacity-70 transition">{x.title}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)} className="w-11 h-11 rounded-full glass flex items-center justify-center hover:scale-105 transition">{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
            {isOwner && (
              <a href="/admin" className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-bold text-sm hover:opacity-90 transition" style={{ background: "var(--primary)" }}><LayoutDashboard size={17} /> لوحة التحكم</a>
            )}
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden w-11 h-11 rounded-full glass flex items-center justify-center">{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="lg:hidden glass px-5 py-4 flex flex-col gap-3 font-bold border-t">
            {navSections.map((x: any) => <a key={x.id} href={`#${x.id}`} onClick={() => setMenuOpen(false)}>{x.title}</a>)}
            {isOwner && (
              <a href="/admin" className="text-white text-center py-2.5 rounded-xl" style={{ background: "var(--primary)" }}>لوحة التحكم</a>
            )}
          </nav>
        )}
        <div className="h-[3px]" style={{ background: "linear-gradient(90deg, #ce1126, #fff, #000)", opacity: .9 }} />
      </header>

      {/* HERO */}
      <section id="home" className="relative pt-[110px] pb-20 px-5 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={s.profile_hero_bg} alt="" className="w-full h-full object-cover opacity-[0.14]" />
          <div className="absolute inset-0" style={{ background: dark ? "linear-gradient(to bottom, rgba(7,13,31,.4), #070d1f)" : "linear-gradient(to bottom, rgba(246,244,239,.5), #f6f4ef)" }} />
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-25" style={{ background: "var(--teal)" }} />
          <div className="absolute top-40 -right-32 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: "var(--accent)" }} />
        </div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div className="animate-fadeUp">
            <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-bold"><MapPin size={16} style={{ color: "var(--teal)" }} /> {s.profile_locations}</span>
            <h1 className="text-5xl md:text-7xl font-black mt-6 leading-[1.15]">{s.profile_name}</h1>
            <p className="text-xl md:text-2xl font-bold mt-4 leading-relaxed opacity-90">{s.profile_role}</p>
            <p className="text-3xl md:text-4xl font-black mt-5 text-gradient">{s.profile_tagline}</p>
            <div className="flex flex-wrap gap-4 mt-9">
              <a href="#contact" className="px-8 py-4 rounded-2xl text-white font-black text-lg hover:scale-105 transition shadow-xl" style={{ background: "linear-gradient(120deg, var(--primary), var(--teal))" }}>تواصل معي</a>
              <a href="#services" className="px-8 py-4 rounded-2xl font-black text-lg glass hover:scale-105 transition">استكشف خدماتي</a>
            </div>
            <p className="mt-8 font-bold opacity-70 text-lg">ﷺ {s.profile_quote}</p>
          </div>
          <div className="relative animate-fadeUp">
            <div className="absolute inset-0 rounded-[40px] rotate-3 opacity-30" style={{ background: "linear-gradient(135deg, var(--teal), var(--accent))" }} />
            <img src={s.profile_avatar} alt={s.profile_name} className="relative rounded-[40px] w-full h-[520px] object-cover shadow-2xl" />
            <div className="absolute -bottom-6 right-6 glass rounded-3xl px-6 py-4 flex items-center gap-3 shadow-xl animate-floaty">
              <span className="w-3 h-3 rounded-full bg-emerald-500 pulse-ring" />
              <div><div className="font-black">{s.profile_badge}</div><div className="text-xs opacity-60 font-bold">متاح للعمل الآن</div></div>
            </div>
            <div className="absolute -top-5 left-5 glass rounded-3xl px-5 py-3 shadow-xl animate-floaty" style={{ animationDelay: "1s" }}>
              <div className="font-black text-gradient text-xl">{s.profile_projects}</div><div className="text-xs font-bold opacity-60">مشروع ناجح</div>
            </div>
          </div>
        </div>
        {/* marquee */}
        <div className="max-w-7xl mx-auto mt-20 overflow-hidden rounded-full glass py-3" dir="ltr">
          <div className="flex gap-10 whitespace-nowrap animate-marquee font-black text-sm">
            {[...data.skills, ...data.services].map((x: any, i: number) => <span key={i} className="flex items-center gap-2"><Sparkles size={15} style={{ color: "var(--accent)" }} /> {x.name || x.title}</span>)}
            {[...data.skills, ...data.services].map((x: any, i: number) => <span key={"b" + i} className="flex items-center gap-2"><Sparkles size={15} style={{ color: "var(--accent)" }} /> {x.name || x.title}</span>)}
          </div>
        </div>
      </section>

      {sections.map((sec: any) => renderSection(sec))}

      <footer className="py-10 px-5 text-center text-white" style={{ background: "var(--primary)" }}>
        <div className="font-black text-xl">{s.profile_name} <span className="opacity-60 text-sm" dir="ltr">| {s.profile_name_en}</span></div>
        <p className="opacity-70 mt-2 text-sm">{s.footer_text}</p>
      </footer>

      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full text-white shadow-xl flex items-center justify-center hover:scale-110 transition" style={{ background: "var(--primary)" }}><ArrowUp /></button>
      <a href="https://wa.me/" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25d366] text-white shadow-xl flex items-center justify-center hover:scale-110 transition pulse-ring"><MessageCircle size={26} /></a>
    </div>
  );
}
