/**
 * Arabic product-page copy.
 *
 * Written in Modern Standard Arabic, matching the register already used by the
 * seven-page pilot in app/(arabic): the buyer being addressed is a brand owner
 * in the Gulf, not a translator. Three things a translated template gets wrong:
 *
 * 1. Word order. Arabic is VSO, adjectives follow the noun and agree with it in
 *    gender, so an English clause cannot be mapped across word for word.
 * 2. Numbers. The weight is written "320 gsm" because that is what the trade
 *    writes; spelling it out in Arabic letters makes the page look localised
 *    badly rather than well.
 * 3. Gender agreement. A garment noun drags its own gender onto every adjective
 *    ("هذا الهودي" but "هذه القطعة"), so the noun is set as a lead-in label and
 *    the sentences talk about "هذا الموديل", which is masculine and safe for
 *    every shelf.
 *
 * The pools are as deep as the English ones — two styles at the same weight must
 * still read differently, or the Arabic pages come back as near-duplicates the
 * way the English ones did before 2026-11-16.
 */
import type { Product } from "@/app/(site)/products/data";
import { cleanValue, firstValue, weightNumber, type NarrativeLocale, type PickFn } from "./types";

const NOUN: Record<string, string> = {
  "t-shirts": "تي شيرت",
  hoodies: "هودي",
  pants: "بنطال",
  denim: "قطعة دنيم",
  shirt: "قميص",
  dresses: "فستان",
  sweater: "قطعة تريكو",
  sleepwear: "ملابس نوم",
  swimwear: "ملابس سباحة",
  jersey: "قميص رياضي",
  "kids-wear": "ملابس أطفال",
  baby: "ملابس مواليد",
  accessories: "غطاء رأس",
  "fishing-shirt": "قميص صيد",
};

const SUB_NOUN: Record<string, string> = {
  "short-sleeve": "تي شيرت بأكمام قصيرة",
  "long-sleeve": "تي شيرت بأكمام طويلة",
  "tank-top": "تي شيرت بدون أكمام",
  polo: "قميص بولو",
  shorts: "شورت",
  sweatpants: "بنطال رياضي",
  "pullover-hoodie": "هودي بدون سحّاب",
  "zip-up-hoodie": "هودي بسحّاب",
  "crewneck-sweatshirt": "سويت شيرت برقبة دائرية",
};

/* Material names are translated because the buyer reads them; the percentage and
   the order stay as recorded. Anything unmapped is left untouched. */
const MATERIAL: [RegExp, string][] = [
  [/cotton\s*\/\s*polyester/gi, "قطن/بوليستر"],
  [/polyester\s*\/\s*cotton/gi, "بوليستر/قطن"],
  [/cotton\s*\/\s*spandex/gi, "قطن/إلاستان"],
  [/cotton\s*\/\s*elastane/gi, "قطن/إلاستان"],
  [/french\s+terry/gi, "تيري فرنسي"],
  [/cotton/gi, "قطن"],
  [/polyester/gi, "بوليستر"],
  [/spandex|elastane/gi, "إلاستان"],
  [/viscose|rayon/gi, "فيسكوز"],
  [/linen/gi, "كتان"],
  [/wool/gi, "صوف"],
  [/silk/gi, "حرير"],
  [/acrylic/gi, "أكريليك"],
  [/bamboo/gi, "بامبو"],
  [/cashmere/gi, "كشمير"],
  [/nylon/gi, "نايلون"],
  [/modal/gi, "مودال"],
];

const arMaterial = (value: string) => {
  let out = value;
  for (const [pattern, replacement] of MATERIAL) out = out.replace(pattern, replacement);
  return out.replace(/%\s*/g, "% ").replace(/\s{2,}/g, " ").trim();
};

/* Attribute values arrive in English. Map the ones a buyer reads; leave the rest
   so a value we have not listed never becomes a wrong claim. */
const TERM: Record<string, string> = {
  oversized: "واسعة",
  boxy: "مربّعة",
  regular: "عادية",
  relaxed: "مريحة",
  slim: "ضيقة",
  straight: "مستقيمة",
  solid: "سادة",
  washed: "مغسولة",
  vintage: "عتيقة",
  distressed: "مستهلكة",
  men: "رجالي",
  women: "نسائي",
  unisex: "للجنسين",
  kids: "أطفال",
  casual: "يومي",
  sport: "رياضي",
  street: "ستريت",
  work: "عمل",
};

