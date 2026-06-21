// قائمة الأسئلة عن الألعاب
const gamesQuestions = [
    {
        question: "ما اسم لعبة الفيديو الأيقونية التي طورتها شركة نينتندو وتتميز بشخصية ماريو؟",
        options: ["The Legend of Zelda", "Super Mario Bros", "Donkey Kong", "Metroid"],
        correct: 1
    },
    {
        question: "في أي سنة تم إطلاق لعبة Minecraft لأول مرة؟",
        options: ["2009", "2010", "2011", "2012"],
        correct: 1
    },
    {
        question: "ما هي الشركة المطورة للعبة Fortnite؟",
        options: ["Ubisoft", "Epic Games", "Activision", "Respawn Entertainment"],
        correct: 1
    },
    {
        question: "كم عدد أجزاء سلسلة The Elder Scrolls الرئيسية المُطلقة حتى الآن؟",
        options: ["3", "4", "5", "6"],
        correct: 2
    },
    {
        question: "ما هي لعبة الورق الشهيرة التي تتعلق بمخلوقات البوكيمون؟",
        options: ["Magic: The Gathering", "Yu-Gi-Oh!", "Pokémon Trading Card Game", "Cardfight!! Vanguard"],
        correct: 2
    },
    {
        question: "في أي عام تم إطلاق لعبة Final Fantasy الأولى؟",
        options: ["1985", "1987", "1990", "1992"],
        correct: 1
    },
    {
        question: "ما هو اسم البطل الرئيسي في سلسلة The Legend of Zelda؟",
        options: ["Zelda", "Link", "Ganon", "Farore"],
        correct: 1
    },
    {
        question: "كم عدد أجزاء سلسلة Grand Theft Auto الرئيسية المُطلقة؟",
        options: ["4", "5", "6", "7"],
        correct: 1
    },
    {
        question: "ما هي لعبة السباق الشهيرة من شركة Nintendo؟",
        options: ["Mario Kart", "Need for Speed", "Gran Turismo", "Forza"],
        correct: 0
    },
    {
        question: "في أي سنة تم إطلاق الجيل الأول من أجهزة PlayStation؟",
        options: ["1992", "1994", "1996", "1998"],
        correct: 2
    },
    {
        question: "ما هي لعبة الألعاب الآلية الكلاسيكية التي يجب على اللاعب تجنب الأشباح؟",
        options: ["Space Invaders", "Pac-Man", "Donkey Kong", "Asteroids"],
        correct: 1
    },
    {
        question: "كم نقطة تحتاج للفوز في لعبة التنس الطاولة (Ping Pong)؟",
        options: ["15", "19", "21", "25"],
        correct: 2
    },
    {
        question: "ما اسم لعبة الورق الشهيرة التي تتضمن أبطالاً خارقين؟",
        options: ["Pokémon", "Magic: The Gathering", "Marvel Champions", "DC Deck Building Game"],
        correct: 2
    },
    {
        question: "ما هو عدد لاعبي فريق كرة السلة الواحد على الملعب؟",
        options: ["4", "5", "6", "7"],
        correct: 1
    },
    {
        question: "في أي رياضة تستخدم كلمة 'تشيكميت' (Checkmate)؟",
        options: ["الشطرنج", "الداما", "الشطرنج الصيني", "الجو"],
        correct: 0
    },
    {
        question: "كم عدد قطع الشطرنج التي يملكها كل لاعب في البداية؟",
        options: ["12", "14", "16", "18"],
        correct: 2
    },
    {
        question: "ما اسم لعبة الذكاء التي تتضمن تطابق الألوان والأرقام؟",
        options: ["Sudoku", "Uno", "Dominos", "Scrabble"],
        correct: 1
    },
    {
        question: "كم عدد جوانب النرد (Dice) الواحد المعياري؟",
        options: ["4", "6", "8", "12"],
        correct: 1
    },
    {
        question: "ما هي أول لعبة أولمبية في التاريخ الحديث عام 1896؟",
        options: ["كرة السلة", "الجمباز", "ألعاب القوى", "السباحة"],
        correct: 2
    },
    {
        question: "كم عدد فريق الهوكي على الملعب؟",
        options: ["4", "5", "6", "7"],
        correct: 2
    }
];

