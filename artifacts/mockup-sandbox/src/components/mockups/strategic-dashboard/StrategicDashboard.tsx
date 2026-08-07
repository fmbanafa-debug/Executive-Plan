import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  FileJson,
  FileSpreadsheet,
  FileUp,
  Filter,
  Headphones,
  LayoutDashboard,
  Mail,
  Menu,
  MoreHorizontal,
  Phone,
  Plus,
  Search,
  Send,
  Settings2,
  Sparkles,
  Target,
  UploadCloud,
  Users,
  X,
} from "lucide-react";

type Contact = { name: string; role: string; initials: string; color: string; channel: string };

const initialContacts: Contact[] = [
  { name: "د. نورة العتيبي", role: "مديرة التحول المؤسسي", initials: "نع", color: "#237a78", channel: "متاحة الآن" },
  { name: "خالد الحربي", role: "رئيس قطاع العمليات", initials: "خح", color: "#c26a4a", channel: "آخر تواصل منذ ٢ س" },
  { name: "سارة المنصور", role: "قائدة تجربة العميل", initials: "سم", color: "#8064a2", channel: "متاحة الآن" },
  { name: "عبدالعزيز السالم", role: "مدير تقنية المعلومات", initials: "عس", color: "#b68736", channel: "آخر تواصل أمس" },
  { name: "ريم القحطاني", role: "شريكة الموارد البشرية", initials: "رق", color: "#42819a", channel: "متاحة الآن" },
];

const tasks = [
  { title: "توحيد مؤشرات الأداء للربع القادم", owner: "فريق الاستراتيجية", tag: "أولوية عالية", tone: "coral", progress: 72, due: "٢٨ مايو", people: "٤ مشاركين" },
  { title: "اعتماد خارطة التحول الرقمي", owner: "عبدالعزيز السالم", tag: "قيد المراجعة", tone: "gold", progress: 48, due: "٠٣ يونيو", people: "٧ مشاركين" },
  { title: "جلسة مواءمة أهداف الإدارات", owner: "د. نورة العتيبي", tag: "مجدولة", tone: "teal", progress: 24, due: "١٠ يونيو", people: "١٢ مشاركاً" },
];

const exampleJson = `[
  {"name":"هند الزهراني","role":"مديرة الشراكات","email":"hind@riyadh.sa"},
  {"name":"مازن الدوسري","role":"محلل أعمال","email":"mazen@riyadh.sa"}
]`;

function Avatar({ contact, small = false }: { contact: Contact; small?: boolean }) {
  return <div className={`${small ? "h-7 w-7 text-[10px]" : "h-10 w-10 text-xs"} flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-sm`} style={{ background: contact.color }}>{contact.initials}</div>;
}

