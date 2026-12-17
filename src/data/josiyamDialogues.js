export const AADHI_WELCOME_DIALOGUE = {
  id: "aadhi-josiyam-welcome",
  category: "Welcome",
  emotion: "welcome",
  display:
    "Welcome! Shall I look at your palm and tell you some wonderful things? Show your open palm in front of the camera!",
  speech:
    "வாங்க! உங்க கைரேகையைப் பார்த்து சில நல்ல விஷயங்களைச் சொல்லட்டுமா? உங்க கையை கேமரா முன்னாடி காட்டுங்க!",
};

export const PALM_SCANNING_DIALOGUES = [
  {
    id: "scan-step-1",
    category: "Palm Scanning",
    emotion: "scanning",
    display: "Wait a moment... I am looking closely at your palm right now!",
    speech: "ஒரு நிமிஷம்... உங்க கையைப் பார்த்துட்டு இருக்கேன்!",
  },
  {
    id: "scan-step-2",
    category: "Palm Scanning",
    emotion: "humor",
    display: "It looks like I am about to tell you something truly wonderful!",
    speech: "உங்களுக்கு ஒரு நல்ல விஷயம் சொல்லப் போறேன் போல!",
  },
  {
    id: "scan-step-3",
    category: "Palm Scanning",
    emotion: "welcome",
    display: "Alright... now let me share positive things waiting for you!",
    speech: "சரி... இப்போ உங்களுக்கான நல்ல விஷயங்களைச் சொல்றேன்!",
  },
];

export const FINAL_BLESSING_DIALOGUE = {
  id: "aadhi-josiyam-final-blessing",
  category: "Final Blessing",
  emotion: "celebration",
  display:
    "I have shared all 6 wonderful things for you! May you always stay happy, and may all your dreams come true! May good things happen throughout your entire life!",
  speech:
    "உங்களுக்கான 6 நல்ல விஷயங்களும் சொல்லிட்டேன்! நீங்க எப்போதும் சந்தோஷமா இருக்கணும்... உங்க கனவுகள் எல்லாம் நனவாகட்டும்! உங்க வாழ்க்கை முழுக்க நல்ல விஷயங்கள் நடக்கட்டும்!",
};

