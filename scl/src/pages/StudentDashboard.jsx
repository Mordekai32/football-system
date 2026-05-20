import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [profile, setProfile] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [marks, setMarks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('en');
  const [stats, setStats] = useState({
    attendanceRate: 0,
    averageMarks: 0,
    enrolledCourses: 0
  });
  
  // AI Chat State
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your AI Learning Assistant. I can help you with detailed explanations of concepts, study techniques, exam preparation, time management, and much more. Ask me anything about your courses or learning in general – I\'ll give you thorough, helpful answers!' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const chatEndRef = useRef(null);

  // Translations
  const translations = {
    en: {
      studentPortal: 'Student Portal',
      dashboard: 'Dashboard',
      myProfile: 'My Profile',
      attendance: 'Attendance',
      marks: 'Marks',
      myCourses: 'My Courses',
      aiTutor: 'AI Tutor',
      welcome: 'Welcome,',
      logout: 'Logout',
      attendanceRate: 'Attendance Rate',
      averageMarks: 'Average Marks',
      enrolledCourses: 'Enrolled Courses',
      recentAttendance: 'Recent Attendance',
      recentMarks: 'Recent Marks',
      noAttendance: 'No attendance records',
      noMarks: 'No marks available',
      memberSince: 'Member since:',
      studentId: 'Student ID:',
      attendanceRecord: 'Attendance Record',
      course: 'Course',
      date: 'Date',
      status: 'Status',
      present: 'present',
      absent: 'absent',
      academicMarks: 'Academic Marks',
      examType: 'Exam Type',
      marksHeader: 'Marks',
      percentage: 'Percentage',
      noCourses: 'No courses enrolled',
      code: 'Code',
      aiAssistant: 'AI Learning Assistant',
      aiSubtext: 'Ask me anything – I give detailed, helpful answers',
      quickQuestions: {
        tips: 'Give me detailed study tips',
        examPrep: 'How to prepare for final exams?',
        react: 'Explain React hooks with examples',
        motivate: 'Motivate me (I feel stressed)',
        timeMgmt: 'Time management techniques',
        resources: 'Best resources for learning Python'
      },
      placeholder: 'Ask a detailed question (e.g., "Explain recursion with a factorial example")...',
      send: 'Send',
      thinking: 'Thinking...',
      developedBy: 'Developed by UKOBUKEYE Mordekai'
    },
    rw: {
      studentPortal: 'Icyiciro cy’Abanyeshuri',
      dashboard: 'Akadashibodi',
      myProfile: 'Indangamuntu',
      attendance: 'Igitereko',
      marks: 'Amanota',
      myCourses: 'Amasomo Yanjye',
      aiTutor: 'Umwarimu wa AI',
      welcome: 'Murakaza neza,',
      logout: 'Sohora',
      attendanceRate: 'Ijanisha ry’Igitereko',
      averageMarks: 'Amanota Hagize',
      enrolledCourses: 'Amasomo Yanditswe',
      recentAttendance: 'Igitereko giheruka',
      recentMarks: 'Amanota aheruka',
      noAttendance: 'Nta gitereko kiboneka',
      noMarks: 'Nta manota aboneka',
      memberSince: 'Umuntu kuva:',
      studentId: 'Nimero y’umunyeshuri:',
      attendanceRecord: 'Inyandiko y’Igitereko',
      course: 'Isomo',
      date: 'Itariki',
      status: 'Imiterere',
      present: 'yari ahari',
      absent: 'yabuze',
      academicMarks: 'Amanota y’Ishuri',
      examType: 'Ubwoko bw’Ikizamini',
      marksHeader: 'Amanota',
      percentage: 'Ijanisha',
      noCourses: 'Nta masomo yanditswe',
      code: 'Kode',
      aiAssistant: 'Umufasha wa AI mu Myigire',
      aiSubtext: 'Mbaza ikintu icyo ari cyo cyose – nsubiza mu buryo burambuye bufasha',
      quickQuestions: {
        tips: 'Mpa inama yo kwiga ifite umutwe',
        examPrep: 'Nitegurira ikizamini cy’imperuka nte?',
        react: 'Nsigurire React hooks n’ingero',
        motivate: 'Mpa inkunga (ndahangayitse)',
        timeMgmt: 'Uburyo bwo gucunga igihe',
        resources: 'Ibikoresho byiza byo kwiga Python'
      },
      placeholder: 'Uribaza ikibazo gikomeye (urugero: "Nsigurire uko recursion ikora n’ingero")...',
      send: 'Ohereza',
      thinking: 'Ndimo ubwira...',
      developedBy: 'Byakozwe na UKOBUKEYE Mordekai'
    },
    fr: {
      studentPortal: 'Portail Étudiant',
      dashboard: 'Tableau de bord',
      myProfile: 'Mon profil',
      attendance: 'Présence',
      marks: 'Notes',
      myCourses: 'Mes cours',
      aiTutor: 'Tuteur IA',
      welcome: 'Bienvenue,',
      logout: 'Déconnexion',
      attendanceRate: 'Taux de présence',
      averageMarks: 'Moyenne des notes',
      enrolledCourses: 'Cours inscrits',
      recentAttendance: 'Présence récente',
      recentMarks: 'Notes récentes',
      noAttendance: 'Aucun enregistrement de présence',
      noMarks: 'Aucune note disponible',
      memberSince: 'Membre depuis :',
      studentId: 'ID étudiant :',
      attendanceRecord: 'Relevé de présence',
      course: 'Cours',
      date: 'Date',
      status: 'Statut',
      present: 'présent',
      absent: 'absent',
      academicMarks: 'Notes académiques',
      examType: 'Type d’examen',
      marksHeader: 'Notes',
      percentage: 'Pourcentage',
      noCourses: 'Aucun cours inscrit',
      code: 'Code',
      aiAssistant: 'Assistant IA d’apprentissage',
      aiSubtext: 'Demandez-moi n’importe quoi – je donne des réponses détaillées et utiles',
      quickQuestions: {
        tips: 'Donnez-moi des conseils d’étude détaillés',
        examPrep: 'Comment préparer les examens finaux ?',
        react: 'Expliquez les hooks React avec des exemples',
        motivate: 'Motivation (je suis stressé)',
        timeMgmt: 'Techniques de gestion du temps',
        resources: 'Meilleures ressources pour apprendre Python'
      },
      placeholder: 'Posez une question détaillée (ex: "Expliquez la récursion avec un exemple factoriel")...',
      send: 'Envoyer',
      thinking: 'Réflexion en cours...',
      developedBy: 'Développé par UKOBUKEYE Mordekai'
    }
  };

  const t = translations[language];

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (attendance.length || marks.length || courses.length) {
      const presentCount = attendance.filter(a => a.status === 'present').length;
      const rate = attendance.length ? (presentCount / attendance.length) * 100 : 0;
      let totalPercent = 0;
      marks.forEach(m => {
        if (m.totalMarks) totalPercent += (m.marksObtained / m.totalMarks) * 100;
      });
      const avgMarks = marks.length ? totalPercent / marks.length : 0;
      setStats({
        attendanceRate: rate,
        averageMarks: avgMarks,
        enrolledCourses: courses.length
      });
    }
  }, [attendance, marks, courses]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const fetchData = async () => {
    try {
      const [p, a, m, c] = await Promise.all([
        axios.get('/api/student/profile'),
        axios.get('/api/student/attendance'),
        axios.get('/api/student/marks'),
        axios.get('/api/student/courses')
      ]);
      setProfile(p.data);
      setAttendance(a.data);
      setMarks(m.data);
      setCourses(c.data);
    } catch (e) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // --- AI Response Logic (verbose, English) ---
  const getAIResponse = async (userMessage) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const lowerMsg = userMessage.toLowerCase();
    let weakSubjects = [];
    let strongSubjects = [];
    marks.forEach(m => {
      const courseName = m.courseId?.name?.toLowerCase() || '';
      const percentage = (m.marksObtained / m.totalMarks) * 100;
      if (percentage < 60 && courseName) weakSubjects.push(courseName);
      else if (percentage >= 80 && courseName) strongSubjects.push(courseName);
    });
    const uniqueWeak = [...new Set(weakSubjects)];
    const uniqueStrong = [...new Set(strongSubjects)];
    
    if (lowerMsg.match(/^(hello|hi|hey|greetings|good morning)/)) {
      return `Hello ${user?.name || 'there'}! 👋\n\nI’m your dedicated AI Learning Assistant. I’m here to help you succeed in your studies. Whether you need a deep explanation of a difficult concept, study strategies, exam preparation tips, time management advice, or just some motivation – I’ve got you covered.\n\nTo get started, you can ask me things like:\n• “Explain object‑oriented programming with examples”\n• “How do I prepare for final exams effectively?”\n• “What are the best methods to memorize formulas?”\n• “Give me a detailed study plan for mathematics”\n• “How can I improve my concentration while studying?”\n\nFeel free to ask anything – the more specific, the better I can help! 😊`;
    }
    if (lowerMsg.includes('study tip') || lowerMsg.includes('how to study') || lowerMsg.includes('improve') || lowerMsg.includes('better grade')) {
      if (uniqueWeak.length > 0) {
        const subjects = uniqueWeak.slice(0, 3).join(', ');
        return `📚 **Personalized Study Advice** – Based on your marks, you may need extra practice in ${subjects}.\n\nHere is a detailed, step‑by‑step plan to improve:\n\n1. **Identify the specific topics** within ${subjects} that you find hardest. Break each subject into modules or chapters.\n2. **Use active recall**: After reading a section, close the book and write down everything you remember. This strengthens memory much better than re‑reading.\n3. **Spaced repetition**: Review the material after 1 day, 3 days, 1 week, and 2 weeks. Apps like Anki can help.\n4. **Practice problems daily** – even just 5‑10 problems. Consistency beats cramming.\n5. **Watch high‑quality tutorials** on YouTube (e.g., Khan Academy, MIT OpenCourseWare).\n6. **Form a study group** to explain concepts to each other. Teaching is one of the best ways to learn.\n7. **Take care of yourself** – sleep 7‑8 hours, stay hydrated, and take a 5‑minute break every 25 minutes (Pomodoro technique).\n\nWould you like me to explain a specific topic from ${subjects}? Just say “Explain [topic]” and I’ll give you a thorough breakdown.`;
      } else {
        return `🎯 **Excellent work!** Your current marks indicate you’re on the right track. To keep excelling:\n\n• **Deepen your understanding** by teaching concepts to a friend or writing blog posts about what you learn.\n• **Challenge yourself** with advanced problems or projects beyond the curriculum.\n• **Explore real‑world applications** of your subjects – this boosts motivation and retention.\n• **Stay consistent** – even 30 minutes of focused study daily is powerful.\n\nRemember: high achievers aren’t just smart; they use effective strategies. If you ever feel stuck, I’m here to help with any topic.`;
      }
    }
    if (lowerMsg.includes('explain') || lowerMsg.includes('what is') || lowerMsg.includes('define') || lowerMsg.includes('how does')) {
      if (lowerMsg.includes('react') && (lowerMsg.includes('component') || lowerMsg.includes('hook'))) {
        return `⚛️ **React Components & Hooks – Deep Explanation**\n\n**What is a React component?**\nA component is a reusable, self‑contained piece of UI. It’s like a JavaScript function that returns JSX (HTML‑like syntax). There are two types:\n- **Function components** (modern): Simple functions that accept “props” (properties) and return JSX.\n- **Class components** (older): More verbose, but can have lifecycle methods.\n\n**Example of a function component:**\n\`\`\`jsx\nfunction Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}\n\`\`\`\n\n**What are Hooks?**\nHooks let you use state and other React features without writing a class. The most common:\n- **useState**: adds local state.\n- **useEffect**: runs side effects (e.g., fetching data).\n- **useContext**: consumes context without nesting.\n\n**Why use components?**\nThey promote reusability, maintainability, and separation of concerns. Would you like a concrete example?`;
      } else if (lowerMsg.includes('closure') && lowerMsg.includes('javascript')) {
        return `🔒 **JavaScript Closures – Detailed Explanation**\n\n**Definition:** A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment). In simpler terms: a closure gives you access to an outer function’s scope from an inner function, even after the outer function has returned.\n\n**Example:**\n\`\`\`javascript\nfunction outer() {\n  let message = "Hello, I'm from outer!";\n  function inner() {\n    console.log(message);\n  }\n  return inner;\n}\nconst myFunc = outer();\nmyFunc(); // logs "Hello, I'm from outer!"\n\`\`\`\n\n**Why is this useful?**\n- Data privacy / encapsulation\n- Function factories\n- Callbacks and event handlers\n\nWould you like a real‑world example (e.g., a counter module or a debounce function)?`;
      } else {
        return `📖 **Let me explain that concept thoroughly.**\n\nCould you please specify the topic a bit more? For example, you can ask:\n- “Explain recursion with a factorial example”\n- “What is object‑oriented programming? Explain with classes and objects”\n- “How does a binary search tree work? Give an example”\n- “Define machine learning and explain supervised vs unsupervised learning”\n\nI can give you a deep dive into any academic subject – from algorithms to zoology. Just let me know what you’d like to learn!`;
      }
    }
    if (lowerMsg.includes('course') || lowerMsg.includes('subject') || lowerMsg.includes('class') || lowerMsg.includes('enrolled')) {
      if (courses.length > 0) {
        const courseList = courses.map(c => `• ${c.name} (${c.code})`).join('\n');
        const weakAdvice = uniqueWeak.length > 0 ? `\n\n📉 Based on your marks, you might want to focus extra attention on: **${uniqueWeak.slice(0, 2).join(', ')}**. Would you like me to explain a specific topic from these courses?` : '';
        return `📚 **Your Enrolled Courses:**\n${courseList}\n\nWhich course would you like help with? I can provide detailed explanations of any topic, suggest learning resources, or help you prepare for exams.${weakAdvice}`;
      } else {
        return "You aren’t enrolled in any courses yet. Please contact your administrator to get enrolled. Once you have courses, I can assist you with the material.";
      }
    }
    if (lowerMsg.includes('motivate') || lowerMsg.includes('encourage') || lowerMsg.includes('stress') || lowerMsg.includes('anxious')) {
      return `🌟 **You’ve got this!** 🌟\n\nFeeling stressed or unmotivated is completely normal, especially during intense study periods. Here are some evidence‑based strategies to regain focus and reduce anxiety:\n\n• **Break tasks into tiny steps** – instead of “study for exam”, write “review chapter 3 for 20 minutes”. Small wins build momentum.\n• **Use the Pomodoro technique** – 25 minutes of focused work, then 5 minutes break. Repeat. After 4 cycles, take a longer break (15‑30 min).\n• **Practice mindfulness or deep breathing** – even 2 minutes of slow, deep breaths can calm your nervous system.\n• **Physical activity** – a quick walk or stretching releases endorphins and clears your mind.\n• **Talk to someone** – share your feelings with a friend, family member, or counselor.\n\nRemember: **Progress, not perfection**. Every hour you study is a step forward. You are capable and resilient. 💪\n\nWould you like me to suggest a daily study schedule or help you break down a large project into manageable tasks?`;
    }
    if (lowerMsg.includes('exam') || lowerMsg.includes('test') || lowerMsg.includes('final') || lowerMsg.includes('prepare')) {
      return `📝 **Exam Preparation – Comprehensive Guide**\n\nEffective exam prep goes beyond re‑reading notes. Here’s a proven strategy:\n\n1. **Start early** – Avoid cramming. Spread your revision over 2‑4 weeks.\n2. **Create a study calendar** – Allocate specific topics to each day. Include review days.\n3. **Active recall** – Use flashcards (physical or apps like Anki). Cover the answer and try to retrieve it from memory.\n4. **Practice with past papers** – Simulate exam conditions (time limit, no distractions). Then mark your answers and analyse mistakes.\n5. **Teach someone else** – Explaining concepts aloud reveals gaps in your understanding.\n6. **Focus on weak areas** – Spend 80% of your time on topics you find difficult.\n7. **Get enough sleep** – Sleep consolidates memory. All‑nighters are counterproductive.\n8. **Stay hydrated and eat brain foods** – Nuts, berries, fish, dark chocolate (in moderation).\n\n**One day before the exam:** Light review only. Relax, watch a movie, go for a walk. Trust your preparation.\n\nDo you want a customized study schedule or tips for a specific subject?`;
    }
    if (lowerMsg.includes('time management') || lowerMsg.includes('schedule') || lowerMsg.includes('procrastination')) {
      return `⏰ **Time Management & Overcoming Procrastination**\n\n**Proven techniques:**\n\n• **Eisenhower Matrix** – Categorize tasks into urgent/important.\n• **Time blocking** – Assign specific blocks of time to each task. Include breaks.\n• **The 2‑minute rule** – If a task takes less than two minutes, do it right away.\n• **Pomodoro technique** – 25 min work, 5 min break.\n• **Eat the frog** – Do your most difficult task first thing in the morning.\n• **Limit distractions** – Put your phone on silent, use website blockers.\n• **Weekly review** – Plan your next week’s priorities.\n\n**To beat procrastination:**\n- Break large tasks into tiny, non‑intimidating steps.\n- Use the “5‑minute rule” – commit to working for just 5 minutes. Often you’ll continue after the 5 minutes.\n- Reward yourself after completing a challenging task.\n\nWould you like a template for a weekly study schedule? I can help you design one based on your course load.`;
    }
    if (lowerMsg.includes('marks') || lowerMsg.includes('grade') || lowerMsg.includes('score') || lowerMsg.includes('performance')) {
      if (marks.length === 0) return "You don’t have any marks recorded yet. Once you have grades, I can analyze your performance and give detailed advice on improvement.";
      const avg = stats.averageMarks.toFixed(1);
      const weak = uniqueWeak.length > 0 ? `Your weaker areas appear to be: ${uniqueWeak.slice(0, 3).join(', ')}.` : "You’re doing quite well across most subjects – keep it up!";
      const strong = uniqueStrong.length > 0 ? `Your strongest subjects: ${uniqueStrong.slice(0, 3).join(', ')}.` : "";
      let advice = "";
      if (avg < 60) advice = `Your average is ${avg}%, which is below 60. Don’t be discouraged – this is an opportunity to build better study habits. I strongly recommend focusing on active recall and daily practice. Would you like me to create a personalized improvement plan?`;
      else if (avg < 75) advice = `Your average is ${avg}%. You’re in a good range but can definitely push higher. Targeted revision on your weaker topics and more practice problems will make a big difference.`;
      else advice = `Your average is ${avg}% – excellent work! 🎉 To maintain excellence, challenge yourself with advanced problems, help your peers (teaching solidifies knowledge), and explore supplementary materials.`;
      return `📊 **Performance Analysis**\nAverage marks: **${avg}%**\n${weak}\n${strong}\n\n${advice}\n\nWould you like a detailed breakdown of how to improve in a specific subject? Just tell me which one.`;
    }
    if (lowerMsg.includes('resource') || lowerMsg.includes('website') || lowerMsg.includes('book') || lowerMsg.includes('video') || lowerMsg.includes('tutorial')) {
      return `📚 **Curated Learning Resources**\n\nDepending on your subject, here are high‑quality, free resources:\n\n**General academic support:**\n- Khan Academy, Coursera, edX, MIT OpenCourseWare\n\n**Computer Science & Programming:**\n- freeCodeCamp, The Odin Project, MDN Web Docs, LeetCode\n\n**Mathematics & Sciences:**\n- 3Blue1Brown (YouTube), Paul’s Online Math Notes, PhET Simulations\n\n**Study & productivity tools:**\n- Anki, Notion, Forest app\n\nTell me your specific subject (e.g., “JavaScript”, “Organic Chemistry”) and I can give you targeted recommendations.`;
    }
    return `🧠 **I’m here to support your learning journey!**\n\nYou can ask me about:\n• Specific concepts (e.g., “Explain recursion with an example”)\n• Study strategies (e.g., “How to memorize formulas quickly?”)\n• Exam preparation (e.g., “One‑month study plan for final exams”)\n• Time management & productivity\n• Course‑specific help\n• Learning resources\n• Motivation & stress\n\nJust type your question in natural language. The more details you provide, the better I can assist. Let’s learn together! 😊`;
  };
  
  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMessage = chatInput.trim();
    setChatMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setChatInput('');
    setIsAiThinking(true);
    const aiReply = await getAIResponse(userMessage);
    setChatMessages(prev => [...prev, { role: 'assistant', content: aiReply }]);
    setIsAiThinking(false);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const quickQuestions = [
    t.quickQuestions.tips,
    t.quickQuestions.examPrep,
    t.quickQuestions.react,
    t.quickQuestions.motivate,
    t.quickQuestions.timeMgmt,
    t.quickQuestions.resources
  ];

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: '📊' },
    { id: 'profile', label: t.myProfile, icon: '👤' },
    { id: 'attendance', label: t.attendance, icon: '📋' },
    { id: 'marks', label: t.marks, icon: '🎓' },
    { id: 'courses', label: t.myCourses, icon: '📚' },
    { id: 'ai-tutor', label: t.aiTutor, icon: '🤖' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 shadow-lg min-h-screen sticky top-0 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white">{t.studentPortal}</h2>
          <p className="text-sm text-slate-400 mt-1">{t.dashboard}</p>
        </div>
        <nav className="flex-1 mt-6">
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
        {/* Developer credit in sidebar with best colors */}
        <div className="p-4 text-center border-t border-slate-800">
          <p className="text-xs bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent font-medium">
            {t.developedBy}
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header with language selector */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {menuItems.find(m => m.id === activeMenu)?.label || t.dashboard}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-1 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="en">English</option>
              <option value="rw">Kinyarwanda</option>
              <option value="fr">Français</option>
            </select>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{t.welcome} {user?.name}</p>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0) || 'S'}
            </div>
            <button
              onClick={handleLogout}
              className="ml-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium"
            >
              {t.logout}
            </button>
          </div>
        </header>

        <main className="p-8">
          {/* Dashboard Overview */}
          {activeMenu === 'dashboard' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-500 text-sm">{t.attendanceRate}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-1">{stats.attendanceRate.toFixed(1)}%</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">📅</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-500 text-sm">{t.averageMarks}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-1">{stats.averageMarks.toFixed(1)}%</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">🎯</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-500 text-sm">{t.enrolledCourses}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-1">{stats.enrolledCourses}</p>
                    </div>
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl">📚</div>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">{t.recentAttendance}</h3>
                  {attendance.slice(0, 5).length > 0 ? (
                    <div className="space-y-3">
                      {attendance.slice(0, 5).map((a, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-slate-100 pb-2">
                          <span className="text-slate-600">{a.courseId?.name || t.course}</span>
                          <span className={`px-2 py-1 rounded text-sm ${a.status === 'present' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                            {a.status === 'present' ? t.present : t.absent}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : <p className="text-slate-500 text-center py-4">{t.noAttendance}</p>}
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">{t.recentMarks}</h3>
                  {marks.slice(0, 5).length > 0 ? (
                    <div className="space-y-3">
                      {marks.slice(0, 5).map((m, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-slate-100 pb-2">
                          <div>
                            <span className="text-slate-600">{m.courseId?.name || t.course}</span>
                            <span className="text-xs text-slate-400 ml-2">({m.examType})</span>
                          </div>
                          <span className="text-slate-900 font-medium">{m.marksObtained}/{m.totalMarks}</span>
                        </div>
                      ))}
                    </div>
                  ) : <p className="text-slate-500 text-center py-4">{t.noMarks}</p>}
                </div>
              </div>
            </div>
          )}

          {/* My Profile */}
          {activeMenu === 'profile' && profile && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-4xl text-blue-600 font-bold">
                  {profile.name?.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{profile.name}</h2>
                  <p className="text-slate-500">{profile.email}</p>
                  <p className="text-sm text-slate-400 mt-1">{t.studentId} {profile._id}</p>
                </div>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <p className="text-slate-500">{t.memberSince} {new Date(profile.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          )}

          {/* Attendance Record */}
          {activeMenu === 'attendance' && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{t.attendanceRecord}</h2>
              {attendance.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.course}</th>
                        <th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.date}</th>
                        <th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.status}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendance.map((a, i) => (
                        <tr key={i} className="border-b border-slate-200">
                          <td className="py-3 px-4 text-slate-900">{a.courseId?.name || 'N/A'}</td>
                          <td className="py-3 px-4 text-slate-500">{new Date(a.date).toLocaleDateString()}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded text-sm ${a.status === 'present' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                              {a.status === 'present' ? t.present : t.absent}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <p className="text-center py-8 text-slate-500">{t.noAttendance}</p>}
            </div>
          )}

          {/* Marks */}
          {activeMenu === 'marks' && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{t.academicMarks}</h2>
              {marks.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.course}</th>
                        <th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.examType}</th>
                        <th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.marksHeader}</th>
                        <th className="text-left py-3 px-4 text-slate-700 font-semibold">{t.percentage}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {marks.map((m, i) => (
                        <tr key={i} className="border-b border-slate-200">
                          <td className="py-3 px-4 text-slate-900">{m.courseId?.name || 'N/A'}</td>
                          <td className="py-3 px-4 text-slate-500">{m.examType}</td>
                          <td className="py-3 px-4 text-slate-900">{m.marksObtained}/{m.totalMarks}</td>
                          <td className="py-3 px-4 text-slate-900">{((m.marksObtained / m.totalMarks) * 100).toFixed(1)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <p className="text-center py-8 text-slate-500">{t.noMarks}</p>}
            </div>
          )}

          {/* My Courses */}
          {activeMenu === 'courses' && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{t.myCourses}</h2>
              {courses.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {courses.map(course => (
                    <div key={course._id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                      <h3 className="font-semibold text-slate-900">{course.name}</h3>
                      <p className="text-sm text-slate-500 mt-1">{t.code}: {course.code}</p>
                      <p className="text-sm text-slate-500 mt-2">{course.description}</p>
                    </div>
                  ))}
                </div>
              ) : <p className="text-center py-8 text-slate-500">{t.noCourses}</p>}
            </div>
          )}

          {/* AI Tutor */}
          {activeMenu === 'ai-tutor' && (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[calc(100vh-12rem)]">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🤖</span>
                  <div>
                    <h2 className="text-xl font-bold text-white">{t.aiAssistant}</h2>
                    <p className="text-blue-100 text-sm">{t.aiSubtext}</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-lg px-4 py-2 ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isAiThinking && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-500 flex items-center gap-2">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="px-6 py-3 border-t border-slate-200 bg-white">
                <div className="flex flex-wrap gap-2 mb-3">
                  {quickQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setChatInput(q);
                        handleSendMessage();
                      }}
                      className="px-3 py-1 text-xs bg-slate-100 text-slate-700 rounded-full hover:bg-slate-200 transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={t.placeholder}
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isAiThinking || !chatInput.trim()}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    {t.send}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Footer credit line with best colors */}
          <div className="mt-8 text-center border-t border-slate-200 pt-6">
            <p className="text-sm bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent font-medium inline-block">
              {t.developedBy}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;