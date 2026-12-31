import Link from "next/link";
import type { ComponentType } from "react";

import MotionSimulation from "@/components/simulations/MotionSimulation";
import LiveExperimentLab from "@/components/simulations/LiveExperimentLab";
import ExperimentVideo from "@/components/simulations/ExperimentVideo";
import ElectricitySimulation from "@/components/simulations/ElectricitySimulation";
import ForcesSimulation from "@/components/simulations/ForcesSimulation";
import EnergySimulation from "@/components/simulations/EnergySimulation";
import WaveSimulation from "@/components/simulations/WaveSimulation";
import OpticsSimulation from "@/components/simulations/OpticsSimulation";

import ChemicalEquilibriumSimulation from "@/components/simulations/ChemicalEquilibriumSimulation";
import AtomSimulation from "@/components/simulations/AtomSimulation";
import MolecularBondsSimulation from "@/components/simulations/MolecularBondsSimulation";
import PHSimulation from "@/components/simulations/PHSimulation";
import ChemicalEquationSimulation from "@/components/simulations/ChemicalEquationSimulation";
import ReactionRateSimulation from "@/components/simulations/ReactionRateSimulation";
import PeriodicTableSimulation from "@/components/simulations/PeriodicTableSimulation";

import DiffusionSimulation from "@/components/simulations/DiffusionSimulation";
import OsmosisSimulation from "@/components/simulations/OsmosisSimulation";
import CellDivisionSimulation from "@/components/simulations/CellDivisionSimulation";
import PhotosynthesisSimulation from "@/components/simulations/PhotosynthesisSimulation";
import CellularRespirationSimulation from "@/components/simulations/CellularRespirationSimulation";
import DNAReplicationSimulation from "@/components/simulations/DNAReplicationSimulation";
import MeiosisSimulation from "@/components/simulations/MeiosisSimulation";

import CirculatorySystemSimulation from "@/components/simulations/CirculatorySystemSimulation";
import RespiratorySystemSimulation from "@/components/simulations/RespiratorySystemSimulation";
import NervousSystemSimulation from "@/components/simulations/NervousSystemSimulation";
import DigestiveSystemSimulation from "@/components/simulations/DigestiveSystemSimulation";
import MuscularSystemSimulation from "@/components/simulations/MuscularSystemSimulation";
import SkeletalSystemSimulation from "@/components/simulations/SkeletalSystemSimulation";

type Experiment = {
title: string;
subject: string;
description: string;
component?: ComponentType;
};

