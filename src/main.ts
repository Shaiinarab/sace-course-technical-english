import "./style.css";
import weeks from "./data/weeks.json";
import Chart from "chart.js/auto";
window.SACE_DIAG={
 "title": "آزمون تشخیصی مسیر — اول جایت را پیدا کن، بعد شروع کن",
 "intro": "به هر مرحله‌ای که بلد نیستی صادقانه «نمی‌دانم» بزن. نتیجه می‌گوید: تازه شروع می‌کنی، وسط مسیری، در آخرین ایستگاهی، یا روی یک مفهوم مشخص گیر کرده‌ای — و دقیقا همان مفهوم کجاست.",
 "stages": [
  {
   "num": "01",
   "title": "پایه‌های انگلیسی مهندسی کامپیوتر",
   "qs": [
    {
     "q": "معنای درست این جمله فنی چیست؟ «Install the package, then run the tests.»",
     "opts": [
      "پکیج را حذف کن، بعد تست‌ها را بنویس",
      "پکیج را نصب کن، بعد تست‌ها را اجرا کن",
      "پکیج تست را نصب کن",
      "تست‌ها خودشان اجرا می‌شوند"
     ],
     "a": 1,
     "concept": "فعل امری در دستورهای فنی"
    },
    {
     "q": "کدام واژه به معنای «پوشه» است؟",
     "opts": [
      "file",
      "directory",
      "install",
      "run"
     ],
     "a": 1,
     "concept": "واژگان پایه فایل و پوشه"
    }
   ]
  },
  {
   "num": "02",
   "title": "Git، GitHub و دستورالعمل فنی",
   "qs": [
    {
     "q": "تفاوت درست commit و push چیست؟",
     "opts": [
      "commit و push هر دو یکی هستند",
      "commit ثبت تغییر در مخزن محلی است؛ push فرستادن آن به GitHub است",
      "push تغییر را پاک می‌کند.",
      "commit روی سرور انجام می‌شود"
     ],
     "a": 1,
     "concept": "تفاوت commit و push"
    },
    {
     "q": "در یک دستورالعمل چندمرحله‌ای، واژه‌های ترتیب‌دهنده کدام‌اند؟",
     "opts": [
      "because, although, however",
      "first, then, finally",
      "very, really, just",
      "file, folder, run"
     ],
     "a": 1,
     "concept": "واژه‌های ترتیب (sequence words)"
    }
   ]
  },
  {
   "num": "03",
   "title": "خواندن مستندات و فهم خطاها",
   "qs": [
    {
     "q": "تفاوت skimming و scanning چیست؟",
     "opts": [
      "هر دو یکی هستند",
      "skimming یعنی مرور سریع برای ایده کلی؛ scanning یعنی پیدا کردن یک اطلاعات مشخص",
      "skimming یعنی خواندن خط‌به‌خط",
      "scanning یعنی ترجمه ماشینی"
     ],
     "a": 1,
     "concept": "skimming در برابر scanning"
    },
    {
     "q": "پیام خطای «x is not defined» ساده یعنی چه؟",
     "opts": [
      "متغیر x تعریف نشده یا در دسترس نیست",
      "اینترنت قطع است",
      "فایل x وجود ندارد",
      "کد حتما درست است"
     ],
     "a": 1,
     "concept": "تفسیر پیام خطای undefined"
    }
   ]
  },
  {
   "num": "04",
   "title": "پرسیدن سوال فنی",
   "qs": [
    {
     "q": "یک سوال فنی خوب حتما کدام سه بخش را دارد؟",
     "opts": [
      "سلام و خداحافظی",
      "نتیجه مورد انتظار (expected)، نتیجه واقعی (actual) و قدم‌های بازتولید؛ به‌علاوه تلاش خودت",
      "فقط پیام خطا",
      "نام برنامه‌نویس"
     ],
     "a": 1,
     "concept": "ساختار سوال فنی: expected/actual/reproduce"
    },
    {
     "q": "مودبانه‌ترین درخواست کدام است؟",
     "opts": [
      "You must fix this now.",
      "Could you please take a look at this error?",
      "Answer me fast.",
      "It does not work, help."
     ],
     "a": 1,
     "concept": "درخواست مودبانه در انگلیسی فنی"
    }
   ]
  },
  {
   "num": "05",
   "title": "گوش‌دادن به محتوای فنی",
   "qs": [
    {
     "q": "هنگام گوش دادن به یک آموزش فنی، بهترین یادداشت چیست؟",
     "opts": [
      "رونوشت کامل حرف‌به‌حرف",
      "واژه‌های کلیدی و ترتیب قدم‌ها، به‌صورت خلاصه خودت",
      "فقط اسم مدرس",
      "هیچ یادداشتی لازم نیست"
     ],
     "a": 1,
     "concept": "یادداشت‌برداری از محتوای شنیداری"
    },
    {
     "q": "وقتی یک فرایند را توضیح می‌دهی، کدام عبارت درست و طبیعی است؟",
     "opts": [
      "The function is doing the thing.",
      "First it receives the input, then it returns the result.",
      "Yesterday it will process data.",
      "Run yesterday the function."
     ],
     "a": 1,
     "concept": "توضیح فرایند با ترتیب قدم‌ها"
    }
   ]
  },
  {
   "num": "06",
   "title": "توضیح کد به انگلیسی",
   "qs": [
    {
     "q": "برای شرح کار یک تابع، کدام زمان و سبک درست است؟",
     "opts": [
      "گذشته بعید برای همه‌چیز",
      "حال ساده: «This function takes… and returns…»",
      "فقط اسم تابع را بگو کافی است",
      "زمان مهم نیست"
     ],
     "a": 1,
     "concept": "حال ساده برای توصیف کارکرد کد"
    },
    {
     "q": "واژه درست برای «تکرار روی عناصر» در شرح یک حلقه کدام است؟",
     "opts": [
      "iterate over the items",
      "jump the items",
      "delete the items always",
      "color the loop"
     ],
     "a": 1,
     "concept": "واژه‌های توصیف کد (iterate/call/return)"
    }
   ]
  },
  {
   "num": "07",
   "title": "همکاری و ارتباط حرفه‌ای",
   "qs": [
    {
     "q": "در code review، جمله «Could you please add a test for this?» یعنی چه؟",
     "opts": [
      "این کد را حذف کن",
      "لطفا برای این بخش یک تست اضافه کن (درخواست سازنده)",
      "تست‌ها خراب‌اند",
      "اصلا تست لازم نیست"
     ],
     "a": 1,
     "concept": "بازخورد و درخواست در code review"
    },
    {
     "q": "اگر در GitHub برایت درخواست بررسی (review) فرستاده شده و نوشته approve یعنی تایید؛ معنایش چیست؟",
     "opts": [
      "بازبینی تغییرات را تایید می‌کنم؛ ادغام به بررسی‌ها و قواعد دیگر مخزن هم بستگی دارد",
      "حتما باید ردش کنی",
      "فرقی با گفت‌وگو ندارد",
      "فقط یک لایک است"
     ],
     "a": 0,
     "concept": "approve و درخواست بررسی"
    }
   ]
  },
  {
   "num": "08",
   "title": "پورتفولیو، رزومه و مصاحبه",
   "qs": [
    {
     "q": "برای شرح یک پروژه تمام‌شده در رزومه، کدام جمله طبیعی‌تر است؟",
     "opts": [
      "حال ساده برای همه‌چیز تمام‌شده",
      "گذشته ساده: «I implemented…» / «I built…»",
      "زمان آینده",
      "بدون فعل"
     ],
     "a": 1,
     "concept": "گذشته ساده برای شرح تجربه"
    },
    {
     "q": "یک معرفی ۹۰ ثانیه‌ای خوب از پروژه چه دارد؟",
     "opts": [
      "فهرست همه فناوری‌های جهان",
      "مساله، راه‌حل تو، فناوری کلیدی و نتیجه — کوتاه و ساخت‌یافته",
      "فقط اسم پروژه",
      "زندگی‌نامه کامل"
     ],
     "a": 0,
     "concept": "پیچ ساخت‌یافته معرفی پروژه"
    }
   ]
  }
 ],
 "nextLinks": [
  {
   "t": "README انگلیسی برای پروژه‌هایت بنویس",
   "href": "https://shaiinarab.github.io/sace-roadmap-linux/",
   "d": "همان پروژه‌های لینوکس و وب‌3 را با README حرفه‌ای انگلیسی منتشر کن."
  },
  {
   "t": "در GitHub حرفه‌ای همکاری کن",
   "href": "https://shaiinarab.github.io/sace-roadmap-special-ops/",
   "d": "issue، pull request و code review انگلیسی؛ پل به مسیر Special Ops."
  },
  {
   "t": "مستندات فنی را مستقیم بخوان",
   "href": "https://shaiinarab.github.io/sace-roadmap-special-ops/",
   "d": "دیگر منتظر ترجمه نمان؛ داک‌های رسمی لینوکس و پایتون را خودت بفهم."
  },
  {
   "t": "با AI انگلیسی تمرین کن",
   "href": "https://shaiinarab.github.io/sace-roadmap-everyday-ai/",
   "d": "از دستیار زبانی بخواه نقش معلم صبور را بازی کند و خطاهایت را ساده توضیح دهد."
  }
 ]
};
type Week=typeof weeks[number];
type State={done:string[];logs:{date:string;note:string;minutes:number}[];level:string;availability:string;drafts:Record<string,string>};
const KEY="ce-english-v1";
const defaults:State={done:[],logs:[],level:"A1–A2",availability:"90",drafts:{}};
function loadState():State{try{const raw=localStorage.getItem(KEY);if(!raw)return {...defaults};const value=JSON.parse(raw) as Partial<State>;return {...defaults,...value,done:Array.isArray(value.done)?value.done.filter(x=>typeof x==="string"):[],logs:Array.isArray(value.logs)?value.logs.filter(x=>x&&typeof x.date==="string"&&Number.isFinite(x.minutes)):[],drafts:value.drafts&&typeof value.drafts==="object"?value.drafts:{}}}catch{return {...defaults}}}
const state:State=loadState();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{announce("فضای ذخیره‌سازی در دسترس نیست؛ از نسخه پشتیبان استفاده کنید.")}};
function announce(message:string){const node=document.querySelector<HTMLElement>("[data-app-status]");if(node)node.textContent=message}
let chart:Chart|undefined;
const app=document.querySelector<HTMLDivElement>("#app")!;
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const all=weeks.reduce((n,w)=>n+w.days.length,0),completed=()=>state.done.length,pct=()=>Math.round(completed()/all*100);
function shell(body:string){app.innerHTML=`<div class="sr-only" data-app-status role="status" aria-live="polite"></div><header><a class="brand" href="#home">CE<span>·</span>ENGLISH</a><nav><a href="#roadmap">نقشه راه</a><a href="#daily">برنامه روزانه</a><a href="#library">واژگان</a><a href="#practice">تمرین</a><a href="#dashboard">پیشرفت</a></nav><button id="theme" class="ghost">◐</button></header>${body}<footer>CE English · انگلیسی کاربردی برای مهندسی کامپیوتر · <a href="https://github.com/Shaiinarab/sace-course-technical-english">GitHub</a><nav class="ecosystem-links" aria-label="مسیرهای متصل SACE"><a href="https://shaiinarab.github.io/sace-hub/">SACE Hub</a><a href="https://shaiinarab.github.io/sace-roadmap-everyday-ai/">Everyday AI</a><a href="https://shaiinarab.github.io/sace-roadmap-linux/">Linux</a><a href="https://shaiinarab.github.io/sace-roadmap-windows/">Windows</a><a href="https://shaiinarab.github.io/sace-roadmap-research/">Research</a><a href="https://shaiinarab.github.io/sace-course-technical-english/">CE English</a><a href="https://shaiinarab.github.io/sace-roadmap-web3/">Web3 &amp; DeFi</a><a href="https://shaiinarab.github.io/sace-roadmap-quant/">Quant</a><a href="https://shaiinarab.github.io/sace-roadmap-fintech/">FinTech</a></nav></footer>`;document.querySelector("#theme")?.addEventListener("click",()=>{document.documentElement.classList.toggle("light");localStorage.setItem("ce-theme",document.documentElement.classList.contains("light")?"light":"dark")})}
function home(){shell(`<main><nav class="sace-bar" aria-label="ناوبری مسیر"><a href="#start-here"><span class="n">01</span>شروع</a><a href="#roadmap"><span class="n">02</span>نقشه</a><a href="#sace-diag"><span class="n">03</span>آزمون تشخیصی</a><a href="#next-steps"><span class="n">04</span>ادامه</a></nav><section class="hero"><p class="eyebrow">SACE · COMPUTER ENGINEERING</p><p class="tag">SELF-PACED TECHNICAL ENGLISH</p><h1>انگلیسی را<br><em>برای ساختن یاد بگیر.</em></h1><p class="lead">از خواندن مستندات و فهم خطاها تا GitHub، همکاری تیمی و مصاحبه. انگلیسی عمومی بی‌هدف نه؛ زبان واقعی مهندسی کامپیوتر.</p><div class="actions"><a class="btn" href="#diagnostic">ارزیابی سطح من ←</a><a class="btn secondary" href="#roadmap">مشاهده نقشه راه</a></div><div class="stats"><div><b>۸ ماژول</b><span>مسیر ساختاریافته</span></div><div><b>۹۰ دقیقه</b><span>برنامه پیشنهادی روزانه</span></div><div><b>۱ پروژه</b><span>خروجی پورتفولیو</span></div></div></section><div class="sace-wrap"><section class="sace-start" id="start-here"><p class="sace-eyebrow">SACE START HERE</p><h2>قبل از شروع «CE English — انگلیسی برای مهندسی کامپیوتر» — این‌ها را چک کن</h2><p class="sace-sub">این کارت نقطه شروع صادقانه مسیر است: اگر پیش‌نیازها را داری مستقیم شروع کن، اگر نداری همین‌جا جایگزین را می‌بینی. بخش خودارزیابی بالای صفحه فقط تصویر کلی می‌دهد؛ خودارزیابی پایین صفحه یک نقطه شروع پیشنهادی می‌دهد؛ نتیجه، آزمون استاندارد تعیین سطح نیست.</p><ul class="sace-reqs"><li><b>از صفر شروع می‌کنی، اشکالی ندارد</b><span>ماژول ۱ از پایه‌های انگلیسی مهندسی شروع می‌کند؛ سطح فعلی‌ات را آزمون تشخیصی همین صفحه مشخص می‌کند.</span></li><li><b>روزی ۳۰ تا ۹۰ دقیقه (هرچقدر می‌توانی)</b><span>برنامه روزانه ۹۰ دقیقه‌ای پیشنهادی است؛ ۳۰ دقیقه پیوسته از ۹۰ دقیقه پراکنده بهتر است.</span></li><li><b>یک دفترچه واژگان + اینترنت گاه‌به‌گاه</b><span>واژه‌های هر ماژول را با مثال در دفترچه ثبت کن؛ ویدیو و GitHub برای تمرین شنیداری و همکاری لازم است.</span></li><li><b>گوشی برای ضبط صدا</b><span>تمرین گفتاری این مسیر با ضبط صدای خودت جلو می‌رود؛ نیازی به کلاس یا معلم نیست.</span></li></ul><div class="sace-meta"><span class="sace-tag">۸ ماژول، خودآموز، بدون آزمون ورودی</span><span class="sace-tag">خروجی نهایی: پورتفولیو + معرفی ۹۰ ثانیه‌ای</span><span class="sace-tag">تمرکز: مستندات، GitHub و ارتباط حرفه‌ای</span><span class="sace-tag">رایگان؛ روی همین دستگاه ذخیره می‌شود</span></div></section></div><section class="section" id="diagnostic"><p class="eyebrow">START HERE</p><h2>از کجا شروع می‌کنی؟</h2><div class="panel diagnostic"><label>سطح فعلی<select id="level"><option>A1–A2</option><option>B1</option><option>B2+</option><option>نمی‌دانم</option></select></label><label>زمان روزانه<select id="availability"><option value="30">۳۰ دقیقه</option><option value="60">۶۰ دقیقه</option><option value="90">۹۰ دقیقه</option><option value="120">۱۲۰ دقیقه</option></select></label><button class="btn" id="save-profile">ذخیره و شروع مسیر</button><p class="muted small">این نسخه ارزیابی خوداظهاری دارد، نه آزمون استاندارد تعیین سطح. داده‌ها فقط روی همین دستگاه ذخیره می‌شوند.</p></div><h2>در پایان چه چیزی داری؟</h2><div class="outcomes"><article>01 <b>English README</b><span>معرفی و راه‌اندازی پروژه</span></article><article>02 <b>Git workflow</b><span>commit، issue و pull request</span></article><article>03 <b>Error dictionary</b><span>۱۵ خطا و راه‌حل</span></article><article>04 <b>Project pitch</b><span>معرفی ۹۰ ثانیه‌ای پروژه</span></article></div><div class="sace-wrap"><section class="sace-diag" id="sace-diag" aria-label="خودارزیابی کوتاه مسیر" aria-live="polite"></section><section class="sace-next" id="next-steps"><p class="sace-eyebrow">WHERE TO CONTINUE</p><h2>از اینجا کجا ادامه بدهی؟ — محبوب‌ترین شاخه‌ها</h2><p class="sace-sub">پایان این مسیر، شروع یک کار واقعی است: خواندن مستندات، کار تیمی و ارایه پروژه. این شاخه‌ها پرکاربردترین ادامه‌های همین مسیرند.</p><div class="sace-links"><a class="sace-link" href="https://shaiinarab.github.io/sace-roadmap-linux/"><b>README انگلیسی برای پروژه‌هایت بنویس</b><span>همان پروژه‌های لینوکس و وب‌3 را با README حرفه‌ای انگلیسی منتشر کن.</span></a><a class="sace-link" href="https://shaiinarab.github.io/sace-roadmap-special-ops/"><b>در GitHub حرفه‌ای همکاری کن</b><span>issue، pull request و code review انگلیسی؛ پل به مسیر Special Ops.</span></a><a class="sace-link" href="https://shaiinarab.github.io/sace-roadmap-special-ops/"><b>مستندات فنی را مستقیم بخوان</b><span>دیگر منتظر ترجمه نمان؛ داک‌های رسمی لینوکس و پایتون را خودت بفهم.</span></a><a class="sace-link" href="https://shaiinarab.github.io/sace-roadmap-everyday-ai/"><b>با AI انگلیسی تمرین کن</b><span>از دستیار زبانی بخواه نقش معلم صبور را بازی کند و خطاهایت را ساده توضیح دهد.</span></a></div></section></div></section></main>`);document.querySelector<HTMLButtonElement>("#save-profile")!.onclick=()=>{state.level=(document.querySelector("#level") as HTMLSelectElement).value;state.availability=(document.querySelector("#availability") as HTMLSelectElement).value;save();location.hash="#roadmap"};window.SACE_DIAG_INIT?.()}
function weekCard(w:Week){
const tasks=w.days.map((d,i)=>{const id=w.week+"-"+i;return `<label class="task"><input type="checkbox" data-task="${id}" ${state.done.includes(id)?"checked":""}><span>روز ${i+1}: ${esc(d)}</span></label>`}).join("");
const resources=(w.resources||[]).map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" dir="ltr">${esc(r.title)}</a><p>${esc(r.purpose)}</p></li>`).join("");
const resourceBlock=resources?`<section class="resources"><h3>منابع اصلی</h3><ul aria-label="منابع پیشنهادی">${resources}</ul><p class="muted">پیوندها عمومی‌اند؛ دسترسی از ایران بررسی نشده است.</p></section>`:"";
const assessment=`<div class="assessment-grid"><article><b>Artifact · خروجی قابل بررسی</b><p>${esc(w.artifact)}</p></article><article><b>AI-free check · سنجش بدون AI</b><p>${esc(w.aiFreeCheck)}</p></article></div>`;
const prompt=esc(w.aiPrompt);
return `<details class="week" ${w.week===1?"open":""}><summary><span class="week-no">0${w.week}</span><span class="week-title"><b>${esc(w.title)}</b><small>${esc(w.topic)} · هدف پیشنهادی CEFR: ${esc(w.targetBand)} (غیررسمی)</small></span><span class="week-progress">${w.days.filter((_,i)=>state.done.includes(w.week+"-"+i)).length}/7</span></summary><div class="week-body"><p><b>هدف:</b> ${esc(w.objective)}</p><div class="four"><article><b>📖 Reading</b><p>${esc(w.read)}</p></article><article><b>🎧 Listening</b><p>${esc(w.listen)}</p></article><article><b>✍️ Writing</b><p>${esc(w.write)}</p></article><article><b>🎙️ Speaking</b><p>${esc(w.speak)}</p></article></div><p><b>Grammar / Function:</b> ${esc(w.grammar)}</p><p class="project"><b>Mini project:</b> ${esc(w.project)}</p>${assessment}${resourceBlock}<h3>برنامه ماژول‌محور</h3><div class="tasks">${tasks}</div><h3>واژگان کلیدی</h3><div class="chips">${w.vocab.map(v=>`<span><b dir="ltr">${esc(v[0])}</b> · ${esc(v[1])}</span>`).join("")}</div><div class="ai-prompt"><b>AI practice prompt</b><p dir="ltr">${prompt}</p><button class="copy" data-copy="${prompt}">کپی پرامپت</button></div></div></details>`
}
function roadmap(){shell(`<main class="section"><p class="eyebrow">THE ROADMAP</p><h1>نقشه راه <em>۸ ماژول‌ای</em></h1><p class="lead">هر ماژول یک موضوع فنی، چهار مهارت زبانی و یک خروجی قابل نمایش دارد.</p><div class="progress"><div><b>${pct()}٪</b><span>پیشرفت کل · ${completed()} از ${all} فعالیت</span></div><div class="bar"><i style="width:${pct()}%"></i></div></div><div>${weeks.map(weekCard).join("")}</div></main>`);document.querySelectorAll<HTMLInputElement>("[data-task]").forEach(el=>el.onchange=()=>{state.done=el.checked?[...state.done,el.dataset.task!]:state.done.filter(x=>x!==el.dataset.task);save();roadmap()})}
function daily(){shell(`<main class="section"><p class="eyebrow">DAILY SYSTEM</p><h1>۹۰ دقیقه، <em>با تمرکز.</em></h1><div class="daily-grid">${[["۲۰ دقیقه","Vocabulary","واژه‌ها را با جمله و مثال مرور کن."],["۲۰ دقیقه","Reading","مستندات یا README واقعی بخوان."],["۲۰ دقیقه","Listening","ویدیوی فنی کوتاه با زیرنویس انگلیسی."],["۱۵ دقیقه","Writing","خلاصه، issue یا توضیح کد بنویس."],["۱۵ دقیقه","Speaking","صدایت را ضبط کن و دوباره گوش بده."]].map(x=>`<article class="panel"><span>${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join("")}</div><section class="panel timer"><p class="eyebrow">FOCUS TIMER</p><strong id="clock">20:00</strong><div class="actions"><button class="btn" id="start">شروع</button><button class="btn secondary" id="pause">مکث</button><button class="btn secondary" id="reset">بازنشانی</button></div></section><section class="panel"><h3>ثبت مطالعه امروز</h3><label>دقیقه مطالعه<input id="minutes" type="number" min="1" max="600" value="90"></label><label>یادداشت کوتاه<input id="note" placeholder="امروز چه چیزی یاد گرفتم؟"></label><button class="btn" id="log">ثبت روزانه</button><p id="log-status" class="muted"></p></section></main>`);let seconds=1200,timer:number|undefined;const clock=document.querySelector("#clock")!;const paint=()=>clock.textContent=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;document.querySelector("#start")!.addEventListener("click",()=>{if(timer||seconds===0)return;timer=window.setInterval(()=>{seconds=Math.max(0,seconds-1);paint();if(!seconds){clearInterval(timer);timer=undefined;announce("زمان تمرکز به پایان رسید.")}},1000)});document.querySelector("#pause")!.addEventListener("click",()=>{if(timer)clearInterval(timer);timer=undefined;announce("تایمر متوقف شد.")});document.querySelector("#reset")!.addEventListener("click",()=>{if(timer)clearInterval(timer);timer=undefined;seconds=1200;paint()});document.querySelector("#log")!.addEventListener("click",()=>{state.logs.push({date:new Date().toISOString().slice(0,10),minutes:Number((document.querySelector("#minutes") as HTMLInputElement).value),note:(document.querySelector("#note") as HTMLInputElement).value});save();document.querySelector("#log-status")!.textContent="ثبت شد؛ اطلاعات فقط در مرورگر ذخیره شد."})}
function library(){const terms=weeks.flatMap(w=>w.vocab.map(v=>({en:v[0],fa:v[1],week:w.week})));shell(`<main class="section"><p class="eyebrow">TECHNICAL ENGLISH LIBRARY</p><h1>واژه‌های <em>کاربردی</em></h1><input class="search" id="filter" placeholder="جست‌وجو: commit، خطا، تابع..."><div class="vocab-grid">${terms.map(t=>`<article class="panel vocab" data-term="${esc((t.en+" "+t.fa).toLowerCase())}"><b dir="ltr">${esc(t.en)}</b><span>${esc(t.fa)}</span><small>ماژول ${t.week}</small><p dir="ltr">Example: I use ${esc(t.en)} in my project.</p></article>`).join("")}</div></main>`);document.querySelector<HTMLInputElement>("#filter")!.oninput=e=>{const q=(e.target as HTMLInputElement).value.toLowerCase();document.querySelectorAll<HTMLElement>(".vocab").forEach(el=>el.hidden=!el.dataset.term!.includes(q))}}
function practice(){shell(`<main class="section"><p class="eyebrow">PRACTICE LAB</p><h1>تمرین با <em>خروجی واقعی</em></h1><div class="practice-list"><article class="panel"><h3>۱. Commit message</h3><p>برای رفع مشکل ورود کاربر پیام commit بنویس. الگو: فعل امری + موضوع.</p><textarea data-draft="commit" placeholder="Fix login validation...">${esc(state.drafts.commit||"")}</textarea><p class="muted small">خودارزیابی: کوتاه، دقیق و فعل‌محور.</p></article><article class="panel"><h3>۲. گزارش خطا</h3><p>Expected behavior، Actual behavior و Steps to reproduce را کامل کن.</p><textarea data-draft="bug" placeholder="Expected: ...">${esc(state.drafts.bug||"")}</textarea></article><article class="panel"><h3>۳. معرفی پروژه</h3><p>در پنج جمله بگو پروژه چه می‌کند و با چه فناوری ساخته شده.</p><textarea data-draft="pitch" placeholder="My project is a...">${esc(state.drafts.pitch||"")}</textarea></article><article class="panel"><h3>۴. خواندن مستندات</h3><p dir="ltr">Run npm install to install the dependencies. Then run npm run dev to start the development server.</p><p>دو دستور را پیدا کن و تفاوت هدف آن‌ها را توضیح بده.</p></article></div></main>`);document.querySelectorAll<HTMLTextAreaElement>("[data-draft]").forEach(el=>el.addEventListener("input",()=>{state.drafts[el.dataset.draft!]=el.value;save()}))}
function dashboard(){shell(`<main class="section"><p class="eyebrow">YOUR LEARNING DATA</p><h1>داشبورد <em>پیشرفت</em></h1><div class="stats"><div><b>${pct()}٪</b><span>تکمیل مسیر</span></div><div><b>${completed()}/${all}</b><span>فعالیت تکمیل‌شده</span></div><div><b>${state.logs.reduce((n,l)=>n+l.minutes,0)}</b><span>دقیقه مطالعه ثبت‌شده</span></div></div><div class="panel"><h3>نمودار پیشرفت ماژول‌محور</h3><canvas id="weekly-chart" aria-label="نمودار پیشرفت ماژول‌محور"></canvas><h3>جزییات</h3>${weeks.map(w=>{const n=w.days.filter((_,i)=>state.done.includes(w.week+"-"+i)).length;return `<div class="week-bar"><span>ماژول ${w.week}</span><div class="bar"><i style="width:${n/7*100}%"></i></div><b>${Math.round(n/7*100)}٪</b></div>`}).join("")}</div><div class="panel"><h3>گزارش روزانه</h3>${state.logs.slice(-7).reverse().map(l=>`<p>${l.date} · ${l.minutes} دقیقه · ${esc(l.note)}</p>`).join("")||"<p class='muted'>هنوز گزارشی ثبت نشده است.</p>"}</div><button class="btn secondary" id="export">دریافت نسخه پشتیبان JSON</button></main>`);chart?.destroy();chart=new Chart(document.querySelector<HTMLCanvasElement>("#weekly-chart")!,{type:"bar",data:{labels:weeks.map(w=>"ماژول "+w.week),datasets:[{label:"فعالیت‌های تکمیل‌شده",data:weeks.map(w=>w.days.filter((_,i)=>state.done.includes(w.week+"-"+i)).length),backgroundColor:"#65e0bb"}]},options:{responsive:true,scales:{y:{beginAtZero:true,max:7,ticks:{stepSize:1}}},plugins:{legend:{display:false}}}});document.querySelector("#export")!.addEventListener("click",()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}));a.download="ce-english-progress.json";a.click();URL.revokeObjectURL(a.href)})}
function render(){const r=location.hash.slice(1);if(r==="roadmap")roadmap();else if(r==="daily")daily();else if(r==="library")library();else if(r==="practice")practice();else if(r==="dashboard")dashboard();else home();document.querySelectorAll<HTMLElement>("[data-copy]").forEach(b=>b.addEventListener("click",()=>navigator.clipboard?.writeText(b.dataset.copy||"").then(()=>b.textContent="کپی شد")))}
try{if(localStorage.getItem("ce-theme")==="light")document.documentElement.classList.add("light")}catch{}window.addEventListener("hashchange",render);render();
