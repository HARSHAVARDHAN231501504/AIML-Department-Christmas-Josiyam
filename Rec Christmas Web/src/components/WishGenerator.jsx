import React, { useState } from "react";
import { Check, Copy, RefreshCw, Share2, Sparkles, Volume2 } from "lucide-react";

const WISH_TEMPLATES = {
  "For Friends": [
    {
      display:
        "Ohh! Ohhh! Ohh! Hey bestie! May this Christmas strengthen our friendship and bring you endless laughs, warm memories, and huge wins!",
      speech:
        "ஓஹோ! என் அன்பான நண்பா, இந்த கிறிஸ்துமஸ் நம்ம நட்ப இன்னும் வலுப்படுத்தி நிறைய சிரிப்பையும் வெற்றியையும் கொண்டு வரட்டும்!",
    },
    {
      display:
        "To my awesome REC buddy who always has my back—Merry Christmas and Happy New Year with big cheers from Santa Aadhi!",
      speech:
        "எப்பவும் எனக்குப் பக்கபலமா இருக்குற என் அருமை நண்பனுக்கு சாண்டா ஆதியோட அன்பான கிறிஸ்துமஸ் அண்ட் புத்தாண்டு வாழ்த்துகள்!",
    },
    {
      display:
        "True friendship is worth more than any Secret Santa gift. Wishing you the happiest, brightest Christmas!",
      speech:
        "எந்தப் பரிசையும் விட உண்மையான நட்பு தான் ரொம்பப் பெருசு! உங்களுக்கு இனிய கிறிஸ்துமஸ் நல்வாழ்த்துகள்!",
    },
  ],
  "For Faculty": [
    {
      display:
        "Dear Professors! Thank you for lighting the path of knowledge and mentoring us—warmest Christmas wishes from your AIML family!",
      speech:
        "மதிப்பிற்குரிய பேராசிரியர் பெருமக்களே, அறிவு ஒளியை ஏற்றி எங்களை வழிநடத்துற உங்களுக்கு ஏ ஐ எம் எல் குடும்பத்தோட மனமார்ந்த கிறிஸ்துமஸ் வாழ்த்துகள்!",
    },
    {
      display:
        "Grateful to our caring faculty who mentor with warmth and patience. Wishing you peace, joy, and great health this Christmas!",
      speech:
        "பொறுமையோடும் அக்கறையோடும் வழிகாட்டுற எங்க ஆசிரியர்கள் எல்லாருக்கும் மகிழ்ச்சியும் நல்ல ஆரோக்கியமும் நிறைஞ்ச கிறிஸ்துமஸ் வாழ்த்துகள்!",
    },
    {
      display:
        "Your guidance and encouragement inspire us every day. Merry Christmas to you and your family!",
      speech:
        "உங்க வழிகாட்டுதலும் ஊக்கமும் தான் எங்க எல்லாருக்கும் பெரிய பலம்! உங்களுக்கும் உங்க குடும்பத்துக்கும் இனிய கிறிஸ்துமஸ் வாழ்த்துகள்!",
    },
  ],
  "For Family": [
    {
      display:
        "Dear family! May our home always stay blessed with love, peace, laughter, and great health this Christmas!",
      speech:
        "என் அன்புக் குடும்பத்தினரே, நம்ம வீடு எப்பவும் அன்பாலும் அமைதியாலும் சிரிப்பாலும் நிறைஞ்சிருக்க இனிய கிறிஸ்துமஸ் வாழ்த்துகள்!",
    },
    {
      display:
        "Heartfelt Christmas wishes to Mom, Dad, and everyone at home who fills life with warmth and support!",
      speech:
        "என் அம்மா, அப்பா, வீட்டுல இருக்குற எல்லாருக்கும் இதயம் கனிந்த கிறிஸ்துமஸ் வாழ்த்துகள்!",
    },
    {
      display:
        "May our home glow as brightly as Christmas lights with endless smiles and sweet holiday memories!",
      speech:
        "கிறிஸ்துமஸ் விளக்குகள் மாதிரி நம்ம வீடு எப்பவும் சிரிப்பாலும் இனிய நினைவுகளாலும் ஒளிரட்டும்!",
    },
  ],
  "For AIML Department": [
    {
      display:
        "Ohh! Ohhh! Ohh! Hey REC AIML family! Wishing our amazing faculty and colleagues breakthrough innovations, joyful teamwork, and bright milestones this Christmas!",
      speech:
        "ஓஹோ! ராஜலட்சுமி இன்ஜினியரிங் காலேஜ் ஏ ஐ எம் எல் குடும்பமே, நம்ம எல்லாருக்கும் புது சாதனைகளும் ஒற்றுமையும் மகிழ்ச்சியும் நிறைஞ்ச கிறிஸ்துமஸ் வாழ்த்துகள்!",
    },
    {
      display:
        "Like connected neural layers, let us build AI innovations that uplift people everywhere. Merry Christmas, AIML family!",
      speech:
        "நியூரல் நெட்வொர்க் அடுக்குகள் மாதிரி ஒண்ணா இணைஞ்சு மக்களுக்கு உதவுற நல்ல ஏ ஐ படைப்புகளை உருவாக்குவோம்! மெர்ரி கிறிஸ்துமஸ்!",
    },
    {
      display:
        "Dream boldly, collaborate warmly, and shine all year long! Happy Holidays, REC AIML!",
      speech:
        "பெரிதா கனவு காணுங்க, அன்பா இணைஞ்சு வேலை செய்யுங்க, வருஷம் முழுக்க ஜொலிங்க! ஹாப்பி ஹாலிடேஸ்!",
    },
  ],
  "Personal Motivation": [
    {
      display:
        "No matter what hurdles show up, you have what it takes to win. Let this Christmas spark fresh confidence in you!",
      speech:
        "எந்தத் தடை வந்தாலும் உங்களால ஜெயிக்க முடியும்! இந்த கிறிஸ்துமஸ் உங்களுக்குப் புது நம்பிக்கையையும் உற்சாகத்தையும் தரட்டும்!",
    },
    {
      display:
        "Every drop of effort you invest today will return as massive success tomorrow. Keep smiling and moving forward!",
      speech:
        "இன்னைக்கு நீங்க போடுற ஒவ்வொரு உழைப்பும் நாளைக்குப் பெரிய வெற்றியா திரும்பி வரும்! சிரிச்சிட்டே முன்னாடி போங்க!",
    },
    {
      display:
        "Your talent and kind heart will take you places. Celebrate this Christmas with pride and joy!",
      speech:
        "உங்க திறமையும் நல்ல மனசும் உங்கள பெரிய உயரத்துக்குக் கொண்டு போகும்! சந்தோஷத்தோட கிறிஸ்துமஸ் கொண்டாடுங்க!",
    },
  ],
};