const term = (value: string) => {
  const key = value.trim().toLowerCase();
  return TERM[key] ?? arMaterial(value);
};

/** "50 pcs" → "50 قطعة"; anything unexpected passes through unchanged. */
const arMoq = (value: string) =>
  value.replace(/(\d[\d.,]*)\s*pcs?\b/gi, "$1 قطعة").replace(/(\d[\d.,]*)\s*days?\b/gi, "$1 يومًا");

const arLead = (value: string) =>
  value.replace(/(\d+)\s*-\s*(\d+)\s*days?/gi, "$1–$2 يومًا").replace(/(\d+)\s*days?/gi, "$1 يومًا");

function weightParagraph(weight: number, noun: string, material: string): string {
  const w = weight;

  if (w < 180) {
    return `${noun} بوزن ${w} gsm: قماش خفيف، وعلى هذا الموديل يعني الانسدال لا البنية — يتبع الجسم، ويجفّ سريعًا، وينطوي إلى حجم صغير. الخفّة هي الرقم الذي يخطئ فيه المشترون أكثر من غيره: ${material} بوزن ${w} gsm وبوزن ${w + 30} gsm يتصرّفان بعد أول غسلة كخامتين مختلفتين. احسم الوزن على عيّنة تلمسها بيدك قبل أن تلتزم بلون للإنتاج.`;
  }
  if (w < 220) {
    return `${noun} بوزن ${w} gsm: هذا هو نطاق الطقس الحار المعتاد — ثقيل بما يكفي ليثبت خط الرقبة والحاشية، وخفيف بما يكفي لطقس الصيف دون أن يبدو طبقة إضافية. ولأن هذا الوزن هو الأكثر طلبًا، فهو أيضًا الذي يخفي فرق 20 gsm لأطول وقت: اسأل عن الوزن النهائي بعد الغسل لا قبله، وافحصه على عيّنة من ${material} لا على صورة.`;
  }
  if (w < 260) {
    return `${noun} بوزن ${w} gsm: وزن متوسط. يحمل شكلًا دون أن ينفصل عن الجسم، ولهذا يصلح لمعظم أشهر السنة في الأسواق المعتدلة. الفرق بين ${w} و${w + 20} gsm يظهر في الحاشية والكتف أكثر من أي مكان آخر — الخامة الأثقل تنزل باستقامة، والأخف تلين. احسم ذلك قبل تدريج الباترون.`;
  }
  if (w < 320) {
    return `${noun} بوزن ${w} gsm: هذا وزن ثقيل، والوزن الثقيل يغيّر الصورة الظلية أكثر مما يغيّرها أي تشطيب. القماش يتدلّى باستقامة بدل أن يتبع الجسم، ولهذا يجب أن يُقصّ الكتف المنسدل وعرض الجسم على هذا الوزن تحديدًا. المشترون يطلبون هذا الوزن عندما يجب أن تُقرأ القصّة من مسافة. أكّد الوزن بعد الغسل: ${material} بوزن ${w} gsm قد يأتي أخفّ بشكل ملموس بعده.`;
  }
  if (w < 380) {
    return `${noun} بوزن ${w} gsm: هذا هو نطاق الفليس الأساسي — الوزن الذي تستقرّ عليه معظم برامج العلامات الخاصة، لأنه يحمل شكلًا مربّعًا أو مستقيمًا دون أن يصبح قطعة شتوية فقط. البنية هنا تأتي من القماش نفسه، ولهذا يمكن أن يبقى الباترون بسيطًا: جسم نظيف، وياقة مضلّعة سليمة، وحزام خصر لا يزال مشدودًا بعد موسم. أرسل قطعة مرجعية فنطابق الملمس لا الرقم وحده.`;
  }
  if (w < 450) {
    return `${noun} بوزن ${w} gsm: قماش ثقيل ينفصل عن الجسم ويحمل صورة ظلية واسعة أو مربّعة من نفسه — الشكل في الخامة لا في البطانة. على هذا الموديل يعني أن الساق أو الجسم يبقى حيث يُوضع، وهذا بالضبط سبب انتقال المشترين من 350 gsm إلى أعلى. ويعني أيضًا أن الحواشي وحزام الخصر يجب أن تُبنى لهذا الوزن، وإلا خرجت القطعة عن شكلها بعد الغسل.`;
  }
  return `${noun} بوزن ${w} gsm: هذا أعلى نطاق لدينا — كثيف ومبنيّ وثقيل بشكل لا يُخطئه اليد. القماش بهذا الوزن لا ينسدل بل يثبت، ولهذا يناسب الأرجل الواسعة والأجسام المربّعة والقطع التي يكون الوزن فيها هو التصميم. وهو أيضًا الأبطأ في الإنتاج: القماش الأثقل يعني خياطة أبطأ ودورات غسل أطول، ونؤكّد الجدول قبل أن تلتزم لا بعده.`;
}

