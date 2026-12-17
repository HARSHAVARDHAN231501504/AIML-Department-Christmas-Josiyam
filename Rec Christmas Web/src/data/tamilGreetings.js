export const FIXED_INTRO_GREETING = {
  id: "fixed-intro-aadhi-001",
  category: "Fixed Welcome Introduction",
  emotion: "welcome",
  isFixedIntro: true,
  estimatedDuration: 6,
  segments: [
    {
      display:
        "Vanakam Naan dhaan Rajalakshmi Engineering College-oda AADHI! Happy Christmas!",
      speech:
        "Vanakam நான் தான் ராஜலட்சுமி இன்ஜினியரிங் காலேஜ் ஓட ஆதி! ஹாப்பி Christmas!",
      emotion: "welcome",
    },
  ],
};

export const GREETING_CATEGORIES = [
  "Christmas Wishes",
  "Inspiration & Positivity",
  "Department Pride & Excellence",
  "Growth & Milestones",
  "Leadership & Impact",
  "Family Happiness",
  "Friendship",
  "Future Goals",
  "AIML Technology",
  "General Life Encouragement",
];

const CATEGORY_EMOTIONS = {
  "Christmas Wishes": "christmas",
  "Inspiration & Positivity": "motivation",
  "Department Pride & Excellence": "festive",
  "Growth & Milestones": "celebration",
  "Leadership & Impact": "motivation",
  "Family Happiness": "christmas",
  "Friendship": "humor",
  "Future Goals": "motivation",
  "AIML Technology": "festive",
  "General Life Encouragement": "humor",
};

