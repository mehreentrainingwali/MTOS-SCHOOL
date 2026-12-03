export const LINKS = {
  whatsapp: 'https://wa.me/923003667170',
  whatsappEnroll:
    'https://wa.me/923003667170?text=Assalam%20o%20Alaikum%20Mehreen%2C%20I%20would%20like%20to%20inquire%20about%20MTOS%20Kids%20School%20admissions.',
  whatsappNumber: '0300 3667170',
  website: 'https://www.mtos.pk',
  email: 'mailto:mehreentrainingwali@gmail.com',
  emailDisplay: 'mehreentrainingwali@gmail.com',
  youtube: 'https://www.youtube.com/@MehreenTrainingWali',
  youtubeHandle: '@MehreenTrainingWali',
  linkedin: 'https://www.linkedin.com/in/mehreen-trainingwali-a55509299/',
} as const;

export const ASSETS = {
  logo: '/assets/aistudio/Untitled_Design__7__5187d600.png',
} as const;

export interface ClassroomSession {
  id: string;
  src: string;
  title: string;
  caption: string;
  dateLabel: string;
  cohortLabel: string;
  featured?: boolean;
}

export const CLASSROOM_SESSIONS: ClassroomSession[] = [
  {
    id: 'session-nov-13',
    src: '/assets/aistudio/Screenshot_2025-11-13_194554_b8bfaf92.png',
    title: 'Active Q&A & Hand-Raising Workshop',
    caption:
      'Full interactive cohort with students actively raising hands, participating in live chat discussions, and collaborating on real-time AI exercises.',
    dateLabel: 'November 2025',
    cohortLabel: 'Cohort Workshop',
  },
  {
    id: 'session-sept-19',
    src: '/assets/aistudio/Screenshot_2025-09-19_115019_8afafecc.png',
    title: 'AI & Digital Skills Full Cohort',
    caption:
      'Over 20 young learners ages 8–17 joining live from home to explore generative AI, creative tools, and digital storytelling together.',
    dateLabel: 'September 2025',
    cohortLabel: 'Ages 8–17 Track',
  },
  {
    id: 'session-oct-02',
    src: '/assets/aistudio/Screenshot_2025-10-02_121642_3c9ed7d3.png',
    title: 'Foundation Level Student Batch',
    caption:
      'Structured foundation cohort building core technology literacy, safe AI habits, and creative project confidence week by week.',
    dateLabel: 'October 2025',
    cohortLabel: 'Foundation Batch',
  },
  {
    id: 'session-jan-22',
    src: '/assets/aistudio/Screenshot_2026-01-22_120531_f7ac7aa9.png',
    title: 'Public Speaking & Presentation Session',
    caption:
      'Live cohort presentation day where students practice speaking clearly, expressing original thoughts, and sharing finished digital projects.',
    dateLabel: 'January 2026',
    cohortLabel: 'Confidence & Speaking',
  },
];

export type CurriculumTabId = 'ai' | 'creative' | 'web' | 'confidence';

export interface CurriculumTrack {
  id: CurriculumTabId;
  label: string;
  headline: string;
  summary: string;
  ageRange: string;
  modules: {
    title: string;
    detail: string;
  }[];
  tools: string[];
}

