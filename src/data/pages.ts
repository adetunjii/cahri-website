import type { LinkItem } from '@/types';
import { additionalResearchProjects, amrReviewStatus } from './content';

export interface ContentSection {
  heading: string;
  id?: string;
  paragraphs?: string[];
  items?: { label?: string; text: string }[];
  details?: { label: string; text: string }[];
}

export interface ContentPage {
  title: string;
  intro: string;
  sections: ContentSection[];
  links?: LinkItem[];
}

export const pages: Record<string, ContentPage> = {
  
  about: {
    title: 'About CAHRI',
    intro: 'The Centre for Advanced Health Research and Innovation (CAHRI) is an African-led health research and innovation organisation established in Nigeria to strengthen the generation, interpretation and application of health evidence across Africa.',
    sections: [
      {
        heading: 'Why we exist',
        paragraphs: [
          'CAHRI was founded in recognition of the persistent gap between health research and the decisions that shape health policy, healthcare delivery and population health.',
          'We seek to address this gap by generating locally relevant evidence, strengthening research capacity and fostering collaboration between researchers, healthcare professionals, policymakers and communities.',
          'Our work spans evidence synthesis, primary research, implementation science, health policy, programme evaluation and research capacity development, with an emphasis on African leadership and equitable partnerships.',
        ],
      },
      {
        heading: 'Our vision',
        id: 'vision',
        paragraphs: [
          'An Africa where locally generated evidence informs stronger, more equitable health systems and better health outcomes for all.',
        ],
      },
      {
        heading: 'Our mission',
        id: 'mission',
        paragraphs: [
          'To generate and translate high-quality health evidence, strengthen research capacity and support evidence-informed health policies, programmes and practices across Africa.',
        ],
      },
      {
        heading: 'Our strategic objectives',
        items: [
          { text: 'Generate rigorous and locally relevant evidence addressing priority health challenges.' },
          { text: 'Promote the translation of research findings into health policy and practice.' },
          { text: 'Develop research capacity among emerging African researchers and health professionals.' },
          { text: 'Foster interdisciplinary and equitable research partnerships.' },
          { text: 'Support evidence-informed innovation and health-system improvement.' },
        ],
      },
      {
        heading: 'Our values',
        id: 'values',
        items: [
          { label: 'Scientific integrity', text: 'Rigorous methods, transparency, ethical conduct and responsible research.' },
          { label: 'African leadership', text: 'Research priorities and solutions shaped by African expertise and contexts.' },
          { label: 'Equity', text: 'Attention to underserved populations and avoidable health inequalities.' },
          { label: 'Collaboration', text: 'Meaningful partnerships across disciplines, institutions and sectors.' },
          { label: 'Practical impact', text: 'Research that contributes to policy, practice and health-system improvement.' },
          { label: 'Continuous learning', text: 'Building knowledge and refining approaches through evidence and reflection.' },
        ],
      },
    ],
    links: [
      {
        label: 'Meet our leadership',
        href: '/leadership/',
      },
      {
        label: 'Explore our work',
        href: '/our-work/',
      },
    ],
  },
  'our-work': {
    title: 'Our work',
    intro: 'CAHRI connects health research with policy, practice and health-system improvement through four interconnected areas of work. These areas provide the foundation for our research programmes, institutional partnerships and capacity development activities.',
    sections: [
      {
        heading: 'Research and evidence',
        id: 'research-and-evidence',
        paragraphs: [
          'Generating reliable, locally relevant evidence is central to CAHRI’s mission. We seek to address important health challenges across Africa through research that considers effectiveness, equity, implementation and the contexts in which health interventions operate.',
          'Our research approach encompasses evidence synthesis, systematic and umbrella reviews, epidemiological research, quantitative and qualitative methods, evidence-gap mapping and health services research.',
          'Our initial focus on evidence synthesis provides a foundation for identifying research gaps, informing future primary research and developing collaborative research programmes that respond to African health priorities.',
        ],
      },
      {
        heading: 'Policy and practice',
        id: 'policy-and-practice',
        paragraphs: [
          'Health research achieves its wider purpose when it informs decisions and contributes to improvements in health services and population health.',
          'CAHRI seeks to strengthen the relationship between research, policymaking and healthcare delivery through policy analysis, implementation research, programme evaluation and knowledge translation.',
          'We aim to collaborate with policymakers, healthcare professionals, public health institutions and community organisations to understand their evidence needs and develop accessible research outputs, policy briefs and practical recommendations.',
          'Our approach recognises that evidence alone is not sufficient. Understanding organisational behaviour, resource constraints, institutional contexts and implementation barriers is essential to translating knowledge into sustainable improvements.',
        ],
      },
      {
        heading: 'Research capacity',
        id: 'research-capacity',
        paragraphs: [
          'Strengthening African research capacity is fundamental to building a sustainable, locally driven health research ecosystem.',
          'CAHRI aims to support emerging researchers, students and healthcare professionals through practical research experience, mentorship, collaborative learning and professional development.',
          'Our capacity development priorities include research methodology, evidence synthesis, epidemiology, data analysis, scientific writing, research ethics, implementation science and grant development.',
          'Through collaborative research projects and future structured training programmes, we seek to provide opportunities for researchers to develop their skills, contribute to meaningful scientific outputs and participate in equitable research partnerships.',
        ],
      },
      {
        heading: 'Innovation and translation',
        id: 'innovation-and-translation',
        paragraphs: [
          'CAHRI views innovation as the development, adaptation and evaluation of approaches that respond to real health-system challenges.',
          'Our interests include responsible digital health innovation, improved research methodologies, behavioural and organisational interventions, health information systems and context-sensitive models of healthcare delivery.',
          'We aim to work alongside researchers, health institutions, communities and other partners to identify practical problems, develop appropriate solutions and evaluate their feasibility, acceptability, effectiveness and sustainability.',
          'We recognise that innovation must be grounded in evidence, responsive to local priorities and accessible to the populations it is intended to serve.',
        ],
      },
      {
        heading: 'Connecting our areas of work',
        paragraphs: [
          'These four areas are mutually reinforcing. Research generates evidence, policy and practice provide pathways for its application, capacity development strengthens the people and institutions involved, and innovation supports the development and evaluation of practical solutions.',
          'Together, they provide a foundation for CAHRI’s contribution to stronger, more equitable health systems across Africa.',
        ],
      },
    ],
    links: [
      {
        label: 'Explore our research',
        href: '/research/',
      },
      {
        label: 'Partner with CAHRI',
        href: '/partner/',
      },
    ],
  },

  
  research: {
    title: 'Research priorities',
    intro: 'CAHRI is an African-led research and innovation centre focused on stronger primary healthcare and equitable health systems; infectious diseases, antimicrobial resistance and medicines security; women’s, children’s and adolescent health; and long-term conditions and healthy living across the life course. We generate and synthesise evidence, develop research capability, and work with communities, practitioners and decision-makers to translate knowledge into stronger policy, better services and more equitable health outcomes.',
    sections: [
      {
        heading: 'Stronger primary healthcare and equitable health systems',
        id: 'primary-healthcare',
        paragraphs: [
          'This is CAHRI’s foundational research theme. We seek to understand and address the barriers to accessible, effective and equitable health services, with particular attention to primary healthcare, delivery, financing, workforce, data and implementation.',
          'Our research interests include:',
        ],
        items: [
          { text: 'Quality and safety of care' },
          { text: 'Primary healthcare performance' },
          { text: 'Universal health coverage' },
          { text: 'Health financing and financial protection' },
          { text: 'Health workforce capacity and retention' },
          { text: 'Access to essential medicines and diagnostics' },
          { text: 'Referral systems and continuity of care' },
          { text: 'Routine health information systems' },
          { text: 'Implementation and evaluation of health reforms' },
          { text: 'Inequalities affecting rural, poor and underserved populations' },
        ],
      },
      {
        heading: 'Infectious diseases, antimicrobial resistance and medicines security',
        id: 'infectious-diseases-amr',
        paragraphs: [
          'This theme addresses infectious diseases, antimicrobial resistance (AMR), medicines security and health security. We seek to understand how surveillance, diagnostic and medicine systems, health policies and human behaviour influence prevention, treatment and preparedness.',
          'Our initial evidence synthesis programme includes an umbrella review of interventions addressing antimicrobial resistance in Africa. Our wider research interests include:',
        ],
        items: [
          { text: 'Antimicrobial resistance and stewardship' },
          { text: 'Antibiotic access and appropriate use' },
          { text: 'Infection prevention and control' },
          { text: 'Healthcare-associated infections' },
          { text: 'Surveillance and laboratory systems' },
          { text: 'Diagnostic stewardship' },
          { text: 'Medicine quality and supply' },
          { text: 'Outbreak preparedness' },
          { text: 'Evaluation of infectious-disease programmes' },
          { text: 'Human behaviour affecting antimicrobial use' },
        ],
      },
      {
        heading: 'Women’s, children’s and adolescent health and wellbeing',
        id: 'women-children-adolescent-health',
        paragraphs: [
          'This theme focuses on health and wellbeing across childhood, adolescence and the reproductive years, including maternal and newborn health. We aim to investigate barriers to access, utilisation, quality and equity of services, and evaluate interventions that respond to the needs of communities.',
          'Our research interests include:',
        ],
        items: [
          { text: 'Maternal and newborn health' },
          { text: 'Quality of antenatal, delivery and postnatal care' },
          { text: 'Child survival and development' },
          { text: 'Adolescent health and wellbeing' },
          { text: 'Sexual and reproductive health' },
          { text: 'Nutrition and anaemia' },
          { text: 'Immunisation and zero-dose children' },
          { text: 'Adolescent-friendly health services' },
          { text: 'Quality and respectful care' },
          { text: 'Evaluation of community and primary-care interventions' },
        ],
      },
      {
        heading: 'Long-term conditions and healthy lives across the life course',
        id: 'long-term-conditions',
        paragraphs: [
          'This theme addresses prevention, early diagnosis, treatment, continuity of care and wellbeing for people living with long-term conditions at different stages of life. We seek to understand how health systems can provide integrated, person-centred and equitable care, including for people with multiple health needs and older populations.',
          'Our research interests include:',
        ],
        items: [
          { text: 'Hypertension, cardiovascular disease and stroke' },
          { text: 'Diabetes and chronic kidney disease' },
          { text: 'Cancer prevention, diagnosis and continuing care' },
          { text: 'Chronic respiratory conditions' },
          { text: 'Sickle cell disease and other severe chronic conditions' },
          { text: 'Mental health within integrated care' },
          { text: 'Multimorbidity' },
          { text: 'Medication safety and adherence' },
          { text: 'Rehabilitation and functional ability' },
          { text: 'Healthy ageing, frailty and care needs' },
          { text: 'Informal caregivers and family support' },
          { text: 'Integrated chronic care through primary healthcare' },
        ],
      },
      {
        heading: 'Cross-cutting research commitments',
        items: [
          { label: 'Health systems strengthening', text: 'Understanding how health services, institutions, financing, workforce capacity and governance influence the delivery of effective and equitable healthcare.' },
          { label: 'Implementation science', text: 'Investigating how evidence-informed interventions can be introduced, adapted, evaluated and sustained within real-world health systems.' },
          { label: 'Health equity', text: 'Examining avoidable differences in health outcomes, access to services and the experiences of underserved populations.' },
          { label: 'Evidence synthesis and research methodology', text: 'Bringing together existing knowledge, identifying evidence gaps and strengthening the methodological foundations of health research.' },
          { label: 'Behavioural and social science', text: 'Understanding the individual, organisational, social and institutional factors that influence health behaviour, healthcare delivery and policy implementation.' },
        ],
      },
      {
        heading: 'From evidence to new research',
        paragraphs: [
          'CAHRI’s initial research strategy prioritises evidence synthesis as a foundation for developing coherent and sustainable research programmes.',
          'By examining what is already known, where uncertainties remain and which populations or settings are underrepresented, we seek to identify meaningful opportunities for primary research, intervention development, policy engagement and institutional collaboration.',
        ],
      },
    ],
    links: [
      {
        label: 'Explore our research projects',
        href: '/research-and-projects/',
      },
      {
        label: 'Collaborate with us',
        href: '/partner/',
      },
    ],
  },

  'research-and-projects': {
    title: 'Research and projects',
    intro: 'CAHRI develops and supports research that responds to priority health challenges across Africa. Our research portfolio brings together evidence synthesis, primary research, implementation studies and programme evaluation, with the aim of informing health policy, healthcare delivery and future scientific enquiry.',
    sections: [
      {
        heading: 'Our research portfolio',
        paragraphs: [
          'Our initial research programme prioritises the synthesis of existing evidence to establish a foundation for future primary research, intervention development and policy engagement.',
          'Research projects are developed around our thematic priorities, with attention to methodological rigour, contextual relevance, health equity and opportunities for practical application.',
        ],
      },
      {
        heading: 'Interventions addressing antimicrobial resistance in Africa: An umbrella review',
        id: 'amr-review',
        details: [
          { label: 'Research theme', text: 'Infectious diseases, antimicrobial resistance and medicines security.' },
          { label: 'Study design', text: 'Umbrella review of existing research reviews.' },
          { label: 'Project status', text: amrReviewStatus + '.' },
        ],
        paragraphs: [
          'Antimicrobial resistance presents a significant challenge to health systems across Africa. Although a growing body of research examines interventions addressing antimicrobial resistance, the available evidence is distributed across different settings, populations and intervention approaches.',
          'This project aims to bring together evidence from existing reviews to understand the range of interventions that have been studied, assess the available evidence and identify important gaps in research and implementation.',
          'The review considers interventions relevant to antimicrobial stewardship, infection prevention and control, surveillance, diagnostics, policy and other approaches to addressing antimicrobial resistance.',
        ],
      },
      {
        heading: 'Research objectives',
        items: [
          { text: 'Identify and characterise existing reviews of interventions addressing antimicrobial resistance in Africa.' },
          { text: 'Examine the intervention approaches, populations, healthcare settings and outcomes represented in the available evidence.' },
          { text: 'Assess the methodological quality and limitations of the existing reviews.' },
          { text: 'Identify evidence gaps and opportunities for future research, policy development and implementation.' },
          { text: 'Consider the implications of the available evidence for African health systems and antimicrobial resistance priorities.' },
        ],
      },
      {
        heading: 'Research progress',
        paragraphs: [
          'The review question and eligibility criteria have been developed, and literature searches have been conducted across multiple bibliographic databases.',
          'Literature screening has been completed and the research team is extracting information from eligible reviews.',
          'Methodological quality assessment, evidence synthesis and interpretation will inform the final findings and recommendations.',
        ],
      },
      {
        heading: 'Expected research outputs',
        items: [
          { text: 'A scientific manuscript reporting the findings of the umbrella review.' },
          { text: 'A synthesis of evidence gaps and priorities for future antimicrobial resistance research in Africa.' },
          { text: 'Accessible research summaries and policy-relevant outputs for healthcare professionals, researchers and decision-makers.' },
        ],
      },
      {
        heading: additionalResearchProjects[0].title,
        id: additionalResearchProjects[0].id,
        details: [
          { label: 'Research theme', text: 'Infectious diseases, antimicrobial resistance and medicines security.' },
          { label: 'Study design', text: 'Proposed national cross-sectional, mixed-methods facility assessment.' },
          { label: 'Project status', text: additionalResearchProjects[0].status + '.' },
        ],
        paragraphs: [
          'NiTAMSI is a proposed national initiative to map antimicrobial stewardship structures, activities and implementation gaps within Nigerian tertiary healthcare institutions. The intended geographic scope covers all six geopolitical zones.',
          'The study aims to establish a national baseline of stewardship capacity and practice, examine barriers and facilitators to implementation, and identify priorities for strengthening stewardship programmes. The proposed approach includes facility-level assessment and qualitative enquiry, subject to protocol development and appropriate approvals.',
          'The intended outputs include a national report, scientific publications and policy-relevant recommendations, with confidential feedback to participating institutions where appropriate.',
        ],
      },
      {
        heading: 'Outpatient prescribing practices and antibiotic utilisation before, during and after COVID-19 in Ibadan',
        id: additionalResearchProjects[1].id,
        details: [
          { label: 'Research theme', text: 'Infectious diseases, antimicrobial resistance and medicines security.' },
          { label: 'Study design', text: 'Proposed retrospective, repeated cross-sectional study.' },
          { label: 'Project status', text: additionalResearchProjects[1].status + '.' },
        ],
        paragraphs: [
          'This undergraduate research project proposes to examine outpatient prescribing practices and antibiotic utilisation in Ibadan, Nigeria, across periods before, during and after the COVID-19 pandemic.',
          'The study will use existing prescription records to assess WHO core prescribing indicators, antibiotic use by Access, Watch and Reserve (AWaRe) category, and alignment with the Nigerian Essential Medicines List.',
          'The project aims to develop practical skills in drug utilisation research and generate locally relevant evidence to support rational prescribing. Feasibility, the final protocol and appropriate ethics and facility approvals will be established before data collection.',
        ],
      },
      {
        heading: 'Future research projects',
        paragraphs: [
          'CAHRI is developing additional research questions and collaborative opportunities across all four thematic priorities: stronger primary healthcare and equitable health systems; infectious diseases, antimicrobial resistance and medicines security; women’s, children’s and adolescent health and wellbeing; and long-term conditions and healthy lives across the life course.',
          'New projects will be added to this portfolio once their research objectives, methods and implementation arrangements have been established.',
        ],
      },
      {
        heading: 'Publications and knowledge products',
        paragraphs: [
          'CAHRI intends to make its research findings accessible to academic audiences, policymakers, healthcare professionals and communities through scientific publications, research reports, evidence summaries, policy briefs and other knowledge products.',
          'Verified research outputs and publication links will be added as they become available.',
        ],
      },
      {
        heading: 'Research integrity and transparency',
        paragraphs: [
          'CAHRI is committed to ethical research, transparent reporting, responsible data management and appropriate recognition of research contributions.',
          'Our approach supports the use of established methodological and reporting standards, protocol registration where appropriate, fair authorship arrangements and transparent communication of research limitations.',
        ],
      },
    ],
    links: [
      {
        label: 'Follow our research progress',
        href: '/#research',
      },
      {
        label: 'Discuss a research collaboration',
        href: '/partner/',
      },
    ],
  },

  insights: {
    title: 'Insights',
    intro: 'Explore perspectives on health research, policy, research methodology and emerging health challenges across Africa. Through research explainers, commentary and institutional updates, CAHRI seeks to make scientific knowledge more accessible and encourage meaningful conversations between researchers, practitioners, policymakers and communities.',
    sections: [
      {
        heading: 'Why CAHRI is starting with evidence synthesis',
        id: 'why-evidence-synthesis',
        paragraphs: [
          'Research begins with understanding what is already known. Before developing new studies or interventions, it is important to examine existing evidence, identify areas of uncertainty and understand where further research could make a meaningful contribution.',
          'Evidence synthesis provides a structured approach to bringing together findings from existing research. It helps researchers identify patterns, inconsistencies, methodological limitations and gaps in knowledge.',
          'For CAHRI, evidence synthesis provides a foundation for developing research programmes that respond to clearly identified health needs rather than pursuing isolated research questions.',
          'Our approach is to use existing evidence to inform future primary research, institutional partnerships, intervention development and engagement with policymakers.',
        ],
      },
      {
        heading: 'Understanding antimicrobial resistance interventions in Africa',
        id: 'amr-in-africa',
        paragraphs: [
          'Addressing antimicrobial resistance requires more than identifying which microorganisms are resistant to treatment. It also requires understanding how antimicrobials are prescribed, accessed and used, and how health systems can support responsible use.',
          'Interventions addressing antimicrobial resistance can operate at multiple levels, including healthcare facilities, communities, medicine supply systems, laboratories and national policy environments.',
          'Understanding whether an intervention is effective is important, but so is understanding how it was implemented, the resources required and the conditions under which it may be applicable elsewhere.',
          'CAHRI’s ongoing umbrella review seeks to bring together existing research reviews of antimicrobial resistance interventions in Africa. Through this work, we aim to better understand the available evidence and identify opportunities for future research and policy development.',
        ],
      },
      {
        heading: 'Why context matters in health research',
        id: 'context-in-health-research',
        paragraphs: [
          'Health interventions do not operate in isolation. Their effectiveness can be influenced by healthcare infrastructure, workforce capacity, financial resources, organisational behaviour, cultural practices and the needs of the populations they serve.',
          'An approach that works in one health system may require adaptation before it can be implemented successfully in another.',
          'Implementation science offers an opportunity to examine not only whether interventions work, but also how they are adopted, delivered, adapted and sustained within different settings.',
          'At CAHRI, we recognise the importance of understanding these contextual factors when generating, interpreting and translating evidence for African health systems.',
        ],
      },
      {
        heading: 'Contribute to Insights',
        paragraphs: [
          'CAHRI welcomes expressions of interest from researchers, healthcare professionals and other contributors interested in sharing evidence-informed perspectives relevant to our research priorities.',
          'Potential contributions may include research summaries, methodological explainers, policy commentary and reflections on health-system challenges. Contributions will be subject to editorial review before publication.',
        ],
      },
    ],
    links: [
      {
        label: 'Explore our research',
        href: '/research/',
      },
      {
        label: 'Discuss a contribution',
        href: '/contact/',
      },
    ],
  },

  'learning-and-opportunities': {
    title: 'Learning and opportunities',
    intro: 'CAHRI is committed to strengthening research capacity and supporting the development of emerging African researchers, healthcare professionals and future research leaders. Our approach emphasises practical learning, mentorship, scientific collaboration and meaningful participation in health research.',
    sections: [
      {
        heading: 'Our approach to research capacity development',
        paragraphs: [
          'Developing research capacity requires more than theoretical instruction. It requires opportunities to apply research methods, work alongside experienced researchers, receive constructive feedback and contribute to meaningful scientific work.',
          'CAHRI seeks to provide a supportive environment in which individuals can develop their research interests, strengthen their methodological skills and gain experience across different stages of the research process.',
          'Our capacity development approach combines practical research participation, mentorship, collaborative learning and professional development.',
        ],
      },
      {
        heading: 'CAHRI Research Academy',
        id: 'research-academy',
        paragraphs: [
          'The CAHRI Research Academy is a planned institutional initiative intended to provide structured learning opportunities in health research and related disciplines.',
          'Proposed training areas include research methodology, systematic reviews and evidence synthesis, epidemiology, biostatistics, qualitative research, implementation science, health policy research, scientific writing, research ethics and grant development.',
          'Training will emphasise the practical application of research methods and the development of skills relevant to addressing African health priorities.',
          'Information about courses, workshops and registration will be published once the relevant training activities are formally established.',
        ],
      },
      {
        heading: 'Emerging Researchers Programme',
        id: 'emerging-researchers',
        paragraphs: [
          'The proposed Emerging Researchers Programme aims to support students, early-career researchers and healthcare professionals interested in developing sustained research careers.',
          'Through mentorship, collaborative research and knowledge exchange, the programme seeks to help participants develop research questions, strengthen analytical skills, communicate scientific findings and identify opportunities for professional development.',
          'The programme will promote interdisciplinary collaboration and equitable participation in African-led research.',
        ],
      },
      {
        heading: 'Research internships and volunteering',
        id: 'research-volunteering',
        paragraphs: [
          'CAHRI provides opportunities for eligible research volunteers and interns to contribute to collaborative health research activities while developing practical research experience.',
          'Depending on project needs and individual experience, participants may contribute to literature searching, evidence screening, data extraction, critical appraisal, data management, scientific writing and research dissemination.',
          'Participants may benefit from research mentorship, methodological training, interdisciplinary collaboration and opportunities to contribute to scientific publications.',
          'Authorship and other forms of research recognition will be determined by individual contributions and recognised academic authorship standards.',
          'We particularly welcome individuals with an interest or background in healthcare, public health, pharmacy, medicine, epidemiology, social science, health policy and related disciplines.',
        ],
      },
      {
        heading: 'Evidence-to-Policy Forum',
        id: 'evidence-to-policy',
        paragraphs: [
          'CAHRI proposes to establish an Evidence-to-Policy Forum that brings together researchers, policymakers, healthcare professionals and other stakeholders to discuss priority health challenges.',
          'The forum will provide opportunities for knowledge exchange, discussion of emerging evidence and consideration of the practical implications of research for health policy and service delivery.',
          'Future activities may include research seminars, methodological discussions, policy dialogues and presentations of ongoing research.',
        ],
      },
      {
        heading: 'Ethical and collaborative research practice',
        paragraphs: [
          'CAHRI seeks to foster a research environment grounded in integrity, mutual respect, accountability and equitable collaboration.',
          'Participants are expected to uphold research ethics, confidentiality, responsible data management and agreed project responsibilities.',
          'Research contributions will be recognised fairly and transparently, with attention to individual development and the collective objectives of each project.',
        ],
      },
      {
        heading: 'Current and future opportunities',
        paragraphs: [
          'Research internships, volunteering opportunities, training programmes and other calls for participation will be announced as they become available.',
          'Each advertised opportunity will include relevant eligibility criteria, expected commitments, application requirements and deadlines.',
          'Individuals interested in future opportunities are welcome to contact CAHRI and follow our institutional announcements.',
        ],
      },
    ],
    links: [
      {
        label: 'Enquire about opportunities',
        href: '/contact/?topic=learning-and-opportunities',
      },
      {
        label: 'Explore our research projects',
        href: '/research-and-projects/',
      },
    ],
  },

  
  partner: {
    title: 'Partner with CAHRI',
    intro: 'Addressing complex health challenges requires collaboration across disciplines, institutions, sectors and geographical boundaries. CAHRI welcomes partnerships that strengthen African-led health research, generate relevant evidence and contribute to improvements in health policy, healthcare delivery and population health.',
    sections: [
      {
        heading: 'Why partner with CAHRI?',
        paragraphs: [
          'CAHRI seeks to bring together research expertise, local knowledge and an understanding of the contexts in which African health systems operate.',
          'Our approach to partnership is grounded in identifying shared research priorities, developing meaningful questions and creating opportunities for evidence generation, knowledge exchange and practical application.',
          'We welcome collaborations that combine complementary expertise and resources while strengthening the capacity of African researchers and institutions to lead health research.',
        ],
      },
      {
        heading: 'Researchers and universities',
        paragraphs: [
          'We welcome collaboration with academic institutions, research centres and individual researchers interested in addressing priority health challenges across Africa.',
          'Potential areas of collaboration include joint research projects, systematic reviews and evidence synthesis, interdisciplinary research, scientific publications, research supervision, methodological training and joint grant applications.',
          'CAHRI seeks to foster academic partnerships that promote knowledge exchange, equitable research leadership and sustained institutional relationships.',
        ],
      },
      {
        heading: 'Health institutions and healthcare professionals',
        paragraphs: [
          'Healthcare professionals and institutions possess valuable insights into the challenges affecting healthcare delivery and patient outcomes.',
          'CAHRI welcomes opportunities to collaborate on health services research, clinical practice improvement, antimicrobial stewardship, medicines utilisation, programme evaluation and the development of context-sensitive healthcare interventions.',
          'Such partnerships can help identify practice-based research priorities and support the translation of research findings into healthcare improvement.',
        ],
      },
      {
        heading: 'Policymakers and public agencies',
        paragraphs: [
          'CAHRI seeks to contribute to evidence-informed policymaking by strengthening the relationship between health research and public decision-making.',
          'Potential collaborations include policy analysis, evidence reviews, implementation research, independent programme evaluation, technical advisory work and the development of policy-relevant research outputs.',
          'We welcome engagement with government departments, public health agencies and other institutions responsible for health policy and programme delivery.',
        ],
      },
      {
        heading: 'Community and civil society organisations',
        paragraphs: [
          'Communities possess knowledge and lived experiences that are essential to understanding health challenges and developing appropriate responses.',
          'CAHRI values meaningful community engagement throughout the research process, from identifying research priorities to interpreting findings and communicating evidence.',
          'We welcome partnerships with civil society organisations, patient groups and community-based institutions interested in participatory research, programme evaluation, health equity and community-informed interventions.',
        ],
      },
      {
        heading: 'Funders and development partners',
        paragraphs: [
          'We welcome engagement with funding organisations, philanthropic institutions and development partners committed to strengthening African health research and health systems.',
          'Potential areas of support include evidence synthesis, primary research, research capacity development, knowledge translation, implementation research and the development of sustainable research infrastructure.',
          'CAHRI seeks to develop partnerships that respond to documented health needs and establish clear pathways towards scientific, institutional and societal impact.',
        ],
      },
      {
        heading: 'Our partnership principles',
        items: [
          { label: 'African leadership', text: 'Supporting meaningful African participation in research leadership, priority-setting and decision-making.' },
          { label: 'Shared purpose', text: 'Developing collaborations around clearly defined objectives and mutual interests.' },
          { label: 'Equity and mutual benefit', text: 'Promoting fair distribution of responsibilities, resources, opportunities and research recognition.' },
          { label: 'Scientific integrity', text: 'Maintaining methodological rigour, transparency and ethical research practices.' },
          { label: 'Responsible data governance', text: 'Agreeing appropriate arrangements for data access, ownership, confidentiality and use.' },
          { label: 'Sustainability', text: 'Building relationships that contribute to long-term research capacity and institutional development.' },
        ],
      },
      {
        heading: 'Start a conversation',
        paragraphs: [
          'We welcome enquiries from prospective partners at different stages of research and programme development.',
          'Whether you have an established research proposal, an emerging research question or an interest in exploring shared institutional priorities, we encourage you to contact us to discuss potential areas of collaboration.',
        ],
      },
    ],
    links: [
      {
        label: 'Discuss a collaboration',
        href: '/contact/?topic=partnership',
      },
      {
        label: 'Explore our research priorities',
        href: '/research/',
      },
    ],
  },

  
  contact: {
    title: 'Contact CAHRI',
    intro: 'We welcome enquiries from researchers, healthcare professionals, academic institutions, policymakers, community organisations, funding partners and individuals interested in our work.',
    sections: [
      {
        heading: 'General enquiries',
        id: 'enquiry-form',
        paragraphs: [
          'For general information about CAHRI, our activities, research priorities and institutional programmes, please contact us using our official email address.',
          'Email: cahri.research@gmail.com',
        ],
      },
      {
        heading: 'Research and institutional partnerships',
        paragraphs: [
          'For enquiries relating to joint research, evidence synthesis, programme evaluation, research funding, technical collaboration and institutional partnerships, please provide a brief description of your interests and proposed area of collaboration.',
        ],
      },
      {
        heading: 'Learning and research opportunities',
        paragraphs: [
          'Individuals interested in research internships, volunteering, mentorship, training and professional development are welcome to enquire about current and future opportunities.',
        ],
      },
      {
        heading: 'Media and communications',
        paragraphs: [
          'For enquiries relating to research commentary, institutional announcements, scientific communication and contributions to CAHRI Insights, please contact us by email.',
        ],
      },
      {
        heading: 'Our location',
        paragraphs: [
          'Centre for Advanced Health Research and Innovation (CAHRI)',
          'Nigeria',
          'Our research and institutional interests extend across Africa.',
        ],
      },
      {
        heading: 'Before contacting us',
        paragraphs: [
          'Please include your name, organisation where applicable, the purpose of your enquiry and relevant information about your proposed engagement.',
          'Please do not include confidential patient information, identifiable research data or other sensitive personal information in general enquiries.',
        ],
      },
    ],
    links: [
      {
        label: 'cahri.research@gmail.com',
        href: 'mailto:cahri.research@gmail.com',
      },
      {
        label: 'Privacy information',
        href: '/privacy-notice/',
      },
    ],
  },

  
  'privacy-notice': {
    title: 'Privacy information',
    intro: 'The Centre for Advanced Health Research and Innovation (CAHRI) recognises the importance of privacy, responsible data management and the protection of personal information. This page provides preliminary information about privacy when using our website or contacting our organisation.',
    sections: [
      {
        heading: 'Personal information you provide',
        paragraphs: [
          'When contacting CAHRI by email, you may provide your name, email address, institutional affiliation and information relating to your enquiry.',
          'Please provide only the information necessary for your enquiry and avoid sharing confidential patient information, identifiable research data or other sensitive personal information through general communication channels.',
        ],
      },
      {
        heading: 'Purpose of collecting information',
        paragraphs: [
          'Information submitted through institutional enquiries may be used to respond to requests, communicate about research and collaboration opportunities, and facilitate relevant institutional engagement.',
          'Specific research activities, training programmes and recruitment processes may require additional information. Separate privacy information should be provided where appropriate to the nature of those activities.',
        ],
      },
      {
        heading: 'Research ethics and data protection',
        paragraphs: [
          'CAHRI is committed to responsible research practices, ethical conduct and appropriate protection of research participant information.',
          'Research projects involving human participants or personal data are expected to establish appropriate arrangements for ethical approval, informed consent where required, confidentiality, data management and secure information handling.',
          'Research-specific privacy information should be provided through the relevant participant information materials and study documentation.',
        ],
      },
      {
        heading: 'Website preferences',
        paragraphs: [
          'Our website uses browser local storage to remember your selected light or dark display preference.',
          'The current website also loads fonts through Google Fonts, which involves a connection to an external service.',
          'You can manage browser storage and related preferences through your browser settings.',
        ],
      },
      {
        heading: 'External websites and services',
        paragraphs: [
          'Our website may contain links to scientific publications, research resources, partner institutions and other external services.',
          'External websites have their own privacy arrangements. Visitors are encouraged to review the relevant privacy information when using those services.',
        ],
      },
      {
        heading: 'Your privacy rights',
        paragraphs: [
          'Depending on applicable data protection requirements and the circumstances of processing, individuals may have rights relating to access, correction, deletion or restriction of their personal information.',
          'Individuals may also raise concerns with the Nigeria Data Protection Commission where applicable.',
          'For questions about personal information held by CAHRI, please contact us using the details provided below.',
        ],
      },
      {
        heading: 'Contact us about privacy',
        paragraphs: [
          'Centre for Advanced Health Research and Innovation (CAHRI)',
          'Email: cahri.research@gmail.com',
        ],
      },
    ],
    links: [
      {
        label: 'Contact CAHRI about privacy',
        href: 'mailto:cahri.research@gmail.com?subject=Privacy%20enquiry',
      },
    ],
  },
};
