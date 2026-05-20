import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [attendanceData, setAttendanceData] = useState({});
  const [marksData, setMarksData] = useState({
    studentId: '',
    courseId: '',
    marksObtained: '',
    totalMarks: '',
    examType: 'Midterm'
  });
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    todayAttendance: 0
  });

  // Language state
  const [language, setLanguage] = useState('en'); // 'en', 'rw', 'fr'

  // AI Assistant States
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Translations for UI
  const translations = {
    en: {
      teacherPortal: 'Teacher Portal',
      dashboard: 'Dashboard',
      logout: 'Logout',
      totalCourses: 'Total Courses',
      totalStudents: 'Total Students',
      todaysAttendance: "Today's Attendance",
      quickActions: 'Quick Actions',
      recordAttendance: "Record Today's Attendance",
      enterMarks: 'Enter Marks',
      recordAttendanceTitle: 'Record Attendance',
      selectCourse: 'Select Course',
      markAttendanceFor: 'Mark attendance for today',
      present: 'Present',
      absent: 'Absent',
      submitAttendance: 'Submit Attendance',
      noStudents: 'No students enrolled in this course yet.',
      enterMarksTitle: 'Enter Marks',
      student: 'Student',
      course: 'Course',
      examType: 'Exam Type',
      marksObtained: 'Marks Obtained',
      totalMarks: 'Total Marks',
      submitMarks: 'Submit Marks',
      allStudents: 'All Students',
      name: 'Name',
      email: 'Email',
      joined: 'Joined',
      noStudentsFound: 'No students found',
      aiAssistant: 'AI Teaching Assistant',
      askPlaceholder: 'Ask about lesson plans, engagement, assessments...',
      aiGreeting: "Hello! I'm your AI Teaching Assistant. I can help you with lesson planning, student engagement strategies, assessment design, classroom management, and more. What teaching challenge can I help you with today?",
      typeMessage: 'Ask anything about teaching strategies, classroom management, lesson planning, etc.',
      footerPrefix: 'Developed by'
    },
    rw: {
      teacherPortal: 'Icyumba cy’umwarimu',
      dashboard: 'Urubuga',
      logout: 'Sohoka',
      totalCourses: 'Amasomo yose',
      totalStudents: 'Abanyeshuli bose',
      todaysAttendance: "Itabaza ry'uyu munsi",
      quickActions: 'Ibikorwa byihuse',
      recordAttendance: 'Fata itabaza ry\'uyu munsi',
      enterMarks: 'Andika amanota',
      recordAttendanceTitle: 'Fata itabaza',
      selectCourse: 'Hitamo isomo',
      markAttendanceFor: 'Fata itabaza ry\'uyu munsi',
      present: 'Yahari',
      absent: 'Ntahari',
      submitAttendance: 'Tanga itabaza',
      noStudents: 'Nta mnyeshuli yanditse muri iri somo.',
      enterMarksTitle: 'Andika amanota',
      student: 'Umnyeshuli',
      course: 'Isomo',
      examType: 'Ubwoko bw\'ikizamini',
      marksObtained: 'Amanota yabonye',
      totalMarks: 'Amanota yose',
      submitMarks: 'Tanga amanota',
      allStudents: 'Abanyeshuli bose',
      name: 'Izina',
      email: 'Imeri',
      joined: 'Yinjiye',
      noStudentsFound: 'Nta mnyeshuli wabonetse',
      aiAssistant: 'Umufasha w’Uburezi',
      askPlaceholder: 'Baza ibyerekeye gahunda y’isomo, imikoranire, ibizamini...',
      aiGreeting: "Mwaramutse! Ndi Umufasha wa AI w’abarimu. Nishobora kugufasha mugutegura amasomo, uko ushora abanyeshuli mu bikorwa, igenamiterere y'ibizamini, n’ibindi. Niki gituma ubaza?",
      typeMessage: 'Baza ikibazo cyose kijyanye n’uburezi, imikoranire mu isomo, gahunda y’amasomo, n’ibindi.',
      footerPrefix: 'Byakozwe na'
    },
    fr: {
      teacherPortal: 'Portail Enseignant',
      dashboard: 'Tableau de bord',
      logout: 'Déconnexion',
      totalCourses: 'Total des cours',
      totalStudents: 'Total des étudiants',
      todaysAttendance: "Présence du jour",
      quickActions: 'Actions rapides',
      recordAttendance: "Enregistrer la présence d'aujourd'hui",
      enterMarks: 'Saisir les notes',
      recordAttendanceTitle: "Enregistrement de présence",
      selectCourse: 'Choisir un cours',
      markAttendanceFor: "Marquer la présence pour aujourd'hui",
      present: 'Présent',
      absent: 'Absent',
      submitAttendance: 'Valider la présence',
      noStudents: 'Aucun étudiant inscrit à ce cours pour le moment.',
      enterMarksTitle: 'Saisie des notes',
      student: 'Étudiant',
      course: 'Cours',
      examType: "Type d'examen",
      marksObtained: 'Notes obtenues',
      totalMarks: 'Notes totales',
      submitMarks: 'Valider les notes',
      allStudents: 'Tous les étudiants',
      name: 'Nom',
      email: 'Email',
      joined: 'Inscrit le',
      noStudentsFound: 'Aucun étudiant trouvé',
      aiAssistant: 'Assistant IA pour enseignants',
      askPlaceholder: 'Posez une question sur les plans de cours, l’engagement, les évaluations...',
      aiGreeting: "Bonjour ! Je suis votre assistant IA. Je peux vous aider pour la planification des cours, les stratégies d'engagement des étudiants, la conception d'évaluations, la gestion de classe, etc. Quelle est votre question ?",
      typeMessage: 'Posez n’importe quelle question sur les stratégies pédagogiques, la gestion de classe, la planification de cours, etc.',
      footerPrefix: 'Développé par'
    }
  };

  const t = translations[language];

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages]);

  // Initialize AI greeting when language changes
  useEffect(() => {
    setAiMessages([
      { role: 'assistant', content: translations[language].aiGreeting }
    ]);
  }, [language]);

  useEffect(() => {
    fetchCourses();
    fetchStudents();
  }, []);

  useEffect(() => {
    setStats({
      totalCourses: courses.length,
      totalStudents: students.length,
      todayAttendance: 0
    });
  }, [courses, students]);

  const fetchCourses = async () => {
    try {
      const res = await axios.get('/api/teacher/courses');
      setCourses(res.data);
    } catch (e) {
      toast.error('Failed to fetch courses');
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get('/api/teacher/students');
      setStudents(res.data);
    } catch (e) {
      toast.error('Failed to fetch students');
    }
  };

  const fetchCourseStudents = async (courseId) => {
    try {
      const res = await axios.get(`/api/teacher/courses/${courseId}/students`);
      const list = res.data;
      const att = {};
      list.forEach(s => (att[s._id] = 'present'));
      setAttendanceData(att);
      return list;
    } catch (e) {
      toast.error('Failed to fetch course students');
      return [];
    }
  };

  const handleCourseSelect = async (courseId) => {
    setSelectedCourse(courses.find(c => c._id === courseId));
    const studs = await fetchCourseStudents(courseId);
    setStudents(studs);
  };

  const handleAttendanceChange = (sid, status) => {
    setAttendanceData(prev => ({ ...prev, [sid]: status }));
  };

  const handleSubmitAttendance = async () => {
    if (!selectedCourse) return toast.error('Select course');
    setLoading(true);
    const records = Object.entries(attendanceData).map(([sid, st]) => ({
      studentId: sid,
      status: st
    }));
    try {
      await axios.post('/api/teacher/attendance', {
        courseId: selectedCourse._id,
        date: new Date().toISOString().split('T')[0],
        attendance: records
      });
      toast.success('Attendance recorded');
    } catch (e) {
      toast.error('Failed to record attendance');
    } finally {
      setLoading(false);
    }
  };

  const handleMarksSubmit = async (e) => {
    e.preventDefault();
    if (!marksData.studentId || !marksData.courseId)
      return toast.error('Select student and course');
    setLoading(true);
    try {
      await axios.post('/api/teacher/marks', marksData);
      toast.success('Marks entered');
      setMarksData({
        studentId: '',
        courseId: '',
        marksObtained: '',
        totalMarks: '',
        examType: 'Midterm'
      });
    } catch (e) {
      toast.error('Failed to submit marks');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Enhanced AI response generator with multi-language support and rich content
  const generateAIResponse = async (userQuery, lang) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const lowerQuery = userQuery.toLowerCase();

    // English responses (detailed)
    if (lang === 'en') {
      if (lowerQuery.includes('lesson plan') || lowerQuery.includes('plan lesson')) {
        return "📚 **Creating an Effective Lesson Plan**:\n\nA strong lesson plan should include:\n1. **Learning Objectives**: Clear, measurable goals using action verbs (Bloom's Taxonomy).\n2. **Hook/Engagement**: Start with a question, short video, or real-world problem to spark curiosity.\n3. **Instruction**: Break content into digestible chunks. Use multimedia, direct instruction, or guided discovery.\n4. **Active Learning**: Include think-pair-share, group work, case studies, or hands-on activities every 10-15 minutes.\n5. **Formative Assessment**: Quick checks like exit tickets, mini-quizzes, or one-minute papers to gauge understanding.\n6. **Closure**: Summarize key points and connect to future lessons.\n7. **Differentiation**: Plan for varied levels (scaffolding for struggling students, extension for advanced).\n\nWould you like a template or example for a specific subject?";
      }
      if (lowerQuery.includes('student engagement') || lowerQuery.includes('engage student')) {
        return "🎯 **Boosting Student Engagement**:\n\nResearch shows engaged students are 4x more likely to succeed. Try these strategies:\n• **Interactive polls** (Kahoot, Mentimeter) - quick competitive reviews\n• **Real-world connections** - 'When will I use this?' Answer that immediately\n• **Choice boards** - Let students pick between 3 assignment formats\n• **Gamification** - Badges, levels, XP for mastering skills\n• **Think-Pair-Share** - Silent think time, then pair discussion, then share with class\n• **Student-led discussions** - Socratic seminars or fishbowl debates\n• **Movement breaks** - 2-minute stretches or 'stand up if...' activities every 20 min\n• **Growth mindset praise** - 'I love how you persisted' instead of 'You're so smart'\n\nWhich grade level or subject are you teaching? I can give more tailored ideas.";
      }
      if (lowerQuery.includes('assessment') || lowerQuery.includes('exam') || lowerQuery.includes('test')) {
        return "📝 **Designing Quality Assessments**:\n\nAlign assessments with learning objectives. Mix types:\n• **Formative** (ongoing): Exit tickets, one-minute papers, concept maps, peer feedback. Low stakes.\n• **Summative** (end of unit): Projects, portfolios, traditional tests, presentations.\n• **Diagnostic** (pre-assessment): Pre-tests, KWL charts, surveys.\n\n**Tips to reduce cheating & anxiety**:\n- Use open-ended questions requiring application (not recall)\n- Provide rubrics in advance\n- Allow test corrections for partial credit\n- Offer alternative assessments (video, poster, podcast)\n- Use question banks to randomize\n\n**For remote/hybrid**: Timed tests with lockdown browsers OR shift to project-based assessments. Need examples for a specific subject?";
      }
      if (lowerQuery.includes('classroom management') || lowerQuery.includes('discipline') || lowerQuery.includes('behavior')) {
        return "🛠️ **Positive Classroom Management**:\n\nMove from reactive discipline to proactive culture-building:\n1. **Establish clear routines** - Practice entering class, turning in work, transitions.\n2. **Co-create norms** - First week, have students suggest 5 class rules. Vote on top 5.\n3. **Non-verbal signals** - Raise hand, clap pattern, peace sign for quiet.\n4. **Focus on positives** - 4:1 ratio of positive to corrective feedback.\n5. **Restorative practices** - Instead of punishment, ask: 'What happened? Who was affected? How can we repair?'\n6. **Cool-down corner** - A safe space for students to regulate emotions.\n7. **Consistent consequences** - Follow through every time, calmly.\n\nFor severe issues: Document, contact parents, involve counselor. Which age group? I can give age-specific advice.";
      }
      if (lowerQuery.includes('differentiation') || lowerQuery.includes('inclusive')) {
        return "🌈 **Differentiated Instruction Made Practical**:\n\nDifferentiate by content, process, product, or environment:\n• **Content** (what): Provide texts at varied reading levels, audio versions, visual summaries.\n• **Process** (how): Tiered assignments – same goal but different complexity levels. Use learning centers.\n• **Product** (assessment): Offer choice menus – students pick from 3-5 formats (essay, video, model, presentation).\n• **Environment**: Flexible seating, quiet zones, collaboration zones.\n\n**Quick wins**:\n- Use 'must do, should do, aspire to do' task lists\n- Anchor activities for early finishers\n- Provide sentence starters and word banks for ELLs\n- Chunk long assignments with checkpoints\n\nNeed help differentiating a specific lesson? Describe it!";
      }
      if (lowerQuery.includes('motivation') || lowerQuery.includes('unmotivated')) {
        return "🔥 **Reaching Unmotivated Students**:\n\nMotivation is often about connection and relevance. Try:\n1. **Find their spark** - A 2-minute chat: 'What do you love outside school?' Incorporate that interest.\n2. **Micro-wins** - Break tasks into 5-minute chunks; celebrate each completion.\n3. **Growth mindset language** - 'Not yet, let's try another strategy.'\n4. **Student voice** - Let them choose topics, formats, or due dates.\n5. **Relevance statements** - For each lesson, explain: 'This skill helps you [real-world benefit].'\n6. **Peer tutoring** - Sometimes a classmate explains better.\n7. **Check for hidden barriers** - Hunger, sleep, family stress. Connect with counselor.\n\nOne strategy: The '2x10' method – spend 2 minutes daily for 10 days talking about non-school interests. Often transforms relationships.";
      }
      if (lowerQuery.includes('feedback') || lowerQuery.includes('grade')) {
        return "💬 **Powerful Feedback That Improves Learning**:\n\nEffective feedback is timely, specific, and actionable:\n• **Good**: 'Good job' → **Better**: 'Your thesis statement clearly previews three arguments.'\n• **Good**: 'Needs work' → **Better**: 'Add a transition between paragraphs 2 and 3, such as \"Furthermore...\"'\n\n**The 3-2-1 Feedback Model**:\n- 3 things done well\n- 2 suggestions for improvement\n- 1 question for the student\n\n**Use rubrics** with co-created criteria. **Peer feedback** with structured forms. **Self-assessment** before you grade.\n\nFor writing: Comment on higher-order concerns first (organization, evidence) before grammar.\n\nWant a feedback template for a specific assignment?";
      }
      if (lowerQuery.includes('technology') || lowerQuery.includes('digital') || lowerQuery.includes('tool')) {
        return "💻 **EdTech Tools to Enhance Teaching**:\n\n**For engagement**: Kahoot, Quizizz, Blooket (gamified review); Nearpod (interactive slides)\n**For collaboration**: Padlet (digital bulletin board), Jamboard (collaborative whiteboard), Google Docs\n**For feedback**: Mote (voice comments), Edulastic (standards-aligned quizzes)\n**For creation**: Canva (posters/videos), Flip (video discussions), Book Creator\n**For organization**: Google Classroom, Canvas, Schoology\n**For ELL/SpEd**: Read&Write (text-to-speech), Duolingo, Newsela (adjustable reading levels)\n\n**Pro tip**: Start with ONE tool, master it, then add another. Ask me about specific features!";
      }
      if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
        return "👋 Hello wonderful teacher! I'm here to support you. You can ask me about lesson planning, student engagement, assessments, classroom management, differentiation, motivation, feedback, educational technology, or any teaching challenge. What's on your mind today?";
      }
      if (lowerQuery.includes('thank')) {
        return "🙏 You're very welcome! I'm honored to assist dedicated teachers like you. Feel free to ask follow-up questions or ask for examples. Remember, small improvements daily lead to extraordinary results. What other teaching topic can I help with?";
      }
      if (lowerQuery.includes('help') || lowerQuery.includes('what can you do')) {
        return "🧠 **How I Can Support Your Teaching**:\n\n• **Lesson Planning** – Objectives, activities, pacing, and differentiation\n• **Student Engagement** – Games, discussions, real-world connections, and hooks\n• **Assessments** – Design quizzes, projects, rubrics, and formative checks\n• **Classroom Management** – Positive strategies, routines, and conflict resolution\n• **Differentiation** – Adapting for varied levels, learning styles, and ELL/SpEd\n• **Motivation** – Reaching unmotivated students, growth mindset, and rewards\n• **Feedback & Grading** – Effective comments, rubrics, and efficient practices\n• **EdTech Tools** – Recommendations and integration tips\n• **Time Management** – Grading hacks, lesson prep efficiency\n• **Parent Communication** – Templates for positive emails, conferences\n\nJust type your question naturally. I'll give detailed, research-based answers with examples. Let's make your classroom amazing!";
      }
      if (lowerQuery.includes('burnout') || lowerQuery.includes('stress') || lowerQuery.includes('wellness')) {
        return "🧘 **Teacher Well-being & Preventing Burnout**:\n\nTeaching is rewarding but demanding. Protect your energy:\n• **Set boundaries** – Work only during contract hours (no email after 6 PM).\n• **Batch tasks** – Grade one class's papers at a time, not spread out.\n• **Use templates** – Lesson plans, emails, rubrics – reuse and tweak.\n• **Delegate** – Student jobs for attendance, passing out papers, tech support.\n• **Peer support** – Find one colleague to share resources with.\n• **Mini-resets** – 2-minute breathing between classes.\n• **Celebrate small wins** – One student's 'aha' moment counts.\n• **Say no** – You don't have to join every committee.\n\n**Daily practice**: List 3 things that went well before leaving school. Your mental health matters as much as your students' learning. Need strategies to streamline grading? Just ask!";
      }
      return "🤖 **Your AI Teaching Assistant**:\n\nThanks for your question! Here are some general teaching best practices:\n\n✅ **Start with Why** – Explain the real-world importance of every lesson.\n✅ **Build Relationships** – Learn one personal thing about each student.\n✅ **Use Active Recall** – Frequent low-stakes quizzes boost long-term memory.\n✅ **Mix Modalities** – Combine visual, auditory, and kinesthetic activities.\n✅ **Check for Understanding** – Don't ask 'Any questions?' Instead, use mini-whiteboards or thumbs up/down.\n✅ **Reflect Daily** – Jot down what worked and what to improve.\n\nTo give you a specific, actionable answer, could you rephrase your question or provide more context (e.g., grade level, subject, specific challenge)? I can dive deep into lesson planning, engagement, assessment, differentiation, classroom management, or any topic you need. I'm here to support you – just ask!";
    }

    // Kinyarwanda responses (rich, many words)
    if (lang === 'rw') {
      if (lowerQuery.includes('isomo') || lowerQuery.includes('gahunda')) {
        return "📚 **Gutegura isomo ryiza**:\n\nIsomo ryiza rigomba kuba rifite ibi bikurikira:\n1. **Intego y'isomo**: Ibigo ngenderwaho bigaragara kandi bipimika.\n2. **Gukangura abanyeshuli**: Tangira n'ikibazo, video ngufi, cyangwa ikibazo kivuye mu buzima busanzwe.\n3. **Imyigishirize**: Gabanya ibigize isomo mu bice byoroheje. Koresha amashusho, ibiganiro, cyangwa ubushakashatsi bukurikijwe.\n4. **Imyitozo ngororangingo**: Koresha 'tekereza-ungana-musangire', akazi mu matsinda, cyangwa ibikorwa bifatika buri dakika 10-15.\n5. **Isuzuma rikora**: Ibizamini bivumbura nk'urupapuro rw'ibyavuye mu isomo, ikizamini gito.\n6. **Gusoza**: Sohora ingingo nyamukuru uhindure iyindi isomo.\n7. **Itandukanisha**: Tegura iby'urwego rutandukanye (gufasha abanyeshuli batishoboye, gukaza abashoboye).\n\nWifuza urugero rw'isomo runaka?";
      }
      if (lowerQuery.includes('abanyeshuli') && (lowerQuery.includes('gushora') || lowerQuery.includes('imikoranire'))) {
        return "🎯 **Gushora abanyeshuli mu bikorwa**:\n\nUbushakashatsi bwerekana ko abanyeshuli bakora neza inshuro enye iyo bashowe. Gerageza ibi:\n• **Amatora agendanwa** (Kahoot, Mentimeter) - gusubiramo mu buryo bwikime.\n• **Ihuza n'ubuzima busanzwe** - 'Iyi shuri izamfasha he?' Subiza ako kanya.\n• **Amahitamo** - Reka abanyeshuli bahitemo uko bazakora.\n• **Imikino y'uburezi** - Ibambe, amanota, impamyabushobozi.\n• **Tekereza-Fatanya-Sangiza** - Igihe cyo gutekereza, kuganira mu matsinda, noneho gusangiza mu ishuri.\n• **Ibikorwa bivuga**: gara mu ishuri ngo 'haguruka niba...' buri dakika 20.\n• **Ihurizo n'abanyeshuli**: Reka bayobore ibiganiro.\n\nUri kwigisha uruhe rwego? Nzakuge n'ibitekerezo bihuje.";
      }
      if (lowerQuery.includes('ikizamini') || lowerQuery.includes('isuzuma') || lowerQuery.includes('amanota')) {
        return "📝 **Gutegura ibizamini byiza**:\n\nGereranya ibizamini n'intego z'isomo:\n• **Isuzuma rikora**: Amakaramita yo gusohoka, impapuro z'umunota umwe, ibarura ry'ibitekerezo, ibitekerezo by'abagenzi.\n• **Isuzuma ry'inyuma**: Imishinga, ipotifoliyo, ibizamini bisanzwe, ibiganiro.\n• **Isuzuma ribanziriza**: Ibizamini by'ibanze.\n\n**Uko wakwirinda ubujura n'umutima ugira ubwoba**:\n- Koresha ibibazo bifunguye bisaba gukoresha ubumenyi.\n- Tanga rubrike mbere.\n- Emera abanyeshuli gusubiramo ikizamini bakabona amanota make.\n- Tanga ibizamini bidakunze (amashusho, igereranyo).\n\nUruko rukoreshwa mu myigishire ya kure: Ibizamini bigira ako gatanya cyangwa imishinga. Ngaho uramutse ukeneye urugero!";
      }
      if (lowerQuery.includes('imikoranire mu ishuri') || lowerQuery.includes('imitegekere') || lowerQuery.includes('imyitwarire')) {
        return "🛠️ **Imikoranire myiza mu ishuri**:\n\nVa kuri ibihano by'inyuma ujye mu kubaka umuco mwiza:\n1. **Shyiraho amahame asobanutse** - Imyitozo yo kwinjira, gutanga ibitabo, impinduka.\n2. **Kora amategeko hamwe** - Ku cyumweru gitangiza, abanyeshuli batange amategeko 5, bamwe bahitamo 5.\n3. **Ibimenyetso bitavugwa** - Kuzamura ukuboko, gukoma amashyi, ikimenyetso cy'amahoro.\n4. **Ibyiza** - Kuvuga ibyiza inshuro 4 kuri buri kimenyetso kigaragaza ikosa.\n5. **Ubugororangingo** - Aho guhana, baza: 'Byagenze bite? Ninde wagize ikibazo? Ni buryo ki twakemura?'\n6. **Aho guhumurizwa** - Ahantu h'amahoro hagamije gufasha abanyeshuli kugira ngo bihume.\n7. **Ibihano bihora** - Uruhare rugomba gukurikizwa buri gihe, mu ituze.\n\nKubibazo bikomeye: Andika raporo, uganire n'ababyeyi, ujye ku mugisha. Ni irihe gitsina ukoresha? Nzakuge n'ibitekerezo biboneye.";
      }
      return "🤖 **Umufasha wa AI w'abarezi**:\n\nUrabaza neza! Dore ingingo rusange z'uburezi bwiza:\n\n✅ **Tangira n'ikibazo 'Kubera iki?'** – Sobanura akamaro k'isomo mu buzima busanzwe.\n✅ **Kora ubucuti** – Menya ikintu kimwe cyihariye kuri buri mnyeshuli.\n✅ **Koresha ibizamini byinshi n'amanota make** – Bifasha kwibuka ibintu mu gihe kirekire.\n✅ **Hahirika uburyo butandukanye** – Koresha amashusho, amajwi, n'ibikorwa bifatika.\n✅ **Reba niba abanyeshuli basobanukiwe** – Ntukibaze ngo 'Hari ikibazo?' Ahubwo koresha ikaramu n'urupapuro ruto.\n✅ **Isuzuma buri munsi** – Andika ibyakunze kugenda neza n'ibikeneye kugenzurwa.\n\nNiba ukeneye ibisobanuro birambuye, sobanura ikibazo cyawe (urugero: urwego rw'isomo, isomo ry'iki?). Nkwegereye, komeza ubaze!";
    }

    // French responses (rich, many words)
    if (lang === 'fr') {
      if (lowerQuery.includes('plan de cours') || lowerQuery.includes('préparer cours')) {
        return "📚 **Élaboration d'un plan de cours efficace** :\n\nUn bon plan de cours doit inclure :\n1. **Objectifs d'apprentissage** : buts clairs et mesurables (taxonomie de Bloom).\n2. **Accroche** : question, vidéo courte ou problème réel pour éveiller la curiosité.\n3. **Enseignement** : divisez le contenu en morceaux digestes. Utilisez des supports variés.\n4. **Apprentissage actif** : activités toutes les 10-15 minutes (réflexion en binôme, travail de groupe, études de cas).\n5. **Évaluation formative** : billets de sortie, mini-quiz, papiers minute.\n6. **Clôture** : résumez les points clés et faites le lien avec la prochaine leçon.\n7. **Différenciation** : prévoyez des niveaux variés (étayage pour les fragiles, approfondissement pour les avancés).\n\nSouhaitez-vous un modèle ou un exemple pour une matière spécifique ?";
      }
      if (lowerQuery.includes('engagement') || lowerQuery.includes('motiver étudiants')) {
        return "🎯 **Stimuler l'engagement des étudiants** :\n\nLes étudiants engagés réussissent 4 fois mieux. Essayez :\n• **Sondages interactifs** (Kahoot, Mentimeter) – révisions ludiques\n• **Liens avec le monde réel** – répondez à « À quoi ça sert ? »\n• **Choix** – laissez les étudiants choisir entre 3 formats de rendu\n• **Ludification** – badges, niveaux, XP\n• **Penser-Partager-En groupe** – réflexion silencieuse, discussion en binôme, partage\n• **Débats menés par les étudiants** – séminaires socratiques\n• **Pauses actives** – 2 minutes d'étirements toutes les 20 minutes\n• **Valoriser l'effort** – « J'aime comment tu as persévéré » plutôt que « Tu es intelligent »\n\nQuel niveau enseignez-vous ? Je peux adapter mes conseils.";
      }
      if (lowerQuery.includes('évaluation') || lowerQuery.includes('examen') || lowerQuery.includes('test')) {
        return "📝 **Concevoir des évaluations de qualité** :\n\nAlignez les évaluations sur les objectifs. Mélangez les types :\n• **Formatives** : billets de sortie, cartes conceptuelles, rétroaction par les pairs.\n• **Sommatives** : projets, portfolios, examens traditionnels, présentations.\n• **Diagnostiques** : pré-tests, sondages.\n\n**Astuces contre la triche et l'anxiété** :\n- Questions ouvertes demandant l'application (pas la simple restitution)\n- Fournir des grilles d'évaluation à l'avance\n- Permettre des corrections pour crédit partiel\n- Offrir des alternatives (vidéo, affiche, podcast)\n- Banques de questions aléatoires\n\n**Pour l'hybride/à distance** : examens chronométrés ou passage à des projets. Besoin d'exemples ?";
      }
      if (lowerQuery.includes('gestion de classe') || lowerQuery.includes('discipline') || lowerQuery.includes('comportement')) {
        return "🛠️ **Gestion de classe positive** :\n\nPassez de la punition à la construction proactive :\n1. **Routines claires** – entrée en classe, remise des travaux, transitions.\n2. **Cocréation des règles** – la première semaine, les étudiants proposent 5 règles. Votez pour les 5 meilleures.\n3. **Signaux non verbaux** – main levée, tape rythmique, signe de paix.\n4. **Valoriser le positif** – ratio 4:1 (positif vs correctif).\n5. **Pratiques restauratives** – au lieu de punir, demandez : « Que s'est-il passé ? Qui est affecté ? Comment réparer ? »\n6. **Coin calme** – espace sécurisé pour réguler les émotions.\n7. **Conséquences cohérentes** – appliquez toujours, calmement.\n\nPour les cas graves : documentez, contactez les parents, impliquez le conseiller. Quel âge ? Je peux préciser.";
      }
      if (lowerQuery.includes('différenciation') || lowerQuery.includes('inclusif')) {
        return "🌈 **Différenciation pédagogique concrète** :\n\nDifférenciez par le contenu, le processus, la production ou l'environnement :\n• **Contenu** : textes de niveaux variés, versions audio, résumés visuels.\n• **Processus** : tâches à plusieurs paliers – même objectif mais complexité ajustable. Centres d'apprentissage.\n• **Production** : menus de choix – 3 à 5 formats possibles (dissertation, vidéo, maquette, exposé).\n• **Environnement** : sièges flexibles, zones calmes, zones collaboratives.\n\n**Gains rapides** :\n- Listes « doit faire, devrait faire, aspire à faire »\n- Activités d’ancrage pour les rapides\n- Amorce de phrases et banques de mots pour les ELS\n- Découpage des longues tâches avec jalons\n\nBesoin d'aide pour différencier une leçon précise ? Décrivez-la !";
      }
      return "🤖 **Assistant IA pour enseignants** :\n\nMerci pour votre question ! Voici quelques bonnes pratiques générales :\n\n✅ **Commencez par le « pourquoi »** – expliquez l'importance réelle de chaque leçon.\n✅ **Créez des relations** – apprenez une chose personnelle sur chaque étudiant.\n✅ **Rappel actif** – des quiz fréquents et peu notés boostent la mémoire à long terme.\n✅ **Multimodalité** – combinez visuel, auditif et kinesthésique.\n✅ **Vérification de la compréhension** – n'utilisez pas « Des questions ? » mais des ardoises ou pouces levés.\n✅ **Réflexion quotidienne** – notez ce qui a fonctionné et ce qui doit être amélioré.\n\nPour une réponse plus précise, reformulez ou donnez plus de contexte (niveau, matière, défi spécifique). Je suis là pour vous aider !";
    }

    return "I'm here to help. Please ask your question in English, Kinyarwanda, or French.";
  };

  const handleSendMessage = async () => {
    if (!aiInput.trim()) return;
    const userMsg = aiInput.trim();
    setAiMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setAiInput('');
    setAiLoading(true);
    try {
      const aiReply = await generateAIResponse(userMsg, language);
      setAiMessages(prev => [...prev, { role: 'assistant', content: aiReply }]);
    } catch (error) {
      setAiMessages(prev => [...prev, { role: 'assistant', content: "Une erreur s'est produite. Veuillez réessayer." }]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: '📊' },
    { id: 'attendance', label: t.recordAttendanceTitle, icon: '📋' },
    { id: 'marks', label: t.enterMarksTitle, icon: '✏️' },
    { id: 'students', label: t.allStudents, icon: '👨‍🎓' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 shadow-lg min-h-screen sticky top-0">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white">{t.teacherPortal}</h2>
          <p className="text-sm text-slate-400 mt-1">{t.dashboard}</p>
        </div>
        <nav className="mt-6">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full text-left px-6 py-3 flex items-center gap-3 transition ${
                activeMenu === item.id
                  ? 'bg-slate-800 text-blue-400 border-r-4 border-blue-600'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header with language switcher */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {menuItems.find(m => m.id === activeMenu)?.label || t.dashboard}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                  language === 'en' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('rw')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                  language === 'rw' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                Kinyarwanda
              </button>
              <button
                onClick={() => setLanguage('fr')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                  language === 'fr' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                Français
              </button>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0) || 'T'}
            </div>
            <button
              onClick={handleLogout}
              className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
            >
              {t.logout}
            </button>
          </div>
        </header>

        <main className="flex-1 p-8">
          {/* Dashboard Overview */}
          {activeMenu === 'dashboard' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-500 text-sm">{t.totalCourses}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalCourses}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">📚</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-500 text-sm">{t.totalStudents}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalStudents}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">👨‍🎓</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-500 text-sm">{t.todaysAttendance}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-1">{stats.todayAttendance}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">📅</div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">{t.quickActions}</h3>
                <div className="flex gap-4 flex-wrap">
                  <button onClick={() => setActiveMenu('attendance')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    {t.recordAttendance}
                  </button>
                  <button onClick={() => setActiveMenu('marks')} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                    {t.enterMarks}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Record Attendance */}
          {activeMenu === 'attendance' && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{t.recordAttendanceTitle}</h2>
              <div className="mb-6">
                <label className="block text-slate-700 font-medium mb-1">{t.selectCourse}</label>
                <select onChange={e => handleCourseSelect(e.target.value)} className="w-full md:w-96 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900">
                  <option value="">-- {t.selectCourse} --</option>
                  {courses.map(c => <option key={c._id} value={c._id}>{c.name} ({c.code})</option>)}
                </select>
              </div>
              {selectedCourse && students.length > 0 ? (
                <>
                  <div className="bg-slate-50 rounded-lg p-4 mb-4">
                    <p className="text-slate-700"><span className="font-semibold">{t.course}:</span> {selectedCourse.name} ({selectedCourse.code})</p>
                    <p className="text-slate-600 text-sm mt-1">{t.markAttendanceFor} ({new Date().toLocaleDateString()})</p>
                  </div>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {students.map(s => (
                      <div key={s._id} className="flex justify-between items-center p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
                        <span className="text-slate-900 font-medium">{s.name}</span>
                        <div className="flex gap-2">
                          <button onClick={() => handleAttendanceChange(s._id, 'present')} className={`px-4 py-1.5 rounded-lg transition-colors font-medium ${attendanceData[s._id] === 'present' ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-green-100'}`}>{t.present}</button>
                          <button onClick={() => handleAttendanceChange(s._id, 'absent')} className={`px-4 py-1.5 rounded-lg transition-colors font-medium ${attendanceData[s._id] === 'absent' ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-red-100'}`}>{t.absent}</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={handleSubmitAttendance} disabled={loading} className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors disabled:opacity-50">
                    {loading ? '...' : t.submitAttendance}
                  </button>
                </>
              ) : selectedCourse && students.length === 0 ? (
                <div className="text-center py-8 text-slate-500">{t.noStudents}</div>
              ) : null}
            </div>
          )}

          {/* Enter Marks */}
          {activeMenu === 'marks' && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 max-w-2xl">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{t.enterMarksTitle}</h2>
              <form onSubmit={handleMarksSubmit} className="space-y-5">
                <div><label className="block text-slate-700 font-medium mb-1">{t.student}</label><select value={marksData.studentId} onChange={e => setMarksData({...marksData, studentId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500 text-slate-900" required><option value="">{t.student}</option>{students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}</select></div>
                <div><label className="block text-slate-700 font-medium mb-1">{t.course}</label><select value={marksData.courseId} onChange={e => setMarksData({...marksData, courseId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500 text-slate-900" required><option value="">{t.course}</option>{courses.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
                <div><label className="block text-slate-700 font-medium mb-1">{t.examType}</label><select value={marksData.examType} onChange={e => setMarksData({...marksData, examType: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500 text-slate-900"><option>Midterm</option><option>Final</option><option>Assignment</option><option>Quiz</option></select></div>
                <div className="grid grid-cols-2 gap-4"><div><label className="block text-slate-700 font-medium mb-1">{t.marksObtained}</label><input type="number" value={marksData.marksObtained} onChange={e => setMarksData({...marksData, marksObtained: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500" required min="0" /></div><div><label className="block text-slate-700 font-medium mb-1">{t.totalMarks}</label><input type="number" value={marksData.totalMarks} onChange={e => setMarksData({...marksData, totalMarks: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500" required min="1" /></div></div>
                <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors disabled:opacity-50">{loading ? '...' : t.submitMarks}</button>
              </form>
            </div>
          )}

          {/* View Students */}
          {activeMenu === 'students' && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{t.allStudents}</h2>
              <div className="overflow-x-auto">
                <table className="w-full"><thead className="bg-slate-50"><tr><th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.name}</th><th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.email}</th><th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.joined}</th></tr></thead><tbody>{students.map(s => <tr key={s._id} className="border-b border-slate-200"><td className="py-3 px-4 text-slate-900">{s.name}</td><td className="py-3 px-4 text-slate-500">{s.email}</td><td className="py-3 px-4 text-slate-500">{new Date(s.createdAt).toLocaleDateString()}</td></tr>)}{students.length === 0 && <tr><td colSpan="3" className="text-center py-8 text-slate-500">{t.noStudentsFound}</td></tr>}</tbody></table>
              </div>
            </div>
          )}
        </main>

        {/* Footer with beautifully colored name */}
        <footer className="bg-white border-t border-slate-200 py-4 px-8 text-center text-slate-500 text-sm">
          <span>{t.footerPrefix} </span>
          <span className="font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent drop-shadow-sm hover:scale-105 transition-transform inline-block cursor-default">
            UKOBUKEYE Mordekai
          </span>
        </footer>
      </div>

      {/* AI Assistant Floating Button & Chat Modal */}
      {!isAIOpen && (
        <button onClick={() => setIsAIOpen(true)} className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all z-20 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </button>
      )}
      {isAIOpen && (
        <div className="fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-20 flex flex-col overflow-hidden" style={{ maxHeight: '600px' }}>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2"><div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">🤖</div><h3 className="text-white font-semibold">{t.aiAssistant}</h3></div>
            <button onClick={() => setIsAIOpen(false)} className="text-white hover:bg-white/20 rounded-lg p-1"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50" style={{ maxHeight: '400px' }}>
            {aiMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2 whitespace-pre-wrap ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm'}`}>
                  <div className="text-sm leading-relaxed">{msg.content}</div>
                </div>
              </div>
            ))}
            {aiLoading && <div className="flex justify-start"><div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-2 shadow-sm"><div className="flex gap-1"><span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span><span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span></div></div></div>}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 border-t border-slate-200 bg-white">
            <div className="flex gap-2">
              <textarea value={aiInput} onChange={(e) => setAiInput(e.target.value)} onKeyDown={handleKeyPress} placeholder={t.askPlaceholder} className="flex-1 resize-none border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2} />
              <button onClick={handleSendMessage} disabled={aiLoading || !aiInput.trim()} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg px-4 py-2 transition self-end"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg></button>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center">{t.typeMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;