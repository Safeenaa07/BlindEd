import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const LANG_CONFIG = {
  en: { tts: "en-US", stt: "en-US", label: "English" },
  ta: { tts: "ta-IN", stt: "ta-IN", label: "தமிழ்" },
  hi: { tts: "hi-IN", stt: "hi-IN", label: "हिन्दी" },
};

const SUBJECTS = {
  maths: {
    name: { en: "Mathematics", ta: "கணிதம்", hi: "गणित" },
    // 10-line-ish paragraph (kept short lines)
    lesson: {
      en:
        "Mathematics studies numbers, patterns and shapes. It teaches counting and calculation. " +
        "Students learn addition, subtraction, multiplication and division. Geometry explains shapes and space. " +
        "Algebra uses symbols to solve problems and find unknown values. Maths helps make decisions and plan. " +
        "It is used in shopping, time, money and building. Maths develops logic and careful thinking. " +
        "Practice improves speed and accuracy. Mathematics is a foundation for many careers.",
      ta: "கணிதம் என்பது எண்கள் மற்றும் வடிவங்களின் ஆய்வு. இது கணக்குப்பாடு மற்றும் பிரச்சனைகள் தீர்ப்பை கற்பிக்கிறது. ",
      hi: "गणित संख्याओं, पैटर्न और आकृतियों का अध्ययन है। यह जोड़, घटाना, गुणा और भाग सिखाता है।",
    },
    quiz: [
      {
        q: {
          en: "What is 2 + 2?",
          ta: "2 + 2 எவ்வளவு?",
          hi: "2 + 2 कितना होता है?",
        },
        opts: ["4", "3"],
        ans: "4",
      },
      {
        q: {
          en: "Which shape has 3 sides?",
          ta: "3 பக்கங்கள் கொண்ட வடிவம்?",
          hi: "किस आकृति में 3 भुजाएँ होती हैं?",
        },
        opts: ["Triangle", "Square"],
        ans: "triangle",
      },
      {
        q: {
          en: "Numbers used for counting are called?",
          ta: "எண்ணிக்கைக்கு பயன்படுத்தப்படும் எண்கள்?",
          hi: "गिनती के लिए कौन सी संख्याएँ होती हैं?",
        },
        opts: ["Natural numbers", "Odd numbers"],
        ans: "natural",
      },
    ],
  },

  science: {
    name: { en: "Science", ta: "அறிவியல்", hi: "विज्ञान" },
    lesson: {
      en:
        "Science helps us understand the world. It studies plants, animals, air and water. " +
        "Science includes biology, chemistry and physics. Experiments help find answers. " +
        "We learn about energy, motion and matter. Science helps build medicine and tools. " +
        "Observation and curiosity are important skills in science. It improves problem solving. " +
        "Science explains many daily phenomena like weather. It supports technology and health.",
      ta: "அறிவியல் உலகத்தைப் புரிந்துகொள்ள உதவுகிறது. இது தாவரங்கள் மற்றும் விலங்குகளை பற்றி கற்றுக் கொடுக்கிறது.",
      hi: "विज्ञान हमें दुनिया को समझने में मदद करता है। यह पौधों, जानवरों और प्रकृति का अध्ययन करता है।",
    },
    quiz: [
      {
        q: {
          en: "Plants make food using?",
          ta: "தாவரங்கள் எந்தத்தைப் பயன்படுத்தி உணவு உருவாக்குகின்றன?",
          hi: "पौधे भोजन किससे बनाते हैं?",
        },
        opts: ["Sunlight", "Moonlight"],
        ans: "sunlight",
      },
      {
        q: {
          en: "Humans breathe which gas?",
          ta: "மனிதர்கள் எந்த வாயுவை சுவாசிக்கிறார்கள்?",
          hi: "मनुष्य कौन-सा गैस सांस लेते हैं?",
        },
        opts: ["Oxygen", "Carbon dioxide"],
        ans: "oxygen",
      },
      {
        q: {
          en: "Water freezes at what temperature?",
          ta: "தண்ணீர் எந்த வெப்பநிலைக்கு உறையிறது?",
          hi: "पानी किस तापमान पर जमता है?",
        },
        opts: ["0°C", "100°C"],
        ans: "0",
      },
    ],
  },

  computer: {
    name: {
      en: "Computer Science",
      ta: "கணினி அறிவியல்",
      hi: "कंप्यूटर विज्ञान",
    },
    lesson: {
      en:
        "Computer Science studies computers, coding and data. It teaches how software works. " +
        "Programming tells computers what to do. Data is stored and processed in systems. " +
        "Networks connect devices to share information. Security keeps systems safe from attacks. " +
        "Applications include websites, apps and games. AI makes machines perform smart tasks. " +
        "Learning coding builds problem solving and logic. Computer skills are widely used.",
      ta: "கணினி அறிவியல் கணினிகள் மற்றும் நிரலாக்கம் பற்றி கற்பிக்கிறது.",
      hi: "कंप्यूटर विज्ञान कंप्यूटर, प्रोग्रामिंग और डेटा का अध्ययन है।",
    },
    quiz: [
      {
        q: {
          en: "CPU is the?",
          ta: "CPU என்பது எது?",
          hi: "CPU क्या होता है?",
        },
        opts: ["Brain of the computer", "Monitor"],
        ans: "brain",
      },
      {
        q: {
          en: "Which stores data?",
          ta: "எது தரவை சேமிக்கிறது?",
          hi: "कौन सा डेटा स्टोर करता है?",
        },
        opts: ["Hard disk", "Keyboard"],
        ans: "hard",
      },
      {
        q: {
          en: "Which is an output device?",
          ta: "வெளியீட்டு சாதனம் எது?",
          hi: "कौन सा आउटपुट डिवाइस है?",
        },
        opts: ["Speaker", "Mouse"],
        ans: "speaker",
      },
    ],
  },

  history: {
    name: { en: "History", ta: "வரலாறு", hi: "इतिहास" },
    lesson: {
      en:
        "History studies past events and civilizations. It teaches how people lived long ago. " +
        "We learn about kings, inventions and important discoveries. History explains social change. " +
        "Monuments and artifacts give evidence of the past. History helps us learn from mistakes. " +
        "It builds cultural identity and respect. Understanding the past shapes our future. " +
        "History improves critical thinking and memory.",
      ta: "வரலாறு முந்தைய நிகழ்வுகளைப் பற்றி கற்றுக் கொடுக்கிறது.",
      hi: "इतिहास हमें पुराने समय के बारे में सिखाता है।",
    },
    quiz: [
      {
        q: {
          en: "History studies which events?",
          ta: "வரலாறு எந்த நிகழ்வுகளைப் படிக்கிறது?",
          hi: "इतिहास किस घटनाओं का अध्ययन करता है?",
        },
        opts: ["Past events", "Future events"],
        ans: "past",
      },
      {
        q: {
          en: "What gives evidence of past?",
          ta: "முந்தைய காலத்தின் சான்றுகள் என்ன?",
          hi: "अतीत के प्रमाण कौन देते हैं?",
        },
        opts: ["Monuments", "Television"],
        ans: "monuments",
      },
      {
        q: {
          en: "History helps build what?",
          ta: "வரலாறு எதை உருவாக்க உதவுகிறது?",
          hi: "इतिहास क्या बनाता है?",
        },
        opts: ["Cultural identity", "Weather"],
        ans: "cultural",
      },
    ],
  },

  geography: {
    name: { en: "Geography", ta: "புவியியல்", hi: "भूगोल" },
    lesson: {
      en:
        "Geography studies Earth, maps and environments. It teaches about landforms and climate. " +
        "We learn locations, countries and natural resources. Geography explains weather and ecosystems. " +
        "It helps understand natural disasters and safety. Geography guides planning and travel. " +
        "Studying maps builds navigation skills. Geography supports conservation of nature. " +
        "It connects humans with the environment.",
      ta: "புவியியல் பூமி மற்றும் சுற்றுச்சூழலைப் பற்றி கற்றுக் கொடுக்கிறது.",
      hi: "भूगोल पृथ्वी और वातावरण का अध्ययन है।",
    },
    quiz: [
      {
        q: {
          en: "What studies Earth and maps?",
          ta: "எது பூமி மற்றும் வரைபடங்களை படிக்கிறது?",
          hi: "कौन सी विषय पृथ्वी और मानचित्र का अध्ययन करता है?",
        },
        opts: ["Geography", "History"],
        ans: "geography",
      },
      {
        q: {
          en: "What shows direction?",
          ta: "திசையை எது காட்டுகிறது?",
          hi: "दिशा क्या दिखाती है?",
        },
        opts: ["Compass", "Album"],
        ans: "compass",
      },
      {
        q: {
          en: "What helps navigation?",
          ta: "ஏது வழிசெறுப்பை உதவுகிறது?",
          hi: "क्या नेविगेशन में मदद करता है?",
        },
        opts: ["Maps", "Paintings"],
        ans: "maps",
      },
    ],
  },
};