// Each entry: [English display caption, Natural conversational Tamil speech]
const CATEGORY_SPECS = [
  {
    key: "Life Improvements",
    emotion: "josiyam",
    lines: [
      [
        "You may have walked through plenty of tough days, my friend... but from now on, gentle positive changes are starting to show up for you!",
        "நீங்க நிறைய கஷ்டங்களைப் பார்த்திருப்பீங்க... ஆனா இனிமேல் கொஞ்சம் கொஞ்சமா நல்ல மாற்றங்கள் வர ஆரம்பிக்கும்!",
      ],
      [
        "A piece of good news you have been waiting on for a long time looks ready to find its way to you very soon!",
        "நீங்க ரொம்ப நாளா எதிர்பார்த்த ஒரு நல்ல செய்தி சீக்கிரமே உங்களைத் தேடி வரலாம்!",
      ],
      [
        "All the sincere effort you have been putting in is going to pay off... just hold onto a little more patience!",
        "உங்க முயற்சிக்கு ஏற்ற பலன் கிடைக்கப்போகுது... கொஞ்சம் பொறுமையா இருங்க!",
      ],
      [
        "It looks like a wonderful opportunity is waiting and trusting in you... make sure you grab it with both hands!",
        "உங்களை நம்பி ஒரு நல்ல வாய்ப்பு காத்திருக்கிற மாதிரி இருக்கு... அதை நல்லா பயன்படுத்திக்கோங்க!",
      ],
      [
        "A brand-new chapter is about to open in your life... smile wide and welcome it with joy!",
        "உங்க வாழ்க்கையில ஒரு புது அத்தியாயம் ஆரம்பிக்கப் போகுது... சந்தோஷமா இருங்க!",
      ],
      [
        "Old confusion and heavy thoughts are slowly clearing away like morning mist. Peaceful, lighter days are right around the corner.",
        "பழைய குழப்பங்கள் எல்லாம் மெல்லக் கரையுற மாதிரி தெரியுது! மனசு நிம்மதியா இருக்கிற நாட்கள் பக்கத்துலேயே இருக்கு.",
      ],
      [
        "Even a small step you decide to take right now can ripple into something truly meaningful. Keep moving forward with hope!",
        "நீங்க எடுத்த ஒரு சின்ன முடிவு கூட பெரிய நல்ல விளைவைக் கொண்டு வரப் போகுது! நம்பிக்கையோட முன்னாடி போங்க.",
      ],
      [
        "None of the days you waited quietly were ever wasted. Good timing is finally turning in your favor!",
        "இத்தனை நாள் நீங்க பொறுமையா காத்திருந்தது வீண் போகாது! நல்ல நேரம் உங்க பக்கம் திரும்புற மாதிரி இருக்கு.",
      ],
      [
        "Fresh warmth and laughter are heading into your everyday routine. Even tiny moments will bring a bright smile soon.",
        "வீட்டுக்குள்ளயும் மனசுக்குள்ளயும் ஒரு புது சந்தோஷம் வரப்போகுது! சின்னச் சின்ன விஷயங்கள் கூட உங்களை சிரிக்க வைக்கும்.",
      ],
      [
        "Were you wondering why things felt slow lately? Get ready, because pleasant surprises are lining up one after another!",
        "எதுவும் சரியா நடக்கலையேன்னு யோசிச்சிட்டு இருந்தீங்களா? இனிமேல் அடுத்தடுத்து நல்ல திருப்பங்கள் வரலாம்!",
      ],
      [
        "Because you carry a kind heart, thoughtful people are naturally drawn toward you. You are never walking alone!",
        "உங்க நல்ல மனசுக்கு ஏத்த மாதிரி நல்ல மனிதர்கள் உங்களைத் தேடி வருவாங்க! ஒத்தையா இருக்கோம்னு நினைக்காதீங்க.",
      ],
      [
        "A task that kept getting delayed for weeks is about to wrap up smoothly. Take a deep breath and relax!",
        "ரொம்ப நாளா தள்ளிப் போயிட்டே இருந்த ஒரு வேலை சீக்கிரமே சுலபமா முடியப் போகுது! ரிலாக்ஸா இருங்க!",
      ],
      [
        "Every thoughtful move you make right now is lifting you onto steadier ground. Don't let small setbacks slow your spirit!",
        "இப்ப நீங்க போடுற ஒவ்வொரு அடியும் உங்களை இன்னும் உயரத்துக்குக் கூட்டிட்டுப் போகும்! சோர்ந்து போகாதீங்க.",
      ],
      [
        "That quiet weight you've been carrying on your shoulders is getting lighter day by day. The coming weeks look much brighter!",
        "மனசுல இருந்த பாரம் எல்லாம் கொஞ்சம் கொஞ்சமா குறையுது! வரப்போற வாரங்கள் ரொம்ப லேசாவும் இனிமையாவும் இருக்கும்.",
      ],
      [
        "Clearer paths are opening ahead of you, making room for calm days and happy progress. Keep your chin up!",
        "உங்க வாழ்க்கைப் பாதையில இருந்த முள்ளு எல்லாம் விலகி பூக்கள் விரியுற மாதிரி ஒரு நல்ல அறிகுறி தெரியுது!",
      ],
      [
        "You always wish well for the people around you, and that same kindness has a beautiful way of circling back to you.",
        "எப்பவுமே அடுத்தவங்களுக்கு நல்லது நினைக்கிற குணம் உங்களுக்கு இருக்கு! அந்த நல்ல எண்ணமே உங்களைக் காப்பாத்தும்.",
      ],
      [
        "One ordinary day soon is going to turn unforgettable with a sudden reason to celebrate. Stay ready for a smile!",
        "திடீர்னு ஒரு நாள் உங்க முகம் முழுக்க சிரிப்பு வர மாதிரி இனிப்பான மாற்றம் நடக்கப் போகுது! தயாரா இருங்க.",
      ],
      [
        "Even when life tests your patience, your steady spirit helps you come out stronger every single time. Trust yourself!",
        "காலம் கொஞ்சம் சோதனை வச்சாலும் நீங்க ஜெயிச்சு வெளியே வருவீங்க! உங்க மேல உங்களுக்கு நம்பிக்கை முக்கியம்.",
      ],
      [
        "Let yesterday's worries stay in the past where they belong. Everything unfolding ahead is meant to help you grow!",
        "நடந்ததை நினைச்சு வருத்தப்படாதீங்க! இனி நடக்கப் போறது எல்லாமே உங்க வாழ்க்கையை அழகாக்கப் போகுது.",
      ],
      [
        "Just like a bright Christmas star, a fresh spark of hope is shining over your path today. Keep smiling brightly!",
        "கிறிஸ்துமஸ் நட்சத்திரம் மாதிரி உங்க வாழ்க்கையிலயும் ஒரு புது வெளிச்சம் வரப்போகுது! சந்தோஷமா சிரிங்க!",
      ],
    ],
  },
  {
    key: "Career & Job Opportunities",
    emotion: "motivation",
    lines: [
      [
        "A positive call or message regarding work that you've been hoping for could arrive sooner than you think. Keep an eye on your inbox!",
        "வேலை விஷயத்துல நீங்க கொஞ்ச நாளா எதிர்பார்த்துக்கிட்டு இருந்த ஒரு நல்ல அழைப்பு வரலாம்! ஃபோனை கவனமா பாருங்க.",
      ],
      [
        "People around you are starting to notice your genuine talent! Great appreciation at work is heading your way.",
        "உங்க திறமையை மத்தவங்க கவனிக்க ஆரம்பிக்கிற நேரம் வந்தாச்சு! வேலை இடத்துல நல்ல பெயர் கிடைக்கப் போகுது.",
      ],
      [
        "Looking for a fresh role or a better work environment? A place that truly matches your strengths looks close!",
        "புது வேலை தேடிக்கிட்டு இருக்கீங்களா? உங்களுக்குப் பொருத்தமான ஒரு இடம் சீக்கிரமே அமையுற மாதிரி தெரியுது!",
      ],
      [
        "A project you poured extra care into is likely to earn warm praise from the right people. Stand proud!",
        "நீங்க கஷ்டப்பட்டு செஞ்ச ஒரு ப்ராஜெக்ட்டுக்கு பெரிய பாராட்டு வரலாம்! தலை நிமிர்ந்து நில்லுங்க.",
      ],
      [
        "The door to your next career milestone is opening bit by bit. Don't hesitate to step through even small openings!",
        "வேலையில அடுத்த கட்டத்துக்குப் போறதுக்கான கதவு மெல்லத் திறக்குது! கிடைக்கிற சின்ன வாய்ப்பையும் தட்டிக் கழிக்காதீங்க.",
      ],
      [
        "Your creative ideas carry real value right now. Speak up confidently in discussions—people are ready to listen!",
        "உங்க ஐடியாக்களுக்கு நல்ல மதிப்பு கிடைக்கப் போகுது! மீட்டிங்ல தயங்காம உங்க கருத்தைச் சொல்லுங்க.",
      ],
      [
        "Heading into an interview or review soon? Don't stress! Your honesty and clear thinking will shine naturally.",
        "இன்டர்வியூ போகப் போறீங்கன்னா பயப்படாதீங்க! உங்க பேச்சில இருக்கிற நேர்மையும் அறிவும் அங்க எடுபடும்.",
      ],
      [
        "Great teamwork and supportive colleagues are aligning in your favor. Collaboration will feel effortless and rewarding!",
        "கூட வேலை செய்யுறவங்க கிட்ட இருந்து நல்ல ஒத்துழைப்பு கிடைக்கப் போகுது! டீம் ஒர்க் சூப்பரா வொர்க் அவுட் ஆகும்.",
      ],
      [
        "Thinking of starting a side project or independent venture? This season favors small, smart first steps!",
        "சுயதொழில் இல்ல சைடு ப்ராஜெக்ட் ஆரம்பிக்க நினைச்சா இது நல்ல தொடக்கமா இருக்கும்! மெதுவா ஸ்டெப் எடுங்க.",
      ],
      [
        "Even if work pressure felt heavy recently, things are easing up and giving way to solid recognition.",
        "வேலை அழுத்தம் கொஞ்சம் அதிகமா இருந்தாலும் சீக்கிரமே அது குறைஞ்சு நல்ல அங்கீகாரம் கிடைக்கும்!",
      ],
      [
        "That new skill you spent late nights learning is about to become your biggest advantage. Learning never goes to waste!",
        "நீங்க கத்துக்கிட்ட புது ஸ்கில் உங்களுக்குக் கைகொடுக்கப் போகுது! எப்போ கத்துக்கிட்டாலும் அது வீண் போகாது.",
      ],
      [
        "A helpful mentor or senior colleague may share advice that unlocks a tricky problem for you. Stay open to guidance!",
        "உங்க சீனியர்ஸ் இல்ல மென்டார் கிட்ட இருந்து ஒரு அருமையான வழிகாட்டுதல் கிடைக்கலாம்! அதைக் கேட்டுக்குங்க.",
      ],
      [
        "An encouraging opportunity with a welcoming team or organization looks like it's moving toward your path!",
        "நல்ல கம்பெனியில இல்ல நல்ல குழுவுல வேலை செய்யுற வாய்ப்பு உங்களை நோக்கி வர மாதிரி இருக்கு!",
      ],
      [
        "Your habit of finishing what you start makes people trust you with bigger, exciting responsibilities!",
        "எடுத்த வேலையைச் சரியா முடிச்சு காட்டுவீங்க! அதனாலயே உங்களுக்குப் புதுப் பொறுப்புகள் தேடி வரலாம்.",
      ],
      [
        "A cheerful work email or update could easily become the highlight of your week very soon!",
        "வேலை சம்பந்தமா ஒரு இனிப்பான ஈமெயில் இல்ல மெசேஜ் உங்களை சந்தோஷப்படுத்தப் போகுது!",
      ],
      [
        "If your career direction feels a bit foggy right now, don't worry—clarity is settling in faster than you expect.",
        "கரியர்ல கொஞ்சம் குழப்பமா இருந்தா கவலைப்படாதீங்க! சீக்கிரமே சரியான திசை உங்களுக்குத் தெளிவா தெரியும்.",
      ],
      [
        "Your quiet dedication never goes unnoticed for long. Real rewards always find honest hard work!",
        "உங்க உழைப்பை யார் பார்க்கிறாங்களோ இல்லையோ... பலன் கண்டிப்பா உங்களைத் தேடி வரும்! தொடர்ந்து ஓடுங்க.",
      ],
      [
        "Considering a career shift? Take your time, weigh your choices calmly, and a rewarding path will appear!",
        "வேலை மாற்றம் பத்தி யோசிக்கிறீங்களா? அவசரப்படாம நிதானமா எடுத்தா நல்ல இடம் அமையும்!",
      ],
      [
        "A casual conversation with someone skilled could spark an exciting professional connection. Stay friendly and curious!",
        "ஒரு திறமையான நபர் மூலமா உங்களுக்கு நல்ல கரியர் கனெக்ஷன் உருவாகப் போகுது! நட்பா பேசுங்க.",
      ],
      [
        "The coming months are laying down a rock-solid foundation for your long-term professional journey. Way to go!",
        "வரும் மாதங்கள் உங்க தொழில் வாழ்க்கையில ஒரு உறுதியான அடித்தளத்தை உருவாக்கப் போகுது! வாழ்த்துகள்!",
      ],
    ],
  },
  {
    key: "Education & Academic Success",
    emotion: "motivation",
    lines: [
      [
        "All those focused study hours are adding up! Encouraging marks and proud academic moments are coming your way.",
        "படிப்புல நீங்க போட்ட உழைப்புக்கு நல்ல மதிப்பெண்கள் கிடைக்கிற நேரம் பக்கத்துல இருக்கு! மனசு தளராதீங்க.",
      ],
      [
        "A tough subject that once felt impossible is suddenly going to click and make complete sense!",
        "புரியவே இல்லைன்னு நினைச்ச ஒரு கஷ்டமான பாடம் கூட இப்போ ரொம்ப சுலபமா புரிய ஆரம்பிக்கும்!",
      ],
      [
        "Don't let exam nerves rattle you! Everything you prepared calmly will come right back to you when you need it.",
        "எக்ஸாம் பத்தி ரொம்ப டென்ஷன் ஆகாதீங்க! நீங்க படிச்சது சரியான நேரத்துல ஞாபகத்துக்கு வரும்.",
      ],
      [
        "Thinking about joining a new course or certification? Go for it—it will add real power to your skills!",
        "புதுசா ஒரு கோர்ஸ் இல்ல சர்டிபிகேஷன் பண்ண நினைச்சா தைரியமா சேருங்க! அது உங்களுக்கு ரொம்ப உதவியா இருக்கும்.",
      ],
      [
        "Your contribution in a college project or presentation is going to stand out cleanly. Present with confidence!",
        "காலேஜ் ப்ராஜெக்ட் இல்ல பேப்பர் பிரசன்டேஷன்ல உங்க பங்கு தனித்துத் தெரியப் போகுது! நல்லா பிரசன்ட் பண்ணுங்க.",
      ],
      [
        "Warm encouragement and helpful feedback from your teachers or professors are right around the corner!",
        "டீச்சர்ஸ் இல்ல ப்ரொபசர்ஸ் கிட்ட இருந்து உங்களுக்கு நல்ல பாராட்டும் ஊக்கமும் கிடைக்கப் போகுது!",
      ],
      [
        "Studying and brainstorming with good friends will clear your doubts faster than studying alone. Team up!",
        "நண்பர்களோட சேர்ந்து படிக்கிற குரூப் ஸ்டடி உங்களுக்குப் பெரிய நன்மை தரும்! சந்தேகங்களைக் கேட்டுத் தெளிவுபடுத்துங்க.",
      ],
      [
        "Dreaming of higher studies or advanced research? Helpful clues and clear pathways are starting to open up!",
        "உயர் படிப்பு பத்தி கனவு கண்டுக்கிட்டு இருக்கீங்களா? அதற்கான நல்ல வழி சீக்கிரமே தென்பட ஆரம்பிக்கும்!",
      ],
      [
        "Feeling a tiny flutter of worry about results? Let that worry go—good news is very likely on its way!",
        "ரிசல்ட் பத்தி மனசுல சின்ன பயம் இருக்கா? பயத்தைத் தூக்கிப் போடுங்க... நல்ல செய்தி வரலாம்!",
      ],
      [
        "Your daily habit of learning just a little bit more each day is quietly putting you miles ahead!",
        "தினமும் கொஞ்ச நேரம் ஒதுக்கிப் படிக்கிற பழக்கம் உங்களைப் பெரிய அளவுல முன்னாடி கொண்டு போகும்!",
      ],
      [
        "An upcoming hackathon, competition, or lab showcase could let your talent shine in front of everyone!",
        "நீங்க செய்யப் போற ஹேக்கத்தான் இல்ல போட்டியில உங்க திறமை எல்லாரையும் அசத்தப் போகுது!",
      ],
      [
        "Your curiosity for modern tools and technology is going to take you to exciting places. Keep exploring!",
        "புது டெக்னாலஜி கத்துக்கிறதுல உங்களுக்கு இருக்கிற ஆர்வம் உங்களைப் பெரிய இடத்துக்குக் கூட்டிட்டுப் போகும்!",
      ],
      [
        "Even if one test didn't go your way earlier, your comeback this time is going to impress everyone—including yourself!",
        "முன்னாடி ஒரு தடவை சறுக்கினாலும் பரவாயில்லை! இந்த முறை நீங்க நிச்சயம் நல்லா எழுதி காட்டுவீங்க.",
      ],
      [
        "Your clean notes and steady preparation are ready to support you. Stay calm and trust your memory!",
        "உங்க நோட்ஸ், உங்க தயாரிப்பு எல்லாம் கைகொடுக்கப் போகுது! கடைசி நேரப் பதற்றம் இல்லாம நிதானமா இருங்க.",
      ],
      [
        "Great books, helpful tutorials, and inspiring mentors are sharpening your mind more every week!",
        "நல்ல புத்தகங்களும் நல்ல வழிகாட்டிகளும் உங்க அறிவை இன்னும் கூர்மையாக்கப் போறாங்க!",
      ],
      [
        "A scholarship, merit recognition, or special academic chance could come knocking—keep applying!",
        "ஸ்காலர்ஷிப் இல்ல அகாடமிக் அங்கீகாரம் மாதிரி ஒரு நல்ல வாய்ப்பு வரலாம்! அப்ளை பண்ண மறக்காதீங்க.",
      ],
      [
        "The patience you put into assignments and lab work is going to reflect brightly in your final grades!",
        "நீங்க கஷ்டப்பட்டு செஞ்ச அசைன்மென்ட் மற்றும் லேப் ஒர்க் உங்களுக்கு நல்ல கிரேட் வாங்கித் தரும்!",
      ],
      [
        "When curiosity meets steady effort, nothing can stop your growth. Keep that spark of learning alive!",
        "படிப்பும் திறமையும் சேர்ந்தா நீங்க எதை வேணும்னாலும் சாதிக்கலாம்! உங்க ஆர்வத்தை மட்டும் அணைய விடாதீங்க.",
      ],
      [
        "A workshop or seminar you attend soon may hand you the exact idea you need for your next big project!",
        "ஒரு செமினார் இல்ல வொர்க்ஷாப் மூலமா உங்க எதிர்காலப் படிப்புக்குத் தேவையான ஐடியா கிடைக்கப் போகுது!",
      ],
      [
        "Your dedication to your studies is going to make your whole family beam with pride!",
        "கல்விப் பாதையில நீங்க எடுத்திருக்கிற முயற்சி உங்க குடும்பத்துக்கே பெருமை சேர்க்கப் போகுது!",
      ],
    ],
  },
  {
    key: "Money & Financial Progress",
    emotion: "christmas",
    lines: [
      [
        "Tightness around finances is slowly easing up! A calmer, more comfortable breathing space is coming your way.",
        "பண விஷயத்துல இருந்த நெருக்கடி கொஞ்சம் கொஞ்சமா தளர ஆரம்பிக்குது! மனசுக்கு நிம்மதி வரப்போகுது.",
      ],
      [
        "Unnecessary expenses are naturally dropping off while your saving habits grow stronger—that alone is huge progress!",
        "தேவையில்லாத செலவுகள் குறைஞ்சு சேமிப்பு பழக்கம் நல்லா வளரப் போகுது! அதுவே பெரிய வளர்ச்சி தான்.",
      ],
      [
        "An amount or pending payment you thought was stuck for ages could finally reach your hands soon!",
        "ரொம்ப நாளா வர வேண்டிய ஒரு தொகை இல்ல பாக்கி பணம் சீக்கிரமே கைக்கு வரலாம்!",
      ],
      [
        "The money you earn through honest effort will stretch further toward meaningful, joyful things!",
        "நீங்க கஷ்டப்பட்டு சம்பாதிக்கிற பணம் நல்ல விஷயங்களுக்குப் பயன்படும்! வீண் விரயம் குறையுற மாதிரி இருக்கு.",
      ],
      [
        "Steadier financial balance is forming around you. Careful planning right now will keep things smooth!",
        "பொருளாதார ரீதியா ஒரு நிலையான சூழல் உங்களை நோக்கி வரப்போகுது! திட்டமிட்டுச் செலவு பண்ணுங்க.",
      ],
      [
        "Even small, regular savings you start today are building a comforting cushion for your tomorrow!",
        "சின்னதா ஆரம்பிக்கிற சேமிப்பு கூட வருங்காலத்துல உங்களுக்குப் பெரிய பாதுகாப்பா மாறப் போகுது!",
      ],
      [
        "Every step you take to support your household thoughtfully will bring lasting peace of mind!",
        "குடும்பத்துக்காக நீங்க செய்யுற பொருளாதார முயற்சிகள் எல்லாம் நல்ல பலனைக் கொடுக்கும்!",
      ],
      [
        "Skip impulsive buys for just a little while, and watch how nicely your wallet stays full!",
        "அவசரப்பட்டு எந்தப் பெரிய செலவும் பண்ணாம இருந்தீங்கன்னா கையில பணம் தங்க ஆரம்பிக்கும்!",
      ],
      [
        "A clever way to put your skills to extra use may open up an encouraging additional stream of income!",
        "உங்க திறமை மூலமா கூடுதல் வருமானத்துக்கான ஒரு புதிய வழி தெரிய ஆரம்பிக்கலாம்!",
      ],
      [
        "Old bills and nagging dues are lining up to be cleared one by one. Relief is getting closer!",
        "பழைய கடன்கள் இல்ல பில்கள் எல்லாம் ஒவ்வொண்ணா தீர்ந்து போற காலம் பக்கத்துலேயே இருக்கு!",
      ],
      [
        "Putting together a simple, realistic budget is going to cut your daily stress right in half!",
        "சரியான பட்ஜெட் போட்டுப் போறதுனால உங்க மன அழுத்தம் பாதியா குறையப் போகுது!",
      ],
      [
        "You seem to have a thoughtful touch with resources—sensible choices now will bring steady growth!",
        "உங்க கைராசி ரொம்ப நல்லா இருக்கு... நீங்க தொடுற நல்ல காரியங்கள்ல வளர்ச்சி தெரியுது!",
      ],
      [
        "An unexpected bonus, reward, or timely help could arrive right when you appreciate it most!",
        "எதிர்பாராத நேரத்துல சின்னதா ஒரு பண உதவி இல்ல ரிவார்டு கிடைச்சு உங்க முகம் மலரலாம்!",
      ],
      [
        "Your smart thinking is worth far more than cash alone—it knows how to turn little into plenty!",
        "பணத்தை விட உங்க புத்திசாலித்தனம் தான் உங்க பெரிய சொத்து! அது உங்களை வளமையா வச்சிருக்கும்.",
      ],
      [
        "Something important you've been patiently saving up to buy looks within reach very soon!",
        "நீங்க வாங்கணும்னு ஆசைப்பட்ட ஒரு முக்கியமான பொருளை சீக்கிரமே வாங்குவீங்க போல இருக்கு!",
      ],
      [
        "You'll think twice before rushing into big purchases, and that calm wisdom will protect your stability!",
        "நல்ல விஷயத்துல முதலீடு பண்றதுக்கு முன்னாடி யோசிச்சு முடிவெடுப்பீங்க... அந்த நிதானமே உங்களைக் காக்கும்.",
      ],
      [
        "Income and expenses are moving toward a healthy, peaceful balance so you can rest easy!",
        "வருமானமும் செலவும் சமநிலைக்கு வரப்போகுது! அதனால இனிமேல் நிம்மதியா தூங்கலாம்.",
      ],
      [
        "Fair rewards for your hard work are on their way—stay steady and keep doing your best!",
        "உங்க உழைப்புக்கு ஏத்த வெகுமதி சீக்கிரமே கிடைக்கப் போகுது! பொறுமையா உங்க வேலையைப் பாருங்க.",
      ],
      [
        "True financial progress grows step by step, and your palm shows steady, sensible upward momentum!",
        "பொருளாதார வளர்ச்சிங்கிறது மெதுவா வந்தாலும் உறுதியா வரும்! உங்க பாதையில அந்த உறுதி தெரியுது.",
      ],
      [
        "May the coming year keep both your heart cheerful and your pockets comfortably blessed!",
        "வரும் புத்தாண்டு உங்க பர்ஸும் மனசும் நிறைஞ்சிருக்கிற ஒரு வளமான ஆண்டா இருக்கப் போகுது!",
      ],
    ],
  },
  {
    key: "Family Happiness",
    emotion: "christmas",
    lines: [
      [
        "More laughter and cozy conversations are filling your home! Happy moments sitting together are coming right up.",
        "உங்க வீட்டுக்குள்ள சிரிப்பும் சந்தோஷமும் அதிகமாகப் போகுது! எல்லாரும் ஒண்ணா உட்கார்ந்து பேசுற நேரம் வரப்போகுது.",
      ],
      [
        "Your parents are going to feel deeply proud and happy because of something thoughtful you do soon!",
        "அம்மா அப்பா முகத்துல உங்களால ஒரு பெரிய பெருமையும் புன்னகையும் வரப்போகுது! அதுவே பெரிய ஆசீர்வாதம்.",
      ],
      [
        "Any tiny misunderstandings at home are melting away like snow in warm sunlight!",
        "குடும்பத்துல இருந்த சின்னச் சின்ன மனஸ்தாபங்கள் எல்லாம் பனி மாதிரி கரைஞ்சு போகப் போகுது!",
      ],
      [
        "Warm, positive energy surrounds your household—wishing everyone at home cheerful health and bright spirits!",
        "வீட்டுல எல்லாரோட ஆரோக்கியமும் சந்தோஷமும் நல்லபடியா இருக்கிற மாதிரி ஒரு பாசிட்டிவ் எனர்ஜி தெரியுது!",
      ],
      [
        "A sweet, unforgettable memory with your siblings or cousins is just waiting to happen!",
        "உங்க தம்பி, தங்கச்சி இல்ல அண்ணன் அக்கா கூட ஒரு இனிப்பான நினைவு உருவாகப் போகுது!",
      ],
      [
        "A fun family outing, dinner, or little celebration looks ready to bring everyone closer together!",
        "குடும்பத்தோட சேர்ந்து ஒரு சின்ன டிரிப் இல்ல கொண்டாட்டம் பண்ற வாய்ப்பு சீக்கிரமே வரலாம்!",
      ],
      [
        "All the care and affection you quietly give your family is coming back to you multiplied!",
        "நீங்க உங்க குடும்பத்து மேல வச்சிருக்கிற பாசம் பல மடங்கா உங்களுக்குத் திரும்பி வரப்போகுது!",
      ],
      [
        "Happy conversations or cheerful celebrations could soon brighten up your family calendar!",
        "வீட்டுல ஒரு சுப செய்தி இல்ல நல்ல விசேஷம் நடக்குறதுக்கான பேச்சு ஆரம்பிக்கலாம்!",
      ],
      [
        "The warm blessings of elders are always cheering you on—nothing can shake that kind of love!",
        "பெரியவங்களோட ஆசீர்வாதம் உங்க கூட எப்பவுமே இருக்கு! அதனால எந்தத் தடையும் உங்களை அசைக்காது.",
      ],
      [
        "Even during busy work or study weeks, carving out time for family will recharge your soul!",
        "வேலை, படிப்பு பிஸியில இருந்தாலும் குடும்பத்தோட நேரம் செலவழிக்கிறது உங்களுக்குப் பெரிய சந்தோஷம் தரும்!",
      ],
      [
        "Home-cooked meals and familiar voices around the table will keep your spirit grounded and strong!",
        "உங்க வீட்டுச் சாப்பாடும் குடும்பத்தோட அன்பும் உங்களுக்கு எப்பவும் பலம் கொடுக்கும்!",
      ],
      [
        "Your family is ready to stand wholeheartedly behind a positive goal you're about to pursue!",
        "நீங்க எடுத்துக்கிற ஒரு நல்ல முயற்சிக்கு உங்க குடும்பமே முழு ஆதரவா நிக்கப் போறாங்க!",
      ],
      [
        "Harmony and togetherness at home are growing deeper by the day. That's a true Christmas gift!",
        "வீட்டுல அமைதியும் ஒற்றுமையும் இன்னும் அதிகமாகப் போகுது! ரொம்ப அழகா இருக்கு!",
      ],
      [
        "A relative you haven't caught up with in a long time may visit or give you a joyful surprise call!",
        "ரொம்ப நாளா பார்க்காத ஒரு சொந்தக்காரங்க உங்களைப் பார்க்க வரலாம் இல்ல போன் பண்ணிப் பேசலாம்!",
      ],
      [
        "Your thoughtful care gives everyone at home a quiet sense of comfort and confidence!",
        "உங்க அக்கறையும் அன்பும் வீட்டுல இருக்கிறவங்களுக்குப் பெரிய நம்பிக்கையைக் கொடுக்குது!",
      ],
      [
        "Bring home a small sweet treat or thoughtful gesture soon—watching their faces light up will make your day!",
        "ஒரு சின்ன கிப்ட் இல்ல இனிப்பு வாங்கிட்டுப் போய் வீட்டுல குடுங்க... அந்தச் சிரிப்பு உங்க நாளை அழகாக்கும்!",
      ],
      [
        "You'll handle family responsibilities with grace and warmth, earning everyone's heartfelt respect!",
        "குடும்பப் பொறுப்புகளை நீங்க அழகா சமாளிப்பீங்க! எல்லாரும் உங்களைப் பார்த்துப் பெருமைப்படுவாங்க.",
      ],
      [
        "Joy is knocking right at your front door—your home is going to glow with festive warmth!",
        "வீட்டு வாசல்ல சந்தோஷம் காத்துக்கிட்டு இருக்கு! கிறிஸ்துமஸ் மாதிரியே வீடும் ஜொலிக்கப் போகுது.",
      ],
      [
        "Even when small disagreements pop up, love always wins quickly in your family. That bond is precious!",
        "உங்க வீட்டுல சின்னச் சின்ன சண்டைகள் வந்தாலும் அன்பால உடனே சரியாகிடும்! அதுதான் உங்க குடும்ப பலம்.",
      ],
      [
        "Having a loving family in your corner is one of life's finest treasures, and brighter days await you all!",
        "அன்பான குடும்பம் கிடைச்சது உங்க பெரிய அதிர்ஷ்டம்! இனி வரும் நாட்களும் ரொம்ப இனிமையா இருக்கும்.",
      ],
    ],
  },
  {
    key: "Friendship & Relationships",
    emotion: "humor",
    lines: [
      [
        "True friends are standing right beside you through thick and thin! Your circle of warmth is growing stronger.",
        "உண்மையான நண்பர்கள் உங்க பக்கத்துல எப்பவும் துணையா இருப்பாங்க! நல்ல நட்பு வட்டம் உங்களுக்கு அமையுது.",
      ],
      [
        "An old friend you haven't spoken to in ages might suddenly pop up to say hello and bring back great memories!",
        "ரொம்ப நாளா பேசாம இருந்த ஒரு பழைய நண்பர் திடீர்னு உங்களைத் தேடி வந்து பேசலாம்!",
      ],
      [
        "Kind, understanding people who genuinely appreciate the real you are stepping closer into your life!",
        "உங்களைப் புரிஞ்சிக்கிற நல்ல மனிதர்கள் உங்க வாழ்க்கையில இணையப் போறாங்க! மனசு ரொம்ப சந்தோஷப்படும்.",
      ],
      [
        "Hours of unfiltered laughter with friends are about to wash away weeks of stress!",
        "நண்பர்களோட சேர்ந்து சிரிக்கிற தருணங்கள் உங்க எல்லா கவலையையும் மறக்கடிக்கப் போகுது!",
      ],
      [
        "The respect and warmth you show others naturally invites loyal, joyful friendships into your world!",
        "நீங்க அடுத்தவங்களுக்குக் காட்டுற அன்பும் மரியாதையும் உங்களைச் சுத்தி நல்ல உறவுகளை உருவாக்கும்!",
      ],
      [
        "A helpful tip or timely favor from a friend is going to make a tricky task feel super easy!",
        "ஒரு நண்பர் மூலமா உங்களுக்கு ரொம்பப் பயனுள்ள ஒரு உதவி இல்ல தகவல் கிடைக்கப் போகுது!",
      ],
      [
        "Clearer communication is sweeping away awkward silences, making your bonds warmer and more honest!",
        "தேவையில்லாத தவறான புரிதல்கள் எல்லாம் விலகி, உறவுகள்ல தெளிவும் பாசமும் கூடப் போகுது!",
      ],
      [
        "Your sense of humor and welcoming vibe make people genuinely love having you around!",
        "உங்க சிரிப்பும் ஜாலியான பேச்சும் சுத்தி இருக்கிறவங்களுக்கு ரொம்பப் பிடிக்கும்! அதனால கூட்டத்துல நீங்க எப்பவும் ஸ்பெஷல்!",
      ],
      [
        "Whenever you need a helping hand, a sincere heart will always be nearby to cheer you up!",
        "உங்க கஷ்ட நேரத்துல கை கொடுக்கிற மாதிரி ஒரு நல்ல உள்ளம் எப்பவுமே உங்க பக்கத்துல இருக்கும்!",
      ],
      [
        "A fun coffee hangout or spontaneous treat with friends looks like it's happening very soon!",
        "நண்பர்களோட ஒரு சின்ன ட்ரீட் இல்ல காபி மீட் சீக்கிரமே நடக்கப் போகுது போல!",
      ],
      [
        "Someone still warmly remembers a small kindness you did for them—it meant more than you realized!",
        "நீங்க ஒருத்தருக்குச் செஞ்ச சின்ன உதவியை அவங்க இன்னும் மறக்காம நன்றியோட நினைச்சுக்கிட்டு இருக்காங்க!",
      ],
      [
        "Even when you walk into a brand-new room, your friendly energy helps you make great friends fast!",
        "புது இடத்துக்குப் போனாலும் சீக்கிரமே நல்ல நண்பர்களைச் சம்பாதிச்சிடுவீங்க! அந்தக் கவர்ச்சி உங்க கிட்ட இருக்கு.",
      ],
      [
        "Having someone you can talk to openly without judgment is a rare blessing—and you have that warmth!",
        "மனசு விட்டுப் பேச ஒரு நல்ல துணை இல்ல நண்பர் கிடைக்கிறது பெரிய வரம்... அது உங்களுக்கு இருக்கு!",
      ],
      [
        "Letting go of one tiny grudge will make your heart feel ten times lighter and happier!",
        "யார் மேலயாவது சின்ன வருத்தம் இருந்தா மன்னிச்சுப் பாருங்க... உங்க மனசு ரொம்ப லேசாகிடும்.",
      ],
      [
        "Your honest, straightforward way of speaking is winning deep trust from the people who matter!",
        "உங்க நேர்மையான பேச்சு நிறைய பேரோட நம்பிக்கையை ஜெயிக்கப் போகுது!",
      ],
      [
        "You're the energy booster in your friend group! Keep bringing that bright, cheerful spark wherever you go.",
        "நட்பு வட்டத்துல நீங்க தான் எல்லாருக்கும் எனர்ஜி பூஸ்டர்! அந்தப் பாசிட்டிவ் வைபை அப்படியே வச்சுக்கோங்க.",
      ],
      [
        "People who truly care about you are going to celebrate your upcoming wins with pure joy!",
        "உங்களை உண்மையா நேசிக்கிறவங்க உங்க வளர்ச்சியைப் பார்த்து மனசார சந்தோஷப்படுவாங்க!",
      ],
      [
        "A little patience and kindness in close relationships will turn good bonds into lifelong ones!",
        "சின்னச் சின்ன விட்டுக்கொடுத்தல் உங்க உறவுகளை இன்னும் ஆழமாக்கும்! அன்பா நடந்துக்கோங்க.",
      ],
      [
        "One wonderful conversation soon could turn your entire mood around for the better!",
        "ஒரு அருமையான உரையாடல் உங்க நாளையே மாற்றப் போகுது! நல்ல மனிதர்களோட நேரம் செலவிடுங்க.",
      ],
      [
        "Surrounded by affection and shared jokes, your days ahead look lively, warm, and full of good company!",
        "அன்பும் நகைச்சுவையும் நிறைஞ்ச உறவுகள் உங்க வாழ்க்கையை எப்பவும் பசுமையா வச்சிருக்கும்!",
      ],
    ],
  },
  {
    key: "Dreams & Ambitions",
    emotion: "motivation",
    lines: [
      [
        "A big dream you've been quietly protecting in your heart is finally moving toward reality!",
        "நீங்க மனசுல ரொம்ப நாளா பாதுகாத்து வச்சிருக்கிற ஒரு பெரிய கனவு நனவாகுற திசையில நகருது!",
      ],
      [
        "Your ambitions may be sky-high, and guess what? Your talent and grit are more than ready to match them!",
        "உங்க லட்சியம் பெருசா இருக்கலாம்... ஆனா அதற்கான தகுதியும் திறமையும் உங்க கிட்ட நிறைய இருக்கு!",
      ],
      [
        "Stop worrying about what critics might say and keep building your dream—victory loves steady believers!",
        "மத்தவங்க என்ன சொல்வாங்கன்னு யோசிக்காம உங்க கனவுக்காகத் தொடர்ந்து உழைங்க! வெற்றி உங்க பக்கம் தான்.",
      ],
      [
        "The first solid stepping stone toward a goal you sketched out long ago is about to appear clearly!",
        "நீங்க வரைஞ்சு வச்சிருக்கிற இலக்கை அடையுறதுக்கான முதல் பெரிய படிக்கட்டு சீக்கிரமே தென்படும்!",
      ],
      [
        "You don't just daydream—you take action! That rare habit sets you apart from the crowd.",
        "கனவு காணுறதோட நிக்காம செயல்பாட்டுல இறங்குற உங்க குணம் உங்களைத் தனித்துவமா காட்டுது!",
      ],
      [
        "One day soon, you're going to stand proudly where you once only hoped to be. That picture looks bright!",
        "ஒரு நாள் நீங்க ஆசைப்பட்ட இடத்துல பெருமையா நிக்கப் போறீங்க! அந்தக் காட்சி ரொம்ப அழகா தெரியுது.",
      ],
      [
        "Even if the summit still looks far away, every single day is bringing you noticeably closer!",
        "பாதை கொஞ்சம் தூரமா தெரிஞ்சாலும் ஒவ்வொரு நாளும் நீங்க அதுக்கு நெருக்கமா போயிட்டு இருக்கீங்க!",
      ],
      [
        "An exciting creative project or idea you care deeply about is ready to take wonderful shape!",
        "உங்க ஆர்வத்துக்கு ஏத்த மாதிரி ஒரு அற்புதமான ப்ராஜெக்ட் இல்ல படைப்பு உருவாகப் போகுது!",
      ],
      [
        "Don't stop when small hurdles appear—you have the resilience to leap right over them!",
        "தடைகள் வந்தா நின்னுடாதீங்க... அதைத் தாண்டிப் போற சக்தி உங்க கைரேகையிலயும் மனசுலயும் தெரியுது!",
      ],
      [
        "Write your top goals down on paper today; you'll be surprised how quickly you start ticking them off!",
        "சின்னதா ஒரு பேப்பர்ல உங்க கனவை எழுதி வைங்க... சீக்கிரமே ஒவ்வொண்ணா டிக் அடிப்பீங்க!",
      ],
      [
        "The moment for the world to see what you can really build isn't far off. Keep polishing your craft!",
        "உலகம் உங்க திறமையைப் பார்க்கப் போற நேரம் தூரத்துல இல்லை! தொடர்ந்து பயிற்சி பண்ணுங்க.",
      ],
      [
        "That bold goal you once hesitated to share out loud is actually going to change your life for the better!",
        "நீங்க பெருசா நினைக்கிற அந்தக் கனவு உண்மையாவே உங்க வாழ்க்கையை மாத்தப் போகுது!",
      ],
      [
        "Helpful collaborators and right timing have a funny way of meeting people who refuse to quit!",
        "உங்க லட்சியப் பயணத்துல உங்களுக்கு உதவுற மாதிரி சரியான நபர்கள் சரியான நேரத்துல வருவாங்க!",
      ],
      [
        "Push procrastination aside and take one tiny step today—momentum will carry you the rest of the way!",
        "சோம்பேறித்தனத்தைத் தள்ளி வச்சுட்டு இன்னைக்கே ஒரு சின்ன ஸ்டெப் எடுங்க... அது பெரிய மாற்றத்தைக் கொடுக்கும்!",
      ],
      [
        "A creative passion you've been nurturing is ready to receive warm appreciation from others!",
        "நீங்க செய்யணும்னு ஆசைப்பட்ட ஒரு கிரியேட்டிவ் விஷயத்துக்கு இப்போ நல்ல வரவேற்பு கிடைக்கும்!",
      ],
      [
        "Your superpower is standing back up every time life knocks you down. That spirit always wins!",
        "எத்தனை முறை விழுந்தாலும் எழுந்து நிக்கிற மனவலிமை உங்க கிட்ட இருக்கு! அதுவே உங்களை ஜெயிக்க வைக்கும்.",
      ],
      [
        "It's officially time to breathe fresh life into your favorite ambition. Stay focused and optimistic!",
        "உங்க கனவுக்கு உயிர் கொடுக்கிற நேரம் ஆரம்பிச்சிடுச்சு! நம்பிக்கையோட உங்க வேலையைத் தொடருங்க.",
      ],
      [
        "Effort you plant today grows into towering shade tomorrow—just keep watering it with patience!",
        "இன்னைக்கு விதைக்கிற உழைப்பு நாளைக்குப் பெரிய ஆலமரமா நிழல் கொடுக்கும்! பொறுமை மட்டும் போதும்.",
      ],
      [
        "Trust that quiet positive compass inside you; it won't steer your ambitions wrong!",
        "உங்க மனசு சொல்ற நல்ல பாதையைத் தைரியமா பின்பற்றுங்க! அது உங்களை ஏமாத்தாது.",
      ],
      [
        "You are capable of reaching even higher than you currently imagine. Keep aiming for the stars, champion!",
        "நீங்க நினைச்சதை விடப் பெரிய உயரத்தைத் தொடப் போறீங்க! வாழ்த்துகள் சாம்பியன்!",
      ],
    ],
  },
  {
    key: "Confidence & Personal Growth",
    emotion: "motivation",
    lines: [
      [
        "Your calm mind and quiet cleverness are your greatest strengths—never underestimate yourself!",
        "உங்க கிட்ட இருக்கிற மிகப்பெரிய சக்தியே உங்க அமைதியும் புத்திசாலித்தனமும் தான்! அதைக் குறைச்சு மதிப்பிடாதீங்க.",
      ],
      [
        "Things that used to make you hesitate? You're about to face them with cool, calm courage!",
        "முன்னாடி தயங்கின விஷயங்களைக் கூட இனிமேல் ரொம்பத் தைரியமா எதிர்கொள்ளப் போறீங்க!",
      ],
      [
        "Half the battle is already won the moment you truly believe in yourself. You are far more capable than you think!",
        "நீங்க உங்களை நம்ப ஆரம்பிச்சாலே பாதி வெற்றி அங்கேயே கிடைச்சிடும்! நீங்க ரொம்பத் திறமையானவர்.",
      ],
      [
        "Quit comparing your timeline to anyone else's—your journey has its own special magic and pace!",
        "மத்தவங்க கூட ஒப்பிட்டு உங்களை வருத்திக்காதீங்க! உங்க பயணம் உங்களுக்கே உரிய ஸ்பெஷல் பயணம்.",
      ],
      [
        "Want to start a healthy new habit? Today is the absolute best day to begin and transform your routine!",
        "புதுசா ஒரு நல்ல பழக்கத்தை ஆரம்பிக்க நினைச்சா இன்னைக்கே ஆரம்பிங்க! அது உங்களை மாத்தும்.",
      ],
      [
        "Shake off unnecessary self-doubt right now! You are way stronger and sharper than your worries tell you.",
        "மனசுல இருக்கிற தேவையில்லாத பயத்தைத் தூக்கிப் போடுங்க! நீங்க நினைக்கிறதை விட நீங்க ரொம்ப ஸ்ட்ராங்.",
      ],
      [
        "Week by week, you are growing wiser, calmer, and much clearer about what truly matters!",
        "ஒவ்வொரு நாளும் நீங்க முன்னாடியை விட மெச்சூர்டாவும் தெளிவாவும் வளர்ந்துட்டு இருக்கீங்க!",
      ],
      [
        "That quiet confidence in your voice is going to shine brighter every time you speak!",
        "உங்க பேச்சுல இருக்கிற தன்னம்பிக்கை இனிமேல் இன்னும் பிரகாசமா தெரியப் போகுது!",
      ],
      [
        "Little stumbles along the way don't break you—they simply make you smarter for the next round!",
        "சின்னச் சின்ன தோல்விகள் உங்களை உடைக்காது... அது உங்களை இன்னும் புத்திசாலியாக்கும்!",
      ],
      [
        "Put your peace of mind and happiness first! When you feel good inside, everything around you thrives.",
        "உங்க மன ஆரோக்கியத்துக்கும் சந்தோஷத்துக்கும் முக்கியத்துவம் கொடுங்க! நீங்க நல்லா இருந்தா எல்லாம் நல்லா இருக்கும்.",
      ],
      [
        "Take a second to smile in the mirror today—your positive glow is unmistakable!",
        "கண்ணாடி முன்னாடி நின்னு சிரிச்சுப் பாருங்க... உங்க பாசிட்டிவ் எனர்ஜி உங்களுக்கே தெரியும்!",
      ],
      [
        "Every single experience you've walked through is shaping you into a thoughtful, capable leader!",
        "நீங்க கத்துக்கிற ஒவ்வொரு அனுபவமும் உங்களைப் பெரிய லீடரா செதுக்கிட்டு இருக்கு!",
      ],
      [
        "No matter who says 'it's too hard,' a steady voice inside you knows you can figure it out!",
        "முடியாதுன்னு யார் சொன்னாலும் பரவாயில்லை... உங்களால முடியும்னு உங்க மனசுக்குத் தெரியும்!",
      ],
      [
        "You're starting to guard your time more wisely, and watch how quickly your productivity doubles!",
        "உங்க நேரத்தை மதிச்சு செலவு பண்ண ஆரம்பிக்கப் போறீங்க! அதனால உங்க செயல்திறன் டபுள் ஆகும்.",
      ],
      [
        "Remember to give yourself credit once in a while! Getting this far already took real courage.",
        "உங்களை நீங்களே பாராட்டிக்கப் பழகுங்க! இத்தனை தூரம் வந்ததே பெரிய சாதனை தான்.",
      ],
      [
        "Impatience and stress are fading, making room for graceful calm in how you handle busy days!",
        "கோபமும் அவசரமும் குறைஞ்சு உங்க கிட்ட ஒரு அழகான நிதானம் வரப்போகுது!",
      ],
      [
        "Instead of fearing fresh challenges, you're developing the confidence to smile and say, 'Let's do this!'",
        "புது சவால்களைப் பார்த்துப் பயப்படாம 'வாங்க பார்க்கலாம்'னு சிரிக்கிற தைரியம் உங்களுக்கு வரும்!",
      ],
      [
        "Your originality is what makes you memorable—never shrink yourself to fit someone else's mold!",
        "உங்களுடைய தனித்தன்மையே உங்க அழகு! அதை யாருக்காகவும் மாத்திக்க வேண்டியதில்லை.",
      ],
      [
        "Anyone who learns to keep their mind peaceful can handle anything, and you're mastering that art!",
        "மனசை அமைதியா வச்சிக்கத் தெரிஞ்சவங்க எதையும் ஜெயிப்பாங்க! உங்க கிட்ட அந்தத் திறமை வளருது.",
      ],
      [
        "You are the hero of your own story—step boldly into the exciting chapter waiting ahead!",
        "நீங்க உங்க வாழ்க்கையோட ஹீரோ! தைரியமா அடுத்த கட்டத்துக்குக் காலடி வைங்க!",
      ],
    ],
  },
  {
    key: "New Opportunities",
    emotion: "welcome",
    lines: [
      [
        "A brand-new door is swinging open just for you! Step forward with curiosity and see what's inside.",
        "ஒரு புதிய கதவு உங்களுக்காகத் திறக்கப் போகுது! தயங்காம உள்ளே எட்டிப் பாருங்க.",
      ],
      [
        "A delightful opportunity may arrive from a direction you never even thought to look!",
        "நீங்க எதிர்பார்க்காத ஒரு வழியில இருந்து அருமையான வாய்ப்பு உங்களைத் தேடி வரலாம்!",
      ],
      [
        "A new place, a fresh experience, or an exciting invite—something wonderfully new is on the horizon!",
        "புது ஊரு, புது இடம் இல்ல புது அனுபவம்... ஏதோ ஒரு பிரெஷ் தொடக்கம் காத்திருக்கு!",
      ],
      [
        "One unexpected message or phone call is about to make your entire week way more exciting!",
        "ஒரு சின்ன அழைப்பு இல்ல மெசேஜ் உங்க வாரத்தையே சுவாரசியமா மாற்றப் போகுது!",
      ],
      [
        "Something even better than your current routine is preparing to arrive at your doorstep!",
        "இப்ப இருக்கிற சூழலை விட இன்னும் சிறப்பான ஒரு வாய்ப்பு உங்க வாசலுக்கு வரப்போகுது!",
      ],
      [
        "A wonderful stage to showcase a hidden talent is opening up—when the chance appears, say yes!",
        "புதுசா ஒரு திறமையை வெளிப்படுத்த மேடை கிடைக்கப் போகுது! சான்ஸ் கிடைச்சா விட்டுறாதீங்க.",
      ],
      [
        "Someone who trusts your reliability may soon hand you an exciting, meaningful responsibility!",
        "யாரோ ஒருத்தர் உங்க திறமையை நம்பி உங்களுக்கு ஒரு முக்கியமான பொறுப்பைக் கொடுக்கலாம்!",
      ],
      [
        "A refreshing trip, event, or chance to meet inspiring new people looks like it's coming up soon!",
        "பயணம் செய்யுறதுக்கான இல்ல புது நபர்களைச் சந்திக்கிற ஒரு நல்ல சான்ஸ் சீக்கிரமே வரலாம்!",
      ],
      [
        "Remember an opportunity you missed earlier? Something even sweeter is lining up to take its place!",
        "முன்னாடி மிஸ் ஆன ஒரு வாய்ப்புக்குப் பதிலா அதை விடப் பெட்டரான ஒண்ணு கிடைக்கப் போகுது!",
      ],
      [
        "Just like Santa's gift bag, fresh opportunities are queuing up to surprise you!",
        "சாண்டாவோட பரிசுப் பை மாதிரி உங்களுக்குப் புது வாய்ப்புகள் வரிசையா வரப்போகுது!",
      ],
      [
        "You might even get a chance to teach or mentor others using what you already know—it will lift you higher!",
        "நீங்க கத்துக்கிட்ட விஷயத்தை மத்தவங்களுக்குச் சொல்லிக் கொடுக்கிற வாய்ப்பும் வரலாம்! அது உங்களை உயர்த்தும்.",
      ],
      [
        "Attending an upcoming meetup, workshop, or gathering could introduce you to valuable new connections!",
        "ஒரு ஈவென்ட் இல்ல கான்பரன்ஸ்ல கலந்துக்கிட்டா அங்கிருந்து நல்ல தொடர்புகள் கிடைக்கும்!",
      ],
      [
        "When a fresh responsibility arrives, don't second-guess yourself—you are going to handle it brilliantly!",
        "புது பொறுப்பு வரும்போது 'என்னால முடியுமா'ன்னு தயங்காதீங்க... நீங்க அசத்துவீங்க!",
      ],
      [
        "Your unique way of thinking is finally finding the exact platform it was meant for!",
        "வித்தியாசமா யோசிக்கிற உங்க குணத்துக்குப் பொருத்தமான ஒரு புது தளம் அமையப் போகுது!",
      ],
      [
        "A creative collaboration or fun team partnership that matches your energy could spark very soon!",
        "உங்க ஆர்வத்துக்கு ஏத்த ஒரு கிரியேட்டிவ் பார்ட்னர்ஷிப் இல்ல டீம் அமையலாம்!",
      ],
      [
        "Even an opportunity that looks small at first glance can grow into a major highway later. Stay alert!",
        "சின்னதா தெரியுற ஒரு வாய்ப்பு கூட காலப்போக்குல பெரிய வழியா மாறலாம்! கவனமா இருங்க.",
      ],
      [
        "Plenty of exciting moments worth saying 'Yes!' to are heading onto your calendar soon!",
        "இனி வரப்போற நாட்கள்ல 'எஸ்' சொல்ல வேண்டிய நல்ல தருணங்கள் நிறைய வரும்!",
      ],
      [
        "A fresh breeze of change is blowing through your routine—welcome this bright new beginning!",
        "உங்க வாழ்க்கையில ஒரு பிரெஷ் காத்து வீச ஆரம்பிக்குது! புதுசான தொடக்கத்துக்கு வாழ்த்துகள்.",
      ],
      [
        "An answer or solution you've been searching for is about to appear right in front of you!",
        "நீங்க தேடிக்கிட்டு இருந்த ஒரு விடை இல்ல தீர்வு இப்போ கண் முன்னாடி வரப்போகுது!",
      ],
      [
        "Get ready to greet new doors with a bright smile—wonderful surprises are on the way!",
        "புதிய வாய்ப்புகளைப் புன்னகையோட வரவேற்கத் தயாராகுங்க! நல்லதே நடக்கும்!",
      ],
    ],
  },
  {
    key: "General Positive Future Wishes",
    emotion: "celebration",
    lines: [
      [
        "May your future shine as brightly and warmly as twinkling Christmas lights on a festive night!",
        "இந்த கிறிஸ்துமஸ் ஒளி மாதிரி உங்க எதிர்காலம் முழுக்க வெளிச்சமும் மகிழ்ச்சியும் நிறைஞ்சிருக்கட்டும்!",
      ],
      [
        "Wherever your path takes you, Aadhi warmly wishes that joy and success walk right beside you!",
        "நீங்க எங்கே போனாலும் உங்க கூடவே சந்தோஷமும் வெற்றியும் வரட்டும்னு ஆதி மனசார வாழ்த்துறான்!",
      ],
      [
        "May your cheerful smile never fade, and may life keep handing you sweet, happy surprises!",
        "உங்க சிரிப்பு எப்பவும் குறையாம இருக்கணும்! வாழ்க்கை உங்களுக்கு நிறைய இனிமையான சர்ப்ரைஸ்கள் தரட்டும்!",
      ],
      [
        "Because you carry good intentions, good people and uplifting moments will keep finding you!",
        "நல்ல எண்ணங்களோட நீங்க வாழறதால உங்களுக்கு எப்பவுமே நல்ல மனிதர்களும் நல்ல சூழலும் அமையும்!",
      ],
      [
        "The days ahead are shaping up to be peaceful, energetic, and full of things you genuinely love!",
        "வரும் நாட்கள் உங்க மனசுக்குப் பிடிச்ச மாதிரி அமைதியாவும் உற்சாகமாவும் இருக்கப் போகுது!",
      ],
      [
        "May pure, snow-bright happiness gently decorate every single day of your coming year!",
        "பனித்துளி மாதிரி தூய்மையான சந்தோஷம் உங்க ஒவ்வொரு நாளையும் அழகாக்கட்டும்!",
      ],
      [
        "All the kindness you've planted along the way is getting ready to bloom a thousand times brighter!",
        "நீங்க விதைச்ச அன்பு எல்லாம் ஆயிரம் மடங்கா உங்க வாழ்க்கையில பூக்கப் போகுது!",
      ],
      [
        "Starting right from this very moment, light up a fresh spark of hope inside your heart!",
        "இன்னிக்கு இந்த நிமிஷத்துல இருந்து உங்க மனசுல ஒரு புது நம்பிக்கை ஒளி ஏத்திக்கோங்க!",
      ],
      [
        "Santa Aadhi's warmest holiday blessing stays right with you today and always!",
        "கிறிஸ்துமஸ் தாத்தா ஆதியோட ஸ்பெஷல் ஆசீர்வாதம் எப்பவும் உங்க கூட இருக்கும்!",
      ],
      [
        "No matter what small bump pops up, you'll have the cheer and wisdom to breeze right past it!",
        "எந்தக் கஷ்டம் வந்தாலும் அதைச் சிரிச்சிட்டே கடந்து போற மனப்பக்குவம் உங்களுக்குக் கிடைக்கும்!",
      ],
      [
        "May the upcoming pages of your life story sparkle like golden ink on a crisp winter morning!",
        "உங்க வாழ்க்கைப் புத்தகத்துல இனிமேல் வரப்போற பக்கங்கள் எல்லாம் தங்க எழுத்துகளா ஜொலிக்கட்டும்!",
      ],
      [
        "A calm, fulfilling, and joyful season of life is waiting right ahead to welcome you!",
        "நீங்க ஆசைப்பட்ட மாதிரி ஒரு நிம்மதியான, நிறைவான வாழ்க்கை உங்களுக்காகக் காத்திருக்கு!",
      ],
      [
        "You bring so much happiness to others—may that exact same warmth fill your own days endlessly!",
        "சுத்தி இருக்கிறவங்களுக்குச் சந்தோஷம் கொடுக்கிற நீங்க எப்பவும் சந்தோஷமா இருக்கணும்!",
      ],
      [
        "Just like colorful holiday lanterns, your future is ready to glow with vibrant, joyful moments!",
        "வண்ண வண்ண விளக்குகள் மாதிரி உங்க எதிர்காலமும் கலர்ஃபுல்லா அமையப் போகுது!",
      ],
      [
        "Never forget to celebrate the little wins along the way—they make life truly magical!",
        "சின்னச் சின்ன சந்தோஷங்களைக் கொண்டாட மறக்காதீங்க... வாழ்க்கை ரொம்ப அழகாகிடும்!",
      ],
      [
        "May every positive plan you set for the coming year unfold smoothly and brilliantly!",
        "புத்தாண்டுல நீங்க நினைச்ச நல்ல காரியங்கள் எல்லாம் தடையின்றி சிறப்பா நடக்கட்டும்!",
      ],
      [
        "May that bright spark in your eyes and smile stay joyful through every season ahead!",
        "உங்க முகத்துல இருக்கிற இந்தப் புன்னகை என்னைக்கும் வாடாம அப்படியே இருக்கட்டும்!",
      ],
      [
        "Good timing knows just how to bring the right gifts at the exact right moment—stay hopeful!",
        "காலம் உங்களுக்குச் சரியான நேரத்துல சரியான பரிசுகளைக் கொண்டு வந்து சேர்க்கும்!",
      ],
      [
        "Faith, kindness, and steady effort—these three treasures will always keep you shining near the top!",
        "நம்பிக்கை, அன்பு, உழைப்பு... இந்த மூணும் உங்க வாழ்க்கையை எப்பவும் உச்சத்துல வச்சிருக்கும்!",
      ],
      [
        "Merry Christmas! May health, prosperity, laughter, and endless happiness overflow in your life!",
        "மெர்ரி கிறிஸ்துமஸ்! உங்க வாழ்க்கை முழுக்க நலமும் வளமும் மகிழ்ச்சியும் பொங்கட்டும்!",
      ],
    ],
  },
];

export const JOSIYAM_CATEGORIES = CATEGORY_SPECS.map((c) => ({
  key: c.key,
  en: c.key,
}));

export const JOSIYAM_DIALOGUES = CATEGORY_SPECS.flatMap((categorySpec, catIndex) =>
  categorySpec.lines.map(([englishDisplay, tamilSpeech], itemIndex) => ({
    id: catIndex * 20 + itemIndex + 1,
    category: categorySpec.key,
    categoryEn: categorySpec.key,
    emotion: categorySpec.emotion,
    display: englishDisplay,
    speech: tamilSpeech,
  }))
);
