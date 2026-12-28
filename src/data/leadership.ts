// Portrait sourced from Damilola Olaoye's University of Bristol research profile.
import damilolaPortrait from '@/assets/leadership/damilola-olaoye.jpeg';
import timileyinPortrait from '@/assets/leadership/timileyin-oni.webp';
import estherPortrait from '@/assets/leadership/esther-ilesanmi-ajisafe.webp';
import kehindePortrait from '@/assets/leadership/kehinde-adeniji.webp';
import bisoyePortrait from '@/assets/leadership/bisoye-durojaye.webp';

export interface Leader {
  id: string;
  name: string;
  role: string;
  biography: string[];
  portrait?: string;
}

export const leaders: Leader[] = [
    {
    id: 'damilola-olaoye',
    portrait: damilolaPortrait,
    name: 'Olaoye Damilola Quazeem',
    role: 'Founder and Executive Director',
    biography: [
      'Damilola is a pharmacist, global health researcher and PhD candidate in Population Health Sciences at the University of Bristol Medical School, funded by the National Institute for Health and Care Research (NIHR). He holds an MSc in Clinical Oncology from the University of Birmingham, where he was a Commonwealth Shared Scholar.',

      'His research experience spans clinical research, epidemiology, health inequalities, behavioural science, intervention evaluation and implementation research. He is an Associate Researcher at Wordsmith Global and has previously held research and technical roles at the University of Birmingham, APIN Public Health Initiatives and Lakeshore Cancer Center. He also contributed to the University of Oxford’s COVID-19 Government Response Tracker.',

      'At CAHRI, he provides strategic and scientific leadership, overseeing institutional development, research priorities, partnerships and capacity strengthening. His work is driven by a commitment to translating scientific evidence into policy and practice and advancing equitable, resilient health systems across Africa.',
    ],
  },
  {
    id: 'timileyin-oni',
    portrait: timileyinPortrait,
    name: 'Timileyin Omolayo Oni',
    role: 'Director · Digital Health and Innovation',
    biography: [
      'Timileyin is a pharmacist, health informatics professional and founder of DigitalShift Health Innovation. She holds a Master of Health Informatics from the University of Toronto and a Bachelor of Pharmacy from the University of Ibadan.',
      'She works as a Project Lead in Canada’s healthcare sector, driving large-scale digital health initiatives. Her experience spans artificial intelligence, clinical informatics, digital transformation, product development and healthcare innovation. At CAHRI, she leads digital health strategy and the exploration of technology-enabled solutions for research and health-system strengthening.',
    ],
  },
  {
    id: 'esther-ilesanmi-ajisafe',
    portrait: estherPortrait,
    name: 'Esther Ilesanmi-Ajisafe',
    role: 'Director · Programmes and Implementation',
    biography: [
      'Esther is a Senior Clinical Research Nurse at an NIHR Clinical Research Facility in England. A Commonwealth Scholar, she holds an MSc in Global Health from the Liverpool School of Tropical Medicine. Her experience includes programme planning and implementation, grant acquisition and management, and clinical research.',
      'Her research interests include infectious diseases, antimicrobial resistance, antimicrobial stewardship, infection prevention and control, and implementation science. She has received competitive research funding and has over 15 peer-reviewed publications. At CAHRI, she leads programme development, implementation and the translation of research into practice.',
    ],
  },
  {
    id: 'kehinde-adeniji',
    portrait: kehindePortrait,
    name: 'Kehinde Oluwaseyi Adeniji',
    role: 'Director · Partnerships and Resource Mobilisation',
    biography: [
      'Kehinde is a neurobiologist and Lecturer in Anatomy at Babcock University. She holds a BSc from Olabisi Onabanjo University and an MSc from the University of Ibadan, where she is pursuing a PhD in Neurobiology. Her research explores sleep and circadian biology, cognitive function, brain health and evidence synthesis.',
      'At CAHRI, she leads partnership development, funding opportunity identification and collaborative research proposals. She is passionate about academic mentorship, scientific communication and strengthening research capacity among emerging African researchers.',
    ],
  },
  
  {
    id: 'bisoye-durojaye',
    portrait: bisoyePortrait,
    name: 'Bisoye Durojaye',
    role: 'Director · Research Design and Methodology',
    biography: [
      'Bisoye is a pharmacist, clinical drug development researcher and Research Co-Lead at ACES Africa. She graduated with distinction in Pharmacy from the University of Ilorin and is pursuing an MSc in Clinical Drug Development at University College London, supported by competitive scholarships.',
      'She has several peer-reviewed publications and is a recipient of funding from the African Global Mental Health Institute. Her research interests include drug discovery and development, translational research and health challenges in low- and middle-income countries. At CAHRI, she leads research design, methodological development and scientific quality assurance.',
    ],
  },
];