function useSpeechRecognition(lang) {
  const createRecognition = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    const r = new SR();
    r.lang = lang;
    r.interimResults = false;
    r.maxAlternatives = 1;
    return r;
  };
  return createRecognition;
}

export default function App() {
  const [language, setLanguage] = useState("en");
  const [phase, setPhase] = useState("menu"); // menu | lesson | quiz | done
  const [subjectKey, setSubjectKey] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [statusText, setStatusText] = useState(
    "Voice-first: say a language (English / Tamil / Hindi)"
  );

  const recognitionFactory = useRef(
    useSpeechRecognition(LANG_CONFIG[language].stt)
  );
  // ensure factory updates when language changes:
  useEffect(() => {
    recognitionFactory.current = useSpeechRecognition(
      LANG_CONFIG[language].stt
    );
  }, [language]);

  // wrapper for TTS that returns a Promise and resolves on end
  const speakPromise = (text, langTag = LANG_CONFIG[language].tts) =>
    new Promise((resolve) => {
      if (!window.speechSynthesis) {
        // fallback: update status and resolve
        setStatusText(text);
        return resolve();
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = langTag;
      u.rate = 0.95;
      u.onend = () => resolve();
      window.speechSynthesis.speak(u);
    });

  // listen once and return transcript through callback, with error handling
  const listenOnce = (callback, langTag = LANG_CONFIG[language].stt) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      speakPromise(
        language === "en"
          ? "Speech recognition not supported in this browser. Please use Chrome."
          : language === "ta"
          ? "இந்த உலாவியில் உரை அறிதல் ஆதரிக்கப்படவில்லை. Chrome பயன்படுத்தவும்."
          : "इस ब्राउज़र में भाषण मान्यता समर्थित नहीं है। कृपया Chrome का उपयोग करें।"
      );
      return;
    }
    const r = new SR();
    r.lang = langTag;
    r.interimResults = false;
    r.maxAlternatives = 1;

    r.onstart = () => {
      setStatusText("Listening...");
    };

    r.onerror = (e) => {
      console.error("STT error", e);
      setStatusText("Could not hear. Try again.");
      speakPromise(
        language === "en"
          ? "I didn't hear that. Please try again."
          : language === "ta"
          ? "கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்."
          : "सुन नहीं पाया। कृपया फिर से प्रयास करें।"
      );
    };

    r.onresult = (event) => {
      const text = event.results[0][0].transcript.toLowerCase();
      setStatusText("Heard: " + text);
      callback && callback(text);
    };

    r.onend = () => {
      // nothing — callback handles flow
    };

    try {
      r.start();
    } catch (err) {
      console.error("recognition start error", err);
    }
  };

  // Top-level flows: menu -> lesson -> quiz -> done (restart)
  const runMenu = async () => {
    await speakPromise(
      language === "en"
        ? "Welcome to BlindEd. Say a language name to change language, or say a subject to start. For example say English, Tamil, Hindi, or say Maths, Science, Computer, History, Geography."
        : language === "ta"
        ? "BlindEd-க்கு வரவேற்கிறோம். ஒரு மொழியை சொல்லவும் அல்லது ஒரு பாடத்தைத் தெரிவுசெய்யவும். உதாரணமாக: கணிதம், அறிவியல், கணினி, வரலாறு, புவியியல்."
        : "BlindEd में आपका स्वागत है। एक भाषा कहें या एक विषय चुनें। उदाहरण: गणित, विज्ञान, कंप्यूटर, इतिहास, भूगोल."
    );

    // Wait for command: either language or subject
    listenOnce((text) => {
      // check language names first
      if (text.includes("english") || text.includes("en")) {
        setLanguage("en");
        setStatusText("Language set to English");
        speakPromise("Language changed to English");
        // continue listening for subject
        setTimeout(runMenu, 700);
        return;
      }
      if (
        text.includes("tamil") ||
        text.includes("தமிழ்") ||
        text.includes("ta")
      ) {
        setLanguage("ta");
        setStatusText("மொழி தமிழாக மாற்றப்பட்டது");
        speakPromise("மொழி தமிழாக மாற்றப்பட்டது");
        setTimeout(runMenu, 700);
        return;
      }
      if (
        text.includes("hindi") ||
        text.includes("हिन्दी") ||
        text.includes("hi")
      ) {
        setLanguage("hi");
        setStatusText("Language changed to Hindi");
        speakPromise("भाषा हिंदी में बदल दी गई है");
        setTimeout(runMenu, 700);
        return;
      }

      // check subjects
      const candidates = Object.keys(SUBJECTS);
      for (const key of candidates) {
        const names = SUBJECTS[key].name[language]
          ? SUBJECTS[key].name[language].toLowerCase()
          : SUBJECTS[key].name.en.toLowerCase();
        // also match English name as fallback
        if (text.includes(names.toLowerCase()) || text.includes(key)) {
          setSubjectKey(key);
          setPhase("lesson");
          setQIndex(0);
          setStatusText(
            "Selected subject: " + SUBJECTS[key].name[language] ||
              SUBJECTS[key].name.en
          );
          return;
        }
      }

      // not understood — prompt again
      speakPromise(
        language === "en"
          ? "I did not understand. Please say a subject like Maths or Science, or say English, Tamil, Hindi to change language."
          : language === "ta"
          ? "புரியவில்லை. கணிதம் அல்லது அறிவியல் போன்ற பாடத்தை சொல்லவும் அல்லது மொழியை மாற்ற தமிழ்/ஆங்கிலம்/இந்தி சொல்லவும்."
          : "समझ नहीं पाया। कृपया गणित या विज्ञान जैसे विषय कहें, या भाषा बदलने के लिए English/Tamil/Hindi कहें।"
      );
      setTimeout(runMenu, 700);
    }, LANG_CONFIG[language].stt);
  };

  // lesson flow
  const runLesson = async (key) => {
    setPhase("lesson");
    setStatusText("Reading lesson...");
    const lessonText =
      SUBJECTS[key].lesson[language] || SUBJECTS[key].lesson.en;
    await speakPromise(
      `${SUBJECTS[key].name[language] || SUBJECTS[key].name.en}.`
    );
    await speakPromise(lessonText, LANG_CONFIG[language].tts);

    // after lesson, ask to start quiz or repeat
    await speakPromise(
      language === "en"
        ? "Lesson completed. Say start quiz to begin, or say repeat to hear again, or say menu to choose another subject."
        : language === "ta"
        ? "பாடம் முடிந்தது. தொடர தொடர் கூறு அல்லது மீண்டும் கேட்க 'மீண்டும்' சொல்லவும்."
        : "पाठ पूरा हुआ। क्विज़ शुरू करने के लिए 'स्टार्ट क्विज' कहें या फिर से सुनने के लिए 'रिपीट' कहें।"
    );

    listenOnce((text) => {
      if (
        text.includes("start") ||
        text.includes("quiz") ||
        text.includes("start quiz") ||
        text.includes("start the quiz")
      ) {
        setPhase("quiz");
        setQIndex(0);
      } else if (text.includes("repeat") || text.includes("again")) {
        // replay lesson
        runLesson(key);
      } else if (text.includes("menu") || text.includes("back")) {
        setPhase("menu");
        setSubjectKey(null);
        setTimeout(runMenu, 500);
      } else {
        speakPromise(
          language === "en"
            ? "Please say start quiz, repeat, or menu."
            : language === "ta"
            ? "தயவு செய்து 'start quiz', 'repeat' அல்லது 'menu' சொல்லவும்."
            : "कृपया 'start quiz', 'repeat' या 'menu' कहें।"
        );
        setTimeout(() => runLesson(key), 700);
      }
    }, LANG_CONFIG[language].stt);
  };

  // quiz step: ask current question and listen
  const runQuizQuestion = async () => {
    if (!subjectKey) return setPhase("menu");
    const quiz = SUBJECTS[subjectKey].quiz;
    if (qIndex >= quiz.length) {
      setPhase("done");
      return;
    }
    const item = quiz[qIndex];
    const Qtext = item.q[language] || item.q.en;
    const opt1 = item.opts[0];
    const opt2 = item.opts[1];

    await speakPromise(
      `Question ${qIndex + 1}. ${Qtext}`,
      LANG_CONFIG[language].tts
    );
    await speakPromise(
      `Option one: ${opt1}. Option two: ${opt2}.`,
      LANG_CONFIG[language].tts
    );

    listenOnce((text) => {
      // check by option number words or option content
      if (
        text.includes("one") ||
        text.includes("option one") ||
        text.includes(opt1.toLowerCase())
      ) {
        // chosen opt1
        if (
          item.ans &&
          item.ans.toLowerCase().includes(opt1.toLowerCase().slice(0, 3))
        ) {
          speakPromise(
            language === "en"
              ? "Correct."
              : language === "ta"
              ? "தீர்கிறது."
              : "सही जवाब।"
          );
          setQIndex((i) => i + 1);
        } else {
          speakPromise(
            language === "en"
              ? "Incorrect. Try again."
              : language === "ta"
              ? "தவறு. மறுபடி முயற்சிக்கவும்."
              : "गलत। फिर से कोशिश करें।"
          );
        }
      } else if (
        text.includes("two") ||
        text.includes("option two") ||
        text.includes(opt2.toLowerCase())
      ) {
        // chosen opt2
        if (
          item.ans &&
          item.ans.toLowerCase().includes(opt2.toLowerCase().slice(0, 3))
        ) {
          speakPromise(
            language === "en"
              ? "Correct."
              : language === "ta"
              ? "தீர்கிறது."
              : "सही जवाब।"
          );
          setQIndex((i) => i + 1);
        } else {
          speakPromise(
            language === "en"
              ? "Incorrect. Try again."
              : language === "ta"
              ? "தவறு. மறுபடி முயற்சிக்கவும்."
              : "गलत। फिर से कोशिश करें।"
          );
        }
      } else {
        // try matching answer words anywhere
        const ans = item.ans.toLowerCase();
        if (
          text.includes(ans) ||
          (ans.length > 2 && text.includes(ans.slice(0, 3)))
        ) {
          speakPromise(
            language === "en"
              ? "Correct."
              : language === "ta"
              ? "தீர்கிறது."
              : "सही जवाब।"
          );
          setQIndex((i) => i + 1);
        } else {
          speakPromise(
            language === "en"
              ? "I did not understand. Please say option one or option two."
              : language === "ta"
              ? "புரியவில்லை. 'ஒப்ஷன் ஒன்று' அல்லது 'ஒப்ஷன் இரண்டு' சொல்லவும்."
              : "समझ नहीं पाया। 'option one' या 'option two' कहें।"
          );
        }
      }
    }, LANG_CONFIG[language].stt);
  };

  // start menu when app mounts or language changes and when returning to menu
  useEffect(() => {
    setStatusTextAndSpeak("Ready. Say a language or subject to begin.");
    // automatically start listening for the menu flow
    setTimeout(runMenu, 600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  // drive quiz when phase changes to quiz or qIndex increments
  useEffect(() => {
    if (phase === "lesson" && subjectKey) {
      runLesson(subjectKey);
    }
    if (phase === "quiz") {
      runQuizQuestion();
    }
    if (phase === "done") {
      (async () => {
        await speakPromise(
          language === "en"
            ? "Quiz completed. Say restart to return to menu."
            : language === "ta"
            ? "குழாய் முடிந்தது. 'restart' சொல்லி மெனுவுக்கு திரும்பவும்."
            : "क्विज़ पूरा हुआ। 'restart' कहें मेन्यू पर लौटने के लिए।"
        );
        listenOnce((text) => {
          if (
            text.includes("restart") ||
            text.includes("menu") ||
            text.includes("start over")
          ) {
            setPhase("menu");
            setSubjectKey(null);
            setQIndex(0);
            setTimeout(runMenu, 500);
          } else {
            speakPromise(
              language === "en"
                ? "Say restart to go menu."
                : language === "ta"
                ? "மெனுவிற்கு திரும்ப 'restart' சொல்லவும்."
                : "मेन्यू पर जाने के लिए 'restart' कहें।"
            );
          }
        }, LANG_CONFIG[language].stt);
      })();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, qIndex, subjectKey]);

  function setStatusTextAndSpeak(text) {
    setStatusText(text);
    speakPromise(text);
  }

  // small UI controls for debugging or sighted helpers — but voice-first remains primary.
  return (
    <div className="app-root" role="application" aria-live="polite">
      <header className="app-header">
        <h1>BlindEd — Voice-First Learning</h1>
        <p className="lead">Speak to navigate. Recommended: Chrome + headset</p>
      </header>

      <main className="app-main">
        <div className="panel">
          <div className="status">Status: {phase}</div>
          <div className="status">Language: {LANG_CONFIG[language].label}</div>
          <div className="status">
            Subject:{" "}
            {subjectKey
              ? SUBJECTS[subjectKey].name[language] ||
                SUBJECTS[subjectKey].name.en
              : "None"}
          </div>
          <div className="status">
            Question: {phase === "quiz" ? qIndex + 1 : "-"}
          </div>
        </div>

        <div className="controls">
          <div className="row">
            <button
              className="big"
              onClick={() => {
                setLanguage("en");
                speakPromise("Language changed to English");
              }}
            >
              English
            </button>
            <button
              className="big"
              onClick={() => {
                setLanguage("ta");
                speakPromise("மொழி தமிழாக மாற்றப்பட்டது");
              }}
            >
              தமிழ்
            </button>
            <button
              className="big"
              onClick={() => {
                setLanguage("hi");
                speakPromise("भाषा हिंदी में बदल दी गई है");
              }}
            >
              हिन्दी
            </button>
          </div>

          <div className="row">
            <button className="big" onClick={() => setPhase("menu")}>
              Go to Menu
            </button>
            <button
              className="big"
              onClick={() => {
                if (subjectKey) runLesson(subjectKey);
                else runMenu();
              }}
            >
              Read Lesson
            </button>
            <button
              className="big"
              onClick={() => {
                if (subjectKey) {
                  setPhase("quiz");
                }
              }}
            >
              Start Quiz
            </button>
          </div>

          <div className="subject-list" aria-hidden={false}>
            {Object.keys(SUBJECTS).map((k) => {
              const label = SUBJECTS[k].name[language] || SUBJECTS[k].name.en;
              return (
                <button
                  key={k}
                  className="subject"
                  onClick={() => {
                    setSubjectKey(k);
                    setPhase("lesson");
                    setQIndex(0);
                    speakPromise(`Selected ${label}`);
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="screen-reader">
          <p aria-live="polite">{statusText}</p>
        </div>
      </main>

      <footer className="app-footer">
        <small>
          Voice-first prototype — speak clearly. Supports English, Tamil, Hindi.
        </small>
      </footer>
    </div>
  );
}
