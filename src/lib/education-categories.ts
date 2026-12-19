export type Bilingual = { en: string; ar: string };
export type EducationCategory = {
  slug: string;
  label: Bilingual;
  description: Bilingual;
  levels: { beginner: Bilingual; intermediate: Bilingual; advanced: Bilingual };
  quiz: { question: Bilingual; choices: Bilingual[]; answer: number; explanation: Bilingual };
};

// Educational outlines only—no live prices, trade calls, or performance claims.
export const educationCategories: EducationCategory[] = [
  {
    slug: 'forex', label: { en: 'Forex trading', ar: 'تداول الفوركس' },
    description: { en: 'Learn how currency pairs, quotes, sessions, spreads, and leverage work before you consider market exposure.', ar: 'تعرّف على أزواج العملات والتسعير والجلسات والسبريد والرافعة المالية قبل التفكير في التعرض للسوق.' },
    levels: {
      beginner: { en: 'Currency pairs, base and quote currencies, bid/ask, pips, and the role of market sessions.', ar: 'أزواج العملات والعملة الأساسية والمقابلة وسعرا البيع والشراء والنقاط ودور جلسات السوق.' },
      intermediate: { en: 'Compare macro drivers, liquidity conditions, and chart context; write scenarios with clear invalidation.', ar: 'قارن المحركات الاقتصادية وظروف السيولة وسياق الرسم البياني، واكتب سيناريوهات لها شروط إبطال واضحة.' },
      advanced: { en: 'Build a documented, testable process that accounts for leverage, costs, execution, and currency risk.', ar: 'ابنِ منهجاً موثقاً قابلاً للاختبار يراعي الرافعة والتكاليف والتنفيذ ومخاطر العملات.' },
    },
    quiz: { question: { en: 'In EUR/USD, which currency is the quote currency?', ar: 'في زوج EUR/USD، ما العملة المقابلة؟' }, choices: [{ en: 'EUR', ar: 'اليورو EUR' }, { en: 'USD', ar: 'الدولار USD' }, { en: 'Both are base currencies', ar: 'كلتاهما عملة أساسية' }], answer: 1, explanation: { en: 'EUR is the base currency and USD is the quote currency in EUR/USD.', ar: 'اليورو هو العملة الأساسية والدولار هو العملة المقابلة في EUR/USD.' } },
  },
  {
    slug: 'gold-trading', label: { en: 'Gold trading · XAU/USD', ar: 'تداول الذهب · XAU/USD' },
    description: { en: 'Study gold-market structure, contract conventions, macro context, and volatility without relying on live calls.', ar: 'ادرس بنية سوق الذهب ومواصفات العقود والسياق الاقتصادي والتقلب دون الاعتماد على توصيات مباشرة.' },
    levels: {
      beginner: { en: 'Understand XAU/USD notation, spot versus derivatives, contract size, and why broker specifications differ.', ar: 'افهم ترميز XAU/USD والذهب الفوري مقابل المشتقات وحجم العقد واختلاف مواصفات الوسطاء.' },
      intermediate: { en: 'Study how rates, currencies, liquidity, and event risk can shape gold-price behavior.', ar: 'ادرس كيف قد تؤثر أسعار الفائدة والعملات والسيولة ومخاطر الأحداث في سلوك سعر الذهب.' },
      advanced: { en: 'Create a scenario-based research and risk plan; validate assumptions against historical examples.', ar: 'أنشئ خطة بحث ومخاطر قائمة على السيناريوهات، واختبر افتراضاتك على أمثلة تاريخية.' },
    },
    quiz: { question: { en: 'What does XAU/USD conventionally represent?', ar: 'إلى ماذا يشير XAU/USD اصطلاحاً؟' }, choices: [{ en: 'Gold quoted in US dollars', ar: 'الذهب مسعّراً بالدولار الأمريكي' }, { en: 'A guaranteed gold return', ar: 'عائداً مضموناً على الذهب' }, { en: 'A live central-bank rate', ar: 'سعراً مباشراً للبنك المركزي' }], answer: 0, explanation: { en: 'XAU/USD is a market symbol for gold quoted against the US dollar; it is not a promise or a live price by itself.', ar: 'يرمز XAU/USD إلى الذهب مقابل الدولار الأمريكي، ولا يمثل وعداً أو سعراً مباشراً بذاته.' } },
  },
  {
    slug: 'crypto', label: { en: 'Cryptocurrency trading', ar: 'تداول العملات الرقمية' },
    description: { en: 'Explore crypto-market structure, custody, exchange mechanics, volatility, and operational risks.', ar: 'استكشف بنية سوق الأصول الرقمية والحفظ وآليات المنصات والتقلب والمخاطر التشغيلية.' },
    levels: {
      beginner: { en: 'Learn blockchain basics, tokens, exchanges, wallets, custody, and the difference between spot and derivatives.', ar: 'تعلّم أساسيات البلوك تشين والرموز والمنصات والمحافظ والحفظ والفرق بين السوق الفوري والمشتقات.' },
      intermediate: { en: 'Assess liquidity, market structure, funding mechanics, counterparty exposure, and event-driven volatility.', ar: 'قيّم السيولة وبنية السوق وآليات التمويل ومخاطر الطرف المقابل والتقلب المرتبط بالأحداث.' },
      advanced: { en: 'Document custody and operational controls alongside a research, scenario, and exposure-management process.', ar: 'وثّق ضوابط الحفظ والتشغيل إلى جانب منهج للبحث والسيناريوهات وإدارة التعرض.' },
    },
    quiz: { question: { en: 'What is a key risk of leaving assets on a trading platform?', ar: 'ما أحد المخاطر المهمة لإبقاء الأصول على منصة تداول؟' }, choices: [{ en: 'There is no counterparty risk', ar: 'لا توجد مخاطر طرف مقابل' }, { en: 'Platform, custody, and withdrawal risk', ar: 'مخاطر المنصة والحفظ والسحب' }, { en: 'Prices cannot change', ar: 'لا يمكن للأسعار أن تتغير' }], answer: 1, explanation: { en: 'Platforms and custodians can face operational, solvency, security, and withdrawal risks.', ar: 'قد تواجه المنصات والجهات الحافظة مخاطر تشغيلية ومالية وأمنية ومخاطر السحب.' } },
  },
  {
    slug: 'stocks', label: { en: 'Stocks trading', ar: 'تداول الأسهم' },
    description: { en: 'Learn equity-market basics, order types, corporate events, diversification, and the distinction between investing and trading.', ar: 'تعلّم أساسيات أسواق الأسهم وأنواع الأوامر وأحداث الشركات والتنويع والفرق بين الاستثمار والتداول.' },
    levels: {
      beginner: { en: 'Shares, exchanges, market capitalization, dividends, order types, and basic ownership risks.', ar: 'الأسهم والبورصات والقيمة السوقية والتوزيعات وأنواع الأوامر ومخاطر الملكية الأساسية.' },
      intermediate: { en: 'Read company disclosures, compare valuation measures carefully, and understand sector and liquidity context.', ar: 'اقرأ إفصاحات الشركات وقارن مقاييس التقييم بحذر وافهم سياق القطاع والسيولة.' },
      advanced: { en: 'Build a documented thesis and review process that considers concentration, drawdowns, and corporate actions.', ar: 'ابنِ أطروحة موثقة ومنهج مراجعة يراعي التركّز والتراجعات وإجراءات الشركات.' },
    },
    quiz: { question: { en: 'What can a company earnings report contain?', ar: 'ماذا قد يتضمن تقرير أرباح الشركة؟' }, choices: [{ en: 'Financial results and management commentary', ar: 'النتائج المالية وتعليقات الإدارة' }, { en: 'A guaranteed future share price', ar: 'سعراً مضموناً للسهم مستقبلاً' }, { en: 'A risk-free trade instruction', ar: 'تعليمة تداول بلا مخاطر' }], answer: 0, explanation: { en: 'Reports provide historical financial information and commentary, not a guarantee of future performance.', ar: 'تقدم التقارير معلومات مالية تاريخية وتعليقات، ولا تضمن الأداء المستقبلي.' } },
  },
  {
    slug: 'indices', label: { en: 'Indices trading', ar: 'تداول المؤشرات' },
    description: { en: 'Understand what an index measures, how constituents and weighting work, and how index products differ.', ar: 'افهم ما يقيسه المؤشر وكيف تعمل المكونات والأوزان والاختلاف بين المنتجات المرتبطة بالمؤشرات.' },
    levels: {
      beginner: { en: 'Index construction, constituents, weighting methods, benchmarks, and common index-linked products.', ar: 'بناء المؤشرات ومكوناتها وطرق الترجيح والمعايير والمنتجات الشائعة المرتبطة بالمؤشرات.' },
      intermediate: { en: 'Study breadth, sector concentration, rebalancing, macro sensitivity, and product-specific costs.', ar: 'ادرس اتساع السوق وتركيز القطاعات وإعادة الموازنة والحساسية الاقتصادية وتكاليف المنتجات.' },
      advanced: { en: 'Compare exposure methods and stress-test concentration, tracking, leverage, and gap risks.', ar: 'قارن طرق التعرض واختبر مخاطر التركّز والتتبع والرافعة والفجوات السعرية.' },
    },
    quiz: { question: { en: 'Does an index itself usually represent a directly owned share?', ar: 'هل يمثل المؤشر نفسه عادةً سهماً تملكه مباشرة؟' }, choices: [{ en: 'Yes, it is always one company share', ar: 'نعم، هو دائماً سهم شركة واحدة' }, { en: 'No, it is a measure/rule-based basket; products provide exposure', ar: 'لا، هو مقياس أو سلة بقواعد؛ والمنتجات توفر التعرض' }, { en: 'Yes, and it guarantees diversification', ar: 'نعم ويضمن التنويع' }], answer: 1, explanation: { en: 'An index is a calculation or benchmark. Funds and derivatives may track or reference it, with their own risks and costs.', ar: 'المؤشر مقياس أو معيار. وقد تتبعه صناديق أو مشتقات، ولكل منها مخاطر وتكاليف.' } },
  },
  {
    slug: 'technical-analysis', label: { en: 'Technical analysis', ar: 'التحليل الفني' },
    description: { en: 'Use charts as tools for describing historical price and volume—not as certainty about what comes next.', ar: 'استخدم الرسوم لوصف السعر والحجم التاريخيين، لا بوصفها يقيناً بشأن ما سيحدث لاحقاً.' },
    levels: {
      beginner: { en: 'Candles, timeframes, trend and range, support/resistance as zones, and chart limitations.', ar: 'الشموع والأطر الزمنية والاتجاه والنطاق والدعم والمقاومة كمناطق وحدود الرسوم.' },
      intermediate: { en: 'Combine structure, volatility, volume context, and explicit invalidation in a repeatable review.', ar: 'اجمع بنية السوق والتقلب وسياق الحجم وشروط الإبطال الواضحة في مراجعة قابلة للتكرار.' },
      advanced: { en: 'Specify and test chart rules across samples while accounting for costs, overfitting, and regime changes.', ar: 'حدّد قواعد الرسم واختبرها عبر عينات مع مراعاة التكاليف وفرط التكيّف وتغير الأنظمة.' },
    },
    quiz: { question: { en: 'What is the safest interpretation of a support zone?', ar: 'ما التفسير الأكثر حذراً لمنطقة دعم؟' }, choices: [{ en: 'A guaranteed floor', ar: 'حد أدنى مضمون' }, { en: 'A historical area of interest that can fail', ar: 'منطقة اهتمام تاريخية قد تفشل' }, { en: 'A promise to reverse', ar: 'وعد بانعكاس السعر' }], answer: 1, explanation: { en: 'Support is a descriptive area, not a guarantee; price can move through it.', ar: 'الدعم منطقة وصفية وليس ضماناً؛ فقد يتحرك السعر عبرها.' } },
  },
  {
    slug: 'fundamental-analysis', label: { en: 'Fundamental analysis', ar: 'التحليل الأساسي' },
    description: { en: 'Study economic, financial, and policy information while treating expectations and uncertainty carefully.', ar: 'ادرس المعلومات الاقتصادية والمالية والسياسات مع التعامل بحذر مع التوقعات وعدم اليقين.' },
    levels: {
      beginner: { en: 'Economic indicators, company statements, central-bank roles, and the difference between data and interpretation.', ar: 'المؤشرات الاقتصادية والقوائم المالية ودور البنوك المركزية والفرق بين البيانات وتفسيرها.' },
      intermediate: { en: 'Compare expectations with releases, map possible scenarios, and note what evidence would change a view.', ar: 'قارن التوقعات بالبيانات المنشورة وارسم سيناريوهات وحدد الأدلة التي قد تغير الرأي.' },
      advanced: { en: 'Build a source-cited research framework and account for revisions, uncertainty, and event risk.', ar: 'أنشئ إطار بحث موثق المصادر ويراعي المراجعات وعدم اليقين ومخاطر الأحداث.' },
    },
    quiz: { question: { en: 'Why can markets move even when an economic release is positive?', ar: 'لماذا قد تتحرك الأسواق رغم صدور بيانات اقتصادية إيجابية؟' }, choices: [{ en: 'Markets respond to expectations and context, not just a headline', ar: 'تتفاعل الأسواق مع التوقعات والسياق لا مع العنوان وحده' }, { en: 'Positive data always raises every asset', ar: 'البيانات الإيجابية ترفع كل الأصول دائماً' }, { en: 'Because market prices are fixed', ar: 'لأن أسعار السوق ثابتة' }], answer: 0, explanation: { en: 'The result may differ from expectations or be offset by other information; reactions are uncertain.', ar: 'قد تختلف النتيجة عن التوقعات أو تقابلها معلومات أخرى؛ وردود الفعل غير مؤكدة.' } },
  },
  {
    slug: 'price-action', label: { en: 'Price action', ar: 'حركة السعر' },
    description: { en: 'Describe observable price behavior and context without treating patterns as guaranteed forecasts.', ar: 'صِف سلوك السعر والسياق الملحوظين دون اعتبار الأنماط تنبؤات مضمونة.' },
    levels: {
      beginner: { en: 'Read candle structure, swing points, ranges, and the difference between observation and interpretation.', ar: 'اقرأ بنية الشموع ونقاط التأرجح والنطاقات والفرق بين الملاحظة والتفسير.' },
      intermediate: { en: 'Create a consistent context checklist and define alternative scenarios before reviewing a setup.', ar: 'أنشئ قائمة سياق ثابتة وحدد سيناريوهات بديلة قبل مراجعة أي إعداد.' },
      advanced: { en: 'Record, test, and review pattern definitions across instruments and conditions to reduce hindsight bias.', ar: 'سجّل تعريفات الأنماط واختبرها وراجعها عبر أدوات وظروف متعددة للحد من تحيز الإدراك اللاحق.' },
    },
    quiz: { question: { en: 'What helps reduce hindsight bias when studying a chart?', ar: 'ما الذي يساعد على الحد من تحيز الإدراك اللاحق عند دراسة الرسم؟' }, choices: [{ en: 'Write observations and rules before seeing the outcome', ar: 'تدوين الملاحظات والقواعد قبل معرفة النتيجة' }, { en: 'Only review winning examples', ar: 'مراجعة الأمثلة الرابحة فقط' }, { en: 'Change rules after every candle', ar: 'تغيير القواعد بعد كل شمعة' }], answer: 0, explanation: { en: 'Predefining observations and reviewing a broad sample helps limit hindsight and selection bias.', ar: 'يساعد تحديد الملاحظات مسبقاً ومراجعة عينة واسعة على تقليل تحيز الإدراك والاختيار.' } },
  },
  {
    slug: 'smart-money-concepts', label: { en: 'Smart Money Concepts (SMC)', ar: 'مفاهيم الأموال الذكية (SMC)' },
    description: { en: 'Examine SMC vocabulary as one interpretive chart framework. Its labels are not proof of institutional intent or predictive edge.', ar: 'استكشف مصطلحات SMC كإطار تفسيري للرسوم. لا تثبت تسمياته نوايا المؤسسات ولا تضمن أفضلية تنبؤية.' },
    levels: {
      beginner: { en: 'Define commonly used terms—swing structure, liquidity pools, imbalance, and order blocks—as hypotheses.', ar: 'عرّف المصطلحات الشائعة مثل بنية التأرجح ومناطق السيولة والاختلال وكتل الأوامر بوصفها فرضيات.' },
      intermediate: { en: 'Write objective criteria for each concept and compare interpretations with alternative explanations.', ar: 'اكتب معايير موضوعية لكل مفهوم وقارن التفسيرات بتفسيرات بديلة.' },
      advanced: { en: 'Backtest clearly defined rules, include failed cases, and check for look-ahead and selection bias.', ar: 'اختبر القواعد المحددة بوضوح، وأدرج حالات الفشل، وافحص تحيز النظر إلى المستقبل والاختيار.' },
    },
    quiz: { question: { en: 'How should an SMC label such as “order block” be treated?', ar: 'كيف ينبغي التعامل مع مصطلح SMC مثل «كتلة الأوامر»؟' }, choices: [{ en: 'As a guaranteed institutional footprint', ar: 'كأثر مؤسسي مضمون' }, { en: 'As a hypothesis requiring precise definition and testing', ar: 'كفرضية تحتاج إلى تعريف دقيق واختبار' }, { en: 'As proof of future direction', ar: 'كدليل على الاتجاه المستقبلي' }], answer: 1, explanation: { en: 'SMC terminology is an analytical interpretation; it should be defined and tested, not treated as verified intent.', ar: 'مصطلحات SMC تفسيرات تحليلية؛ ينبغي تعريفها واختبارها لا اعتبارها نوايا مؤكدة.' } },
  },
  {
    slug: 'risk-management', label: { en: 'Risk management', ar: 'إدارة المخاطر' },
    description: { en: 'Learn to identify exposure, size positions cautiously, and plan for losses before considering potential gains.', ar: 'تعلّم تحديد التعرض وحجم المراكز بحذر والتخطيط للخسائر قبل التفكير في المكاسب المحتملة.' },
    levels: {
      beginner: { en: 'Risk per idea, stop distance, account exposure, leverage, and why losses are part of uncertain markets.', ar: 'مخاطر الفكرة ومسافة الوقف والتعرض والرافعة ولماذا تعد الخسائر جزءاً من الأسواق غير اليقينية.' },
      intermediate: { en: 'Use position-sizing math, portfolio limits, correlation awareness, and scenario-based loss estimates.', ar: 'استخدم حساب حجم المركز وحدود المحفظة والانتباه للارتباط وتقدير الخسائر وفق السيناريوهات.' },
      advanced: { en: 'Review drawdowns, tail risks, execution gaps, and rules for reducing or pausing exposure.', ar: 'راجع التراجعات ومخاطر الذيل وفجوات التنفيذ وقواعد خفض التعرض أو إيقافه.' },
    },
    quiz: { question: { en: 'Why define potential loss before entering a trade?', ar: 'لماذا نحدد الخسارة المحتملة قبل الدخول في صفقة؟' }, choices: [{ en: 'To guarantee the trade outcome', ar: 'لضمان نتيجة الصفقة' }, { en: 'To keep exposure within a deliberate limit', ar: 'لإبقاء التعرض ضمن حد مقصود' }, { en: 'To remove market risk', ar: 'لإزالة مخاطر السوق' }], answer: 1, explanation: { en: 'Predefining risk helps limit exposure; it cannot eliminate risk or guarantee an outcome.', ar: 'يساعد تحديد المخاطر مسبقاً على ضبط التعرض، لكنه لا يلغي المخاطر أو يضمن نتيجة.' } },
  },
  {
    slug: 'trading-psychology', label: { en: 'Trading psychology', ar: 'علم نفس التداول' },
    description: { en: 'Build reflective habits for uncertainty, decision-making, and emotional regulation—not promises of perfect discipline.', ar: 'طوّر عادات مراجعة للتعامل مع عدم اليقين واتخاذ القرار وتنظيم الانفعالات، دون وعود بانضباط مثالي.' },
    levels: {
      beginner: { en: 'Recognize common cognitive biases, emotional triggers, and the difference between process and outcome.', ar: 'تعرّف على الانحيازات الذهنية والمحفزات العاطفية والفرق بين العملية والنتيجة.' },
      intermediate: { en: 'Use pre-commitment checklists, decision journals, breaks, and review routines to notice patterns.', ar: 'استخدم قوائم الالتزام المسبق وسجلات القرار والاستراحات والمراجعة لملاحظة الأنماط.' },
      advanced: { en: 'Evaluate behavior over meaningful samples and set boundaries for fatigue, stress, and loss periods.', ar: 'قيّم السلوك عبر عينات ذات معنى وضع حدوداً للإرهاق والضغط وفترات الخسارة.' },
    },
    quiz: { question: { en: 'What does a decision journal help you evaluate?', ar: 'ما الذي يساعدك سجل القرارات على تقييمه؟' }, choices: [{ en: 'The quality of the process as well as outcomes', ar: 'جودة العملية إلى جانب النتائج' }, { en: 'A way to prevent all losses', ar: 'وسيلة لمنع كل الخسائر' }, { en: 'A guaranteed profitable mindset', ar: 'عقلية ربحية مضمونة' }], answer: 0, explanation: { en: 'A journal can help separate decision quality from a single uncertain outcome.', ar: 'قد يساعد السجل على فصل جودة القرار عن نتيجة واحدة غير مؤكدة.' } },
  },
  {
    slug: 'strategies-backtesting', label: { en: 'Strategies & backtesting', ar: 'الاستراتيجيات والاختبار التاريخي' },
    description: { en: 'Develop clear, falsifiable rules and learn what historical testing can—and cannot—tell you.', ar: 'طوّر قواعد واضحة قابلة للدحض وتعلّم ما يمكن وما لا يمكن أن يخبرك به الاختبار التاريخي.' },
    levels: {
      beginner: { en: 'Turn a trading idea into explicit entry, exit, and invalidation rules with no hidden discretion.', ar: 'حوّل فكرة التداول إلى قواعد صريحة للدخول والخروج والإبطال دون قرارات مخفية.' },
      intermediate: { en: 'Use representative samples, account for costs and slippage, and separate development from validation data.', ar: 'استخدم عينات ممثلة واحتسب التكاليف والانزلاق وافصل بيانات التطوير عن التحقق.' },
      advanced: { en: 'Audit robustness, regime sensitivity, multiple testing, and forward-testing limitations before any real exposure.', ar: 'دقّق المتانة وحساسية الأنظمة والاختبارات المتعددة وحدود الاختبار المستقبلي قبل أي تعرض حقيقي.' },
    },
    quiz: { question: { en: 'What is a common danger of repeatedly tuning rules to one historical sample?', ar: 'ما الخطر الشائع من ضبط القواعد مراراً على عينة تاريخية واحدة؟' }, choices: [{ en: 'Overfitting', ar: 'فرط التكيّف' }, { en: 'Guaranteed robustness', ar: 'متانة مضمونة' }, { en: 'Removing all uncertainty', ar: 'إزالة كل عدم اليقين' }], answer: 0, explanation: { en: 'Overfitted rules can describe past noise and fail on unseen data.', ar: 'قد تصف القواعد المفرطة التكيّف ضجيجاً تاريخياً وتفشل على بيانات جديدة.' } },
  },
  {
    slug: 'tools-indicators', label: { en: 'Trading tools & indicators', ar: 'أدوات ومؤشرات التداول' },
    description: { en: 'Understand what charting tools and indicators calculate, their assumptions, and their limits.', ar: 'افهم ما تحسبه أدوات الرسوم والمؤشرات وافتراضاتها وحدودها.' },
    levels: {
      beginner: { en: 'Read axes and scales; learn moving averages, volatility measures, and basic chart-tool settings.', ar: 'اقرأ المحاور والمقاييس وتعلّم المتوسطات المتحركة ومقاييس التقلب وإعدادات الرسوم الأساسية.' },
      intermediate: { en: 'Compare lagging and descriptive tools, avoid redundant signals, and document parameter choices.', ar: 'قارن الأدوات المتأخرة والوصفية وتجنب الإشارات المتكررة ووثّق اختيارات الإعدادات.' },
      advanced: { en: 'Validate tools across instruments and regimes, test sensitivity, and distinguish measurement from prediction.', ar: 'تحقق من الأدوات عبر الأصول والأنظمة واختبر حساسيتها وميّز القياس عن التنبؤ.' },
    },
    quiz: { question: { en: 'What is a moving average primarily?', ar: 'ما المتوسط المتحرك في الأساس؟' }, choices: [{ en: 'A smoothed calculation from past prices', ar: 'حساب مُنعّم لأسعار سابقة' }, { en: 'A guaranteed future price', ar: 'سعر مستقبلي مضمون' }, { en: 'A measure with no lag', ar: 'مقياس بلا تأخر' }], answer: 0, explanation: { en: 'A moving average summarizes past observations and necessarily reflects historical data.', ar: 'يلخص المتوسط المتحرك ملاحظات سابقة ويعتمد بالضرورة على بيانات تاريخية.' } },
  },
  {
    slug: 'automated-trading', label: { en: 'Automated trading & robots', ar: 'التداول الآلي والروبوتات' },
    description: { en: 'Learn how rule-based automation works, how to evaluate software, and why automation cannot remove trading risk.', ar: 'تعلّم آلية الأنظمة القائمة على القواعد وكيفية تقييم البرامج ولماذا لا يزيل التشغيل الآلي مخاطر التداول.' },
    levels: {
      beginner: { en: 'Understand rules, inputs, orders, platform permissions, and the difference between automation and intelligence.', ar: 'افهم القواعد والمدخلات والأوامر وصلاحيات المنصة والفرق بين الأتمتة والذكاء.' },
      intermediate: { en: 'Review testing assumptions, broker connectivity, failure modes, logs, security, and demo environments.', ar: 'راجع افتراضات الاختبار والاتصال بالوسيط وأنماط الفشل والسجلات والأمان وبيئات التجربة.' },
      advanced: { en: 'Design monitoring, kill switches, version control, independent validation, and operational-risk limits.', ar: 'صمّم المراقبة ومفاتيح الإيقاف وضبط الإصدارات والتحقق المستقل وحدود المخاطر التشغيلية.' },
    },
    quiz: { question: { en: 'Does automating a strategy guarantee better results?', ar: 'هل تضمن أتمتة استراتيجية نتائج أفضل؟' }, choices: [{ en: 'Yes, because software cannot fail', ar: 'نعم، لأن البرامج لا تفشل' }, { en: 'No; software, data, execution, and market risks remain', ar: 'لا؛ تظل مخاطر البرامج والبيانات والتنفيذ والسوق قائمة' }, { en: 'Yes, if it uses an indicator', ar: 'نعم، إذا استخدمت مؤشراً' }], answer: 1, explanation: { en: 'Automation changes how rules are executed; it does not guarantee an edge or remove technical and market risks.', ar: 'تغير الأتمتة طريقة تنفيذ القواعد، لكنها لا تضمن أفضلية ولا تزيل المخاطر التقنية والسوقية.' } },
  },
];

export const educationCategoryBySlug = Object.fromEntries(educationCategories.map((category) => [category.slug, category])) as Record<string, EducationCategory>;
