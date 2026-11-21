import type { StaticImageData } from 'next/image';
import ianKomba from '@/public/images/leadership/ian-komba.jpg';
import norgaKomba from '@/public/images/leadership/norga-komba.jpg';
import violetMushi from '@/public/images/leadership/violet-mushi.jpg';
import type { Localized } from './types';

// To add a photo: save an upright portrait in /public/images/leadership/
// (scripts/prepare-media.mjs crops and resizes them), import it here as
// above and set it as `photo`. While `photo` is null the card shows the
// person's initials instead.

export type Leader = {
  slug: string;
  /** Names and titles stay the same in every language. */
  name: string;
  initials: string;
  title: string;
  focus: Localized<string[]>;
  bio: Localized;
  photo: StaticImageData | null;
};

export const leaders: Leader[] = [
  {
    slug: 'norga-komba',
    name: 'Dr. Norga Komba',
    initials: 'NK',
    title: 'Founder & Chief Executive Officer (CEO)',
    focus: {
      en: ['Strategic Leadership', 'Environmental & Natural Resources Governance', 'Policy & Sustainable Development'],
      sw: ['Uongozi wa Kimkakati', 'Utawala wa Mazingira na Maliasili', 'Sera na Maendeleo Endelevu'],
    },
    bio: {
      en: 'Provides strategic leadership to Ecosphere Solutions Limited, with expertise in environmental and natural resources governance, environmental policy, sustainable development and responsible investment.',
      sw: 'Hutoa uongozi wa kimkakati kwa Ecosphere Solutions Limited, akiwa na utaalamu katika utawala wa mazingira na maliasili, sera za mazingira, maendeleo endelevu na uwekezaji unaowajibika.',
    },
    photo: norgaKomba,
  },
  {
    slug: 'ian-komba',
    name: 'Eng. Ian Komba',
    initials: 'IK',
    title: 'Managing Director',
    focus: {
      en: ['Structural & Civil Engineering', 'Project Delivery', 'Business Development & Strategic Growth'],
      sw: ['Uhandisi wa Miundo na Ujenzi', 'Utekelezaji wa Miradi', 'Uendelezaji wa Biashara na Ukuaji wa Kimkakati'],
    },
    // Paragraphs are separated by a blank line (\n\n).
    bio: {
      en: "Eng. Ian Komba is a Tanzania-based Structural and Civil Engineer with over seven years of professional experience in structural design, construction management, and site supervision. He is an Engineer registered with the Engineers Registration Board (ERB) of Tanzania, with a strong background in the design, analysis, and execution of building and civil engineering projects.\n\nHis professional experience encompasses residential, commercial, industrial, and multi-storey developments, as well as specialized civil engineering structures. He has developed expertise in structural analysis, reinforced concrete design, construction supervision, quality control, and project coordination, with a strong commitment to delivering safe, functional, and cost-effective engineering solutions.\n\nIan is proficient in various engineering design and drafting applications, including AutoCAD, ETABS, ProtaStructure, and Tekla Structures. He combines technical knowledge with practical construction experience to bridge the gap between engineering design and on-site implementation.\n\nHe pursued a Master's Degree in Structural Engineering at the University of Dar es Salaam and holds a Bachelor's Degree in Building and Civil Engineering as well as a Diploma in Building Engineering.\n\nDriven by professionalism, innovation, and continuous learning, Ian is committed to contributing to the development of sustainable infrastructure and high-quality built environments in Tanzania and beyond.",
      sw: "Eng. Ian Komba ni Mhandisi wa Miundo na Ujenzi mwenye makazi yake Tanzania, mwenye uzoefu wa kitaaluma wa zaidi ya miaka saba katika usanifu wa miundo, usimamizi wa ujenzi na usimamizi wa eneo la kazi. Ni mhandisi aliyesajiliwa na Bodi ya Usajili wa Wahandisi (ERB) ya Tanzania, mwenye msingi imara katika usanifu, uchambuzi na utekelezaji wa miradi ya majengo na ya uhandisi wa ujenzi.\n\nUzoefu wake wa kitaaluma unajumuisha miradi ya makazi, biashara, viwanda na majengo ya ghorofa nyingi, pamoja na miundo maalum ya uhandisi wa ujenzi. Amekuza utaalamu katika uchambuzi wa miundo, usanifu wa zege lililoimarishwa kwa chuma, usimamizi wa ujenzi, udhibiti wa ubora na uratibu wa miradi, akiwa na dhamira thabiti ya kutoa suluhisho za kihandisi zilizo salama, zenye manufaa na za gharama nafuu.\n\nIan ana ujuzi katika programu mbalimbali za usanifu na uchoraji wa kihandisi, zikiwemo AutoCAD, ETABS, ProtaStructure na Tekla Structures. Huunganisha maarifa ya kiufundi na uzoefu wa vitendo wa ujenzi ili kuziba pengo kati ya usanifu wa kihandisi na utekelezaji uwandani.\n\nAlisomea Shahada ya Uzamili ya Uhandisi wa Miundo katika Chuo Kikuu cha Dar es Salaam, na ana Shahada ya Kwanza ya Uhandisi wa Majengo na Ujenzi pamoja na Stashahada ya Uhandisi wa Majengo.\n\nAkiongozwa na weledi, ubunifu na kujifunza kila wakati, Ian amejitolea kuchangia maendeleo ya miundombinu endelevu na mazingira ya ujenzi ya ubora wa juu nchini Tanzania na kwingineko.",
    },
    photo: ianKomba,
  },
  {
    slug: 'violet-mushi',
    name: 'Adv. Violet Mushi',
    initials: 'VM',
    title: 'Director of Governance, Compliance & Regulatory Affairs',
    focus: {
      en: ['Legal Compliance', 'Corporate Governance', 'Regulatory Strategy', 'Risk Management'],
      sw: ['Uzingatiaji wa Sheria', 'Utawala Bora wa Kampuni', 'Mkakati wa Udhibiti', 'Usimamizi wa Vihatarishi'],
    },
    bio: {
      en: "Leads the company's work on legal and regulatory compliance, corporate governance and risk management, supporting clients to navigate complex regulatory and institutional environments.",
      sw: 'Huongoza kazi za kampuni kuhusu uzingatiaji wa sheria na kanuni, utawala bora wa kampuni na usimamizi wa vihatarishi, akiwasaidia wateja kukabiliana na mazingira changamano ya kisheria na kitaasisi.',
    },
    photo: violetMushi,
  },
];
