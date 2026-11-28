"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  User, FileText, Star, Briefcase, Image as ImageIcon, Handshake, Plus, LayoutDashboard,
  Link2, Palette, Eye, EyeOff, Settings, Save, LogOut, X, ArrowUp, ArrowDown, Trash2,
  Download, Copy, Check, Mail, Home, Sparkles, Layers, MessageSquare, Shield
} from "lucide-react";
import Link from "next/link";

const TABS = [
  { id: "overview", label: "نظرة عامة", icon: LayoutDashboard },
  { id: "profile", label: "الملف الشخصي", icon: User },
  { id: "about", label: "نبذة عني", icon: FileText },
  { id: "skills", label: "المهارات", icon: Star },
  { id: "services", label: "الخدمات", icon: Briefcase },
  { id: "gallery", label: "المعرض (صور وفيديو)", icon: ImageIcon },
  { id: "partners", label: "شركاؤنا", icon: Handshake },
  { id: "custom", label: "أقسام إضافية", icon: Plus },
  { id: "titles", label: "عناوين ونبذة الأقسام", icon: FileText },
  { id: "socials", label: "الروابط والتواصل", icon: Link2 },
  { id: "theme", label: "المظهر والألوان", icon: Palette },
  { id: "sections", label: "الأقسام", icon: Eye },
  { id: "seo", label: "الإعدادات و SEO", icon: Settings },
  { id: "messages", label: "الرسائل", icon: MessageSquare },
  { id: "backup", label: "نسخ احتياطي", icon: Save },
];

function Field({ label, value, onChange, type = "text", placeholder = "", rows }: any) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-600">{label}</span>
      {rows ? (
        <textarea rows={rows} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="mt-1.5 w-full px-4 py-3 rounded-2xl border-2 border-slate-200 bg-white text-slate-900 font-semibold resize-y" />
      ) : (
        <input type={type} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="mt-1.5 w-full px-4 py-3 rounded-2xl border-2 border-slate-200 bg-white text-slate-900 font-semibold" />
      )}
    </label>
  );
}

function MoveBtns({ onUp, onDown, onDel }: any) {
  return (
    <div className="flex gap-2">
      <button onClick={onUp} className="w-10 h-10 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50" title="لأعلى"><ArrowUp size={17} /></button>
      <button onClick={onDown} className="w-10 h-10 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50" title="لأسفل"><ArrowDown size={17} /></button>
      <button onClick={onDel} className="px-4 h-10 rounded-full bg-red-50 border-2 border-red-200 text-red-600 font-bold text-sm hover:bg-red-100">حذف</button>
    </div>
  );
}

