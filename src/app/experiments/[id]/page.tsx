import Link from "next/link";
import type { ComponentType } from "react";

import MotionSimulation from "@/components/simulations/MotionSimulation";
import ExperimentVideo from "@/components/simulations/ExperimentVideo";
import ElectricitySimulation from "@/components/simulations/ElectricitySimulation";
import ForcesSimulation from "@/components/simulations/ForcesSimulation";
import EnergySimulation from "@/components/simulations/EnergySimulation";
import WaveSimulation from "@/components/simulations/WaveSimulation";
import OpticsSimulation from "@/components/simulations/OpticsSimulation";
import ChemicalReactionSimulation from "@/components/simulations/ChemicalReactionSimulation";
import ConcentrationSimulation from "@/components/simulations/ConcentrationSimulation";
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
import PhysicsDiscoverySimulation from "@/components/simulations/PhysicsDiscoverySimulation";
import ChemistryDiscoverySimulation from "@/components/simulations/ChemistryDiscoverySimulation";
import BiologyDiscoverySimulation from "@/components/simulations/BiologyDiscoverySimulation";
import AnatomyDiscoverySimulation from "@/components/simulations/AnatomyDiscoverySimulation";

type Experiment = { title: string; subject: string; description: string; component: ComponentType };
const PhysicsProjectile = () => <PhysicsDiscoverySimulation mode="projectile" />;
const PhysicsDensity = () => <PhysicsDiscoverySimulation mode="density" />;
const PhysicsBuoyancy = () => <PhysicsDiscoverySimulation mode="buoyancy" />;
const PhysicsPendulum = () => <PhysicsDiscoverySimulation mode="pendulum" />;
const PhysicsPressure = () => <PhysicsDiscoverySimulation mode="pressure" />;
const PhysicsMomentum = () => <PhysicsDiscoverySimulation mode="momentum" />;
const PhysicsSpring = () => <PhysicsDiscoverySimulation mode="spring" />;
const PhysicsHeat = () => <PhysicsDiscoverySimulation mode="heat" />;
const PhysicsCircular = () => <PhysicsDiscoverySimulation mode="circular" />;
const PhysicsPower = () => <PhysicsDiscoverySimulation mode="power" />;
const PhysicsFreefall = () => <PhysicsDiscoverySimulation mode="freefall" />;
const PhysicsFriction = () => <PhysicsDiscoverySimulation mode="friction" />;
const PhysicsWork = () => <PhysicsDiscoverySimulation mode="work" />;
const PhysicsOhm = () => <PhysicsDiscoverySimulation mode="ohm" />;
const PhysicsSeries = () => <PhysicsDiscoverySimulation mode="series" />;
const PhysicsParallel = () => <PhysicsDiscoverySimulation mode="parallel" />;
const PhysicsWave = () => <PhysicsDiscoverySimulation mode="wave" />;
const PhysicsLens = () => <PhysicsDiscoverySimulation mode="lens" />;
const PhysicsExpansion = () => <PhysicsDiscoverySimulation mode="expansion" />;
const PhysicsEfficiency = () => <PhysicsDiscoverySimulation mode="efficiency" />;
const PhysicsKinetic = () => <PhysicsDiscoverySimulation mode="kinetic" />;
const PhysicsHydrostatic = () => <PhysicsDiscoverySimulation mode="hydrostatic" />;
const PhysicsElectricPower = () => <PhysicsDiscoverySimulation mode="electric-power" />;
const PhysicsVectors = () => <PhysicsDiscoverySimulation mode="vectors" />;
const PhysicsSpecificHeat = () => <PhysicsDiscoverySimulation mode="specific-heat" />;
const ChemistryGraham = () => <ChemistryDiscoverySimulation mode="graham" />;
const ChemistryKinetics = () => <ChemistryDiscoverySimulation mode="kinetics" />;
const ChemistryPurity = () => <ChemistryDiscoverySimulation mode="purity" />;
const ChemistrySolubilityProduct = () => <ChemistryDiscoverySimulation mode="solubility-product" />;
const ChemistryMassMole = () => <ChemistryDiscoverySimulation mode="mass-mole" />;
const ChemistryBoyle = () => <ChemistryDiscoverySimulation mode="boyle" />;
const ChemistryCharles = () => <ChemistryDiscoverySimulation mode="charles" />;
const ChemistryIdealGas = () => <ChemistryDiscoverySimulation mode="ideal-gas" />;
const ChemistrySolubility = () => <ChemistryDiscoverySimulation mode="solubility" />;
const ChemistryTitration = () => <ChemistryDiscoverySimulation mode="titration" />;
const ChemistryStoichiometry = () => <ChemistryDiscoverySimulation mode="stoichiometry" />;
const ChemistryActivation = () => <ChemistryDiscoverySimulation mode="activation" />;
const ChemistryElectrochemistry = () => <ChemistryDiscoverySimulation mode="electrochemistry" />;
const ChemistryMolarity = () => <ChemistryDiscoverySimulation mode="molarity" />;
const ChemistryYield = () => <ChemistryDiscoverySimulation mode="yield" />;
const ChemistryPartialPressure = () => <ChemistryDiscoverySimulation mode="partial-pressure" />;
const ChemistryDilution = () => <ChemistryDiscoverySimulation mode="dilution" />;
const ChemistryComposition = () => <ChemistryDiscoverySimulation mode="composition" />;
const ChemistryIsotopes = () => <ChemistryDiscoverySimulation mode="isotopes" />;
const ChemistryEquilibrium = () => <ChemistryDiscoverySimulation mode="equilibrium" />;
const ChemistryBuffer = () => <ChemistryDiscoverySimulation mode="buffer" />;
const ChemistryElectronConfig = () => <ChemistryDiscoverySimulation mode="electron-config" />;
const BiologyEnzyme = () => <BiologyDiscoverySimulation mode="enzyme" />;
const BiologyInheritance = () => <BiologyDiscoverySimulation mode="inheritance" />;
const BiologySelection = () => <BiologyDiscoverySimulation mode="selection" />;
const BiologyEcosystem = () => <BiologyDiscoverySimulation mode="ecosystem" />;
const BiologyTranspiration = () => <BiologyDiscoverySimulation mode="transpiration" />;
const BiologyPopulation = () => <BiologyDiscoverySimulation mode="population" />;
const BiologyRespiration = () => <BiologyDiscoverySimulation mode="respiration" />;
const BiologyImmunity = () => <BiologyDiscoverySimulation mode="immunity" />;
const BiologyFoodweb = () => <BiologyDiscoverySimulation mode="foodweb" />;
const BiologyHomeostasis = () => <BiologyDiscoverySimulation mode="homeostasis" />;
const BiologySuccession = () => <BiologyDiscoverySimulation mode="succession" />;
const BiologyBiodiversity = () => <BiologyDiscoverySimulation mode="biodiversity" />;
const BiologyNitrogen = () => <BiologyDiscoverySimulation mode="nitrogen" />;
const BiologyDihybrid = () => <BiologyDiscoverySimulation mode="dihybrid" />;
const BiologyInhibition = () => <BiologyDiscoverySimulation mode="inhibition" />;
const AnatomyCardiac = () => <AnatomyDiscoverySimulation mode="cardiac" />;
const AnatomyVentilation = () => <AnatomyDiscoverySimulation mode="ventilation" />;
const AnatomyLever = () => <AnatomyDiscoverySimulation mode="lever" />;
const AnatomyAbsorption = () => <AnatomyDiscoverySimulation mode="absorption" />;
const AnatomyCardiacOutput = () => <AnatomyDiscoverySimulation mode="cardiac-output" />;
const AnatomyNephron = () => <AnatomyDiscoverySimulation mode="nephron" />;
const AnatomyEndocrine = () => <AnatomyDiscoverySimulation mode="endocrine" />;
const AnatomySynapse = () => <AnatomyDiscoverySimulation mode="synapse" />;
const AnatomyReflex = () => <AnatomyDiscoverySimulation mode="reflex" />;
const AnatomyJoint = () => <AnatomyDiscoverySimulation mode="joint" />;
const AnatomyBlood = () => <AnatomyDiscoverySimulation mode="blood" />;
const AnatomyVision = () => <AnatomyDiscoverySimulation mode="vision" />;
const AnatomyHearing = () => <AnatomyDiscoverySimulation mode="hearing" />;
const AnatomyTemperature = () => <AnatomyDiscoverySimulation mode="temperature" />;
const AnatomySkin = () => <AnatomyDiscoverySimulation mode="skin" />;

