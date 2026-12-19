export const navItems = [
  { href:'/academy', en:'Free academy', ar:'الأكاديمية المجانية' },
  { href:'/videos', en:'Free video lessons', ar:'دروس فيديو مجانية' },
  { href:'/blog', en:'Articles', ar:'المقالات' },
  { href:'/glossary', en:'Glossary', ar:'المسرد' },
  { href:'/tools', en:'Risk tools', ar:'أدوات المخاطر' },
  { href:'/exness', en:'Broker information', ar:'معلومات الوسيط' }
];
export const courses = [
 { id:'foundations', level:'01 / FOUNDATIONS', title:'The market, made clear.', ar:'افهم الأسواق من الأساس', arDescription:'كوّن فهماً متيناً لآلية عمل الأسواق المالية والعوامل التي تحرك الأسعار ومصادر المخاطر.', description:'Build a durable understanding of how financial markets work, what moves price, and where risk begins.', tag:'BEGINNER', lessons:12, duration:'4.5 hours', image:'photo-1611974789855-9c2a0a7236a3' },
 { id:'technical', level:'02 / TECHNICAL ANALYSIS', title:'Read the story in price.', ar:'اقرأ قصة حركة السعر', arDescription:'طوّر منهجاً واضحاً لقراءة الرسوم البيانية باستخدام بنية السوق والاتجاه والمستويات.', description:'Develop a repeatable chart-reading process using structure, trend, and key levels—not predictions.', tag:'INTERMEDIATE', lessons:18, duration:'7 hours', image:'photo-1642543348745-03b1219733d9' },
 { id:'risk', level:'03 / RISK & EXECUTION', title:'Protect your edge.', ar:'احمِ ميزتك في السوق', arDescription:'تعلّم تحديد حجم الصفقة والتخطيط وإدارة عدم اليقين بانضباط ووعي.', description:'Position sizing, trade planning, and the discipline to manage uncertainty with intention.', tag:'ADVANCED', lessons:14, duration:'5 hours', image:'photo-1460925895917-afdab827c52f' }
];
export type LessonItem={id:string;title:string;title_ar?:string;category:string;category_ar?:string;duration:string;kind:string;description:string;description_ar?:string;video:string;video_provider?:'youtube'|'private';video_id?:string|null;video_url?:string|null;thumbnail_url?:string|null;image:string;course_id?:string;position?:number};
export const isValidYoutubeVideoId=(value:unknown):value is string=>typeof value==='string'&&/^[A-Za-z0-9_-]{11}$/.test(value);
export function extractYoutubeVideoId(value:unknown):string|null{if(isValidYoutubeVideoId(value))return value;if(typeof value!=='string'||value.length>2048)return null;try{const url=new URL(value);if(url.protocol!=='https:')return null;const host=url.hostname.toLowerCase().replace(/^www\./,'');if(!['youtube.com','m.youtube.com','youtube-nocookie.com','youtu.be'].includes(host))return null;let candidate='';if(host==='youtu.be')candidate=url.pathname.split('/').filter(Boolean)[0]||'';else if(url.pathname==='/watch')candidate=url.searchParams.get('v')||'';else{const parts=url.pathname.split('/').filter(Boolean);if(['embed','shorts','live','v'].includes(parts[0]||''))candidate=parts[1]||''}return isValidYoutubeVideoId(candidate)?candidate:null}catch{return null}}
export const lessons:LessonItem[] = [
 {id:'market-structure', title:'A map of market structure', category:'Market foundations', duration:'12:48', kind:'YouTube', description:'Learn to distinguish a trend from a range and use structure as context, never as certainty.', video:'', image:'photo-1611974789855-9c2a0a7236a3'},
 {id:'risk-first', title:'Risk comes before reward', category:'Risk management', duration:'09:32', kind:'YouTube', description:'A practical framework for defining risk before considering any potential outcome.', video:'', image:'photo-1551288049-bebda4e38f71'},
 {id:'gold-session', title:'Gold: sessions and volatility', category:'Gold trading', duration:'16:05', kind:'YouTube', description:'Explore how session overlap can influence XAU/USD volatility and why context matters.', video:'', image:'photo-1610375461246-83df859d849d'},
 {id:'journal', title:'Build a useful trading journal', category:'Trading process', duration:'11:21', kind:'YouTube', description:'Turn observations into a review habit with a simple, process-focused journal.', video:'', image:'photo-1460925895917-afdab827c52f'},
 ...[
  'Q9xxS2uED2g','1G1liP9JQdU','H7N6jnJfkRM','hQcU-5-Nyrw',
  'gnjiuWZ3xJE','aXMBPTVabi4','1Gfms_eUA_U','yFm8NnyFPh4'
 ].map((videoId,index)=>({
  id:`youtube-lesson-${String(index+1).padStart(2,'0')}`,
  title:`Trading Lesson ${String(index+1).padStart(2,'0')}`,
  title_ar:`درس تداول ${String(index+1).padStart(2,'0')}`,
  category:'general',category_ar:'تعليم تداول عام',duration:'—',kind:'YouTube',
  description:'Placeholder: review this video and replace this description with verified lesson details.',
  description_ar:'نص مؤقت: راجع الفيديو واستبدل هذا الوصف بتفاصيل تعليمية تم التحقق منها.',
  video:videoId,video_provider:'youtube' as const,video_id:videoId,
  image:'photo-1611974789855-9c2a0a7236a3'
 }))
];
export type ArticleItem={category:string;category_ar?:string;title:string;title_ar?:string;date:string;description:string;description_ar?:string;body?:string;image:string};
export const articles:ArticleItem[] = [
 {category:'FOUNDATIONS', title:'The difference between a plan and a prediction', date:'8 min read', description:'A robust trading plan does not need to know what happens next. It needs to know what you will do in either case.', image:'photo-1454165804606-c3d57bc86b40'},
 {category:'GOLD', title:'What makes gold move? A framework for learners', date:'6 min read', description:'A grounded introduction to the macroeconomic forces that can shape the price of gold.', image:'photo-1610375461246-83df859d849d'},
 {category:'RISK', title:'Position sizing: the quiet foundation of consistency', date:'5 min read', description:'Why the size of a position matters more than the confidence behind an idea.', image:'photo-1551288049-bebda4e38f71'}
];
export const features = [
 {n:'01',title:'Learn with structure',text:'A clear path from first principles to thoughtful execution.'},
 {n:'02',title:'Practice with purpose',text:'Tools and examples that help you build a repeatable process.'},
 {n:'03',title:'Think in probabilities',text:'A risk-first perspective—because no outcome is guaranteed.'}
];