export default function AdminPanel() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [tab, setTab] = useState("overview");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/admin/data").then(async (r) => {
      if (r.status === 401 || r.status === 403) { router.push("/admin/login"); return; }
      setData(await r.json());
    });
  }, [router]);

  if (!data) return <div className="min-h-screen flex items-center justify-center bg-[#f6f4ef]"><div className="text-center"><div className="w-14 h-14 border-4 border-[#0f2a5c] border-t-transparent rounded-full animate-spin mx-auto" /><p className="mt-4 font-bold text-slate-600">جارٍ تحميل لوحة التحكم...</p></div></div>;

  const s = data.settings;
  const setS = (k: string, v: any) => setData({ ...data, settings: { ...s, [k]: v } });
  const updateList = (key: string, idx: number, field: string, val: any) => {
    const arr = [...data[key]]; arr[idx] = { ...arr[idx], [field]: val }; setData({ ...data, [key]: arr });
  };
  const move = (key: string, idx: number, dir: number) => {
    const arr = [...data[key]]; const j = idx + dir; if (j < 0 || j >= arr.length) return;
    [arr[idx], arr[j]] = [arr[j], arr[idx]]; arr.forEach((x: any, i: number) => x.sortOrder = i + 1); setData({ ...data, [key]: arr });
  };
  const remove = (key: string, idx: number) => setData({ ...data, [key]: data[key].filter((_: any, i: number) => i !== idx) });
  const add = (key: string, obj: any) => setData({ ...data, [key]: [...data[key], { ...obj, sortOrder: data[key].length + 1 }] });

  const save = async () => {
    setSaving(true);
    const payload = { settings: { ...s, sections_config: JSON.stringify(data.sections) }, skills: data.skills, services: data.services, partners: data.partners, gallery: data.gallery, socials: data.socials, customSections: data.customSections };
    const r = await fetch("/api/admin/data", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload)
    });
    setSaving(false);
    if (r.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
    else {
      const err = await r.json().catch(() => ({ error: "فشل الحفظ" }));
      alert(err.error || "حدث خطأ أثناء الحفظ");
    }
  };

  const logout = async () => { await signOut({ callbackUrl: "/admin/login" }); };

  const backupJson = JSON.stringify({ settings: s, skills: data.skills, services: data.services, partners: data.partners, gallery: data.gallery, socials: data.socials, customSections: data.customSections }, null, 2);
  const downloadBackup = () => {
    const blob = new Blob([backupJson], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url);
  };

  const msgAction = async (id: number, body: any) => {
    await fetch("/api/admin/messages", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...body }) });
    setData({ ...data, messages: data.messages.filter((m: any) => m.id !== id || !body.del).map((m: any) => m.id === id ? { ...m, read: body.read } : m) });
  };

  const unread = data.messages?.filter((m: any) => !m.read).length || 0;

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-slate-900" dir="rtl">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b-2 border-slate-100 px-4 md:px-8 h-[68px] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg,#0f2a5c,#0ea5a4)" }}><Shield size={20} /></span>
          <div><h1 className="font-black text-lg leading-none">لوحة التحكم</h1><p className="text-xs text-slate-400 font-bold mt-1">{s.profile_name} — إدارة البورتفوليو</p></div>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/" className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border-2 border-slate-200 font-bold text-sm hover:bg-slate-50"><Home size={16} /> معاينة الموقع</Link>
          <button onClick={logout} className="px-4 py-2.5 rounded-full border-2 border-slate-200 font-bold text-sm hover:bg-slate-50 inline-flex items-center gap-2"><LogOut size={16} /> خروج</button>
          <button onClick={save} disabled={saving} className="px-5 py-2.5 rounded-full text-white font-black text-sm inline-flex items-center gap-2 disabled:opacity-50" style={{ background: "linear-gradient(120deg,#0f2a5c,#0ea5a4)" }}><Save size={17} /> {saving ? "جارٍ الحفظ..." : saved ? "تم الحفظ ✓" : "حفظ ونشر"}</button>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="lg:w-72 shrink-0 bg-white lg:min-h-[calc(100vh-68px)] border-l-2 border-slate-100 p-4">
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition ${tab === t.id ? "text-white" : "hover:bg-slate-50 text-slate-700"}`} style={tab === t.id ? { background: "linear-gradient(120deg,#0f2a5c,#0ea5a4)" } : {}}>
                  <Icon size={19} /> {t.label}
                  {t.id === "messages" && unread > 0 && <span className="mr-auto bg-red-500 text-white text-xs font-black px-2 py-0.5 rounded-full">{unread}</span>}
                </button>
              );
            })}
          </nav>
          <div className="hidden lg:block mt-6 p-5 rounded-3xl text-white" style={{ background: "linear-gradient(135deg,#0f2a5c,#0ea5a4)" }}>
            <Sparkles className="mb-2" />
            <p className="font-black">نصيحة</p>
            <p className="text-sm opacity-85 mt-1 leading-relaxed">كل التعديلات تُحفظ في قاعدة البيانات وتظهر فوراً على الموقع بعد الضغط على «حفظ ونشر».</p>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 p-4 md:p-8 max-w-5xl w-full mx-auto">
          {tab === "overview" && (
            <div>
              <h2 className="text-3xl font-black">نظرة عامة</h2>
              <p className="text-slate-500 font-semibold mt-1">إحصائيات سريعة لمحتوى موقعك</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-7">
                {[
                  { n: data.skills.length, l: "مهارة", icon: Star }, { n: data.services.length, l: "خدمة", icon: Briefcase },
                  { n: data.partners.length, l: "شريك", icon: Handshake }, { n: data.gallery.length, l: "عنصر معرض", icon: ImageIcon },
                  { n: data.socials.length, l: "رابط تواصل", icon: Link2 }, { n: data.customSections.length, l: "قسم إضافي", icon: Plus },
                  { n: data.messages?.length || 0, l: "رسالة مستلمة", icon: Mail }, { n: unread, l: "رسالة غير مقروءة", icon: MessageSquare },
                ].map((x: any, i: number) => (
                  <div key={i} className="bg-white rounded-3xl p-6 border-2 border-slate-100">
                    <x.icon size={24} style={{ color: "#0ea5a4" }} />
                    <div className="text-3xl font-black mt-3">{x.n}</div><div className="text-sm font-bold text-slate-500">{x.l}</div>
                  </div>
                ))}
              </div>
              <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-6 mt-7">
                <h3 className="font-black text-lg">كيف تستخدم لوحة التحكم؟</h3>
                <ul className="mt-3 space-y-2 font-semibold text-slate-600 leading-relaxed">
                  <li>• من القائمة الجانبية اختر القسم الذي تريد تعديله (المهارات، الخدمات، الشركاء...).</li>
                  <li>• عدّل النصوص والروابط والصور مباشرة، وأضف عناصر جديدة بزر «إضافة».</li>
                  <li>• لإضافة قسم جديد كلياً: اذهب إلى «أقسام إضافية» وأضف عنواناً ومحتوى وصورة.</li>
                  <li>• بعد الانتهاء اضغط «حفظ ونشر» في الأعلى لتظهر التعديلات على الموقع فوراً.</li>
                </ul>
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">الملف الشخصي</h2>
              <div className="bg-white rounded-3xl border-2 border-slate-100 p-6 grid md:grid-cols-2 gap-5">
                <Field label="الاسم (عربي)" value={s.profile_name} onChange={(v: any) => setS("profile_name", v)} />
                <Field label="الاسم (English)" value={s.profile_name_en} onChange={(v: any) => setS("profile_name_en", v)} />
                <Field label="المسمى الوظيفي" value={s.profile_role} onChange={(v: any) => setS("profile_role", v)} />
                <Field label="الشعار الرئيسي (Tagline)" value={s.profile_tagline} onChange={(v: any) => setS("profile_tagline", v)} />
                <Field label="المواقع / المحافظات" value={s.profile_locations} onChange={(v: any) => setS("profile_locations", v)} />
                <Field label="العبارة الدينية" value={s.profile_quote} onChange={(v: any) => setS("profile_quote", v)} />
                <Field label="رابط الصورة الشخصية" value={s.profile_avatar} onChange={(v: any) => setS("profile_avatar", v)} placeholder="https://..." />
                <Field label="رابط صورة خلفية الواجهة" value={s.profile_hero_bg} onChange={(v: any) => setS("profile_hero_bg", v)} placeholder="https://..." />
                <Field label="رابط الشعار (Logo)" value={s.profile_logo_url} onChange={(v: any) => setS("profile_logo_url", v)} placeholder="اتركه فارغاً لاستخدام الحرف الأول" />
                <Field label="رابط GitHub" value={s.profile_github} onChange={(v: any) => setS("profile_github", v)} />
                <Field label="البريد الأول" value={s.profile_email1} onChange={(v: any) => setS("profile_email1", v)} />
                <Field label="البريد الثاني" value={s.profile_email2} onChange={(v: any) => setS("profile_email2", v)} />
                <Field label="رقم الهاتف" value={s.profile_phone} onChange={(v: any) => setS("profile_phone", v)} placeholder="01xxxxxxxxx" />
                <Field label="العنوان" value={s.profile_address} onChange={(v: any) => setS("profile_address", v)} />
                <Field label="شارة التوفر" value={s.profile_badge} onChange={(v: any) => setS("profile_badge", v)} />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="سنوات الخبرة" value={s.profile_experience} onChange={(v: any) => setS("profile_experience", v)} />
                  <Field label="عدد المشاريع" value={s.profile_projects} onChange={(v: any) => setS("profile_projects", v)} />
                  <Field label="عدد العملاء" value={s.profile_clients} onChange={(v: any) => setS("profile_clients", v)} />
                  <Field label="نسبة الرضا" value={s.profile_satisfaction} onChange={(v: any) => setS("profile_satisfaction", v)} />
                </div>
              </div>
              {s.profile_avatar && <img src={s.profile_avatar} alt="avatar" className="w-40 h-40 object-cover rounded-3xl border-4 border-white shadow-lg" />}
            </div>
          )}

          {tab === "about" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">نبذة عني</h2>
              <div className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                <Field label="النص التعريفي الكامل" rows={8} value={s.profile_about} onChange={(v: any) => setS("profile_about", v)} />
              </div>
            </div>
          )}

          {tab === "skills" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="text-3xl font-black">المهارات</h2>
                <button onClick={() => add("skills", { name: "مهارة جديدة", level: 85, icon: "star", description: "" })} className="px-5 py-3 rounded-2xl text-white font-black inline-flex items-center gap-2" style={{ background: "#0ea5a4" }}><Plus size={18} /> إضافة مهارة</button>
              </div>
              {data.skills.map((sk: any, i: number) => (
                <div key={i} className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                    <span className="font-black text-lg">مهارة {i + 1}</span>
                    <MoveBtns onUp={() => move("skills", i, -1)} onDown={() => move("skills", i, 1)} onDel={() => remove("skills", i)} />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="اسم المهارة" value={sk.name} onChange={(v: any) => updateList("skills", i, "name", v)} />
                    <Field label="نسبة الإتقان %" type="number" value={sk.level} onChange={(v: any) => updateList("skills", i, "level", Number(v))} />
                    <Field label="الأيقونة (star, code, target, trending, megaphone, shopping, calculator, share)" value={sk.icon} onChange={(v: any) => updateList("skills", i, "icon", v)} />
                    <Field label="وصف قصير" value={sk.description} onChange={(v: any) => updateList("skills", i, "description", v)} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "services" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="text-3xl font-black">الخدمات</h2>
                <button onClick={() => add("services", { title: "خدمة جديدة", description: "", imageUrl: "", icon: "sparkles" })} className="px-5 py-3 rounded-2xl text-white font-black inline-flex items-center gap-2" style={{ background: "#0ea5a4" }}><Plus size={18} /> إضافة خدمة</button>
              </div>
              {data.services.map((sv: any, i: number) => (
                <div key={i} className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                    <span className="font-black text-lg">خدمة {i + 1}</span>
                    <MoveBtns onUp={() => move("services", i, -1)} onDown={() => move("services", i, 1)} onDel={() => remove("services", i)} />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="عنوان الخدمة" value={sv.title} onChange={(v: any) => updateList("services", i, "title", v)} />
                    <Field label="رابط صورة الخدمة" value={sv.imageUrl} onChange={(v: any) => updateList("services", i, "imageUrl", v)} placeholder="https://..." />
                    <div className="md:col-span-2"><Field label="وصف الخدمة" rows={3} value={sv.description} onChange={(v: any) => updateList("services", i, "description", v)} /></div>
                  </div>
                  {sv.imageUrl && <img src={sv.imageUrl} alt="" className="mt-4 w-full h-44 object-cover rounded-2xl" />}
                </div>
              ))}
            </div>
          )}

          {tab === "gallery" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="text-3xl font-black">المعرض (صور وفيديو)</h2>
                <button onClick={() => add("gallery", { title: "عمل جديد", description: "", url: "", type: "image", category: "أعمال" })} className="px-5 py-3 rounded-2xl text-white font-black inline-flex items-center gap-2" style={{ background: "#0ea5a4" }}><Plus size={18} /> إضافة عنصر</button>
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 font-semibold text-slate-600">لإضافة فيديو: اختر النوع «video» وضع رابط ملف الفيديو المباشر (mp4). للصور: ضع رابط الصورة.</div>
              {data.gallery.map((g: any, i: number) => (
                <div key={i} className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                    <span className="font-black text-lg">عنصر {i + 1}</span>
                    <MoveBtns onUp={() => move("gallery", i, -1)} onDown={() => move("gallery", i, 1)} onDel={() => remove("gallery", i)} />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="العنوان" value={g.title} onChange={(v: any) => updateList("gallery", i, "title", v)} />
                    <Field label="التصنيف" value={g.category} onChange={(v: any) => updateList("gallery", i, "category", v)} />
                    <Field label="رابط الصورة / الفيديو" value={g.url} onChange={(v: any) => updateList("gallery", i, "url", v)} placeholder="https://..." />
                    <label className="block"><span className="text-sm font-bold text-slate-600">النوع</span>
                      <select value={g.type} onChange={(e) => updateList("gallery", i, "type", e.target.value)} className="mt-1.5 w-full px-4 py-3 rounded-2xl border-2 border-slate-200 bg-white font-semibold">
                        <option value="image">صورة</option><option value="video">فيديو</option>
                      </select></label>
                    <div className="md:col-span-2"><Field label="الوصف" value={g.description} onChange={(v: any) => updateList("gallery", i, "description", v)} /></div>
                  </div>
                  {g.url && g.type === "image" && <img src={g.url} alt="" className="mt-4 w-full h-44 object-cover rounded-2xl" />}
                </div>
              ))}
            </div>
          )}

          {tab === "partners" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="text-3xl font-black">شركاؤنا</h2>
                <button onClick={() => add("partners", { name: "شريك جديد", description: "", logoUrl: "", website: "", facebook: "", instagram: "" })} className="px-5 py-3 rounded-2xl text-white font-black inline-flex items-center gap-2" style={{ background: "#0ea5a4" }}><Plus size={18} /> إضافة شريك</button>
              </div>
              <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 font-semibold text-slate-600">أضف شركاءك: الاسم، الشعار، نبذة مختصرة، وروابط الموقع وفيسبوك وإنستجرام. القسم يظهر تلقائياً بعد إضافة أول شريك.</div>
              {data.partners.map((p: any, i: number) => (
                <div key={i} className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                    <span className="font-black text-lg">شريك {i + 1}</span>
                    <MoveBtns onUp={() => move("partners", i, -1)} onDown={() => move("partners", i, 1)} onDel={() => remove("partners", i)} />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="اسم الشريك" value={p.name} onChange={(v: any) => updateList("partners", i, "name", v)} />
                    <Field label="رابط شعار الشريك" value={p.logoUrl} onChange={(v: any) => updateList("partners", i, "logoUrl", v)} placeholder="https://..." />
                    <div className="md:col-span-2"><Field label="نبذة مختصرة عن الشريك" rows={4} value={p.description} onChange={(v: any) => updateList("partners", i, "description", v)} /></div>
                    <Field label="الموقع الإلكتروني" value={p.website} onChange={(v: any) => updateList("partners", i, "website", v)} placeholder="https://..." />
                    <Field label="صفحة فيسبوك" value={p.facebook} onChange={(v: any) => updateList("partners", i, "facebook", v)} placeholder="https://..." />
                    <Field label="حساب إنستجرام" value={p.instagram} onChange={(v: any) => updateList("partners", i, "instagram", v)} placeholder="https://..." />
                  </div>
                  {p.logoUrl && <img src={p.logoUrl} alt="" className="mt-4 w-24 h-24 object-contain rounded-2xl bg-slate-50 p-2" />}
                </div>
              ))}
            </div>
          )}

          {tab === "custom" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="text-3xl font-black">أقسام إضافية</h2>
                <button onClick={() => add("customSections", { title: "قسم جديد", subtitle: "", content: "", imageUrl: "", layout: "text", visible: true })} className="px-5 py-3 rounded-2xl text-white font-black inline-flex items-center gap-2" style={{ background: "#0ea5a4" }}><Plus size={18} /> إضافة قسم جديد</button>
              </div>
              <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 font-semibold text-slate-600">هنا يمكنك إضافة أي قسم جديد تريده (شهادات، أسعار، أسئلة شائعة، إنجازات...) بعنوان ومحتوى وصورة، وسيظهر فوراً في الموقع.</div>
              {data.customSections.map((c: any, i: number) => (
                <div key={i} className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                    <span className="font-black text-lg">قسم {i + 1}: {c.title}</span>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 font-bold text-sm cursor-pointer">
                        <input type="checkbox" checked={!!c.visible} onChange={(e) => updateList("customSections", i, "visible", e.target.checked)} className="w-5 h-5 accent-emerald-600" /> ظاهر
                      </label>
                      <MoveBtns onUp={() => move("customSections", i, -1)} onDown={() => move("customSections", i, 1)} onDel={() => remove("customSections", i)} />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="عنوان القسم" value={c.title} onChange={(v: any) => updateList("customSections", i, "title", v)} />
                    <Field label="العنوان الفرعي" value={c.subtitle} onChange={(v: any) => updateList("customSections", i, "subtitle", v)} />
                    <Field label="رابط الصورة (اختياري)" value={c.imageUrl} onChange={(v: any) => updateList("customSections", i, "imageUrl", v)} placeholder="https://..." />
                    <div className="md:col-span-2"><Field label="محتوى القسم" rows={5} value={c.content} onChange={(v: any) => updateList("customSections", i, "content", v)} /></div>
                  </div>
                  {c.imageUrl && <img src={c.imageUrl} alt="" className="mt-4 w-full h-44 object-cover rounded-2xl" />}
                </div>
              ))}
            </div>
          )}

          {tab === "titles" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">عناوين ونبذة الأقسام</h2>
              <div className="bg-white rounded-3xl border-2 border-slate-100 p-6 grid md:grid-cols-2 gap-5">
                <Field label="عنوان نبذة عني" value={s.about_title} onChange={(v: any) => setS("about_title", v)} />
                <Field label="نبذة فرعية — نبذة عني" value={s.about_subtitle} onChange={(v: any) => setS("about_subtitle", v)} />
                <Field label="عنوان المهارات" value={s.skills_title} onChange={(v: any) => setS("skills_title", v)} />
                <Field label="نبذة فرعية — المهارات" value={s.skills_subtitle} onChange={(v: any) => setS("skills_subtitle", v)} />
                <Field label="عنوان الخدمات" value={s.services_title} onChange={(v: any) => setS("services_title", v)} />
                <Field label="نبذة فرعية — الخدمات" value={s.services_subtitle} onChange={(v: any) => setS("services_subtitle", v)} />
                <Field label="عنوان المعرض" value={s.gallery_title} onChange={(v: any) => setS("gallery_title", v)} />
                <Field label="نبذة فرعية — المعرض" value={s.gallery_subtitle} onChange={(v: any) => setS("gallery_subtitle", v)} />
                <Field label="عنوان شركاؤنا" value={s.partners_title} onChange={(v: any) => setS("partners_title", v)} />
                <Field label="نبذة فرعية — شركاؤنا" value={s.partners_subtitle} onChange={(v: any) => setS("partners_subtitle", v)} />
                <Field label="عنوان التواصل" value={s.contact_title} onChange={(v: any) => setS("contact_title", v)} />
                <Field label="نبذة فرعية — التواصل" value={s.contact_subtitle} onChange={(v: any) => setS("contact_subtitle", v)} />
                <div className="md:col-span-2"><Field label="وصف قسم التواصل" rows={3} value={s.contact_description} onChange={(v: any) => setS("contact_description", v)} /></div>
                <Field label="عنوان بانر GitHub" value={s.github_title} onChange={(v: any) => setS("github_title", v)} />
                <Field label="وصف بانر GitHub" value={s.github_description} onChange={(v: any) => setS("github_description", v)} />
                <div className="md:col-span-2"><Field label="نص التذييل (Footer)" value={s.footer_text} onChange={(v: any) => setS("footer_text", v)} /></div>
              </div>
            </div>
          )}

          {tab === "socials" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="text-3xl font-black">الروابط والتواصل</h2>
                <button onClick={() => add("socials", { platform: "facebook", label: "رابط جديد", url: "https://" })} className="px-5 py-3 rounded-2xl text-white font-black inline-flex items-center gap-2" style={{ background: "#0ea5a4" }}><Plus size={18} /> إضافة رابط</button>
              </div>
              {data.socials.map((so: any, i: number) => (
                <div key={i} className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                    <span className="font-black text-lg">{so.label}</span>
                    <MoveBtns onUp={() => move("socials", i, -1)} onDown={() => move("socials", i, 1)} onDel={() => remove("socials", i)} />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <label className="block"><span className="text-sm font-bold text-slate-600">المنصة</span>
                      <select value={so.platform} onChange={(e) => updateList("socials", i, "platform", e.target.value)} className="mt-1.5 w-full px-4 py-3 rounded-2xl border-2 border-slate-200 bg-white font-semibold">
                        <option value="facebook">فيسبوك</option><option value="instagram">إنستجرام</option><option value="whatsapp">واتساب</option>
                        <option value="telegram">تيليجرام</option><option value="tiktok">تيك توك</option><option value="x">منصة X</option>
                        <option value="youtube">يوتيوب</option><option value="github">GitHub</option><option value="website">موقع</option>
                      </select></label>
                    <Field label="الاسم المعروض" value={so.label} onChange={(v: any) => updateList("socials", i, "label", v)} />
                    <Field label="الرابط" value={so.url} onChange={(v: any) => updateList("socials", i, "url", v)} placeholder="https://..." />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "theme" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">المظهر والألوان</h2>
              <div className="bg-white rounded-3xl border-2 border-slate-100 p-6 grid md:grid-cols-3 gap-5">
                <label className="block"><span className="text-sm font-bold text-slate-600">اللون الأساسي</span>
                  <div className="flex items-center gap-3 mt-2"><input type="color" value={s.theme_primary} onChange={(e) => setS("theme_primary", e.target.value)} className="w-14 h-14 rounded-2xl cursor-pointer border-2 border-slate-200" /><span className="font-mono font-bold" dir="ltr">{s.theme_primary}</span></div></label>
                <label className="block"><span className="text-sm font-bold text-slate-600">لون التمييز (ذهبي)</span>
                  <div className="flex items-center gap-3 mt-2"><input type="color" value={s.theme_accent} onChange={(e) => setS("theme_accent", e.target.value)} className="w-14 h-14 rounded-2xl cursor-pointer border-2 border-slate-200" /><span className="font-mono font-bold" dir="ltr">{s.theme_accent}</span></div></label>
                <label className="block"><span className="text-sm font-bold text-slate-600">اللون الثالث (تركوازي)</span>
                  <div className="flex items-center gap-3 mt-2"><input type="color" value={s.theme_teal} onChange={(e) => setS("theme_teal", e.target.value)} className="w-14 h-14 rounded-2xl cursor-pointer border-2 border-slate-200" /><span className="font-mono font-bold" dir="ltr">{s.theme_teal}</span></div></label>
                <label className="flex items-center gap-3 font-bold cursor-pointer md:col-span-3">
                  <input type="checkbox" checked={s.theme_dark === "true"} onChange={(e) => setS("theme_dark", e.target.checked ? "true" : "false")} className="w-6 h-6 accent-[#0f2a5c]" />
                  الوضع الداكن افتراضياً عند فتح الموقع
                </label>
              </div>
              <div className="rounded-3xl p-8 text-white text-center" style={{ background: `linear-gradient(120deg, ${s.theme_primary}, ${s.theme_teal})` }}>
                <p className="font-black text-2xl">معاينة الألوان</p>
                <p className="opacity-80 mt-1">هكذا ستظهر أزرارك وعناوينك الرئيسية</p>
              </div>
            </div>
          )}

          {tab === "sections" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">الأقسام — الإظهار والترتيب</h2>
              <p className="text-slate-500 font-semibold">فعّل أو أخفِ أي قسم، وغيّر ترتيب ظهوره في الموقع وقائمة التنقل.</p>
              {[...data.sections].sort((a: any, b: any) => a.order - b.order).map((sec: any) => {
                const idx = data.sections.findIndex((x: any) => x.id === sec.id);
                return (
                  <div key={sec.id} className="bg-white rounded-3xl border-2 border-slate-100 p-5 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <span className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-black" style={{ background: sec.visible ? "#0ea5a4" : "#94a3b8" }}>{sec.visible ? <Eye size={20} /> : <EyeOff size={20} />}</span>
                      <div><div className="font-black text-lg">{sec.title}</div><div className="text-xs font-bold text-slate-400">الترتيب: {sec.order}</div></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => { const arr = [...data.sections]; arr[idx].order = Math.max(1, arr[idx].order - 1); setData({ ...data, sections: arr }); }} className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center"><ArrowUp size={16} /></button>
                      <button onClick={() => { const arr = [...data.sections]; arr[idx].order = arr[idx].order + 1; setData({ ...data, sections: arr }); }} className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center"><ArrowDown size={16} /></button>
                      <button onClick={() => { const arr = [...data.sections]; arr[idx].visible = !arr[idx].visible; setData({ ...data, sections: arr }); }} className={`px-5 py-2.5 rounded-full font-black text-sm text-white`} style={{ background: sec.visible ? "#ef4444" : "#0ea5a4" }}>{sec.visible ? "إخفاء" : "إظهار"}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "seo" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">الإعدادات و SEO</h2>
              <div className="bg-white rounded-3xl border-2 border-slate-100 p-6 space-y-5">
                <Field label="عنوان الموقع (SEO Title)" value={s.seo_title} onChange={(v: any) => setS("seo_title", v)} />
                <Field label="وصف الموقع (SEO Description)" rows={3} value={s.seo_description} onChange={(v: any) => setS("seo_description", v)} />
                <Field label="الكلمات المفتاحية" value={s.seo_keywords} onChange={(v: any) => setS("seo_keywords", v)} />
              </div>
            </div>
          )}

          {tab === "messages" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">الرسائل المستلمة ({data.messages?.length || 0})</h2>
              {!data.messages?.length && <div className="bg-white rounded-3xl border-2 border-slate-100 p-10 text-center font-bold text-slate-500">لا توجد رسائل بعد. ستظهر هنا رسائل نموذج التواصل في الموقع.</div>}
              {data.messages?.map((m: any) => (
                <div key={m.id} className={`bg-white rounded-3xl border-2 p-6 ${m.read ? "border-slate-100" : "border-emerald-300"}`}>
                  <div className="flex items-start justify-between flex-wrap gap-3">
                    <div>
                      <div className="font-black text-lg">{m.name} {!m.read && <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full mr-2">جديد</span>}</div>
                      <div className="text-sm font-bold text-slate-500" dir="ltr">{m.email}</div>
                      {m.subject && <div className="font-bold mt-1">الموضوع: {m.subject}</div>}
                      <div className="text-xs text-slate-400 font-bold mt-1">{m.createdAt ? new Date(m.createdAt).toLocaleString("ar-EG") : ""}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => msgAction(m.id, { read: !m.read })} className="px-4 py-2 rounded-full border-2 border-slate-200 font-bold text-sm">{m.read ? "تعليم كغير مقروء" : "تعليم كمقروء"}</button>
                      <button onClick={() => msgAction(m.id, { del: true })} className="px-4 py-2 rounded-full bg-red-50 border-2 border-red-200 text-red-600 font-bold text-sm">حذف</button>
                    </div>
                  </div>
                  <p className="mt-4 leading-[2] bg-slate-50 rounded-2xl p-4 font-semibold text-slate-700">{m.message}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "backup" && (
            <div className="space-y-5">
              <h2 className="text-3xl font-black">نسخ احتياطي</h2>
              <div className="bg-white rounded-3xl border-2 border-slate-100 p-6">
                <p className="font-semibold text-slate-600 leading-relaxed">حمّل نسخة كاملة من كل محتوى موقعك (الإعدادات، المهارات، الخدمات، الشركاء، المعرض، الروابط، الأقسام الإضافية) بصيغة JSON للاحتفاظ بها أو نقلها.</p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <button onClick={downloadBackup} className="px-6 py-3.5 rounded-2xl text-white font-black inline-flex items-center gap-2" style={{ background: "#0f2a5c" }}><Download size={19} /> تحميل النسخة الاحتياطية</button>
                  <button onClick={() => { navigator.clipboard.writeText(backupJson); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="px-6 py-3.5 rounded-2xl border-2 border-slate-200 font-black inline-flex items-center gap-2">{copied ? <Check size={19} className="text-emerald-600" /> : <Copy size={19} />} {copied ? "تم النسخ!" : "نسخ JSON"}</button>
                </div>
                <textarea readOnly value={backupJson} className="mt-5 w-full h-64 p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 font-mono text-xs" dir="ltr" />
              </div>
            </div>
          )}

          {/* Sticky save bar mobile */}
          <div className="lg:hidden fixed bottom-4 inset-x-4 z-40">
            <button onClick={save} disabled={saving} className="w-full py-4 rounded-2xl text-white font-black shadow-2xl flex items-center justify-center gap-2" style={{ background: "linear-gradient(120deg,#0f2a5c,#0ea5a4)" }}><Save size={20} /> {saving ? "جارٍ الحفظ..." : "حفظ ونشر التعديلات"}</button>
          </div>
        </main>
      </div>
    </div>
  );
}