const BiologyPyramid = () => <BiologyDiscoverySimulation mode="pyramid" />;
const BiologyBacterial = () => <BiologyDiscoverySimulation mode="bacterial" />;
const BiologyPhotosynthesis = () => <BiologyDiscoverySimulation mode="photosynthesis" />;
const BiologyHardyWeinberg = () => <BiologyDiscoverySimulation mode="hardy-weinberg" />;
const BiologyMutation = () => <BiologyDiscoverySimulation mode="mutation" />;
const AnatomyMuscle = () => <AnatomyDiscoverySimulation mode="muscle" />;
const AnatomyGasExchange = () => <AnatomyDiscoverySimulation mode="gas-exchange" />;
const AnatomyCirculation = () => <AnatomyDiscoverySimulation mode="circulation" />;
const AnatomyOsmoregulation = () => <AnatomyDiscoverySimulation mode="osmoregulation" />;
const AnatomyBone = () => <AnatomyDiscoverySimulation mode="bone" />;

const BiologyWaterCycle=()=> <BiologyDiscoverySimulation mode="water-cycle"/>;
const BiologyPlantTransport=()=> <BiologyDiscoverySimulation mode="plant-transport"/>;
const BiologyCellCycle=()=> <BiologyDiscoverySimulation mode="cell-cycle"/>;
const BiologyDecomposition=()=> <BiologyDiscoverySimulation mode="decomposition"/>;
const BiologyFootprint=()=> <BiologyDiscoverySimulation mode="ecosystem-footprint"/>;
const AnatomyDigestion=()=> <AnatomyDiscoverySimulation mode="digestion"/>;
const AnatomyPulmonaryCapacity=()=> <AnatomyDiscoverySimulation mode="pulmonary-capacity"/>;
const AnatomySynapticSummation=()=> <AnatomyDiscoverySimulation mode="synaptic-summation"/>;
const AnatomyMuscleFatigue=()=> <AnatomyDiscoverySimulation mode="muscle-fatigue"/>;
const AnatomyBloodPressure=()=> <AnatomyDiscoverySimulation mode="blood-pressure"/>;
const experiments: Record<string, Experiment> = {
  "physics-27": { title: "الطاقة الحركية", subject: "الفيزياء", description: "أثر الكتلة والسرعة في الطاقة الحركية.", component: PhysicsKinetic },
  "physics-28": { title: "الضغط الهيدروستاتيكي", subject: "الفيزياء", description: "أثر العمق وكثافة السائل في ضغط السائل الساكن.", component: PhysicsHydrostatic },
  "physics-29": { title: "القدرة الكهربائية", subject: "الفيزياء", description: "حساب القدرة من التيار والمقاومة.", component: PhysicsElectricPower },
  "physics-30": { title: "محصلة متجهين متعامدين", subject: "الفيزياء", description: "حساب مقدار المحصلة واتجاهها.", component: PhysicsVectors },
  "physics-31": { title: "السعة الحرارية النوعية", subject: "الفيزياء", description: "حساب الحرارة اللازمة لتسخين عينة.", component: PhysicsSpecificHeat },
  "physics-1": { title: "محاكاة الحركة", subject: "الفيزياء", description: "استكشف العلاقة بين السرعة والزمن والمسافة.", component: MotionSimulation },
  "physics-2": { title: "القوى والاحتكاك", subject: "الفيزياء", description: "استكشف تأثير القوة والكتلة والاحتكاك.", component: ForcesSimulation },
  "physics-3": { title: "الدوائر الكهربائية", subject: "الفيزياء", description: "استكشف العلاقة بين الجهد والمقاومة والتيار.", component: ElectricitySimulation },
  "physics-4": { title: "الشغل والقدرة والطاقة", subject: "الفيزياء", description: "تعرف على الشغل والقدرة من خلال تغيير المتغيرات.", component: EnergySimulation },
  "physics-5": { title: "الموجات", subject: "الفيزياء", description: "تحكم في التردد والسعة وشاهد شكل الموجة.", component: WaveSimulation },
  "physics-6": { title: "العدسات والبصريات", subject: "الفيزياء", description: "استكشف تكون الصور باستخدام العدسات.", component: OpticsSimulation },
  "physics-7": { title: "حركة المقذوفات", subject: "الفيزياء", description: "استكشف أثر سرعة الإطلاق وزاوية القذف في المدى والارتفاع.", component: PhysicsProjectile },
  "physics-8": { title: "الكثافة والكتلة والحجم", subject: "الفيزياء", description: "غيّر الكتلة والحجم واحسب كثافة المادة.", component: PhysicsDensity },
  "physics-9": { title: "قوة الطفو ومبدأ أرخميدس", subject: "الفيزياء", description: "احسب قوة الطفو من كثافة السائل وحجم السائل المزاح.", component: PhysicsBuoyancy },
  "physics-10": { title: "البندول البسيط", subject: "الفيزياء", description: "ادرس أثر طول الخيط والجاذبية في الزمن الدوري.", component: PhysicsPendulum },
  "physics-11": { title: "الضغط والقوة والمساحة", subject: "الفيزياء", description: "استكشف العلاقة بين الضغط والقوة والمساحة.", component: PhysicsPressure },
  "physics-12": { title: "كمية الحركة", subject: "الفيزياء", description: "احسب كمية الحركة والطاقة الحركية من الكتلة والسرعة.", component: PhysicsMomentum },
  "physics-13": { title: "قانون هوك والنابض", subject: "الفيزياء", description: "استكشف القوة المرنة وطاقة الوضع في النابض.", component: PhysicsSpring },
  "physics-14": { title: "الحرارة والطاقة الحرارية", subject: "الفيزياء", description: "احسب كمية الحرارة اللازمة لتغيير درجة حرارة مادة.", component: PhysicsHeat },
  "physics-15": { title: "الحركة الدائرية", subject: "الفيزياء", description: "ادرس التسارع المركزي وعلاقته بالسرعة ونصف القطر.", component: PhysicsCircular },
  "physics-16": { title: "القدرة والشغل", subject: "الفيزياء", description: "غيّر الشغل والزمن واحسب القدرة المتوسطة.", component: PhysicsPower },
  "physics-17": { title: "السقوط الحر", subject: "الفيزياء", description: "احسب مسافة السقوط والسرعة النهائية في نموذج مثالي.", component: PhysicsFreefall },
  "physics-18": { title: "قوة الاحتكاك", subject: "الفيزياء", description: "استكشف أثر معامل الاحتكاك والقوة العمودية.", component: PhysicsFriction },
  "physics-19": { title: "الشغل المبذول بزاوية", subject: "الفيزياء", description: "احسب الشغل عند تأثير قوة بزاوية على الإزاحة.", component: PhysicsWork },
  "physics-20": { title: "قانون أوم", subject: "الفيزياء", description: "غيّر فرق الجهد والمقاومة واحسب شدة التيار.", component: PhysicsOhm },
  "physics-21": { title: "المقاومات على التوالي", subject: "الفيزياء", description: "احسب المقاومة المكافئة والتيار في دائرة توالي.", component: PhysicsSeries },
  "physics-22": { title: "المقاومات على التوازي", subject: "الفيزياء", description: "احسب المقاومة المكافئة والتيار في دائرة توازي.", component: PhysicsParallel },
  "physics-23": { title: "خصائص الموجة", subject: "الفيزياء", description: "احسب سرعة انتشار الموجة من التردد والطول الموجي.", component: PhysicsWave },
  "physics-24": { title: "معادلة العدسة الرقيقة", subject: "الفيزياء", description: "احسب بعد الصورة في نموذج عدسة مجمعة.", component: PhysicsLens },
  "physics-25": { title: "التمدد الحراري الخطي", subject: "الفيزياء", description: "احسب تغير طول جسم مع تغير درجة الحرارة.", component: PhysicsExpansion },
  "physics-26": { title: "كفاءة تحويل الطاقة", subject: "الفيزياء", description: "قارن الطاقة النافعة بالطاقة الداخلة.", component: PhysicsEfficiency },
  "chemistry-27": { title: "قانون جراهام للانتشار", subject: "الكيمياء", description: "مقارنة سرعة انتشار غازين من كتلتيهما الموليتين.", component: ChemistryGraham },
  "chemistry-28": { title: "رتبة التفاعل وسرعته", subject: "الكيمياء", description: "حساب سرعة تفاعل افتراضي من التركيز وثابت السرعة.", component: ChemistryKinetics },
  "chemistry-29": { title: "النقاوة المئوية", subject: "الكيمياء", description: "حساب نسبة المادة النقية في عينة.", component: ChemistryPurity },
  "chemistry-30": { title: "حاصل الإذابة", subject: "الكيمياء", description: "مقارنة حاصل الأيونات بقيمة Ksp افتراضية.", component: ChemistrySolubilityProduct },
  "chemistry-31": { title: "التحويل بين الكتلة والمول", subject: "الكيمياء", description: "حساب عدد المولات من الكتلة والكتلة المولية.", component: ChemistryMassMole },
  "chemistry-1": { title: "التفاعلات الكيميائية", subject: "الكيمياء", description: "شاهد اتحاد المواد المتفاعلة وتكوّن نواتج جديدة.", component: ChemicalReactionSimulation },
  "chemistry-2": { title: "تركيز وسرعة التصادمات", subject: "الكيمياء", description: "غيّر تركيز الجسيمات ولاحظ أثره في عدد التصادمات.", component: ConcentrationSimulation },
  "chemistry-3": { title: "الاتزان الكيميائي", subject: "الكيمياء", description: "استكشف تأثير التركيز ودرجة الحرارة على الاتزان.", component: ChemicalEquilibriumSimulation },
  "chemistry-4": { title: "تركيب الذرة", subject: "الكيمياء", description: "استكشف البروتونات والنيوترونات والإلكترونات.", component: AtomSimulation },
  "chemistry-5": { title: "الروابط الجزيئية", subject: "الكيمياء", description: "تعرف على نماذج الروابط بين الذرات.", component: MolecularBondsSimulation },
  "chemistry-6": { title: "الرقم الهيدروجيني pH", subject: "الكيمياء", description: "استكشف الأحماض والقواعد والمواد المتعادلة.", component: PHSimulation },
  "chemistry-7": { title: "وزن المعادلات الكيميائية", subject: "الكيمياء", description: "تدرب على موازنة المعادلات الكيميائية.", component: ChemicalEquationSimulation },
  "chemistry-8": { title: "سرعة التفاعلات", subject: "الكيمياء", description: "اكتشف العوامل المؤثرة في سرعة التفاعل.", component: ReactionRateSimulation },
  "chemistry-9": { title: "الجدول الدوري", subject: "الكيمياء", description: "استكشف العناصر وبعض خصائصها.", component: PeriodicTableSimulation },
  "chemistry-10": { title: "قانون بويل للغازات", subject: "الكيمياء", description: "استكشف العلاقة العكسية بين ضغط الغاز وحجمه عند ثبوت الحرارة.", component: ChemistryBoyle },
  "chemistry-11": { title: "قانون شارل", subject: "الكيمياء", description: "ادرس تغير حجم الغاز مع درجة الحرارة المطلقة عند ثبوت الضغط.", component: ChemistryCharles },
  "chemistry-12": { title: "قانون الغاز المثالي", subject: "الكيمياء", description: "غيّر الضغط والحرارة واحسب حجم مول من الغاز المثالي.", component: ChemistryIdealGas },
  "chemistry-13": { title: "ذوبانية المواد", subject: "الكيمياء", description: "استكشف أثر الحرارة وكتلة الماء في كمية المذاب.", component: ChemistrySolubility },
  "chemistry-14": { title: "المعايرة الحمضية القاعدية الافتراضية", subject: "الكيمياء", description: "تابع المولات المضافة وافهم نقطة التكافؤ في نموذج افتراضي.", component: ChemistryTitration },
  "chemistry-15": { title: "الحسابات الستوكيومترية", subject: "الكيمياء", description: "احسب كمية الناتج من كمية المتفاعل والنسبة المولية.", component: ChemistryStoichiometry },
  "chemistry-16": { title: "طاقة التنشيط", subject: "الكيمياء", description: "استكشف أثر طاقة التنشيط ودرجة الحرارة في سرعة التفاعل.", component: ChemistryActivation },
  "chemistry-17": { title: "الخلية الجلفانية", subject: "الكيمياء", description: "احسب فرق الجهد القياسي لنصفي خلية افتراضيين.", component: ChemistryElectrochemistry },
  "chemistry-18": { title: "تركيز المحاليل المولاري", subject: "الكيمياء", description: "غيّر كمية المذاب وحجم المحلول واحسب المولارية.", component: ChemistryMolarity },
  "chemistry-19": { title: "النسبة المئوية للمردود", subject: "الكيمياء", description: "قارن الناتج الفعلي بالنظري واحسب كفاءة التفاعل.", component: ChemistryYield },
  "chemistry-20": { title: "الضغط الجزئي للغازات", subject: "الكيمياء", description: "احسب الضغط الجزئي من الكسر المولي والضغط الكلي.", component: ChemistryPartialPressure },
  "chemistry-21": { title: "تخفيف المحاليل", subject: "الكيمياء", description: "احسب التركيز بعد التخفيف مع ثبات كمية المذاب.", component: ChemistryDilution },
  "chemistry-22": { title: "النسبة المئوية للتركيب", subject: "الكيمياء", description: "احسب النسبة المئوية الكتلية لعنصر في عينة.", component: ChemistryComposition },
  "chemistry-23": { title: "متوسط الكتلة الذرية للنظائر", subject: "الكيمياء", description: "احسب المتوسط الوزني لكتل نظيرين ووفرتيهما.", component: ChemistryIsotopes },
  "chemistry-24": { title: "حاصل التفاعل والاتزان", subject: "الكيمياء", description: "قارن Q وK لتحديد اتجاه التحول نحو الاتزان.", component: ChemistryEquilibrium },
  "chemistry-25": { title: "المحاليل المنظمة", subject: "الكيمياء", description: "استخدم معادلة هندرسون-هاسلبالخ لتقدير pH.", component: ChemistryBuffer },
  "chemistry-26": { title: "التوزيع الإلكتروني المبسط", subject: "الكيمياء", description: "وزّع الإلكترونات على مستويات الطاقة لعناصر أول 20.", component: ChemistryElectronConfig },
  "biology-23": { title: "هرم الطاقة البيئي", subject: "الأحياء", description: "تتبع الطاقة المتاحة عبر المستويات الغذائية.", component: BiologyPyramid },
  "biology-24": { title: "نمو جماعة بكتيرية", subject: "الأحياء", description: "أثر معدل النمو والزمن في حجم جماعة افتراضية.", component: BiologyBacterial },
  "biology-25": { title: "العوامل المحددة للبناء الضوئي", subject: "الأحياء", description: "قارن أثر الضوء وثاني أكسيد الكربون في معدل البناء الضوئي.", component: BiologyPhotosynthesis },
  "biology-26": { title: "اتزان هاردي واينبرج", subject: "الأحياء", description: "احسب تكرارات الأنماط الجينية من تكرار الأليلات.", component: BiologyHardyWeinberg },
  "biology-27": { title: "تكرار الطفرات الوراثية", subject: "الأحياء", description: "استكشف تغير تكرار أليل عبر أجيال افتراضية.", component: BiologyMutation },
  "biology-28": { title: "دورة الماء في الطبيعة", subject: "الأحياء", description: "قارن التبخر والتكاثف في دورة الماء.", component: BiologyWaterCycle },
  "biology-29": { title: "نقل الماء في النبات", subject: "الأحياء", description: "أثر قوة السحب وتوفر الماء في انتقال الماء.", component: BiologyPlantTransport },
  "biology-30": { title: "دورة الخلية ومراحلها", subject: "الأحياء", description: "قارن زمن الطور البيني والانقسام.", component: BiologyCellCycle },
  "biology-31": { title: "تحلل المواد العضوية", subject: "الأحياء", description: "أثر نشاط المحللات والظروف البيئية في التحلل.", component: BiologyDecomposition },
  "biology-32": { title: "البصمة البيئية وتجدد الموارد", subject: "الأحياء", description: "قارن استهلاك الموارد بمعدل تجددها.", component: BiologyFootprint },
  "biology-1": { title: "الانتشار", subject: "الأحياء", description: "تعرف على انتقال الجزيئات بين مناطق التركيز المختلفة.", component: DiffusionSimulation },
  "biology-2": { title: "الخاصية الأسموزية", subject: "الأحياء", description: "استكشف حركة الماء عبر الغشاء شبه المنفذ.", component: OsmosisSimulation },
  "biology-3": { title: "الانقسام الميتوزي", subject: "الأحياء", description: "تعرف على مراحل انقسام الخلية.", component: CellDivisionSimulation },
  "biology-4": { title: "البناء الضوئي", subject: "الأحياء", description: "استكشف دور الضوء والماء وثاني أكسيد الكربون.", component: PhotosynthesisSimulation },
  "biology-5": { title: "التنفس الخلوي", subject: "الأحياء", description: "تعرف على إنتاج الطاقة داخل الخلية.", component: CellularRespirationSimulation },
  "biology-6": { title: "تضاعف DNA", subject: "الأحياء", description: "استكشف خطوات تضاعف المادة الوراثية.", component: DNAReplicationSimulation },
  "biology-7": { title: "الانقسام الميوزي", subject: "الأحياء", description: "تعرف على مراحل الانقسام الاختزالي.", component: MeiosisSimulation },
  "biology-8": { title: "نشاط الإنزيمات", subject: "الأحياء", description: "استكشف أثر الحرارة والرقم الهيدروجيني في النشاط الإنزيمي.", component: BiologyEnzyme },
  "biology-9": { title: "الوراثة ومربع بانيت", subject: "الأحياء", description: "غيّر احتمالات انتقال الأليلات واحسب الأنماط الجينية المتوقعة.", component: BiologyInheritance },
  "biology-10": { title: "الانتخاب الطبيعي", subject: "الأحياء", description: "تابع تغير شيوع صفة وراثية عبر جيل افتراضي.", component: BiologySelection },
  "biology-11": { title: "اتزان النظام البيئي", subject: "الأحياء", description: "استكشف أثر الموارد والضغط البيئي في القدرة الاستيعابية.", component: BiologyEcosystem },
  "biology-12": { title: "النتح في النبات", subject: "الأحياء", description: "غيّر الضوء والرطوبة ولاحظ معدل النتح النسبي.", component: BiologyTranspiration },
  "biology-13": { title: "نمو الجماعات الحيوية", subject: "الأحياء", description: "احسب تغير حجم جماعة افتراضية مع النمو والموارد.", component: BiologyPopulation },
  "biology-14": { title: "معدل التنفس الخلوي", subject: "الأحياء", description: "قارن مؤشر إنتاج الطاقة مع توفر الجلوكوز والأكسجين.", component: BiologyRespiration },
  "biology-15": { title: "الاستجابة المناعية", subject: "الأحياء", description: "استكشف أثر التعرف المناعي والذاكرة في الاستجابة.", component: BiologyImmunity },
  "biology-16": { title: "الشبكة الغذائية", subject: "الأحياء", description: "تابع انتقال الطاقة بين المستويات الغذائية.", component: BiologyFoodweb },
  "biology-17": { title: "الاتزان الداخلي", subject: "الأحياء", description: "ادرس أثر كفاءة التنظيم في تقليل الانحراف عن القيمة المرجعية.", component: BiologyHomeostasis },
  "biology-18": { title: "التعاقب البيئي", subject: "الأحياء", description: "مؤشر تعافي المجتمع بعد اضطراب بيئي.", component: BiologySuccession },
  "biology-19": { title: "قياس التنوع الحيوي", subject: "الأحياء", description: "تأثير عدد الأنواع وانتظام توزيعها في مؤشر التنوع.", component: BiologyBiodiversity },
  "biology-20": { title: "دورة النيتروجين", subject: "الأحياء", description: "مقارنة تثبيت النيتروجين وامتصاص النبات.", component: BiologyNitrogen },
  "biology-21": { title: "الوراثة الثنائية", subject: "الأحياء", description: "احتمال اجتماع صفتين سائدتين مستقلتين.", component: BiologyDihybrid },
  "biology-22": { title: "تثبيط نشاط الإنزيم", subject: "الأحياء", description: "أثر تركيز الركيزة والمثبط في سرعة التفاعل.", component: BiologyInhibition },
  "anatomy-22": { title: "انقباض العضلة الهيكلية", subject: "التشريح", description: "قارن القوة العضلية مع عدد الوحدات الحركية النشطة.", component: AnatomyMuscle },
  "anatomy-23": { title: "تبادل الغازات في الحويصلات", subject: "التشريح", description: "أثر فرق الضغط ومساحة التبادل في انتقال الغاز.", component: AnatomyGasExchange },
  "anatomy-24": { title: "الدورة الدموية الكبرى والصغرى", subject: "التشريح", description: "قارن التدفق ومقاومة المسار في نموذج الدورة الدموية.", component: AnatomyCirculation },
  "anatomy-25": { title: "التنظيم الأسموزي في الكلية", subject: "التشريح", description: "احسب الماء المتبقي بعد إعادة الامتصاص.", component: AnatomyOsmoregulation },
  "anatomy-26": { title: "إعادة تشكيل العظام", subject: "التشريح", description: "وازن نشاط الخلايا البانية والناقضة للعظم.", component: AnatomyBone },
  "anatomy-27": { title: "الهضم الإنزيمي", subject: "التشريح", description: "قارن نشاط الإنزيم وتوفر المادة الغذائية.", component: AnatomyDigestion },
  "anatomy-28": { title: "السعة الرئوية ومكونات الهواء", subject: "التشريح", description: "قارن حجم النفس والهواء الاحتياطي.", component: AnatomyPulmonaryCapacity },
  "anatomy-29": { title: "الجمع الزمني والمكاني للإشارات العصبية", subject: "التشريح", description: "احسب محصلة الإشارات العصبية في نموذج مبسط.", component: AnatomySynapticSummation },
  "anatomy-30": { title: "الإجهاد العضلي والاستشفاء", subject: "التشريح", description: "أثر النشاط والاستشفاء في مؤشر التعب العضلي.", component: AnatomyMuscleFatigue },
  "anatomy-31": { title: "ضغط الدم ومقاومة الأوعية", subject: "التشريح", description: "قارن التدفق ومقاومة الأوعية في نموذج تعليمي.", component: AnatomyBloodPressure },
  "anatomy-17": { title: "دورة القلب", subject: "التشريح", description: "مقارنة زمن الدورة والانقباض مع تغير معدل القلب.", component: AnatomyCardiac },
  "anatomy-18": { title: "التهوية الرئوية", subject: "التشريح", description: "حساب التهوية الدقيقة من حجم النفس ومعدل التنفس.", component: AnatomyVentilation },
  "anatomy-19": { title: "الروافع العضلية", subject: "التشريح", description: "حساب عزم القوة حول مفصل افتراضي.", component: AnatomyLever },
  "anatomy-20": { title: "امتصاص الغذاء في الأمعاء", subject: "التشريح", description: "أثر مساحة السطح وكفاءة الامتصاص في انتقال المغذيات.", component: AnatomyAbsorption },
  "anatomy-21": { title: "النتاج القلبي", subject: "التشريح", description: "حساب النتاج القلبي من معدل القلب وحجم الضربة.", component: AnatomyCardiacOutput },
  "anatomy-1": { title: "الجهاز الدوري", subject: "التشريح", description: "تتبع مسار الدم بين القلب والرئتين والجسم.", component: CirculatorySystemSimulation },
  "anatomy-2": { title: "الجهاز التنفسي", subject: "التشريح", description: "تعرف على عمليتي الشهيق والزفير.", component: RespiratorySystemSimulation },
  "anatomy-3": { title: "الجهاز العصبي", subject: "التشريح", description: "استكشف مسار الفعل المنعكس.", component: NervousSystemSimulation },
  "anatomy-4": { title: "الجهاز الهضمي", subject: "التشريح", description: "تتبع رحلة الطعام داخل الجهاز الهضمي.", component: DigestiveSystemSimulation },
  "anatomy-5": { title: "الجهاز العضلي", subject: "التشريح", description: "تعرف على حركة العضلات أثناء ثني ومد الذراع.", component: MuscularSystemSimulation },
  "anatomy-6": { title: "الجهاز الهيكلي", subject: "التشريح", description: "استكشف عظام الجسم ووظائفها.", component: SkeletalSystemSimulation },
  "anatomy-7": { title: "ترشيح الكلية في النفرون", subject: "التشريح", description: "استكشف أثر ضغط الترشيح ونفاذية المرشح في معدل الترشيح.", component: AnatomyNephron },
  "anatomy-8": { title: "التغذية الراجعة الهرمونية", subject: "التشريح", description: "تابع أثر التغذية الراجعة السلبية في مستوى الهرمون.", component: AnatomyEndocrine },
  "anatomy-9": { title: "انتقال الإشارة عبر التشابك العصبي", subject: "التشريح", description: "غيّر الناقل العصبي وحساسية المستقبلات.", component: AnatomySynapse },
  "anatomy-10": { title: "قوس الفعل المنعكس", subject: "التشريح", description: "ادرس سرعة التوصيل العصبي وزمن الاستجابة.", component: AnatomyReflex },
  "anatomy-11": { title: "ميكانيكا المفاصل", subject: "التشريح", description: "احسب عزم الدوران مع تغير القوة وذراع العزم.", component: AnatomyJoint },
  "anatomy-12": { title: "مكونات الدم", subject: "التشريح", description: "استكشف مؤشر الهيماتوكريت في نموذج مبسط.", component: AnatomyBlood },
  "anatomy-13": { title: "تكيف عدسة العين", subject: "التشريح", description: "استكشف تكون الصورة في نموذج العدسة الرقيقة.", component: AnatomyVision },
  "anatomy-14": { title: "خصائص الموجة الصوتية والسمع", subject: "التشريح", description: "قارن التردد والسعة وخصائص الصوت.", component: AnatomyHearing },
  "anatomy-15": { title: "تنظيم درجة حرارة الجسم", subject: "التشريح", description: "ادرس أثر التنظيم الحراري في الانحراف عن القيمة المرجعية.", component: AnatomyTemperature },
  "anatomy-16": { title: "مستقبلات الجلد الحسية", subject: "التشريح", description: "غيّر شدة المؤثر وحساسية المستقبلات.", component: AnatomySkin },
};