const WEIGHT_NOTES = [
  "اسأل عن الوزن النهائي بعد الغسل لا عن وزن القماش الخام — فليس بوزن 350 gsm قد يقترب من 330 بعد الغسل والتجفيف.",
  "الانكماش يُضبط في مرحلة التشطيب لا في الباترون. نُقلّص مسبقًا وفق هدفك ونؤكّد التفاوت كتابةً قبل الإنتاج.",
  "الملمس عند هذا الوزن يعتمد على نمرة الغزل والتفليش أكثر من الرقم نفسه، ولهذا قد تفصل موسمًا كاملًا بين عيّنتين بالوزن ذاته.",
  "إن كنت تطابق قطعة منافس، أرسلها فنستخرج منها الوزن ونمرة الغزل وكثافة الغرزة بدل التخمين من صفحة منتج.",
  "ثبات اللون في الطلب الكمي يأتي من دفعة صباغة واحدة؛ وإن قُسّم الطلب على دفعتين سيظهر ذلك عند الحواشي تحت إضاءة المتجر.",
  "فرق التكلفة بين هذا الوزن والنطاق الذي تحته في الغزل لا في الخياطة، ولهذا يتحرّك السعر عندما يتحرّك الوزن.",
  "قد يعطي مصنعان الرقم نفسه ويسلّمانك قماشين يفصل بينهما درجة كاملة، ولهذا نعمل على العيّنة المقيسة لا على ملصق اللفّة.",
  "الرقم في ورقة المصنع يُؤخذ قبل التشطيب. ما يصل إلى العميل هو الوزن الذي نجا من الغسل والتجفيف والكيّ بالأسطوانات.",
  "تحت 200 gsm تصبح نمرة الغزل أهم من الرقم نفسه — نمرة أنعم بالوزن ذاته تُحسّ أخفّ وتُلبس أبرد في الرطوبة.",
  "فوق 320 gsm يجب أن يتغيّر خيط الخياطة مع القماش. إن أُغفل ذلك تتجعّد الحواشي عند أول غسل ولا تستوي بعدها أبدًا.",
  "عندما يجب أن تحمل القطعة طباعة دون أن تنفذ إلى الخلف، فالحدّ الأدنى تحدّده الحبرة لا القصّة. نختبر التوليفة قبل أن تدخل عرض السعر.",
  "الوزن يحرّك الشحن بقدر ما يحرّك التكلفة: القماش الأثقل يعني قطعًا أقل في الكرتون، وهذا يحرّك السعر النهائي أكثر مما يوحي سعر القطعة.",
];

function specSentence(product: Product, pick: PickFn): string | null {
  const material = cleanValue(product.intro?.Material) ?? cleanValue(product.fabric);
  const sizes = cleanValue(product.sizes) ?? cleanValue(product.intro?.Size);

  if (!material && !sizes) return null;

  const bits: string[] = [];
  if (material) bits.push(arMaterial(material));
  if (sizes) bits.push(`مقاسات ${sizes}`);

  /* The feature note in the record is English source text; it is left out of the
     Arabic sentence rather than pasted in, so the page never reads half-translated.
     The spec table still shows it as data. */
  return pick(
    [
      `ما في ورقة المواصفات: ${bits.join("، ")}.`,
      `القطعة مسجّلة بـ${bits.join("، ")}.`,
      `السجل يذكر ${bits.join("، ")}.`,
      `الإنتاج يعمل وفق ${bits.join("، ")}.`,
      `المواصفة المعتمدة هي ${bits.join("، ")}.`,
      `ورقة الخط تعطي ${bits.join("، ")}.`,
    ],
    "spec",
  );
}