// قائمة الأسئلة عن التمارين
const exercisesQuestions = [
    {
        question: "كم عدد عضلات الجسم البشري الرئيسية تقريباً؟",
        options: ["206", "386", "486", "586"],
        correct: 1
    },
    {
        question: "أي تمرين يستهدف عضلة البايسبس بشكل أساسي؟",
        options: ["تمرين البنش", "تمرين العقلة", "تمرين الضغط", "تمرين السكوات"],
        correct: 1
    },
    {
        question: "كم مرة في الأسبوع يُنصح بممارسة التمارين الرياضية؟",
        options: ["مرة", "مرتان", "3-5 مرات", "يومياً"],
        correct: 2
    },
    {
        question: "ما هو أفضل وقت لممارسة الرياضة صباحاً أم مساءً؟",
        options: ["الصباح فقط", "المساء فقط", "كلاهما مناسب", "بلا فرق"],
        correct: 2
    },
    {
        question: "أي من هذه التمارين يُعتبر تمرين مركب؟",
        options: ["تمرين الرفع", "تمرين العقلة", "تمرين الضغط", "تمرين السكوات"],
        correct: 2
    },
    {
        question: "كم دقيقة يجب أن تستمر جلسة الإحماء قبل التمرين؟",
        options: ["2-3 دقائق", "5-10 دقائق", "15 دقيقة", "20 دقيقة"],
        correct: 1
    },
    {
        question: "ما أهمية شرب الماء أثناء التمرين؟",
        options: ["زيادة القوة", "الحفاظ على الترطيب", "بناء العضلات", "تقليل الألم"],
        correct: 1
    },
    {
        question: "أي من هذه الأطعمة الأفضل قبل التمرين بساعة؟",
        options: ["وجبة ثقيلة", "موزة مع زبدة الفول السوداني", "الطعام الدهني", "الطعام الحار"],
        correct: 1
    },
    {
        question: "كم مجموعة (Set) يُنصح بعملها لكل تمرين؟",
        options: ["1-2 مجموعة", "3-4 مجموعات", "5-6 مجموعات", "أكثر من 8 مجموعات"],
        correct: 1
    },
    {
        question: "ما فوائد تمارين المرونة (Stretching)؟",
        options: ["زيادة العضلات فقط", "تقليل الإصابات وتحسين المرونة", "زيادة الوزن", "التعرق فقط"],
        correct: 1
    }
];

// قائمة الأسئلة عن الرياضات
const sportsQuestions = [
    {
        question: "كم عدد لاعبي فريق كرة السلة الواحد على الملعب؟",
        options: ["4", "5", "6", "7"],
        correct: 1
    },
    {
        question: "في أي رياضة تستخدم كلمة 'تشيكميت' (Checkmate)؟",
        options: ["الشطرنج", "الداما", "الشطرنج الصيني", "الجو"],
        correct: 0
    },
    {
        question: "كم عدد قطع الشطرنج التي يملكها كل لاعب في البداية؟",
        options: ["12", "14", "16", "18"],
        correct: 2
    },
    {
        question: "كم عدد جوانب النرد (Dice) الواحد المعياري؟",
        options: ["4", "6", "8", "12"],
        correct: 1
    },
    {
        question: "ما هي أول لعبة أولمبية في التاريخ الحديث عام 1896؟",
        options: ["كرة السلة", "الجمباز", "ألعاب القوى", "السباحة"],
        correct: 2
    },
    {
        question: "كم عدد فريق الهوكي على الملعب؟",
        options: ["4", "5", "6", "7"],
        correct: 2
    },
    {
        question: "كم مدة مباراة كرة القدم الواحدة؟",
        options: ["60 دقيقة", "80 دقيقة", "90 دقيقة", "120 دقيقة"],
        correct: 2
    },
    {
        question: "كم عدد اللاعبين في فريق كرة الطائرة على الملعب؟",
        options: ["4", "5", "6", "7"],
        correct: 2
    },
    {
        question: "كم عدد جولات (Sets) في مباراة التنس المحترفة؟",
        options: ["أفضل 2 من 3", "أفضل 3 من 5", "3 جولات فقط", "4 جولات"],
        correct: 0
    },
    {
        question: "ما هي الرياضة التي تُعرف بـ 'الرياضة الملكية'؟",
        options: ["الفروسية", "الجولف", "التنس", "الإبحار"],
        correct: 0
    }
];

// قائمة الأسئلة عن البرمجة
const programmingQuestions = [
    {
        question: "ما هي أول لغة برمجة تم اختراعها؟",
        options: ["BASIC", "FORTRAN", "COBOL", "Assembly"],
        correct: 1
    },
    {
        question: "من مخترع لغة البرمجة Python؟",
        options: ["Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup", "Mark Zuckerberg"],
        correct: 0
    },
    {
        question: "ما معنى HTML؟",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        correct: 0
    },
    {
        question: "أي من هذه اللغات تُستخدم للويب بشكل أساسي؟",
        options: ["Java", "JavaScript", "C++", "Python"],
        correct: 1
    },
    {
        question: "ما هو الفرق بين البرمجة الموجهة للكائنات والبرمجة الإجرائية؟",
        options: ["لا يوجد فرق", "الموجهة للكائنات تستخدم classes والإجرائية لا", "الإجرائية أفضل", "لا معنى لهذا السؤال"],
        correct: 1
    },
    {
        question: "أي من هذه ليس لغة برمجة؟",
        options: ["Python", "Java", "CSS", "C#"],
        correct: 2
    },
    {
        question: "ما هو معنى API؟",
        options: ["Automated Programming Interface", "Application Programming Interface", "Advanced Process Information", "All Programming Integration"],
        correct: 1
    },
    {
        question: "أي لغة برمجة تُستخدم لتطوير تطبيقات الأندرويد بشكل أساسي؟",
        options: ["Python", "JavaScript", "Java", "C++"],
        correct: 2
    },
    {
        question: "ما هو Git؟",
        options: ["محرر نصوص", "نظام التحكم في الإصدارات", "لغة برمجة", "قاعدة بيانات"],
        correct: 1
    },
    {
        question: "أي من هذه الشركات طورت لغة Java؟",
        options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
        correct: 2
    }
];