function ImportPanel({ onClose, onImported }: { onClose: () => void; onImported: (contacts: Contact[]) => void }) {
  const [mode, setMode] = useState<"file" | "json">("file");
  const [json, setJson] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<Contact[]>([]);
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const parseJson = () => {
    try {
      const parsed = JSON.parse(json);
      if (!Array.isArray(parsed)) throw new Error();
      const rows = parsed.filter((x) => x?.name).map((x, i) => ({ name: x.name, role: x.role || "جهة اتصال", initials: x.name.split(" ").slice(0, 2).map((s: string) => s[0]).join(""), color: ["#237a78", "#c26a4a", "#8064a2"][i % 3], channel: x.email || "جاهز للاستيراد" }));
      setPreview(rows); setStatus(rows.length ? `تم التحقق من ${rows.length} جهات اتصال` : "أضف جهات اتصال صالحة");
    } catch { setPreview([]); setStatus("صيغة JSON غير صالحة. تأكد من وجود مصفوفة واسم لكل جهة اتصال."); }
  };
  const chooseFile = (f?: File) => { if (f) { setFile(f); setPreview([]); setStatus(`تم اختيار ${f.name}`); } };
  const confirm = () => { if (preview.length) { onImported(preview); onClose(); } else if (file) { onImported([{ name: "جهات اتصال من الملف", role: "ملف مستورد", initials: "مل", color: "#237a78", channel: "تمت الإضافة الآن" }]); onClose(); } };

  return <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#16333a]/40 p-4 backdrop-blur-sm" dir="rtl">
    <div className="w-full max-w-2xl overflow-hidden rounded-[26px] border border-[#d7e4df] bg-[#fbfdfb] shadow-2xl">
      <div className="flex items-start justify-between border-b border-[#e1ebe6] bg-[#eff7f2] px-6 py-5">
        <div><div className="mb-1 flex items-center gap-2 text-[#1d6d6b]"><UploadCloud size={18}/><span className="text-xs font-bold tracking-widest">إضافة جماعية</span></div><h2 className="text-xl font-bold text-[#163b42]">استيراد جهات الاتصال</h2><p className="mt-1 text-sm text-[#6b8180]">اجعل شبكة فريقك الاستراتيجي أقرب بخطوة واحدة.</p></div>
        <button onClick={onClose} className="rounded-full p-2 text-[#758b88] transition hover:bg-white hover:text-[#163b42]"><X size={19}/></button>
      </div>
      <div className="p-6">
        <div className="mb-5 flex gap-2 rounded-xl bg-[#e7f0eb] p-1">
          <button onClick={() => setMode("file")} className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold transition ${mode === "file" ? "bg-white text-[#1e6766] shadow-sm" : "text-[#6b8180]"}`}><FileSpreadsheet size={16}/> ملف VCF أو CSV</button>
          <button onClick={() => setMode("json")} className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold transition ${mode === "json" ? "bg-white text-[#1e6766] shadow-sm" : "text-[#6b8180]"}`}><FileJson size={16}/> لصق JSON</button>
        </div>
        {mode === "file" ? <div onClick={() => inputRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); chooseFile(e.dataTransfer.files[0]); }} className="group cursor-pointer rounded-2xl border-2 border-dashed border-[#b5d3c7] bg-[#f5faf7] px-5 py-10 text-center transition hover:border-[#237a78] hover:bg-[#eef8f2]">
          <input ref={inputRef} type="file" accept=".vcf,.csv,text/vcard,text/csv" className="hidden" onChange={(e) => chooseFile(e.target.files?.[0])}/>
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d8eee4] text-[#237a78] transition group-hover:scale-105"><FileUp size={24}/></div><p className="font-bold text-[#24484c]">اسحب الملف إلى هنا أو <span className="text-[#c26a4a] underline">اختر ملفاً</span></p><p className="mt-2 text-xs text-[#78908b]">يدعم VCF و CSV حتى 10 ميجابايت</p>
          {file && <div className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#237a78] shadow-sm"><Check size={14}/>{file.name} · {file.type || "ملف جهات اتصال"}</div>}
        </div> : <div><textarea value={json} onChange={(e) => setJson(e.target.value)} placeholder={exampleJson} dir="ltr" className="h-40 w-full resize-none rounded-2xl border border-[#cbded5] bg-[#f7fbf8] p-4 font-mono text-xs leading-6 text-[#24484c] outline-none transition focus:border-[#237a78] focus:ring-2 focus:ring-[#237a78]/10"/><div className="mt-2 flex items-center justify-between"><span className="text-xs text-[#7b918d]">مثال: مصفوفة تحتوي على name و role و email</span><button onClick={() => { setJson(exampleJson); setTimeout(parseJson, 0); }} className="text-xs font-bold text-[#c26a4a] hover:underline">استخدام مثال جاهز</button></div><button onClick={parseJson} className="mt-4 flex items-center gap-2 rounded-xl bg-[#237a78] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1b5d5c]"><Check size={16}/> تحقق واعرض المعاينة</button></div>}
        {status && <div className={`mt-4 flex items-start gap-2 rounded-xl px-3 py-3 text-xs font-semibold ${status.includes("غير") ? "bg-[#fff0ec] text-[#b44f3d]" : "bg-[#e8f6ee] text-[#247153]"}`}><CircleAlert size={15} className="mt-0.5 shrink-0"/>{status}</div>}
        {preview.length > 0 && <div className="mt-5 rounded-2xl border border-[#dce9e2] bg-white p-4"><div className="mb-3 flex items-center justify-between"><span className="text-sm font-bold text-[#24484c]">معاينة الاستيراد</span><span className="rounded-full bg-[#e8f6ee] px-2.5 py-1 text-xs font-bold text-[#247153]">{preview.length} جهات اتصال</span></div>{preview.map((c) => <div key={c.name} className="flex items-center gap-3 border-t border-[#edf2ee] py-2.5"><Avatar contact={c} small/><div><p className="text-sm font-bold text-[#24484c]">{c.name}</p><p className="text-xs text-[#81938e]">{c.role} · {c.channel}</p></div></div>)}</div>}
        <div className="mt-5 flex items-center justify-between border-t border-[#e4ece7] pt-5"><p className="text-xs leading-5 text-[#81938e]">سيتم دمج الجهات الجديدة مع قائمتك الحالية<br/>وتجاهل السجلات المتكررة تلقائياً.</p><button disabled={!file && !preview.length} onClick={confirm} className="rounded-xl bg-[#c26a4a] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#a9553d] disabled:cursor-not-allowed disabled:opacity-40">تأكيد الاستيراد</button></div>
      </div>
    </div>
  </div>;
}