const experiments: Record<string, Experiment> = {
// الفيزياء
"physics-1": {
title: "محاكاة الحركة",
subject: "الفيزياء",
description: "استكشف العلاقة بين السرعة والزمن والمسافة.",
component: MotionSimulation,
},
"physics-2": {
title: "القوى والاحتكاك",
subject: "الفيزياء",
description: "استكشف تأثير القوة والكتلة والاحتكاك.",
component: ForcesSimulation,
},
"physics-3": {
title: "الدوائر الكهربائية",
subject: "الفيزياء",
description: "استكشف العلاقة بين الجهد والمقاومة والتيار.",
component: ElectricitySimulation,
},
"physics-4": {
title: "الشغل والقدرة والطاقة",
subject: "الفيزياء",
description: "تعرف على الشغل والقدرة من خلال تغيير المتغيرات.",
component: EnergySimulation,
},
"physics-5": {
title: "الموجات",
subject: "الفيزياء",
description: "تحكم في التردد والسعة وشاهد شكل الموجة.",
component: WaveSimulation,
},
"physics-6": {
title: "العدسات والبصريات",
subject: "الفيزياء",
description: "استكشف تكون الصور باستخدام العدسات.",
component: OpticsSimulation,
},

// الكيمياء
"chemistry-1": {
title: "التجربة الكيميائية الأولى",
subject: "الكيمياء",
description: "تجربة تمهيدية في المعمل الكيميائي.",
},
"chemistry-2": {
title: "التجربة الكيميائية الثانية",
subject: "الكيمياء",
description: "استكشف المفاهيم الأساسية للتفاعلات.",
},
"chemistry-3": {
title: "الاتزان الكيميائي",
subject: "الكيمياء",
description: "استكشف تأثير التركيز ودرجة الحرارة على الاتزان.",
component: ChemicalEquilibriumSimulation,
},
"chemistry-4": {
title: "تركيب الذرة",
subject: "الكيمياء",
description: "استكشف البروتونات والنيوترونات والإلكترونات.",
component: AtomSimulation,
},
"chemistry-5": {
title: "الروابط الجزيئية",
subject: "الكيمياء",
description: "تعرف على نماذج الروابط بين الذرات.",
component: MolecularBondsSimulation,
},
"chemistry-6": {
title: "الرقم الهيدروجيني pH",
subject: "الكيمياء",
description: "استكشف الأحماض والقواعد والمواد المتعادلة.",
component: PHSimulation,
},
"chemistry-7": {
title: "وزن المعادلات الكيميائية",
subject: "الكيمياء",
description: "تدرب على موازنة المعادلات الكيميائية.",
component: ChemicalEquationSimulation,
},
"chemistry-8": {
title: "سرعة التفاعلات",
subject: "الكيمياء",
description: "اكتشف العوامل المؤثرة في سرعة التفاعل.",
component: ReactionRateSimulation,
},
"chemistry-9": {
title: "الجدول الدوري",
subject: "الكيمياء",
description: "استكشف العناصر وبعض خصائصها.",
component: PeriodicTableSimulation,
},

// الأحياء
"biology-1": {
title: "الانتشار",
subject: "الأحياء",
description: "تعرف على انتقال الجزيئات بين مناطق التركيز المختلفة.",
component: DiffusionSimulation,
},
"biology-2": {
title: "الخاصية الأسموزية",
subject: "الأحياء",
description: "استكشف حركة الماء عبر الغشاء شبه المنفذ.",
component: OsmosisSimulation,
},
"biology-3": {
title: "الانقسام الميتوزي",
subject: "الأحياء",
description: "تعرف على مراحل انقسام الخلية.",
component: CellDivisionSimulation,
},
"biology-4": {
title: "البناء الضوئي",
subject: "الأحياء",
description: "استكشف دور الضوء والماء وثاني أكسيد الكربون.",
component: PhotosynthesisSimulation,
},
"biology-5": {
title: "التنفس الخلوي",
subject: "الأحياء",
description: "تعرف على إنتاج الطاقة داخل الخلية.",
component: CellularRespirationSimulation,
},
"biology-6": {
title: "تضاعف DNA",
subject: "الأحياء",
description: "استكشف خطوات تضاعف المادة الوراثية.",
component: DNAReplicationSimulation,
},
"biology-7": {
title: "الانقسام الميوزي",
subject: "الأحياء",
description: "تعرف على مراحل الانقسام الاختزالي.",
component: MeiosisSimulation,
},

// التشريح
"anatomy-1": {
title: "الجهاز الدوري",
subject: "التشريح",
description: "تتبع مسار الدم بين القلب والرئتين والجسم.",
component: CirculatorySystemSimulation,
},
"anatomy-2": {
title: "الجهاز التنفسي",
subject: "التشريح",
description: "تعرف على عمليتي الشهيق والزفير.",
component: RespiratorySystemSimulation,
},
"anatomy-3": {
title: "الجهاز العصبي",
subject: "التشريح",
description: "استكشف مسار الفعل المنعكس.",
component: NervousSystemSimulation,
},
"anatomy-4": {
title: "الجهاز الهضمي",
subject: "التشريح",
description: "تتبع رحلة الطعام داخل الجهاز الهضمي.",
component: DigestiveSystemSimulation,
},
"anatomy-5": {
title: "الجهاز العضلي",
subject: "التشريح",
description: "تعرف على حركة العضلات أثناء ثني ومد الذراع.",
component: MuscularSystemSimulation,
},
"anatomy-6": {
title: "الجهاز الهيكلي",
subject: "التشريح",
description: "استكشف عظام الجسم ووظائفها.",
component: SkeletalSystemSimulation,
},
};

export default async function ExperimentPage({
params,
}: {
params: Promise<{ id: string }>;
}) {
const { id } = await params;
const experiment = experiments[id];

if (!experiment) {
return (
<main className="flex min-h-screen items-center justify-center bg-slate-50 p-4" dir="rtl">
<div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm">
<h1 className="mb-3 text-2xl font-bold text-slate-900">
التجربة غير موجودة
</h1>
<p className="mb-6 text-slate-600">
لم نتمكن من العثور على التجربة المطلوبة.
</p>
<Link
href="/experiments"
className="rounded-xl bg-teal-700 px-6 py-3 font-semibold text-white"
>
العودة إلى التجارب
</Link>
</div>
</main>
);
}

const Simulation = experiment.component;

return (
<main className="min-h-screen bg-slate-50 px-4 py-8" dir="rtl">
<div className="mx-auto max-w-6xl">
<Link
href="/experiments"
className="mb-5 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-900"
>
← العودة إلى مكتبة التجارب
</Link>

<header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
<span className="mb-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
معمل {experiment.subject}
</span>
<h1 className="mb-3 text-2xl font-bold text-slate-900 md:text-3xl">
{experiment.title}
</h1>
<p className="leading-8 text-slate-600">
{experiment.description}
</p>
</header>

<LiveExperimentLab id={id} />

<ExperimentVideo id={id} />

{Simulation ? (
<section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
<Simulation />
</section>
) : (
<section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
<h2 className="mb-2 text-lg font-bold text-amber-900">
التجربة قيد التجهيز
</h2>
<p className="leading-7 text-amber-800">
تمت إضافة التجربة إلى المكتبة، وسيتم تجهيز محاكاتها التفاعلية لاحقًا.
</p>
</section>
)}

<div className="mt-8 flex flex-wrap gap-3">
<Link
href="/experiments"
className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100"
>
كل التجارب
</Link>
<Link
href="/"
className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
>
الصفحة الرئيسية
</Link>
</div>
</div>
</main>
);
}