// قاموس الأسئلة حسب الفئة
const questionsDatabase = {
    'games': gamesQuestions,
    'exercises': exercisesQuestions,
    'sports': sportsQuestions,
    'programming': programmingQuestions
};

// معلومات الفئات
const categoryInfo = {
    'games': { name: 'الألعاب', icon: '🎮' },
    'exercises': { name: 'التمارين', icon: '💪' },
    'sports': { name: 'الرياضات', icon: '⚽' },
    'programming': { name: 'البرمجة', icon: '💻' }
};

// متغيرات اللعبة
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let selectedAnswer = null;
let questionsUsed = [];
let currentCategory = '';

// وظيفة لعرض شاشة اختيار الفئة
function showCategoryScreen() {
    showScreen('categoryScreen');
}

// وظيفة لبدء اللعبة مع فئة محددة
function startGameWithCategory(category) {
    currentCategory = category;
    
    // اختيار 10 أسئلة عشوائية من الفئة المختارة
    questionsUsed = [];
    const categoryQuestions = questionsDatabase[category];
    const shuffled = [...categoryQuestions].sort(() => Math.random() - 0.5);
    questionsUsed = shuffled.slice(0, 10);
    
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    
    showScreen('gameScreen');
    loadQuestion();
}



// وظيفة لتحميل السؤال الحالي
function loadQuestion() {
    const question = questionsUsed[currentQuestion];
    selectedAnswer = null;
    
    // تحديث رقم السؤال والنقاط
    document.getElementById('questionNum').textContent = currentQuestion + 1;
    document.getElementById('score').textContent = score;
    
    // عرض السؤال
    document.getElementById('question').textContent = question.question;
    
    // عرض الخيارات
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option';
        optionBtn.textContent = option;
        optionBtn.onclick = () => selectAnswer(index);
        optionBtn.id = `option-${index}`;
        optionsContainer.appendChild(optionBtn);
    });
    
    document.getElementById('nextBtn').style.display = 'none';
}

// وظيفة لاختيار إجابة
function selectAnswer(index) {
    if (selectedAnswer !== null) return; // منع التغيير بعد الاختيار
    
    selectedAnswer = index;
    const question = questionsUsed[currentQuestion];
    const isCorrect = index === question.correct;
    
    // تحديث النقاط
    if (isCorrect) {
        score += 10;
        correctAnswers++;
    } else {
        wrongAnswers++;
    }
    
    // تحديث الألوان
    document.getElementById(`option-${index}`).classList.add(isCorrect ? 'correct' : 'wrong');
    document.getElementById(`option-${question.correct}`).classList.add('correct');
    
    // تعطيل جميع الخيارات
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(opt => opt.classList.add('disabled'));
    
    // عرض زر السؤال التالي
    document.getElementById('nextBtn').style.display = 'block';
    if (currentQuestion === questionsUsed.length - 1) {
        document.getElementById('nextBtn').textContent = 'انتهاء';
    }
}

// وظيفة للسؤال التالي
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < questionsUsed.length) {
        loadQuestion();
    } else {
        endGame();
    }
}

// وظيفة لإنهاء اللعبة
function endGame() {
    // تحديث الشاشة
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctCount').textContent = correctAnswers;
    document.getElementById('wrongCount').textContent = wrongAnswers;
    
    // رسالة بناءً على النتيجة
    let message = '';
    if (score >= 80) {
        message = '🌟 متفوق! أنت خبير في ' + categoryInfo[currentCategory].name + '!';
    } else if (score >= 60) {
        message = '👍 جيد جداً! معلوماتك ممتازة!';
    } else if (score >= 40) {
        message = '📚 محاولة جيدة! استمر في التعلم!';
    } else {
        message = '💪 حاول مجدداً وحسّن معرفتك!';
    }
    
    document.getElementById('resultMessage').textContent = message;
    document.getElementById('nextBtn').textContent = 'السؤال التالي';
    
    showScreen('resultScreen');
}

// وظيفة لإعادة اللعبة
function restartGame() {
    showCategoryScreen();
}

// وظيفة لعرض شاشة معينة
function showScreen(screenId) {
    // إخفاء جميع الشاشات
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // عرض الشاشة المطلوبة
    document.getElementById(screenId).classList.add('active');
}

// وظيفة لعرض التعليمات
function showInstructions() {
    showScreen('instructionsScreen');
}

// وظيفة للعودة للصفحة الرئيسية
function goHome() {
    showScreen('homeScreen');
}