// [English display caption, Smooth spoken Tamil for ElevenLabs Santa voice]
const CATEGORY_DIALOGUES = {
  "Christmas Wishes": [
    [
      "May this Christmas be extra special for you, and may every single one of your wishes come true!",
      "இந்த கிறிஸ்துமஸ் உங்களுக்கு ரொம்ப ஸ்பெஷலா இருக்கட்டும்! உங்க எல்லா ஆசைகளும் கண்டிப்பா நிறைவேறட்டும்!",
    ],
    [
      "May the cheerful sound of Christmas bells echo joy and laughter throughout your year! Happy Holidays!",
      "கிறிஸ்துமஸ் மணியோசை மாதிரி உங்க வாழ்க்கையில எப்பவும் சிரிப்பும் சந்தோஷமும் நிறைஞ்சிருக்கட்டும்! ஹாப்பி கிறிஸ்துமஸ்!",
    ],
    [
      "Just like Santa's overflowing gift bag, may your December be packed with sweet surprises and smiles!",
      "சாண்டாவோட பரிசுப் பை மாதிரி இந்த டிசம்பர் முழுக்க உங்களுக்கு நிறைய சந்தோஷமான ஆச்சரியங்கள் கிடைக்கட்டும்!",
    ],
    [
      "Shine as brightly as the Christmas tree lights—on campus, at home, and everywhere you go!",
      "கிறிஸ்துமஸ் மரத்து விளக்குகள் மாதிரி நீங்க இருக்குற இடம் எல்லாம் சந்தோஷமா ஒளிரட்டும்!",
    ],
    [
      "Warm plum cake and great company laughing together—now that is my favorite kind of Christmas magic!",
      "இனிப்பான கேக்கும் நண்பர்களோட சிரிப்பும் சேர்ந்தாலே அது தான் நிஜமான கிறிஸ்துமஸ் கொண்டாட்டம்!",
    ],
    [
      "Wishing you snow-pure happiness and peaceful hearts all through this holiday season! Merry Christmas!",
      "வெள்ளைப் பனி மாதிரி தூய்மையான சந்தோஷமும் மன அமைதியும் உங்களுக்குக் கிடைக்கட்டும்! மெர்ரி கிறிஸ்துமஸ்!",
    ],
    [
      "With my reindeer antlers, cozy Santa coat, and cool red shades, I am sending you the biggest holiday cheers!",
      "கொம்பும் சிவப்பு கண்ணாடியும் போட்ட ஆதி கிட்ட இருந்து உங்களுக்குப் பெரிய கிறிஸ்துமஸ் வாழ்த்துகள்!",
    ],
    [
      "Let all your old worries melt away like winter snow, and make room for brand-new joy today!",
      "பழைய கவலைகள் எல்லாம் பனி மாதிரி கரைஞ்சு போகட்டும், இன்னைக்குப் புது சந்தோஷம் ஆரம்பிக்கட்டும்!",
    ],
    [
      "May this December twenty-fifth become the most unforgettable Christmas celebration of the year!",
      "இந்த டிசம்பர் இருபத்தைந்து உங்க வாழ்க்கையில மறக்கவே முடியாத அழகான நாளா இருக்கட்டும்!",
    ],
    [
      "Love, kindness, and a warm smile are the real magic of Christmas—share them generously today!",
      "அன்பும் கருணையும் ஒரு சின்ன சிரிப்பும் தான் நிஜமான கிறிஸ்துமஸ்! எல்லார்கிட்டயும் அன்பைப் பகிருங்க!",
    ],
    [
      "Everything good you have been hoping for is heading straight to your doorstep! Ohh ohhh ohh!",
      "நீங்க மனசுல ஆசைப்படுற எல்லா நல்ல விஷயமும் உங்கள தேடி வரட்டும்! ஓஹோ ஓஹோ!",
    ],
    [
      "Even better than any Secret Santa gift is seeing your smiling face right here on our campus!",
      "எந்தப் பரிசையும் விட நம்ம காலேஜ்ல உங்க சிரிச்ச முகத்தைப் பாக்குறது தான் எனக்கு ரொம்ப சந்தோஷம்!",
    ],
    [
      "Put on your favorite Christmas carols, take a deep breath, and let every bit of busy stress float away!",
      "இனிமையான கிறிஸ்துமஸ் பாட்டு கேட்டுட்டே வேலை டென்ஷன் எல்லாம் மறந்து கொஞ்சம் ரிலாக்ஸ் பண்ணுங்க!",
    ],
    [
      "Just like Rajalakshmi Engineering College glowing with holiday lights, may your days ahead shine with color!",
      "நம்ம ராஜலட்சுமி இன்ஜினியரிங் காலேஜ் வண்ண விளக்குகளால ஜொலிக்கிற மாதிரி உங்க வாழ்க்கையும் ஒளிரட்டும்!",
    ],
    [
      "A single warm smile from you can turn into someone else's favorite Christmas gift today!",
      "நீங்க கொடுக்குற ஒரு அன்பான சிரிப்பு இன்னொருத்தருக்கு பெரிய கிறிஸ்துமஸ் பரிசா மாறும்!",
    ],
    [
      "Even on cool December evenings, wonderful colleagues, friends, and warm hearts keep the celebration glowing!",
      "குளிரான டிசம்பர் மாலையிலயும் நண்பர்கள் அன்பும் நல்ல மனசும் கொண்டாட்டத்தைச் சிறப்பாக்கும்!",
    ],
    [
      "May the bright Christmas star guide your footsteps clearly toward joy, peace, and fulfillment!",
      "கிறிஸ்துமஸ் நட்சத்திரம் உங்க பாதையை எப்பவும் சந்தோஷம், அமைதி, வெற்றி பக்கம் வழிநடத்தட்டும்!",
    ],
    [
      "Enjoy the sweets, sing your favorite songs, and celebrate this wonderful season with pure joy!",
      "இனிப்புகள் சாப்பிட்டு, பிடிச்ச பாட்டு பாடி, இந்தக் கொண்டாட்டத்தை மனசார அனுபவிங்க!",
    ],
    [
      "Santa Aadhi is always cheering for you with warm hugs and endless holiday blessings! Ohh ohhh ohh!",
      "சாண்டா ஆதி எப்பவும் உங்களுக்குப் பக்கத்துல இருந்து அன்பான வாழ்த்துகளைத் தருவேன்! ஓஹோ!",
    ],
    [
      "May your home and workplace overflow with nonstop laughter and festive cheer!",
      "உங்க வீடும் வேலை செய்யுற இடமும் எப்பவும் சிரிப்பாலும் மகிழ்ச்சியாலும் நிரம்பியிருக்கட்டும்!",
    ],
    [
      "Ohh ohhh ohh! Merry Christmas and a super bright New Year ahead to everyone at Rajalakshmi Engineering College!",
      "ஓஹோ! ராஜலட்சுமி இன்ஜினியரிங் காலேஜ் குடும்பத்தில இருக்குற எல்லாருக்கும் மெர்ரி கிறிஸ்துமஸ் அண்ட் ஹாப்பி நியூ இயர்!",
    ],
  ],
  "Inspiration & Positivity": [
    [
      "Every ounce of heart and dedication you put into what you love will reward you wonderfully!",
      "நீங்க அன்போடும் அர்ப்பணிப்போடும் செய்ற ஒவ்வொரு காரியத்துக்கும் நிச்சயம் பெரிய பலன் கிடைக்கும்!",
    ],
    [
      "That bright morning energy you bring onto campus lifts up everyone around you!",
      "காலையில நீங்க காலேஜுக்குக் கொண்டு வர்ற அந்தப் புத்துணர்ச்சி உங்க சுத்தி இருக்குற எல்லாருக்கும் உற்சாகம் தரும்!",
    ],
    [
      "Whenever life feels busy, take a well-earned breather and return refreshed with a smile!",
      "வேலை ரொம்ப அதிகமா தெரிஞ்சா கொஞ்சம் ஓய்வு எடுத்துட்டுச் சிரிச்ச முகத்தோட திரும்ப வாங்க!",
    ],
    [
      "Every day on our campus is a wonderful chapter filled with curiosity, mentorship, and shared joy!",
      "நம்ம வளாகத்துல கழியுற ஒவ்வொரு நாளும் ஆர்வமும் அன்பும் நிறைஞ்ச அழகான அனுபவம்!",
    ],
    [
      "Never hesitate to share a kind word or bold idea—one spark of warmth inspires an entire room!",
      "நல்ல வார்த்தையும் புது யோசனையையும் பகிரத் தயங்காதீங்க, அது ஒரு முழு அறையையும் உற்சாகப்படுத்தும்!",
    ],
    [
      "Even the smallest positive action can ripple outward and create something truly extraordinary!",
      "நீங்க செய்ற ஒரு சின்ன நல்ல செயலே பெரிய அற்புதமான மாற்றத்தை உருவாக்க முடியும்!",
    ],
    [
      "Every new challenge brings fresh wisdom—stay patient, stay curious, and trust your stride!",
      "ஒவ்வொரு புது சவாலும் புது அனுபவத்தைத் தரும், பொறுமையோடும் ஆர்வத்தோடும் முன்னாடி போங்க!",
    ],
    [
      "Quiet consistency and genuine care always shine brightest in the long run!",
      "அமைதியான உழைப்பும் உண்மையான அக்கறையும் என்னைக்குமே பெரிய மரியாதையைத் தரும்!",
    ],
    [
      "A temporary bump in the road is never the end of the story—keep moving forward with grace!",
      "வழியில வர்ற சின்ன தடை முடிவு இல்ல, நம்பிக்கையோட தொடர்ந்து நடந்து போயிட்டே இருங்க!",
    ],
    [
      "Rest well, laugh often, and take gentle care of your health and peace of mind!",
      "நல்லா ஓய்வு எடுங்க, நிறைய சிரிங்க, உங்க உடல் நலத்தையும் மன அமைதியையும் பாத்துக்கோங்க!",
    ],
    [
      "Take thirty peaceful minutes each day just to recharge and do something that truly brings you joy!",
      "தினமும் அரை மணி நேரமாவது உங்களுக்குப் பிடிச்ச விஷயத்தைச் செஞ்சு மனசைப் புத்துணர்ச்சியா வச்சுக்கோங்க!",
    ],
    [
      "Notice one small thing to celebrate every single day, and watch how bright the year becomes!",
      "தினமும் சந்தோஷப்பட ஒரு சின்ன காரணத்தைக் கண்டுபிடிச்சாலே வருஷம் முழுக்க பிரகாசமா இருக்கும்!",
    ],
    [
      "Let go of unnecessary doubt—you bring more value to this community than you even realize!",
      "தேவையில்லாத தயக்கத்தை விட்டுடுங்க, நீங்க நினைக்கிறத விட உங்க பங்களிப்பு ரொம்பப் பெருசு!",
    ],
    [
      "Moments of quiet focus today blossom into proud celebrations before you know it!",
      "இன்னைக்கு நீங்க அமைதியா செய்ற உழைப்பு நாளைக்குப் பெரிய கொண்டாட்டமா மலரும்!",
    ],
    [
      "Honor your own rhythm and your own path—your journey is uniquely yours!",
      "உங்க வேகத்தையும் உங்க பாதையையும் மதிங்க, உங்க பயணம் உங்களுக்கே உரிய தனி அழகு!",
    ],
    [
      "When individual brilliance meets generous teamwork, nothing can slow this department down!",
      "தனித்திறமையும் குழு ஒற்றுமையும் சேர்ந்தா நம்ம துறைய யாராலயும் நிறுத்த முடியாது!",
    ],
    [
      "Every thoughtful conversation we share on campus carries wisdom worth remembering!",
      "காலேஜ்ல நம்ம பேசுற ஒவ்வொரு நல்ல உரையாடலும் மனசுல வச்சுக்க வேண்டிய பாடம்!",
    ],
    [
      "What feels tricky right now will soon feel effortless with a little patience and cheer!",
      "இப்போ கொஞ்சம் கஷ்டமா தெரியுற விஷயம் கூட சீக்கிரமே உங்களுக்குச் சுலபமா மாறிடும்!",
    ],
    [
      "Every single person standing here today helps shape a brighter, kinder tomorrow!",
      "இங்கே இருக்குற ஒவ்வொருத்தருமே இன்னும் அழகான நாளைய உலகத்தை உருவாக்குறீங்க!",
    ],
    [
      "Take one joyful step forward today, and watch good things start falling neatly into place!",
      "இன்னைக்குச் சந்தோஷமா ஒரு அடி எடுத்து வைங்க, எல்லாமே நல்லபடியா தானா அமையும்!",
    ],
    [
      "Keep smiling, stay inspired, and remember that Santa Aadhi is always cheering for you! Ohh ohhh ohh!",
      "சிரிச்சிட்டே இருங்க, உற்சாகமா இருங்க, சாண்டா ஆதி எப்பவும் உங்களுக்குச் சியர் பண்ணுவேன்! ஓஹோ!",
    ],
  ],
  "Department Pride & Excellence": [
    [
      "Rajalakshmi Engineering College shines so brightly because of the amazing faculty and community right here!",
      "நம்ம ராஜலட்சுமி இன்ஜினியரிங் காலேஜ் இவ்வளவு பெருமையா ஒளிரக் காரணம் இங்கே இருக்குற அருமையான பேராசிரியர்களும் நண்பர்களும் தான்!",
    ],
    [
      "A huge holiday salute to our dedicated faculty who inspire excellence with warmth every single day!",
      "தினமும் அன்போடும் அர்ப்பணிப்போடும் வழிகாட்டுற நம்ம பேராசிரியர் பெருமக்களுக்கு மனமார்ந்த கிறிஸ்துமஸ் வணக்கம்!",
    ],
    [
      "Thank you to every mentor and colleague who turns ideas into meaningful real-world impact!",
      "புது யோசனைகளை நிஜ உலகப் பயனா மாத்துற எல்லா வழிகாட்டிகளுக்கும் சக ஊழியர்களுக்கும் நன்றி!",
    ],
    [
      "May our labs, seminars, and workshops overflow with creative sparks and joyful teamwork all year!",
      "நம்ம கருத்தரங்குகளும் பட்டறைகளும் வருஷம் முழுக்கப் புது யோசனைகளாலும் மகிழ்ச்சியாலும் நிறையட்டும்!",
    ],
    [
      "Working together across teams makes our department stronger, warmer, and truly unstoppable!",
      "எல்லாரும் ஒண்ணா இணைஞ்சு வேலை செய்யும்போது நம்ம துறை இன்னும் வலிமையா மாறுது!",
    ],
    [
      "Here is to another year of proud milestones, shared discoveries, and campus celebrations together!",
      "வரப்போற வருஷமும் இன்னும் நிறைய சாதனைகளும் வளாகக் கொண்டாட்டங்களும் சேர்ந்து கொண்டு வரட்டும்!",
    ],
    [
      "Every thoughtful discussion in our corridors helps build an inspiring culture of excellence!",
      "வளாகத்துல நடக்குற ஒவ்வொரு ஆரோக்கியமான உரையாடலும் நம்ம துறையை இன்னும் உயர்த்தும்!",
    ],
    [
      "From pioneering research to lively campus events, our REC community does everything with heart!",
      "புது ஆராய்ச்சிகள்ல இருந்து கொண்டாட்டங்கள் வரைக்கும் நம்ம காலேஜ் குடும்பம் எல்லாத்தையும் மனசார செய்யுது!",
    ],
    [
      "May every conference, symposium, and showcase we host bring well-deserved pride and joy!",
      "நம்ம நடத்துற ஒவ்வொரு மாநாடும் நிகழ்ச்சியும் பெரிய பாராட்டையும் மகிழ்ச்சியையும் தரட்டும்!",
    ],
    [
      "A warm thank-you to the mentors whose patience and wisdom uplift our entire department!",
      "பொறுமையோடும் அறிவோடும் துறையைத் தாங்கிப் பிடிக்குற எல்லா ஆசிரியர்களுக்கும் அன்பான நன்றி!",
    ],
    [
      "Curiosity, kindness, and excellence—those three gifts define our AIML family!",
      "ஆர்வம், அன்பு, நேர்த்தி இந்த மூணும் தான் நம்ம ஏ ஐ எம் எல் குடும்பத்தோட அடையாளம்!",
    ],
    [
      "May our collaborative projects earn recognition and applause far beyond our campus walls!",
      "நம்ம சேர்ந்து செய்ற படைப்புகள் எல்லாம் உலகம் முழுக்கப் பெரிய பாராட்டைப் பெறட்டும்!",
    ],
    [
      "Fresh morning energy and supportive colleagues make every day at REC a pleasure!",
      "காலையில கிடைக்குற புத்துணர்ச்சியும் நல்ல சக ஊழியர்களும் இங்கே ஒவ்வொரு நாளையும் இனிமையாக்குது!",
    ],
    [
      "Let us keep encouraging bold questions, open minds, and joyful creativity across every team!",
      "புது கேள்விகளையும் திறந்த மனசையும் படைப்பாற்றலையும் எப்பவும் ஊக்குவிச்சிட்டே இருப்போம்!",
    ],
    [
      "Proud moments happen naturally when passionate people work side by side with respect!",
      "அன்பும் மரியாதையும் உள்ளவங்க ஒண்ணா உழைக்கும்போது சாதனைகள் தானா நடக்கும்!",
    ],
    [
      "Wishing every faculty member and researcher a relaxing, joyful, and deeply rewarding holiday break!",
      "எல்லாப் பேராசிரியர்களுக்கும் ஆராய்ச்சியாளர்களுக்கும் நிம்மதியான மகிழ்ச்சியான விடுமுறை வாழ்த்துகள்!",
    ],
    [
      "Here is to new grants, exciting collaborations, and memorable departmental achievements ahead!",
      "புதிய திட்டங்களும் ஒத்துழைப்புகளும் துறைக்கு இன்னும் நிறையப் பெருமைகளையும் கொண்டு வரட்டும்!",
    ],
    [
      "May our department continue to be a welcoming home for innovation, mentorship, and laughter!",
      "நம்ம துறை எப்பவும் புதுமைக்கும் வழிகாட்டுதலுக்கும் சிரிப்புக்கும் அழகான இடமா இருக்கட்டும்!",
    ],
    [
      "Raising a festive mug of hot cocoa to the wonderful people who make REC AIML extraordinary! Ohh ohhh ohh!",
      "ராஜலட்சுமி ஏ ஐ எம் எல் துறையை இவ்வளவு சிறப்பா மாத்துற எல்லா நல்ல உள்ளங்களுக்கும் வாழ்த்துகள்! ஓஹோ!",
    ],
    [
      "Together as one proud REC family, let us celebrate everything we achieved this year!",
      "ஒரே ராஜலட்சுமி குடும்பமா சேர்ந்து இந்த வருஷம் சாதிச்ச எல்லாத்தையும் சந்தோஷமா கொண்டாடுவோம்!",
    ],
  ],
  "Growth & Milestones": [
    [
      "Santa is wishing you wonderful new milestones and rewarding breakthroughs in the coming year!",
      "வரப்போற வருஷத்துல உங்களுக்குப் பெரிய வெற்றிகளும் புது சாதனைகளும் கிடைக்க சாண்டா வாழ்த்துறேன்!",
    ],
    [
      "May every new initiative you lead unfold smoothly and bring genuine satisfaction!",
      "நீங்க முன்னெடுத்து நடத்துற ஒவ்வொரு புது முயற்சியும் சுலபமா நிறைவேறி மனநிறைவு தரட்டும்!",
    ],
    [
      "Keep building meaningful creations that reflect your true passion and craftsmanship!",
      "உங்க ஆர்வத்தையும் திறமையையும் காட்டுற அழகான படைப்புகளைத் தொடர்ந்து உருவாக்குங்க!",
    ],
    [
      "Step into every new presentation and collaboration with calm assurance and warmth!",
      "ஒவ்வொரு புது மேடையிலயும் கூட்டணியிலயும் நிதானத்தோடும் அன்போடும் அடியெடுத்து வைங்க!",
    ],
    [
      "May good news and exciting milestones arrive sooner than you ever expected!",
      "நீங்க எதிர்பார்த்ததை விடச் சீக்கிரமா நல்ல செய்திகளும் சாதனைகளும் உங்கள தேடி வரட்டும்!",
    ],
    [
      "May your upcoming collaborations turn into lasting, deeply fulfilling successes!",
      "உங்க அடுத்தடுத்த கூட்டணிகள் எல்லாம் நீண்ட நாள் வெற்றிகளா மலரட்டும்!",
    ],
    [
      "Share your work proudly—the world needs thoughtful builders and generous mentors like you!",
      "உங்க படைப்புகளைப் பெருமையாப் பகிருங்க, உங்கள மாதிரி நல்ல வழிகாட்டிகள் இந்த உலகத்துக்குத் தேவை!",
    ],
    [
      "Pair deep expertise with clear, kind communication, and every door opens gracefully!",
      "ஆழமான அறிவோட இனிமையான பேச்சும் சேர்ந்தா எல்லாக் கதவுகளும் அன்பா திறக்கும்!",
    ],
    [
      "If one plan takes an unexpected detour, smile—an even better opportunity is waiting ahead!",
      "ஒரு திட்டம் கொஞ்சம் மாறினாலும் சிரிச்சிட்டே இருங்க, அதை விடப் பெரிய வாய்ப்பு முன்னாடி இருக்கு!",
    ],
    [
      "Celebrate each milestone along the way, both the quiet daily wins and the grand moments!",
      "பெரிய சாதனைகள் மட்டும் இல்ல, தினசரி கிடைக்குற சின்ன வெற்றிகளையும் கொண்டாடுங்க!",
    ],
    [
      "Strong fundamentals and a curious mind make any new frontier exciting to explore!",
      "உறுதியான அடித்தளமும் ஆர்வமான மனசும் இருந்தா எந்தப் புதுத் துறையையும் சந்தோஷமா கத்துக்கலாம்!",
    ],
    [
      "Little thoughtful improvements every week add up to remarkable transformation over a year!",
      "வாரந்தோறும் நீங்க செய்ற சின்ன முன்னேற்றம் வருஷக் கடைசியில பெரிய மாற்றமா தெரியும்!",
    ],
    [
      "I love seeing our REC AIML community shine on global stages and inspire everyone around them!",
      "நம்ம ஆர் இ சி  ஏ  ஐ  எம்  எல்  குடும்பம் உலக மேடைகள்ல ஜொலிக்கிறதைப் பாக்குறதே எனக்கு ரொம்பப் பெருமை!",
    ],
    [
      "May your proudest projects earn enthusiastic cheers and heartfelt appreciation!",
      "நீங்க பெருமையா செஞ்ச படைப்புகள் எல்லாருக்கும் பிடிச்சு மனசார பாராட்டு வாங்கட்டும்!",
    ],
    [
      "Wishing you steady progress, great energy, and joyous achievements all through next year!",
      "அடுத்த வருஷம் முழுக்கத் தொடர் வளர்ச்சியும் நல்ல ஆரோக்கியமும் வெற்றியும் கிடைக்கட்டும்!",
    ],
    [
      "Two small steps forward each day keep worries far away! Ohh ohhh ohh!",
      "தினமும் ரெண்டு சின்ன அடி முன்னாடி வச்சாலே கவலை எல்லாம் ஓடிப் போயிடும்! ஓஹோ!",
    ],
    [
      "Approach every new challenge with playful curiosity and steady optimism!",
      "எந்தப் புது சவாலையும் சிரிச்ச முகத்தோடும் நம்பிக்கையோடும் எதிர்கொள்ளுங்க!",
    ],
    [
      "Bring authentic warmth to every room you enter—goodness always multiplies!",
      "நீங்க போற எல்லா இடத்துக்கும் அன்பையும் நேர்மறையையும் கொண்டு போங்க, அது பன்மடங்கு வளரும்!",
    ],
    [
      "May fresh opportunities for recognition, travel, and collaboration open wide for you!",
      "புது அங்கீகாரமும் பயணங்களும் பெரிய வாய்ப்புகளும் உங்களுக்காகத் திறக்கட்டும்!",
    ],
    [
      "I cannot wait to celebrate all the amazing milestones our REC family will reach next year!",
      "அடுத்த வருஷம் நம்ம காலேஜ் குடும்பம் படைக்கப் போற எல்லா சாதனைகளையும் கொண்டாட ஆவலா இருக்கேன்!",
    ],
    [
      "Here is to your brightest, boldest, and happiest year yet! Ohh ohhh ohh!",
      "உங்க வாழ்க்கையிலேயே ரொம்ப பிரகாசமான மகிழ்ச்சியான வருஷம் இதுவா இருக்கட்டும்! ஓஹோ!",
    ],
  ],
  "Leadership & Impact": [
    [
      "May your leadership and impact climb to inspiring heights, one proud milestone at a time!",
      "உங்க தலைமையும் நல்ல செல்வாக்கும் படிப்படியா பெரிய உயரத்துக்குப் போகட்டும்!",
    ],
    [
      "Whether you guide teams, teach, or innovate, your influence makes a lasting difference!",
      "நீங்க கற்றுக் கொடுத்தாலும், குழுவை வழிநடத்தினாலும், உங்க தாக்கம் ரொம்பப் பெரிசு!",
    ],
    [
      "The world moves quickly, and your openness to lifelong discovery keeps you ever-young!",
      "உலகம் வேகமா மாறினாலும் புதுசா கத்துக்குற உங்க ஆர்வம் உங்கள எப்பவும் இளமையா வைக்குது!",
    ],
    [
      "Quiet wisdom, problem-solving grace, and humility make any person a truly admired leader!",
      "அமைதியான அறிவும் பணிவும் சிக்கலைத் தீர்க்குற திறமையும் தான் உண்மையான தலைவரோட அழகு!",
    ],
    [
      "May bold ideas born right here turn into initiatives that uplift countless people!",
      "இங்கே பிறக்குற நல்ல யோசனைகள் பல கோடி மக்களுக்குப் பயன்படுற முயற்சிகளா மாறட்டும்!",
    ],
    [
      "May rewarding partnerships with inspiring minds across the globe come your way!",
      "உலகம் முழுக்க இருக்குற சிறந்த அறிஞர்களோட சேர்ந்து வேலை செய்யுற வாய்ப்பு உங்களுக்கு வரட்டும்!",
    ],
    [
      "Celebrate those who guided you, and keep passing that warmth generously to others!",
      "உங்களுக்கு வழி காட்டுனவங்களை மதிங்க, அதே அன்பை மத்தவங்களுக்கும் கொடுத்துட்டே இருங்க!",
    ],
    [
      "Wishing you fulfilling work with joyful balance, calm evenings, and endless fulfillment!",
      "மனநிறைவான வேலையும் அமைதியான மாலைப் பொழுதும் எப்பவும் உங்களுக்குக் கிடைக்கட்டும்!",
    ],
    [
      "Your talks, publications, and mentoring moments leave a positive mark far beyond today!",
      "உங்க உரைகளும் வழிகாட்டுதலும் இன்னைக்கு மட்டுமில்ல, பல தலைமுறைக்கும் பயன் தரும்!",
    ],
    [
      "May every hour you invest in people and ideas return tenfold in gratitude and pride!",
      "மனிதர்களுக்காகவும் நல்ல யோசனைகளுக்காகவும் நீங்க செலவு பண்ற நேரம் பத்து மடங்கு பெருமை தரும்!",
    ],
    [
      "Sharing real-world wisdom with warmth bridges generations and sparks lasting growth!",
      "அனுபவ அறிவை அன்போட பகிரும்போது அது தலைமுறைகளை இணைச்சுப் பெரிய வளர்ச்சி தரும்!",
    ],
    [
      "May well-deserved honors, appreciation, and meaningful impact brighten your path ahead!",
      "தகுதியான பாராட்டுகளும் விருதுகளும் நல்ல மாற்றங்களும் உங்க பாதையை அழகாக்கட்டும்!",
    ],
    [
      "Kindness and integrity in everything you do always earn respect that endures forever!",
      "எல்லாச் செயலிலும் நேர்மையும் அன்பும் இருந்தா அந்த மரியாதை என்னைக்கும் நிலைக்கும்!",
    ],
    [
      "Never let your sense of wonder fade—curiosity keeps every year vibrant and exciting!",
      "புது விஷயங்களை வியந்து பாக்குற குணத்தை மட்டும் எப்பவும் இழக்காதீங்க!",
    ],
    [
      "May your chosen endeavors bring deep joy, purpose, and wonderful recognition!",
      "நீங்க தேர்ந்தெடுத்த எல்லா முயற்சிகளும் மனமகிழ்ச்சியையும் நல்ல அங்கீகாரத்தையும் தரட்டும்!",
    ],
    [
      "I can already picture you shining on grand stages, inspiring audiences with your story!",
      "பெரிய மேடைகள்ல நின்னு உங்க கதையால எல்லாரையும் உற்சாகப்படுத்துற நாள் விரைவில் வரும்!",
    ],
    [
      "Be the encouraging colleague everyone feels lucky to share a cup of coffee with!",
      "எல்லாரும் சந்தோஷமா பக்கத்துல வந்து பேசுற அன்பான நண்பரா எப்பவும் இருங்க!",
    ],
    [
      "Even humble beginnings paired with big heart and vision can transform entire communities!",
      "எளிமையான தொடக்கமும் பெரிய கனவும் நல்ல மனசும் சேர்ந்தா ஊரையே மாற்றலாம்!",
    ],
    [
      "Balance ambition with serenity—true success feels peaceful as well as proud!",
      "பெரிய லட்சியத்தோட மன அமைதியும் இருந்தா அது தான் முழுமையான வெற்றி!",
    ],
    [
      "May your gifts solve real-world challenges and bring hope to communities everywhere!",
      "உங்க திறமைகள் நிஜப் பிரச்சனைகளைத் தீர்த்து எல்லாருக்கும் நம்பிக்கை கொடுக்கட்டும்!",
    ],
    [
      "Here is to impactful leadership, joyful purpose, and festive cheer! Ohh ohhh ohh!",
      "சிறப்பான தலைமைக்கும் மகிழ்ச்சியான நோக்கத்துக்கும் இனிய கிறிஸ்துமஸ் வாழ்த்துகள்! ஓஹோ!",
    ],
  ],
  "Family Happiness": [
    [
      "May your home overflow with warmth, laughter, and peaceful moments this Christmas!",
      "உங்க வீடு இந்த கிறிஸ்துமஸ்ல அன்பாலும் சிரிப்பாலும் அமைதியாலும் நிரம்பியிருக்கட்டும்!",
    ],
    [
      "May everyone in your household wear a bright, joyful smile all holiday season!",
      "உங்க வீட்டுல இருக்குற எல்லார் முகத்துலயும் எப்பவும் பிரகாசமான சிரிப்பு இருக்கட்டும்!",
    ],
    [
      "Gather around the table, cut that Christmas cake together, and treasure every sweet laugh!",
      "குடும்பத்தோட ஒண்ணா உட்கார்ந்து கேக் வெட்டி சிரிச்சு மகிழுற நேரம் இனிமையா இருக்கட்டும்!",
    ],
    [
      "Wishing your elders and loved ones at home wonderful health and many happy years!",
      "உங்க வீட்டுல இருக்குற பெரியவங்களுக்கும் அன்புக்குரியவங்களுக்கும் நல்ல ஆரோக்கியம் கிடைக்கட்டும்!",
    ],
    [
      "All those playful holiday moments with family become memories you cherish forever!",
      "குடும்பத்தோட கொண்டாடுற இந்த இனிய நிமிஷங்கள் வாழ்நாள் முழுக்க அழகான நினைவுகளா இருக்கும்!",
    ],
    [
      "Even for those celebrating far from home, your family's love and warmth are right beside you!",
      "வீட்டை விட்டுத் தூரத்துல இருந்தாலும் குடும்பத்தோட அன்பும் ஆசீர்வாதமும் உங்க கூடவே இருக்கும்!",
    ],
    [
      "Give your loved ones a call today—hearing a cheerful voice is the sweetest gift of all!",
      "இன்னைக்கு அன்புக்குரியவங்களுக்குப் போன் பண்ணிப் பேசுங்க, உங்க குரலே அவங்களுக்குப் பெரிய பரிசு!",
    ],
    [
      "May peace, unity, and wonderful news fill every single corner of your home!",
      "உங்க வீட்டோட ஒவ்வொரு மூலையிலும் சமாதானமும் ஒற்றுமையும் நல்ல செய்தியும் நிரம்பட்டும்!",
    ],
    [
      "Time spent with family melts away every trace of busy stress and recharges your spirit!",
      "குடும்பத்தோட செலவு பண்ற நேரம் எல்லா அசதியையும் போக்கிப் புதுத் தெம்பு தரும்!",
    ],
    [
      "May your home echo with proud stories, warm hugs, and happy tears of joy!",
      "உங்க வீட்டுல பெருமையான கதைகளும் அன்பான தழுவல்களும் ஆனந்தக் கண்ணீரும் இருக்கட்டும்!",
    ],
    [
      "Nothing beats homemade holiday treats shared with heartfelt family affection!",
      "வீட்டுல செஞ்ச பலகாரமும் குடும்பப் பாசமும் சேர்ந்தா அதுக்கு ஈடு இணையே இல்லை!",
    ],
    [
      "May your family bonds glow as warmly and brightly as festive Christmas lights!",
      "கிறிஸ்துமஸ் விளக்குகள் மாதிரி உங்க குடும்பப் பிணைப்பு எப்பவும் பிரகாசமா இருக்கட்டும்!",
    ],
    [
      "Set every chore aside this evening and sing, laugh, and celebrate together at home!",
      "வேலை எல்லாம் ஓரம் வச்சுட்டு இன்னைக்குச் சாயங்காலம் குடும்பத்தோட பாடிச் சிரிச்சுக் கொண்டாடுங்க!",
    ],
    [
      "The quiet love and steady support of family can lift anyone to extraordinary heights!",
      "குடும்பத்தோட அன்பும் ஆதரவும் யாரையும் பெரிய உயரத்துக்குக் கொண்டு போகும்!",
    ],
    [
      "May this festive season bring fresh health, harmony, and peace to your household!",
      "இந்தப் பண்டிகை காலம் உங்க வீட்டுக்கு நல்ல உடல் நலத்தையும் ஒற்றுமையையும் தரட்டும்!",
    ],
    [
      "Santa Aadhi sends heartfelt Christmas wishes to every single person in your family!",
      "உங்க குடும்பத்துல இருக்குற ஒவ்வொருத்தருக்கும் சாண்டா ஆதியோட அன்பான கிறிஸ்துமஸ் வாழ்த்துகள்!",
    ],
    [
      "Reconnecting with relatives and close friends makes this holiday truly unforgettable!",
      "உறவினர்களோடும் நெருங்கிய நண்பர்களோடும் சேர்ந்து கொண்டாடுற இந்த நாள் மறக்க முடியாததா இருக்கட்டும்!",
    ],
    [
      "Share gratitude and kind words at home today—happiness multiplies whenever it is shared!",
      "நன்றியும் அன்பான வார்த்தைகளும் வீட்டுல பகிருங்க, சந்தோஷம் பன்மடங்கு பெருகும்!",
    ],
    [
      "May a bright star of hope shine gently over your family all through the coming year!",
      "நம்பிக்கை நட்சத்திரம் வரப்போற வருஷம் முழுக்க உங்க குடும்பத்து மேல பிரகாசிக்கட்டும்!",
    ],
    [
      "Wishing your entire household a healthy, cozy, and laughter-filled Christmas!",
      "உங்க முழுக் குடும்பத்துக்கும் ஆரோக்கியமும் சிரிப்பும் நிறைஞ்ச கிறிஸ்துமஸ் வாழ்த்துகள்!",
    ],
    [
      "Share your biggest smile with the people you love today—they deserve every bit of joy!",
      "இன்னைக்கு நீங்க நேசிக்குறவங்க கிட்ட அழகான சிரிப்போட பேசுங்க, அவங்க ரொம்ப மகிழ்வாங்க!",
    ],
  ],
  "Friendship": [
    [
      "May this Christmas bring wonderful new friendships, joyful moments, and warm memories your way!",
      "இந்த கிறிஸ்துமஸ் உங்களுக்குப் புது நட்புகளையும் அழகான நினைவுகளையும் கொண்டு வரட்டும்!",
    ],
    [
      "May the true friends you have found right here stay by your side for a lifetime!",
      "இங்கே கிடைச்ச உண்மையான நண்பர்கள் வாழ்நாள் முழுக்க உங்க கூடவே இருக்கட்டும்!",
    ],
    [
      "Coffee breaks, lively corridor chats, and shared laughs—those are moments to treasure forever!",
      "காபி இடைவேளையும் நண்பர்களோட பேச்சும் சிரிப்பும் எப்பவும் மறக்க முடியாத பொக்கிஷம்!",
    ],
    [
      "Forget any tiny misunderstandings and celebrate this Christmas with a big friendly high-five!",
      "சின்ன மனஸ்தாபம் எல்லாம் மறந்துட்டு நண்பர்களோட சிரிச்சுக் கை கொடுத்துக் கொண்டாடுங்க!",
    ],
    [
      "Friends and colleagues who stand beside you through busy seasons are life's finest gift!",
      "கஷ்டமான நேரத்துல கூட நிக்குற நண்பர்களும் சக ஊழியர்களும் வாழ்க்கையோட சிறந்த பரிசு!",
    ],
    [
      "Here is to the cheerful teams who bring warmth, humor, and heart to every gathering!",
      "எல்லா நிகழ்ச்சியையும் கலகலப்பா மாத்துற உற்சாகமான நண்பர்கள் கூட்டத்துக்கு வாழ்த்துகள்!",
    ],
    [
      "Welcome every new face warmly—a single friendly greeting makes someone's entire week!",
      "புதுசா வர்றவங்களை அன்பா வரவேற்றுப் பேசுங்க, உங்க ஒரு சிரிப்பு அவங்க நாளை அழகாக்கும்!",
    ],
    [
      "Celebrate each other's wins wholeheartedly—there is plenty of sunshine for everyone to shine!",
      "மத்தவங்க வெற்றியை மனசார பாராட்டுங்க, எல்லாருக்கும் பிரகாசிக்கப் போதிய இடம் இருக்கு!",
    ],
    [
      "True friendship goes way beyond quick photos—it means genuinely cheering for one another!",
      "நட்புங்கிறது போட்டோ எடுக்குறதோட நிக்காம ஒருத்தருக்கு ஒருத்தர் துணை நிக்கிறது தான்!",
    ],
    [
      "Give an old friend a ring today and surprise them with a joyful Merry Christmas!",
      "பழைய நண்பர் ஒருத்தருக்கு இன்னைக்குப் போன் பண்ணி மெர்ரி கிறிஸ்துமஸ் சொல்லுங்க, அசந்து போவாங்க!",
    ],
    [
      "If someone nearby looks quiet today, your warm hello can brighten their whole afternoon!",
      "பக்கத்துல யாராவது அமைதியா இருந்தா உங்க அன்பான நலம் விசாரிப்பு அவங்களைச் சிரிக்க வைக்கும்!",
    ],
    [
      "Lifting each other up and growing together is the true heart of our AIML community!",
      "ஒருத்தருக்கு ஒருத்தர் கை கொடுத்து ஒண்ணா வளர்றது தான் நம்ம ஏ ஐ எம் எல் குடும்பத்தோட பலம்!",
    ],
    [
      "Festive lunches, team celebrations, and birthday treats—soak up every joyful campus memory!",
      "விருந்துகளும் பிறந்தநாள் கொண்டாட்டங்களும் சேர்ந்த இந்த வளாக நினைவுகளை அனுபவிங்க!",
    ],
    [
      "The more kindness you share with friends, the brighter your whole circle becomes!",
      "நண்பர்களோட அன்பைப் பகிரப் பகிர உங்க வட்டம் முழுக்க மகிழ்ச்சி பெருகும்!",
    ],
    [
      "Years from now, may your Rajalakshmi Engineering College friendships stay just as fresh and strong!",
      "பல வருஷம் கழிச்சும் நம்ம ராஜலட்சுமி காலேஜ் நட்பு இதே மாதிரிப் பசுமையா இருக்கட்டும்!",
    ],
    [
      "A true friend celebrates your joy and brings steady warmth on every kind of day!",
      "நல்ல நாள்ல மட்டுமில்ல, எல்லா நாளும் கூட நிக்குறது தான் உண்மையான நட்பு!",
    ],
    [
      "Even a small holiday treat from a friend feels priceless when it comes from the heart!",
      "நண்பர் அன்பா கொடுக்குற ஒரு சின்ன சாக்லேட் கூட விலைமதிப்பற்ற பரிசு தான்!",
    ],
    [
      "Keep good vibes, loyalty, humor, and mutual respect alive in your circle every day!",
      "நல்ல சிரிப்பும் உண்மையும் மரியாதையும் உங்க நட்பு வட்டத்துல எப்பவும் இருக்கட்டும்!",
    ],
    [
      "Snap plenty of joyful group photos today—warm memories like these deserve to be framed!",
      "இன்னைக்கு நிறைய குரூப் போட்டோ எடுங்க, இந்த அழகான நினைவுகள் பிரேம் பண்ண வேண்டியவை!",
    ],
    [
      "Wishing every single friend in your life a day full of laughter and appreciation!",
      "உங்க வாழ்க்கையில இருக்குற எல்லா நண்பர்களுக்கும் சிரிப்பும் மகிழ்ச்சியும் நிறைஞ்ச வாழ்த்துகள்!",
    ],
    [
      "Ohh ohhh ohh! Cheers to unforgettable campus moments and lifelong REC friendships!",
      "ஓஹோ! மறக்க முடியாத வளாக நினைவுகளுக்கும் நீண்ட நாள் நட்புக்கும் கிறிஸ்துமஸ் வாழ்த்துகள்!",
    ],
  ],
  "Future Goals": [
    [
      "Keep chasing every meaningful goal you hold close to your heart—never lose that spark!",
      "உங்க மனசுக்குப் பிடிச்ச நல்ல இலக்குகளைத் தொடர்ந்து துரத்துங்க, அந்த ஆர்வத்தை விடாதீங்க!",
    ],
    [
      "Write down one inspiring dream for the New Year and give it a little love every week!",
      "புத்தாண்டுக்கு ஒரு பெரிய கனவை எழுதி வச்சு வாரந்தோறும் அதுக்காகக் கொஞ்சம் நேரம் ஒதுக்குங்க!",
    ],
    [
      "A joyful journey starts with a clear vision—map out your milestones with calm simplicity!",
      "தெளிவான திட்டத்தோடு தொடங்குற பயணம் எப்பவும் அழகாவும் நிம்மதியாவும் இருக்கும்!",
    ],
    [
      "Dreaming big costs nothing, and steady joyful action turns dreams into real magic!",
      "பெரிய கனவு காண செலவே இல்ல, ஆனா தொடர் முயற்சி அதை நிஜமாக்கிடும்!",
    ],
    [
      "Hold onto your brightest vision while taking one purposeful step today!",
      "பெரிய கனவை மனசுல வச்சுட்டு இன்னைக்கு ஒரு நல்ல அடி எடுத்து வைங்க!",
    ],
    [
      "May exciting invitations, global collaborations, and bold adventures open wide for you!",
      "உலக அளவுல புது அழைப்புகளும் அற்புதமான வாய்ப்புகளும் உங்களுக்காகத் திறக்கட்டும்!",
    ],
    [
      "Before resting tonight, appreciate one small thing you did today that made life better!",
      "இன்னைக்கு ராத்திரி தூங்குறதுக்கு முன்னாடி நீங்க செஞ்ச ஒரு நல்ல விஷயத்தை நினைச்சுப் பாராட்டுங்க!",
    ],
    [
      "A true passion keeps your spirit lively and makes every morning worth smiling for!",
      "உண்மையான ஆர்வம் உங்கள எப்பவும் உற்சாகமா வச்சுக் காலையில சிரிக்க வைக்கும்!",
    ],
    [
      "Never be afraid to explore fresh paths that genuinely spark your curiosity!",
      "உங்க மனசுக்குப் பிடிச்ச புதுப் பாதைகள்ல நடக்க எப்பவும் பயப்படாதீங்க!",
    ],
    [
      "Surround yourself with warm, optimistic people who encourage you to think boldly!",
      "நம்பிக்கையும் அன்பும் தர்ற நல்ல மனிதர்களை எப்பவும் பக்கத்துல வச்சுக்கோங்க!",
    ],
    [
      "Even gentle progress is real progress—stay steady and proud of how far you have come!",
      "மெதுவா நடந்தாலும் அது வளர்ச்சி தான், இதுவரை வந்த தூரத்தை நினைச்சுப் பெருமைப்படுங்க!",
    ],
    [
      "Every thoughtful effort today lays another bright stone in the future you are building!",
      "இன்னைக்கு நீங்க போடுற ஒவ்வொரு உழைப்பும் நாளைக்கு அழகான எதிர்காலத்தைக் கட்டும்!",
    ],
    [
      "When plans shift unexpectedly, adapt with a smile—your destination still shines bright!",
      "திட்டம் மாறினாலும் சிரிச்சிட்டே சமாளிங்க, உங்க இலக்கு எப்பவும் பிரகாசமா இருக்கு!",
    ],
    [
      "Aim boldly for creative discoveries, impactful ideas, and works you are deeply proud of!",
      "புது கண்டுபிடிப்புகளையும் பெருமையான படைப்புகளையும் உருவாக்க இலக்கு வைங்க!",
    ],
    [
      "Pursue your goals with joyful balance, not exhaustion—remember to enjoy the view!",
      "சோர்வில்லாம சந்தோஷத்தோட இலக்கை நோக்கிப் போங்க, பயணத்தையும் அனுபவிங்க!",
    ],
    [
      "Choose endeavors that solve real challenges and leave the world kinder than you found it!",
      "மக்களுக்குப் பயன்படுற நல்ல மாற்றத்தை உருவாக்குற முயற்சிகளைத் தேர்ந்தெடுங்க!",
    ],
    [
      "Small consistent steps across fifty-two weeks create transformation you can truly celebrate!",
      "வருஷம் முழுக்கத் தொடர்ந்து எடுக்குற சின்ன அடிகள் பெரிய வெற்றியா மாறும்!",
    ],
    [
      "May the coming year bring happy checkmarks to everything on your wish list!",
      "வரப்போற வருஷத்துல உங்க ஆசைப் பட்டியல்ல இருக்குற எல்லாமே நிறைவேறட்டும்!",
    ],
    [
      "Step just a tiny bit outside routine—that is often where the brightest surprises wait!",
      "வழக்கத்தை விடக் கொஞ்சம் புதுசா முயற்சி பண்ணிப் பாருங்க, அங்க தான் ஆச்சரியம் காத்திருக்கு!",
    ],
    [
      "Work with such sincerity and warmth that everyone around you feels inspired!",
      "உங்க உண்மையான உழைப்பும் அன்பும் மத்தவங்களுக்கும் பெரிய உத்வேகம் தரட்டும்!",
    ],
    [
      "Keep your eyes on the stars and your boots marching cheerfully forward! Ohh ohhh ohh!",
      "நம்பிக்கையோட நட்சத்திரத்தைப் பாத்து உற்சாகமா முன்னாடி நடந்து போங்க! ஓஹோ!",
    ],
  ],
  "AIML Technology": [
    [
      "Our AIML Department community is building an extraordinary future—keep innovating with heart!",
      "நம்ம ஏ ஐ எம் எல் துறை குடும்பம் ஒரு அற்புதமான எதிர்காலத்தை உருவாக்குது, தொடர்ந்து கலக்குங்க!",
    ],
    [
      "Keep exploring Python, PyTorch, TensorFlow, and modern AI breakthroughs with playful curiosity!",
      "பைதான், பைடார்ச், புது ஏ ஐ தொழில்நுட்பங்கள் எல்லாத்தையும் ஆர்வத்தோட ஆராய்ந்து பாருங்க!",
    ],
    [
      "Just like deep neural layers working in harmony, great minds shine brightest together!",
      "நியூரல் நெட்வொர்க் அடுக்குகள் ஒண்ணா வேலை செய்யுற மாதிரி நம்ம எல்லாரும் ஒண்ணா ஜொலிப்போம்!",
    ],
    [
      "May your sharp analytical eye uncover wonderful insights hidden inside complex puzzles!",
      "கடினமான சிக்கல்கள்ல இருந்தும் புதுத் தீர்வுகளைக் கண்டுபிடிக்கிற உங்க அறிவு சிறக்கட்டும்!",
    ],
    [
      "Create thoughtful, human-centered solutions in Generative AI and Computer Vision right here!",
      "மனிதர்களுக்கு உதவுற மாதிரி புது ஜெனரேட்டிவ் ஏ ஐ, கம்ப்யூட்டர் விஷன் படைப்புகளை உருவாக்குங்க!",
    ],
    [
      "Look beyond numbers on a screen—build technology that genuinely helps real people thrive!",
      "வெறும் எண்களைத் தாண்டி மக்களுக்கு நிஜமா உதவுற தொழில்நுட்பத்தை உருவாக்குவோம்!",
    ],
    [
      "May our REC AIML innovations shine brightly at national conferences and global showcases!",
      "நம்ம ராஜலட்சுமி ஏ ஐ எம் எல் படைப்புகள் உலக மாநாடுகள்ல பெருமையா ஒளிரட்டும்!",
    ],
    [
      "Explore Robotics, Edge AI, and Multimodal systems with fearless wonder and joy!",
      "ரோபோடிக்ஸ், எட்ஜ் ஏ ஐ, மல்டிமோடல் சிஸ்டம்ஸ் எல்லாம் பயமில்லாம ஆர்வத்தோட கத்துக்கோங்க!",
    ],
    [
      "Sharing just one fascinating new paper or idea each week sparks whole rooms of creativity!",
      "வாரத்துக்கு ஒரு புது யோசனையைப் பகிர்ந்தாலே பல புது கண்டுபிடிப்புகள் பிறக்கும்!",
    ],
    [
      "Bring compassionate AI breakthroughs to healthcare, education, agriculture, and sustainability!",
      "மருத்துவம், கல்வி, விவசாயம், சுற்றுச்சூழல் எல்லாத்துக்கும் நல்ல ஏ ஐ தீர்வு கொண்டு வாங்க!",
    ],
    [
      "Stay calm when troubleshooting—every tricky bug solved adds another sparkle to your craft!",
      "பிழை வரும்போது பொறுமையா இருங்க, அதைச் சரி பண்ண பண்ண உங்க திறமை இன்னும் கூடும்!",
    ],
    [
      "Bridge brilliant ideas from prototypes into reliable tools that serve people seamlessly!",
      "அருமையான யோசனைகளை எல்லாரும் சுலபமா பயன்படுத்துற நல்ல கருவிகளா மாத்துங்க!",
    ],
    [
      "Build inclusive, accessible AI tools that speak clearly to communities everywhere!",
      "எல்லா மக்களுக்கும் புரியுற மாதிரி அன்பான மொழித் தொழில்நுட்பங்களை உருவாக்குவோம்!",
    ],
    [
      "Champion privacy, fairness, and Responsible AI as guiding stars in every project!",
      "பாதுகாப்பு, நேர்மை, பொறுப்பான ஏ ஐ இந்த மூணையும் எப்பவும் முன்னிலைப்படுத்துங்க!",
    ],
    [
      "Make every department showcase something people remember for the heart behind the technology!",
      "தொழில்நுட்பத்துக்குப் பின்னாடி இருக்குற நல்ல நோக்கத்தால நம்ம கண்காட்சிகள் மனசுல நிற்கட்டும்!",
    ],
    [
      "Enjoy exploring everything from thoughtful prompt craft to custom model architectures!",
      "புது வடிவமைப்புகள்ல இருந்து துல்லியமான மாதிரிகள் வரைக்கும் சந்தோஷமா ஆராயுங்க!",
    ],
    [
      "Connect with open-source builders and researchers worldwide to share knowledge freely!",
      "உலகெங்கும் இருக்குற ஆராய்ச்சியாளர்களோட இணைஞ்சு அறிவைப் பகிர்ந்து வளருங்க!",
    ],
    [
      "Blend crisp mathematics, intuition, and creativity, and machine intelligence comes alive!",
      "கணிதமும் கற்பனையும் படைப்பாற்றலும் சேர்ந்தா தொழில்நுட்பம் உயிரோட்டமா மாறும்!",
    ],
    [
      "Use AI tools as creative partners while keeping human empathy right at the center!",
      "தொழில்நுட்பத்தைத் துணையா வச்சுக்கிட்டு மனித நேயத்தை எப்பவும் நடுவுல வைங்க!",
    ],
    [
      "Turn inspiring research sparks into lively weekend demos you can share with a smile!",
      "சின்ன ஆய்வு யோசனைகளை அழகான செயல்முறைக் காட்சிகளா மாத்தி எல்லார்கிட்டயும் காட்டுங்க!",
    ],
    [
      "Curiosity, wisdom, and a kind heart—that is the unstoppable REC AIML spirit! haa haa!",
      "ஆர்வமும் அறிவும் அன்பான மனசும் தான் நம்ம ராஜலட்சுமி ஏ ஐ எம் எல் துறையோட சக்தி! haaa haaa !",
    ],
  ],
  "General Life Encouragement": [
    [
      "May your life overflow with both genuine happiness and peaceful fulfillment—stay joyful always!",
      "உங்க வாழ்க்கை மகிழ்ச்சியாலும் மனநிறைவாலும் நிரம்பியிருக்கட்டும்! எப்பவும் சந்தோஷமா இருங்க!",
    ],
    [
      "Every single sunrise delivers a fresh start—leave yesterday's worries behind!",
      "ஒவ்வொரு காலைப் பொழுதும் புதுத் தொடக்கம் தான், நேத்தைய கவலைகளை விட்டுட்டுப் புதுசா ஆரம்பிங்க!",
    ],
    [
      "Keep smiling! One hearty laugh can brighten an entire afternoon in two seconds flat!",
      "சிரிச்சிட்டே இருங்க! ஒரு நல்ல சிரிப்பு ரெண்டு நொடியில மனசை உடனே லேசாக்கிடும்!",
    ],
    [
      "Be gentle with yourself today—quiet, steady steps mean you are doing wonderfully!",
      "உங்க மேல அன்பா இருங்க, அமைதியா நீங்க வைக்குற ஒவ்வொரு அடியும் ரொம்பச் சிறப்பானது!",
    ],
    [
      "Do not wait only for grand occasions to celebrate—enjoy life's sweet little everyday moments too!",
      "பெரிய நாளுக்காகக் காத்திருக்காம தினசரி கிடைக்குற சின்ன சந்தோஷங்களையும் கொண்டாடுங்க!",
    ],
    [
      "Warmth and kindness always boomerang right back to you, so share them generously!",
      "நீங்க மத்தவங்களுக்குக் கொடுக்குற அன்பும் கருணையும் எப்பவும் உங்ககிட்டயே திரும்பி வரும்!",
    ],
    [
      "Give overthinking the night off and simply enjoy the cheerful moment right in front of you!",
      "தேவையில்லாத யோசனைகளை ஓரம் வச்சுட்டு இந்த அழகான நிமிஷத்தைச் சந்தோஷமா அனுபவிங்க!",
    ],
    [
      "Rainbows always follow the rain—after every busy stretch, brighter days are right ahead!",
      "மழை முடிஞ்சா வானவில் வர்ற மாதிரி கஷ்டம் முடிஞ்ச உடனே அழகான நாட்கள் காத்திருக்கு!",
    ],
    [
      "A grateful heart makes even ordinary mornings feel peaceful and abundant!",
      "நன்றி உணர்வு இருந்தா சாதாரண நாட்களும் ரொம்ப அமைதியாவும் நிறைவாவும் இருக்கும்!",
    ],
    [
      "Stay humble in moments of praise and hopeful in moments of growth—that is true grace!",
      "பாராட்டு வரும்போது பணிவோடும் வளரும்போது நம்பிக்கையோடும் இருக்குறது தான் அழகு!",
    ],
    [
      "Guard your peace of mind like treasure and keep joyful company close by!",
      "உங்க மன அமைதியைப் பொக்கிஷமா பாதுகாத்து நல்ல மனிதர்களைப் பக்கத்துல வச்சுக்கோங்க!",
    ],
    [
      "A peaceful walk, festive music, and three deep breaths can rescue almost any hectic day!",
      "அமைதியான நடையும் இனிய இசையும் மனசை உடனே புத்துணர்ச்சியா மாத்திடும்!",
    ],
    [
      "Unexpected good news and delightful little surprises are heading your way very soon!",
      "எதிர்பாராத நல்ல செய்தியும் இனிமையான ஆச்சரியங்களும் சீக்கிரமே உங்கள தேடி வரப்போகுது!",
    ],
    [
      "Whenever you get a chance to brighten someone's day, take it—generosity brings pure joy!",
      "யாரையாவது சந்தோஷப்படுத்த வாய்ப்பு கிடைச்சா தவறவிடாதீங்க, அது தான் பெரிய ஆனந்தம்!",
    ],
    [
      "Do not wait for everything to feel flawless before beginning—enjoy starting right where you are!",
      "எல்லாம் சரியா வரட்டும்னு காத்திருக்காம நீங்க இருக்குற இடத்துல இருந்தே சந்தோஷமா தொடங்குங்க!",
    ],
    [
      "Celebrate your own wonderful personality—authenticity is your finest holiday charm!",
      "உங்க தனிப்பட்ட குணத்தைப் பெருமையா நினைங்க, இயல்பா இருக்குறது தான் பெரிய அழகு!",
    ],
    [
      "Tough weeks never last forever, while resilient, warm-hearted people always shine through!",
      "கஷ்டமான நாட்கள் சீக்கிரம் மாறிடும், நல்ல மனசும் உறுதியும் உள்ளவங்க எப்பவும் ஒளிர்வாங்க!",
    ],
    [
      "Look after your health, your peace of mind, and your loved ones—everything else falls into place!",
      "உங்க நலனையும் மன அமைதியையும் குடும்பத்தையும் பாத்துக்கோங்க, மத்ததெல்லாம் தானா அமையும்!",
    ],
    [
      "Wishing you calm December nights, cozy mornings, and hopeful tomorrows!",
      "இந்த டிசம்பர் உங்களுக்கு அமைதியான இரவுகளையும் மகிழ்ச்சியான காலைகளையும் தரட்டும்!",
    ],
    [
      "Believe with all your heart that wonderful, joyful chapters are waiting right ahead!",
      "உங்க வாழ்க்கையில இன்னும் அழகான சந்தோஷமான நாட்கள் முன்னாடி காத்திருக்குனு நம்புங்க!",
    ],
    [
      "Stay cheerful, stay kind, and have the merriest Christmas ever! Ohh ohhh ohh!",
      "சந்தோஷமா இருங்க, அன்பா இருங்க, மறக்க முடியாத கிறிஸ்துமஸைக் கொண்டாடுங்க! ஓஹோ!",
    ],
  ],
};

let counter = 1;
export const TAMIL_GREETINGS = GREETING_CATEGORIES.flatMap((category) =>
  CATEGORY_DIALOGUES[category].map(([display, speech], idx) => {
    const id = `rec-aiml-${String(counter++).padStart(3, "0")}`;
    const wordCount = speech.split(/\s+/).length;
    const estimatedDuration = Math.max(4, Math.round(wordCount * 0.45));
    const emotion = idx % 5 === 4 ? "festive" : CATEGORY_EMOTIONS[category] || "christmas";
    return {
      id,
      category,
      emotion,
      display,
      speech,
      estimatedDuration,
    };
  })
);