export const CURRICULUM_TRACKS: CurriculumTrack[] = [
  {
    id: 'ai',
    label: 'AI & Prompting',
    headline: 'Practical AI Literacy & Structured Thinking',
    summary:
      'Students learn how modern AI systems work, how to write clear and effective prompts, and how to verify answers with critical judgment rather than blindly copying outputs.',
    ageRange: 'Ages 8–17 · Beginner to Advanced',
    modules: [
      {
        title: 'AI Foundations & Responsible Use',
        detail:
          'Understanding what AI can and cannot do, digital safety habits, and ethical use for schoolwork and personal projects.',
      },
      {
        title: 'Structured Prompt Engineering',
        detail:
          'Communicating clearly with tools like ChatGPT and Gemini to brainstorm, research, outline ideas, and solve real problems.',
      },
      {
        title: 'Critical Thinking & Fact-Checking',
        detail:
          'Evaluating AI responses, spotting inaccuracies, asking sharper follow-up questions, and keeping human originality at the center.',
      },
      {
        title: 'Study & Productivity Workflows',
        detail:
          'Turning everyday screen time into focused skill time with organized notes, study aids, and guided weekly challenges.',
      },
    ],
    tools: ['ChatGPT', 'Google Gemini', 'Guided Prompt Labs'],
  },
  {
    id: 'creative',
    label: 'Creative Media',
    headline: 'Visual Design, Storytelling & AI Video Production',
    summary:
      'Young learners move from consuming videos and graphics to directing, designing, and producing their own illustrated storybooks, posters, and animated short films.',
    ageRange: 'Ages 8–17 · Project-Based Studio',
    modules: [
      {
        title: 'Canva Graphic Design & Layout',
        detail:
          'Mastering color harmony, clean typography, presentations, posters, and social graphics with professional visual polish.',
      },
      {
        title: 'AI Image Generation & Character Design',
        detail:
          'Translating imagination into consistent character illustrations, book covers, and concept artwork through descriptive visual prompts.',
      },
      {
        title: 'AI Storytelling & Digital Storybooks',
        detail:
          'Writing original plots, characters, and dialogue, then assembling complete illustrated digital storybooks.',
      },
      {
        title: 'AI Video, Image-to-Video & Editing',
        detail:
          'Bringing illustrations to life with motion prompts, voiceovers, music tools, pacing, and clean video editing.',
      },
    ],
    tools: ['Canva', 'AI Image Generators', 'AI Video & Audio Tools'],
  },
  {
    id: 'web',
    label: 'Web & Games',
    headline: 'Building Real Websites, Portfolios & Mini-Games',
    summary:
      'Hands-on building sessions where kids and teens design interactive games and launch personal portfolio websites to proudly showcase their work.',
    ageRange: 'Ages 10–17 · Maker Track',
    modules: [
      {
        title: 'AI-Assisted Website Creation',
        detail:
          'Planning page structure, writing clear copy, and publishing responsive personal portfolios and project showcases online.',
      },
      {
        title: 'Interactive Game Creation',
        detail:
          'Learning game logic, rules, scoring, sprites, and interactive storytelling by building playable mini-games.',
      },
      {
        title: 'Digital Project Publishing',
        detail:
          'Organizing finished designs, stories, and interactive builds into a structured portfolio parents and teachers can review.',
      },
      {
        title: 'Problem Solving & Rapid Prototyping',
        detail:
          'Testing ideas, fixing bugs calmly, iterating on feedback, and developing a resilient builder mindset.',
      },
    ],
    tools: ['AI Web Builders', 'HTML / CSS Concepts', 'Interactive Game Studios'],
  },
  {
    id: 'confidence',
    label: 'Confidence & Speaking',
    headline: 'Communication, Presentation & Leadership',
    summary:
      'Technical skills shine brightest when students can explain their ideas with poise. Every cohort builds speaking confidence in a warm, encouraging classroom.',
    ageRange: 'Ages 8–17 · Integrated in Every Cohort',
    modules: [
      {
        title: 'On-Camera Speaking & Poise',
        detail:
          'Helping shy and hesitant learners grow comfortable speaking clearly in live online classrooms and group discussions.',
      },
      {
        title: 'Live Project Pitching',
        detail:
          'Presenting finished AI designs, storybooks, and websites to classmates with clear structure and pride.',
      },
      {
        title: 'Collaborative Peer Learning',
        detail:
          'Giving respectful feedback, participating in group challenges, and learning alongside supportive peers.',
      },
      {
        title: 'Innovation & Growth Mindset',
        detail:
          'Replacing fear of new technology with curiosity, initiative, and self-assurance for academic and future readiness.',
      },
    ],
    tools: ['Live Zoom Presentations', 'Weekly Show-and-Tell', 'Peer Mentorship'],
  },
];

export const CORE_PILLARS = [
  {
    number: '01.',
    title: 'AI & Digital Skills',
    description:
      'Age-appropriate artificial intelligence literacy, prompt crafting, and practical technology habits built for kids and teens.',
  },
  {
    number: '02.',
    title: 'Creativity & Innovation',
    description:
      'Turning curiosity into original graphic designs, illustrated storybooks, animated videos, websites, and mini-games.',
  },
  {
    number: '03.',
    title: 'Confidence Building',
    description:
      'Encouraging live participation, public speaking, and presenting original projects in front of peers and mentors.',
  },
  {
    number: '04.',
    title: 'Future-Ready Learners',
    description:
      'Cultivating critical thinking, responsible digital citizenship, and independent problem-solving for the modern world.',
  },
] as const;

export const KEY_FACTS = [
  {
    value: 'Ages 8–17',
    label: 'Kids & Teens Tracks',
    detail: 'Tailored cohorts by age and pace',
  },
  {
    value: 'Batch 14',
    label: 'Admissions Open',
    detail: 'Structured live online cohorts',
  },
  {
    value: 'Live Zoom',
    label: 'Interactive Classes',
    detail: 'Direct mentorship with Mehreen',
  },
  {
    value: '4 Pillars',
    label: 'Complete Skill Path',
    detail: 'AI · Creativity · Web · Confidence',
  },
] as const;