const RECIPIENT_OPTIONS = Object.keys(WISH_TEMPLATES);

export default function WishGenerator({ onListenWish }) {
  const [selectedType, setSelectedType] = useState(RECIPIENT_OPTIONS[0]);
  const [wishIndex, setWishIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState("");

  const options = WISH_TEMPLATES[selectedType];
  const currentWish = options[wishIndex % options.length];

  const handleNextWish = () => {
    setCopied(false);
    setShareNote("");
    setWishIndex((prev) => (prev + 1) % options.length);
  };

  const handleSelectType = (type) => {
    setSelectedType(type);
    setWishIndex(0);
    setCopied(false);
    setShareNote("");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentWish.display);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShareNote("Unable to copy automatically; please copy the message manually.");
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "REC AIML Christmas Wish",
          text: currentWish.display,
        });
        return;
      }
      await handleCopy();
      setShareNote("Direct share unavailable—wish copied to your clipboard!");
    } catch {
      // User cancelled share
    }
  };

  return (
    <section id="wish-generator" className="festive-glass rounded-3xl p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-amber-300 sm:text-xl">
          <Sparkles className="h-5 w-5 text-amber-300" />
          <span>✨ Christmas Wish Generator (Santa Claus Voice)</span>
        </h2>
        <p className="text-xs text-amber-100/80 sm:text-sm">
          Choose who you are sending wishes to, then copy, share, or listen in Aadhi Santa&apos;s voice.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {RECIPIENT_OPTIONS.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => handleSelectType(type)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
              selectedType === type
                ? "border-amber-300 bg-red-700 text-white shadow"
                : "border-white/15 bg-black/30 text-amber-100/85 hover:bg-white/10"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="mb-4 rounded-2xl border border-amber-400/35 bg-gradient-to-br from-red-950/60 via-black/45 to-emerald-950/60 p-4 sm:p-5">
        <p className="text-sm font-medium leading-relaxed text-amber-50 sm:text-base">
          {currentWish.display}
        </p>
      </div>

      {shareNote && <p className="mb-3 text-xs text-emerald-200">{shareNote}</p>}

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? "Copied!" : "Copy Wish"}</span>
        </button>

        <button
          type="button"
          onClick={() => onListenWish(currentWish, selectedType)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-700/85 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
        >
          <Volume2 className="h-4 w-4" />
          <span>Listen in Santa Voice</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-xl border border-purple-300/40 bg-purple-800/80 px-4 py-2 text-xs font-bold text-white transition hover:bg-purple-700"
        >
          <Share2 className="h-4 w-4" />
          <span>Share</span>
        </button>

        <button
          type="button"
          onClick={handleNextWish}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-600/90 px-4 py-2 text-xs font-bold text-white transition hover:bg-amber-500"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Generate Another</span>
        </button>
      </div>
    </section>
  );
}