export default async function ExperimentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const experiment = experiments[id];
  if (!experiment) {
    return <main className="min-h-screen grid place-items-center bg-slate-50 p-6" dir="rtl"><div className="rounded-3xl bg-white p-10 text-center shadow-xl"><h1 className="text-2xl font-black">التجربة غير موجودة</h1><Link href="/labs" className="primary-button mt-6">العودة للمعامل</Link></div></main>;
  }
  const Simulation = experiment.component;
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,#d1fae5,transparent_45%),#f0fdf4] px-4 py-8 md:py-12" dir="rtl">
      <div className="mx-auto max-w-6xl">
        <Link href={`/labs/${experiment.subject === "الفيزياء" ? "physics" : experiment.subject === "الكيمياء" ? "chemistry" : experiment.subject === "الأحياء" ? "biology" : "anatomy"}`} className="mb-6 inline-flex font-bold text-emerald-800 hover:text-emerald-950">← العودة إلى معمل {experiment.subject}</Link>
        <header className="mb-7 overflow-hidden rounded-3xl border border-white bg-white/90 p-6 shadow-lg md:p-9">
          <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-extrabold text-emerald-800">مختبر {experiment.subject}</span>
          <h1 className="mt-5 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">{experiment.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">{experiment.description}</p>
        </header>
        <section className="rounded-3xl border border-emerald-100 bg-white p-3 shadow-xl md:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-100 pb-4">
            <div><span className="text-xs font-bold text-emerald-700">التجربة التفاعلية</span><h2 className="mt-1 text-xl font-black text-slate-900">مساحة المحاكاة</h2></div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">جاهزة للتجربة</span>
          </div>
          <Simulation />
        </section>
        <ExperimentVideo id={id} />
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/labs" className="secondary-button">كل المعامل</Link><Link href="/" className="primary-button">الصفحة الرئيسية</Link></div>
      </div>
    </main>
  );
}