function cutParagraph(product: Product, pick: PickFn): string | null {
  const fit = product.attrs?.fit?.filter(Boolean) ?? [];
  const look = product.attrs?.look?.filter(Boolean) ?? [];
  const composition = product.attrs?.composition?.filter(Boolean) ?? [];
  const intendedFor = firstValue(product.attrs?.for);
  const occasion = firstValue(product.attrs?.occasion);
  const fabric = product.attrs?.fabric?.filter(Boolean) ?? [];

  const parts: string[] = [];
  if (fit.length) parts.push(`قصّة ${fit.map(term).join(" و")}`);
  if (look.length) parts.push(`تشطيب ${look.map(term).join(" و")}`);
  if (composition.length) parts.push(`خامة ${composition.map(arMaterial).join(" و")}`);
  else if (fabric.length) parts.push(`قماش ${fabric.map(arMaterial).join(" و")}`);

  const opening = parts.length
    ? pick(
        [
          `هذا الموديل ${parts.join("، ")}.`,
          `القطعة نفسها ${parts.join("، ")}.`,
          `بشكلها الحالي هي ${parts.join("، ")}.`,
          `كما هو في البرنامج: ${parts.join("، ")}.`,
          `النسخة في الكتالوج ${parts.join("، ")}.`,
        ],
        "cut-open",
      )
    : null;

  const audience = pick(
    [
      intendedFor && occasion
        ? ` في البرنامج يقف مع قطع ${term(intendedFor)}، وهو القصّة الأكثر طلبًا لـ${term(occasion)}.`
        : intendedFor
          ? ` في البرنامج يقف مع قطع ${term(intendedFor)}.`
          : occasion
            ? ` وهو القصّة الأكثر طلبًا لـ${term(occasion)}.`
            : ` وهو من القوالب التي ندرّجها كثيرًا، ولهذا الباترون محسوم سلفًا.`,
      intendedFor && occasion
        ? ` يجده المشترون في خط ${term(intendedFor)} ويطلبونه غالبًا لـ${term(occasion)}.`
        : intendedFor
          ? ` يجده المشترون في خط ${term(intendedFor)}.`
          : occasion
            ? ` معظم الكمية على هذا القالب تذهب إلى ${term(occasion)}.`
            : ` القالب مستخدم بكثافة هنا، ولهذا لا يضيف تدريجه تكلفة.`,
      intendedFor
        ? ` ينتمي إلى قسم ${term(intendedFor)} في البرنامج${occasion ? `، وأغلبه لـ${term(occasion)}` : ""}.`
        : occasion
          ? ` الكمية عليه تتركز غالبًا في ${term(occasion)}.`
          : ` دُرّج الباترون مرات كثيرة، ولا شيء هنا يحتاج إعادة رسم.`,
    ],
    "cut-audience",
  );

  const tail = pick(
    [
      `لا شيء من ذلك ثابت: يمكن إعادة ضبط القصّة والتشطيب والخلطة على ورقة مواصفاتك، وإن لم تعجبك التركيبة نشرى الغزل بدل الاستبدال بصمت.`,
      `الثلاثة قابلة للتغيير — التدريج والتشطيب وخلطة الغزل تتبع ورقتك، والاستبدال لا يحدث دون موافقتك على العيّنة.`,
      `اعتبر ذلك نقطة بداية لا حدًّا: يمكن إعادة تدريج القالب وتنفيذ التشطيب من جديد وضبط الخلطة قبل قصّ أول عيّنة.`,
      `كل بند منها قرار يمكنك تحريكه. القصّة والتشطيب والتركيبة تُضبط لكل طلب، والغزل يُشترى وفق ما تعتمده لا وفق ما هو موجود في المخزن.`,
      `لا شيء في تلك القائمة مقفل. الباترون يُدرّج على مقاساتك، والتشطيب يأتي من دفتر العيّنات، والخلطة يحدّدها طلب الغزل.`,
      `حيث تختلف مواصفتك يتغيّر الباترون أو التشطيب أو الغزل قبل التعيين — لا بعد الإنتاج، حين يبقى السعر هو الرافعة الوحيدة.`,
      `اقرأها كإعداد افتراضي لا كقيد: القالب ومعالجة السطح ومزيج الألياف تُعاد بناؤها وفق ملفك الفني.`,
      `هذه الثلاثة تستحق النقاش مبكرًا، لأن تحريكها بعد التدريج يكلّف باترونًا، وبعد الإنتاج يكلّف موسمًا.`,
    ],
    "cut-tail",
  );

  return opening ? `${opening}${audience} ${tail}` : null;
}