export function StrategicDashboard() {
  const [query, setQuery] = useState("");
  const [showImport, setShowImport] = useState(false);
  const [contacts, setContacts] = useState(initialContacts);
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => contacts.filter(c => `${c.name} ${c.role}`.includes(query)), [contacts, query]);
  const notify = (text: string) => { setNotice(text); setTimeout(() => setNotice(""), 2400); };
  return <main dir="rtl" className="min-h-screen bg-[#edf4f0] text-[#163b42] font-['DM_Sans',sans-serif]">
    <style>{`@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}} .rise{animation:rise .45s ease both}`}</style>
    <div className="mx-auto flex min-h-screen max-w-[1500px]">
      <aside className="hidden w-[246px] shrink-0 border-l border-[#d9e7e0] bg-[#f8fbf8] p-5 lg:block">
        <div className="mb-12 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6766] text-white"><Target size={21}/></div><div><p className="font-bold tracking-tight text-[#163b42]">مِحور</p><p className="text-[10px] font-semibold tracking-widest text-[#8b9e98]">EXECUTIVE SPACE</p></div></div>
        <nav className="space-y-1 text-sm font-semibold"><div className="flex items-center gap-3 rounded-xl bg-[#e2f1e9] px-3 py-3 text-[#1e6766]"><LayoutDashboard size={17}/> لوحة القيادة</div><div className="flex items-center gap-3 rounded-xl px-3 py-3 text-[#728681] transition hover:bg-[#eef5f0]"><Target size={17}/> المبادرات الاستراتيجية</div><div className="flex items-center gap-3 rounded-xl px-3 py-3 text-[#728681] transition hover:bg-[#eef5f0]"><Users size={17}/> شبكة العلاقات</div></nav>
        <div className="mt-16 rounded-2xl bg-[#173f45] p-4 text-white"><Sparkles size={18} className="mb-8 text-[#e2aa63]"/><p className="text-sm font-bold leading-6">قرار واحد واضح<br/>يصنع أسبوعاً أفضل.</p><p className="mt-3 text-[11px] leading-5 text-[#a7c3bc]">راجع أولوياتك قبل اجتماع القيادة القادم.</p><button onClick={() => notify("تم فتح مراجعة الأسبوع")} className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#e2aa63] py-2 text-xs font-bold text-[#173f45]">مراجعة الأسبوع <ArrowLeft size={14}/></button></div>
        <div className="mt-auto pt-20 text-xs text-[#93a49f]"><Settings2 size={16} className="mb-3"/>الإعدادات والدعم</div>
      </aside>
      <section className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
        <header className="mb-8 flex items-center justify-between"><div className="flex items-center gap-3 lg:hidden"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e6766] text-white"><Target size={18}/></div><span className="font-bold">مِحور</span></div><div className="hidden sm:block"><p className="text-xs font-bold tracking-[.18em] text-[#8b9e98]">الثلاثاء، ٢١ مايو ٢٠٢٤</p><h1 className="mt-2 text-2xl font-bold tracking-tight text-[#163b42]">صباح الخير، فيصل <span className="text-[#c26a4a]">.</span></h1></div><div className="flex items-center gap-2"><button onClick={() => notify("لا توجد تنبيهات جديدة")} className="relative rounded-xl border border-[#d7e5df] bg-[#f8fbf8] p-2.5 text-[#63817b] transition hover:bg-white"><Bell size={18}/><i className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#c26a4a]"/></button><button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d7a66d] text-sm font-bold text-white">ف</button><button className="rounded-lg p-2 text-[#708681] lg:hidden"><Menu size={19}/></button></div></header>
        <div className="mb-8 grid gap-5 xl:grid-cols-[1fr_300px]">
          <div className="rounded-[24px] bg-[#1d6766] p-6 text-white shadow-[0_14px_30px_rgba(29,103,102,.14)] sm:p-8"><div className="flex items-start justify-between"><div><p className="mb-2 text-xs font-bold tracking-widest text-[#a8d4c6]">نبض التنفيذ</p><h2 className="text-2xl font-bold">الأسبوع يسير في الاتجاه الصحيح</h2><p className="mt-2 max-w-md text-sm leading-6 text-[#c6e2d9]">٧ من ١٢ مبادرة نشطة تتقدم وفق الخطة. لديك مساحة جيدة للتركيز على القرارات المهمة.</p></div><div className="hidden h-16 w-16 items-center justify-center rounded-full border-[7px] border-[#8dcab5] border-l-[#e8b36f] text-sm font-bold sm:flex">٥٨٪</div></div><div className="mt-7 flex items-end justify-between"><div><p className="text-[11px] text-[#b0d2c7]">الإنجاز العام</p><p className="mt-1 text-3xl font-bold">٧.٤ <span className="text-sm font-normal text-[#b0d2c7]">من ١٠</span></p></div><button onClick={() => notify("تم تحديث لوحة المؤشرات")} className="flex items-center gap-2 rounded-lg bg-[#e6b06b] px-3 py-2 text-xs font-bold text-[#224b4c] transition hover:bg-[#f1c284]">عرض التفاصيل <ArrowLeft size={14}/></button></div></div>
          <div className="rounded-[24px] border border-[#d9e7e0] bg-[#f8fbf8] p-6"><div className="flex items-center justify-between"><p className="text-sm font-bold">موعدك التالي</p><Clock3 size={18} className="text-[#c26a4a]"/></div><p className="mt-7 text-2xl font-bold text-[#1e6766]">١١:٣٠ ص</p><p className="mt-1 text-sm font-bold">مراجعة خارطة التحول</p><p className="mt-2 text-xs text-[#81938e]">غرفة القيادة · بعد ٤٥ دقيقة</p><button onClick={() => notify("تم إرسال تذكير الاجتماع")} className="mt-6 flex items-center gap-2 text-xs font-bold text-[#c26a4a] hover:underline"><Send size={14}/> إرسال تذكير للفريق</button></div>
        </div>
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_330px]">
          <div className="min-w-0"><div className="mb-4 flex items-center justify-between"><div><h2 className="text-lg font-bold">المبادرات التي تحتاج انتباهك</h2><p className="mt-1 text-xs text-[#81938e]">نظرة عملية على العمل الجاري هذا الأسبوع</p></div><button onClick={() => notify("تم فتح كل المبادرات")} className="hidden items-center gap-2 text-xs font-bold text-[#1e6766] sm:flex">كل المبادرات <ArrowLeft size={14}/></button></div><div className="space-y-3">{tasks.map((t, i) => <div key={t.title} className="rise group rounded-2xl border border-[#dce8e1] bg-[#f8fbf8] p-5 transition hover:-translate-y-0.5 hover:border-[#b4d0c4] hover:shadow-[0_10px_20px_rgba(31,80,73,.06)]" style={{ animationDelay: `${i * 80}ms` }}><div className="flex items-start justify-between gap-3"><div><span className={`mb-3 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${t.tone === "coral" ? "bg-[#fff0ea] text-[#b75a43]" : t.tone === "gold" ? "bg-[#fff5df] text-[#a06b26]" : "bg-[#e4f4ec] text-[#27745c]"}`}>{t.tag}</span><h3 className="text-sm font-bold">{t.title}</h3><p className="mt-1 text-xs text-[#81938e]">{t.owner} · موعد التسليم {t.due}</p></div><button onClick={() => notify("تم فتح خيارات المبادرة")} className="text-[#91a39e] transition hover:text-[#1e6766]"><MoreHorizontal size={19}/></button></div><div className="mt-5 flex items-center gap-4"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e3ebe6]"><div className={`h-full rounded-full ${t.tone === "coral" ? "bg-[#c26a4a]" : t.tone === "gold" ? "bg-[#d7a14e]" : "bg-[#398b7c]"}`} style={{ width: `${t.progress}%` }}/></div><span className="text-xs font-bold text-[#5d7771]">{t.progress}%</span><span className="hidden text-[11px] text-[#81938e] sm:inline">{t.people}</span></div></div>)}</div></div>
          <aside className="rounded-[22px] border border-[#d9e7e0] bg-[#f8fbf8] p-5"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-bold">شبكة العلاقات</h2><p className="mt-1 text-xs text-[#81938e]">الوصول السريع إلى فريقك</p></div><button onClick={() => setShowImport(true)} className="flex items-center gap-1.5 rounded-lg bg-[#e5f2eb] px-2.5 py-2 text-[11px] font-bold text-[#1e6766] transition hover:bg-[#d3eae0]"><Plus size={14}/> استيراد</button></div><div className="relative mb-4"><Search size={16} className="absolute right-3 top-2.5 text-[#8ca19a]"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث عن شخص أو دور..." className="w-full rounded-xl border border-[#dce8e1] bg-[#f1f7f3] py-2.5 pr-9 pl-3 text-xs outline-none transition focus:border-[#1e6766]"/></div><div className="mb-3 flex items-center justify-between text-[11px] font-bold text-[#81938e]"><span>{filtered.length} جهات اتصال</span><Filter size={14}/></div><div className="space-y-1">{filtered.map(c => <button key={c.name} onClick={() => notify(`تم فتح بطاقة ${c.name}`)} className="flex w-full items-center gap-3 rounded-xl p-2 text-right transition hover:bg-[#edf5f0]"><Avatar contact={c}/><div className="min-w-0 flex-1"><p className="truncate text-xs font-bold">{c.name}</p><p className="truncate text-[10px] text-[#81938e]">{c.role}</p><p className={`mt-0.5 text-[10px] ${c.channel.includes("الآن") ? "text-[#398b7c]" : "text-[#9aa9a5]"}`}>{c.channel}</p></div><div className="flex gap-1 text-[#91a39e]"><Phone size={13}/><Mail size={13}/></div></button>)}</div><button onClick={() => setShowImport(true)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#b9d3c7] py-3 text-xs font-bold text-[#1e6766] transition hover:bg-[#edf6f0]"><UploadCloud size={15}/> أضف ملف جهات اتصال</button></aside>
        </div>
      </section>
    </div>
    {notice && <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-[#173f45] px-4 py-3 text-xs font-bold text-white shadow-xl"><Check size={15} className="text-[#9bd0b6]"/>{notice}</div>}
    {showImport && <ImportPanel onClose={() => setShowImport(false)} onImported={(newContacts) => { setContacts((c) => [...newContacts, ...c]); notify(`تمت إضافة ${newContacts.length} جهة اتصال بنجاح`); }}/>}
  </main>;
}

export default StrategicDashboard;