const CATEGORY_CRAFT: Record<string, string> = {
  "t-shirts":
    "الطباعة بالشاشة الحريرية بحبر بلاستيسول أو مائي أو تصريفي، والطباعة الرقمية للكميات الصغيرة، والطباعة المنتفخة والفلك للبنية، والتطريز والتطبيق على الصدر أو الكم، والصباغة بعد الخياطة حين يجب أن يكون اللون داخل القماش لا فوقه",
  hoodies:
    "الطباعة المنتفخة، والشاشة المسطّحة، والتطريز ورقائق الشنيل، والتطبيق، والتشطيب على مستوى القطعة مثل الغسيل الحمضي والصباغة بالرش والغسيل المستهلك بعد الخياطة",
  pants:
    "الغسيل الحمضي وغسيل الثلج والصباغة بالرش والصباغة بعد الخياطة، إضافة إلى التطريز والتطبيق والطباعة على الفخذ أو الحاشية",
  accessories:
    "تطريز ثلاثي الأبعاد منتفخ، وتطريز مسطّح، ورقائق شنيل ونسيجية، وتطبيق، وحجر الراين، وإكسسوارات معدنية",
  denim:
    "الغسيل بالحجر والإنزيم، والتفتيح بالليزر، والتجعيد، والصنفرة اليدوية، مع التطريز ورقائق التويل المطبوعة فوقها",
  dresses:
    "طباعة رقمية ودوارة، وتطريز، وخرز مثبّت يدويًا، وكشكشة، مع الصباغة بعد الخياطة للون المغسول",
  sweater:
    "الجاكار والإنترسيا والضفيرة والبنية المسطّحة، مع التطريز والتطبيق كتشطيب",
  shirt:
    "كاروهات مصبوغة في الغزل، وطباعة رقمية ودوارة، وتطريز، وغسيل القطعة لملمس أنعم",
};

const DEFAULT_CRAFT =
  "الطباعة بالشاشة والطباعة الرقمية والتطريز والتطبيق والصباغة بعد الخياطة، تُنفّذ بعد الحياكة لتأخذ الحواشي اللون كما يأخذه القماش";

const SUB_CRAFT: Record<string, string> = {
  shorts:
    "غسيل القطعة وغسيل الثلج على التيري أو الشبك، مع طباعة على الساق وتطريز على الحاشية",
  sweatpants:
    "الغسيل الحمضي وغسيل الثلج والصباغة بالرش على الفليس أو التيري، مع تطريز وتطبيق على الفخذ والحاشية",
  "pullover-hoodie": "طباعة منتفخة ورقائق شنيل وتطريز وصباغة بعد الخياطة على فليس مفلّش",
  "zip-up-hoodie": "تطريز وتطبيق وطباعة بالشاشة، مع تشطيبات مغسولة ومصبغة بعد الخياطة",
  "crewneck-sweatshirt": "طباعة بالشاشة وتطريز وتطبيق وصباغة بعد الخياطة على تيري عروة خلفية",
  polo: "ياقة وأساور مصبوغة في الغزل، وتطريز على الصدر، وحاشية الأزرار، وغسيل القطعة",
  "tank-top": "طباعة بالشاشة ونقل حراري وتطريز على جسم بأشرطة ضيقة",
  "long-sleeve": "طباعة على الجسم وطباعة على الكم وتطريز على الأساور وصباغة بعد الخياطة",
  "short-sleeve": "طباعة بالشاشة وطباعة منتفخة وتطريز وصباغة بعد الخياطة على جسم مستقيم",
};

function craftParagraph(product: Product, pick: PickFn): string {
  const craft = SUB_CRAFT[product.sub] ?? CATEGORY_CRAFT[product.cat] ?? DEFAULT_CRAFT;

  const opener = pick(
    [
      `التشطيب على هذا الموديل يمتد إلى ${craft}.`,
      `الطرق المتاحة على هذا الجسم: ${craft}.`,
      `لقطعة مثل هذه المجموعة المعتادة هي ${craft}.`,
      `خيارات الطباعة والتشطيب هنا تغطي ${craft}.`,
      `على هذا القالب تُقرأ قائمة التشطيب هكذا: ${craft}.`,
      `ما يمكن تطبيقه على هذه القطعة: ${craft}.`,
    ],
    "craft-open",
  );

  const closing = pick(
    [
      `تُسعّر الطباعة والتطريز لكل موضع لا لكل قطعة، ولهذا يكلّف موضع على الصدر أقل من لوحة ظهر كاملة — احسم ذلك قبل تصميم المجموعة لا بعده.`,
      `كل موضع يُسعّر وحده، ولهذا يأتي شعار صغير على الصدر بأقل بكثير من ظهر كامل. اعتمد خريطة المواضع قبل رسم المجموعة.`,
      `لأن كل موضع يتحمّل تكلفته، فإن نقل شعار من الظهر إلى الصدر يغيّر العرض؛ اتفق على مخطط المواضع أولًا.`,
      `لكل موضع تكلفته، فموضع على الكم وظهر كامل ليسا الحديث نفسه. احسم أين توضع العلامات قبل التعيين.`,
      `الموضع لا الكمية هو ما يحرّك معظم تكلفة التشطيب هنا: شعار على الصدر رخيص، ولوحة ظهر ليست كذلك، فخطّط التوزيع مبكرًا.`,
      `تُبنى التكاليف موضعًا بموضع، ولهذا تكون خريطة الطباعة أول ما يُتفق عليه لا آخره.`,
      `موضع الصدر وظهر كامل يقفان على طرفي قائمة السعر، فاحسم توزيع الطباعة قبل اعتماد المجموعة.`,
      `التسعير لكل موضع، ولهذا تكون أرخص نسخة من التصميم عادة شعارًا أصغر في مكان أفضل — نظرة قبل الحجز تستحق.`,
    ],
    "craft-close",
  );

  const extras = pick(
    [
      `الملصقات المنسوجة وشريط الرقبة المطبوع وبطاقات التعليق وأكياس البولي تُدار داخل الطلب نفسه.`,
      `الملصقات وشريط الرقبة وبطاقات التعليق والأكياس تمرّ في أمر الإنتاج ذاته.`,
      `ملصقات العلامة وبطاقات المقاس وبطاقات التعليق وأكياس البولي على أمر الشراء نفسه.`,
      `الملصقات الرئيسية المنسوجة وبطاقات العناية وبطاقات التعليق وأكياس التعبئة جزء من الدفعة نفسها.`,
      `المستلزمات — الملصق الرئيسي وطباعة الرقبة وبطاقة التعليق وكيس البولي — تُطلب مع القطعة لا منفصلة.`,
      `مستلزمات العلامة الخاصة، من الملصق الرئيسي حتى كيس البولي، تُسعّر مع القطعة.`,
    ],
    "craft-extras",
  );

  return `${opener} ${closing} ${extras}`;
}

function orderParagraph(product: Product, pick: PickFn): string {
  const sizes = cleanValue(product.sizes) ?? cleanValue(product.intro?.Size);
  const sizeRun = sizes ?? "من XS إلى 2XL في معظم الموديلات، وحتى 4XL عند الطلب";
  const moq = arMoq(product.moq);
  const lead = arLead(product.lead);

  const opening = pick(
    [
      `الحد الأدنى للطلب ${moq} لكل موديل ولكل لون، ويمكن خلط المقاسات داخل هذه الكمية.`,
      `الحدّ الأدنى ${moq} لكل موديل ولكل لون، ويمكن تقسيمه على المقاسات.`,
      `نبدأ من ${moq} لكل موديل ولكل لون، وتوزيع المقاسات متروك لك.`,
      `${moq} لكل موديل ولكل لون هي نقطة الدخول، وتقسيم المقاسات قرارك.`,
      `تبدأ الطلبات من ${moq} لكل موديل ولكل لون، بخلط مقاسات دون تكلفة إضافية.`,
      `لكل موديل ولكل لون يقف الحد الأدنى عند ${moq}؛ وكيف تقسّمه على المقاسات يعود إليك.`,
    ],
    "order-open",
  );

  const schedule = pick(
    [
      `يبدأ الإنتاج الكمي بعد اعتماد العيّنة بمدة ${lead}؛ ويضيف الغسل والصباغة بعد الخياطة وقتًا فوق ذلك، ويُثبَّت الجدول كتابةً قبل التزامك.`,
      `بعد توقيع العيّنة تستغرق الدفعة ${lead}؛ وتُضاف برامج الصباغة والغسل فوق ذلك، وتُثبَّت التواريخ كتابةً أولًا.`,
      `من العيّنة المعتمدة إلى الشحن ${lead} لدفعة عادية، وأطول إن مرّ الطلب بمغسلة — ويُتفق على الجدول على الورق قبل القصّ.`,
      `احتسب ${lead} من العيّنة المعتمدة إلى نهاية الإنتاج. الطلبات المغسولة والمصبغة بعد الخياطة تأخذ وقتًا أطول، وتُدوَّن التواريخ قبل طلب القماش.`,
    ],
    "order-schedule",
  );

  const range = pick(
    [
      `نطاق المقاسات ${sizeRun}، مُدرَّج وفق ورقة مواصفاتك لا وفق قالب جاهز.`,
      `المقاسات تمتد ${sizeRun}، مُدرَّجة على مقاساتك بدل قالب مخزون.`,
      `يغطي القالب ${sizeRun}، والتدريج يتبع ورقة مواصفاتك.`,
      `نطاق المقاسات ${sizeRun}، يُدرَّج لكل طلب بدل سحبه من قالب قياسي.`,
      `نقصّ ${sizeRun} ونُدرّج وفق ورقة مواصفاتك لا وفق قالب مخزون.`,
      `متاح عبر ${sizeRun}، والتدريج مأخوذ من مقاساتك.`,
    ],
    "order-range",
  );

  return `${opening} ${schedule} ${range}`;
}

function weightlessParagraph(product: Product, pick: PickFn): string {
  const noun = SUB_NOUN[product.sub] || NOUN[product.cat] || "موديل";
  /* The noun is a leading label and the sentences talk about "هذا الموديل",
     because a garment noun would pull its own gender onto every adjective. */
  return pick(
    [
      `${noun}: الوزن يُثبَّت على مرجعك لا يُقتبس من جدول — قد يسمّي مصنعان القماش نفسه بالاسم نفسه ويسلّمانك قطعتين يفصل بينهما 40 gsm. أرسل عيّنة أو قطعة تبيعها فعلًا فنطابق الملمس قبل التسعير، لأن الفرق على هذا الموديل يظهر أولًا في الحاشية والكتف.`,
      `${noun}: بلا رقم مقصود. يُطابق القماش على القطعة التي ترسلها، لأن الوزن الاسمي نفسه من مورّدين مختلفين قد يختلف بدرجة كاملة، والملمس هو ما يلاحظه المشتري فعلًا.`,
      `${noun}: يُسعّر من قطعة مرجعية لا من وزن قياسي، لأن ملصق اللفّة يقول ما قصده المصنع لا ما وصل. أرسل ما تبيعه فعلًا فيُطابق القماش عليه.`,
      `${noun}: الوزن يتبع مرجعك. القماش الاسمي نفسه من مصنعين قد يفصل بينه 40 gsm، ولهذا تحسم العيّنة المواصفة ويتبع العرض العيّنة.`,
      `${noun}: لا وزن ثابت قبل الاتفاق على مرجع. المصانع تكتب على القماش بتسامح، والفرق الذي يبدو صغيرًا على الورق يظهر فورًا عند الحاشية والكتف.`,
      `${noun}: القماش يُطابق لا يُحدَّد. أرسل قطعة تبيعها أو عيّنة، ويُستخرج الوزن ونمرة الغزل والتشطيب منها قبل أي تسعير.`,
    ],
    "weightless",
  );
}

export const AR_NARRATIVE: NarrativeLocale = {
  heading: "القماش والتشطيب والطلب",

  build(product, pick) {
    const paragraphs: string[] = [];
    const weight = weightNumber(product.gsm);
    const noun = SUB_NOUN[product.sub] ?? NOUN[product.cat] ?? "موديل";
    const materialRaw = cleanValue(product.intro?.Material) ?? cleanValue(product.fabric) ?? "القماش";
    const material = arMaterial(materialRaw);

    if (weight) {
      const note = pick(WEIGHT_NOTES, "weight-note");
      paragraphs.push(`${weightParagraph(weight, noun, material)} ${note}`);
    } else {
      paragraphs.push(weightlessParagraph(product, pick));
    }

    const spec = specSentence(product, pick);
    if (spec) paragraphs.push(spec);

    const cut = cutParagraph(product, pick);
    if (cut) paragraphs.push(cut);

    paragraphs.push(craftParagraph(product, pick));
    paragraphs.push(orderParagraph(product, pick));

    return paragraphs;
  },
};
