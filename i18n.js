(() => {
  "use strict";

  const STORAGE_KEY = "ht_web_lang_v1";
  const SUPPORTED = new Set(["en", "hi", "gu"]);

  const UI = {
    en: {
      pageTitle: "Hacking Tools Lab — Authorized Security Toolkit",
      brandBadge: "Web Console",
      labReady: "LAB READY · Authorized Only",
      safeTooltip: "Offline reference & roadmaps. Commands are copy-only for authorized targets.",
      tabCatalog: "Catalog",
      tabRecommender: "Recommender",
      tabRoadmap: "Roadmap",
      tabCommands: "Commands",
      tabNotes: "Notes & Report",
      splashKicker: "[ INITIALIZING ENVIRONMENT ]",
      splashMain: "WELCOME TO HACKING TOOLS LAB",
      splashSub: "AUTHORIZED SECURITY TESTING · ROADMAPS · 215+ TOOLS",
      splashCreditBy: "Built by",
      splashSkip: "Skip ↵",
      categories: "Categories",
      reset: "Reset",
      allCategories: "All Categories",
      quickFilters: "Quick Filters",
      hasUsage: "Has usage cheatsheet",
      hasInstall: "Has install commands",
      favOnly: "Favorites only",
      popularTags: "Popular Tags",
      searchPlaceholder: "Search 215+ tools by name, tag, command, or description… (Press / to focus)",
      labTarget: "Lab Target:",
      targetPlaceholder: "e.g. 10.10.10.5",
      showingTools: "Showing {n} of {t} tools",
      metaSummary: "{c} categories · {t} tools · {g} tags · {u} cheatsheets",
      noMatchTitle: "No matching tools found",
      noMatchDesc: "Try a broader keyword, clear a tag filter, or ask the",
      emptyCardDesc: "Open tool card for links, tags, and reference details.",
      cmdsBadge: "{n} cmds",
      installBadge: "install",
      errorFixesBadge: "error fixes",
      recTitle: "Smart Tool Recommender",
      recDesc: "Describe what you want to do on your authorized lab target in plain English. Scoring runs 100% locally against the catalog, tags, and cheatsheets.",
      recPlaceholder: "Example: find subdomains of a domain, scan open ports, crack a hash, analyze pcap…",
      recBtn: "Find Tools",
      recEmptyPrompt: "Enter a goal above or click one of the example chips.",
      recNoMatch: "No direct match",
      recNoMatchHint: "Try simpler terms like ports, subdomain, hash, osint, pcap, or mobile.",
      scoreLabel: "score",
      recChips: [
        ["scan open ports and detect services", "scan open ports"],
        ["find subdomains and DNS records", "find subdomains"],
        ["identify and crack password hashes", "crack hashes"],
        ["analyze pcap network traffic forensics", "analyze pcap"],
        ["find secrets in git repository", "git secrets"],
        ["web directory fuzzing enumeration", "web fuzzing"],
        ["osint username email lookup", "osint email"],
        ["android mobile apk security analysis", "mobile apk"],
      ],
      rmTitle: "Career & Learning Roadmaps",
      rmBadge: "roadmap.sh style",
      rmDesc: "Simple step-by-step future guides — see what to learn, how to prepare for jobs, and where each path can take you.",
      rmGuideSuffix: "Step-by-Step Guide",
      rmGoal: "GOAL",
      rmWhereToGo: "WHERE YOU CAN GO",
      rmJobsTitle: "Future Job Roles & Career Paths",
      rmJobsTitleWarn: "Safe & Legal Career Alternatives",
      rmNotice: "Notice:",
      rmCompareTitle: "White Hat vs Grey Hat vs Black Hat (Easy Comparison)",
      rmColType: "Type",
      rmColPerm: "Permission?",
      rmColGoal: "Goal",
      rmColLegal: "Legal Status",
      rmCertsTitle: "Recommended Certifications & Learning Path",
      cmdTitle: "Complete Tool Commands & Troubleshooting Guide",
      cmdDesc: "Every tool from the catalog with exact commands, how it works, and what to do when errors happen — strictly for authorized lab targets.",
      expandVisible: "Expand Visible",
      collapseAll: "Collapse All",
      cmdSearchPlaceholder: "Search tool name, command, tag, or error fix (e.g. nmap, go install, permission denied)…",
      targetShort: "Target:",
      onlyCheatsheet: "Has cheatsheet only",
      onlyInstall: "Has install cmd only",
      cmdCount: "Showing {n} of {t} tools with commands & error fixes",
      cmdNoMatch: "No matching tools",
      cmdNoMatchHint: "Try another keyword like nmap, go install, permission, or python.",
      cmdSec1: "1. How It Works (What does this tool do?)",
      cmdSec2: "2. Install & Run Commands",
      cmdSec3: "3. Practical Usage Commands",
      cmdSec4: "4. Common Errors & Fix (What to do on errors?)",
      cmdSec5: "🛡 Lab-Safe Notes",
      cmdInstallLabel: "Install",
      cmdCloneLabel: "Clone from upstream GitHub",
      cmdNoInstall: "No automated install command — open the project page or run directly if pre-installed on Kali.",
      cmdRunLabel: "Run / Verify",
      cmdNoUsage: "No curated cheatsheet yet — start safely with the tool's --help flag or official documentation.",
      cmdDocsLink: "↗ Official Project / Docs",
      copy: "Copy",
      copied: "Copied!",
      copiedToast: "Copied to clipboard",
      notesAddTitle: "Add Finding / Note",
      notesAddDesc: "Stored only in your browser's localStorage. Great for authorized labs, CTFs, and bug-bounty notes.",
      noteTitleLbl: "Title *",
      noteTitlePh: "e.g. Exposed .git directory on staging",
      noteTargetLbl: "Target / Scope",
      noteTargetPh: "e.g. https://lab.example.com",
      noteSeverityLbl: "Severity",
      noteToolLbl: "Tool Used",
      noteToolPh: "e.g. nmap, ffuf, httpx",
      noteDescLbl: "Description & Impact",
      noteDescPh: "What was observed and why it matters…",
      noteEvLbl: "Evidence / Command Output",
      noteEvPh: "Paste sanitized command or output snippet…",
      saveFinding: "Save Finding",
      savedFindings: "Saved Findings",
      exportMd: "Export Markdown",
      exportJson: "Export JSON",
      clearAll: "Clear All",
      notesEmpty: "No findings saved yet. Add authorized lab notes on the left.",
      findingSaved: "Finding saved locally",
      noNotesExport: "No findings to export",
      notesCleared: "All notes cleared",
      sevInfo: "Info",
      sevLow: "Low",
      sevMedium: "Medium",
      sevHigh: "High",
      sevCritical: "Critical",
      modalFav: "☆ Favorite",
      modalFaved: "★ Favorited",
      modalNoDesc: "No description provided in the catalog.",
      modalOfficial: "↗ Official Project Page",
      modalInstallTitle: "Install Commands",
      modalInstallHint: "(Linux / Kali / macOS)",
      modalRunTitle: "Run Commands",
      modalUsageTitle: "Usage Cheatsheet",
      modalTargetApplied: "Target applied: {t}",
      modalTargetHint: "Set 'Lab Target' in search bar to auto-fill commands",
      modalLabNotesTitle: "🛡 Lab-Safe Notes",
      footerAuth: "Authorized Testing & Education Only",
      footerSearch: "Search",
      footerClose: "Close",
      hasCheatsheetChip: "Has cheatsheet ✕",
      hasInstallChip: "Has install ✕",
      favoritesChip: "Favorites ✕",
    },

    hi: {
      pageTitle: "Hacking Tools Lab — अधिकृत सुरक्षा टूलकिट",
      brandBadge: "वेब कंसोल",
      labReady: "लैब तैयार · केवल अधिकृत उपयोग",
      safeTooltip: "ऑफ़लाइन रेफ़रेंस और रोडमैप। कमांड केवल कॉपी करने और अधिकृत लैब के लिए हैं।",
      tabCatalog: "कैटलॉग",
      tabRecommender: "सिफ़ारिशें",
      tabRoadmap: "रोडमैप",
      tabCommands: "कमांड",
      tabNotes: "नोट्स और रिपोर्ट",
      splashKicker: "[ सिस्टम तैयार हो रहा है ]",
      splashMain: "WELCOME TO HACKING TOOLS LAB",
      splashSub: "अधिकृत सुरक्षा परीक्षण · रोडमैप · 215+ टूल्स",
      splashCreditBy: "निर्माता:",
      splashSkip: "छोड़ें ↵",
      categories: "श्रेणियाँ",
      reset: "रीसेट",
      allCategories: "सभी श्रेणियाँ",
      quickFilters: "त्वरित फ़िल्टर",
      hasUsage: "यूज़ेज चीटशीट उपलब्ध",
      hasInstall: "इंस्टॉल कमांड उपलब्ध",
      favOnly: "केवल पसंदीदा",
      popularTags: "लोकप्रिय टैग्स",
      searchPlaceholder: "नाम, टैग, कमांड या विवरण से 215+ टूल्स खोजें… (/ दबाएं)",
      labTarget: "लैब टारगेट:",
      targetPlaceholder: "जैसे 10.10.10.5",
      showingTools: "{t} में से {n} टूल्स दिख रहे हैं",
      metaSummary: "{c} श्रेणियाँ · {t} टूल्स · {g} टैग्स · {u} चीटशीट",
      noMatchTitle: "कोई मिलता हुआ टूल नहीं मिला",
      noMatchDesc: "कोई आसान शब्द आज़माएं, टैग फ़िल्टर हटाएं, या पूछें",
      emptyCardDesc: "लिंक, टैग्स और विवरण देखने के लिए टूल कार्ड खोलें।",
      cmdsBadge: "{n} कमांड",
      installBadge: "इंस्टॉल",
      errorFixesBadge: "एरर समाधान",
      recTitle: "स्मार्ट टूल सिफ़ारिशें",
      recDesc: "बताएं कि आप अपने अधिकृत लैब टारगेट पर क्या करना चाहते हैं। स्कोरिंग 100% आपके ब्राउज़र में होती है।",
      recPlaceholder: "उदाहरण: find subdomains, scan open ports, crack hash, analyze pcap…",
      recBtn: "टूल्स खोजें",
      recEmptyPrompt: "ऊपर अपना लक्ष्य लिखें या नीचे दिए गए उदाहरण चुनें।",
      recNoMatch: "सीधा मिलान नहीं मिला",
      recNoMatchHint: "आसान शब्द आज़माएं जैसे ports, subdomain, hash, osint, pcap या mobile।",
      scoreLabel: "स्कोर",
      recChips: [
        ["scan open ports and detect services", "ओपन पोर्ट स्कैन"],
        ["find subdomains and DNS records", "सबडोमेन खोजें"],
        ["identify and crack password hashes", "हैश पहचान / क्रैक"],
        ["analyze pcap network traffic forensics", "PCAP विश्लेषण"],
        ["find secrets in git repository", "Git सीक्रेट्स"],
        ["web directory fuzzing enumeration", "वेब फ़ज़िंग"],
        ["osint username email lookup", "OSINT ईमेल"],
        ["android mobile apk security analysis", "मोबाइल APK जांच"],
      ],
      rmTitle: "करियर और लर्निंग रोडमैप",
      rmBadge: "roadmap.sh स्टाइल",
      rmDesc: "आसान चरण-दर-चरण भविष्य गाइड — जानें क्या सीखना है, नौकरी की तैयारी कैसे करें, और यह रास्ता आपको कहाँ ले जा सकता है।",
      rmGuideSuffix: "स्टेप-बाय-स्टेप गाइड",
      rmGoal: "लक्ष्य",
      rmWhereToGo: "आप कहाँ जा सकते हैं",
      rmJobsTitle: "भविष्य की जॉब रोल्स और करियर विकल्प",
      rmJobsTitleWarn: "सुरक्षित और कानूनी करियर विकल्प",
      rmNotice: "चेतावनी:",
      rmCompareTitle: "व्हाइट हैट vs ग्रे हैट vs ब्लैक हैट (आसान तुलना)",
      rmColType: "प्रकार",
      rmColPerm: "अनुमति?",
      rmColGoal: "उद्देश्य",
      rmColLegal: "कानूनी स्थिति",
      rmCertsTitle: "सुझाए गए सर्टिफ़िकेशन और लर्निंग पाथ",
      cmdTitle: "सभी टूल्स के कमांड और समस्या समाधान गाइड",
      cmdDesc: "कैटलॉग के हर टूल के सटीक कमांड, वह कैसे काम करता है, और एरर आने पर क्या करें — केवल अधिकृत लैब टारगेट के लिए।",
      expandVisible: "सभी खोलें",
      collapseAll: "सभी बंद करें",
      cmdSearchPlaceholder: "टूल नाम, कमांड, टैग या एरर खोजें (जैसे nmap, go install, permission)…",
      targetShort: "टारगेट:",
      onlyCheatsheet: "केवल चीटशीट वाले",
      onlyInstall: "केवल इंस्टॉल कमांड वाले",
      cmdCount: "{t} में से {n} टूल्स (कमांड और एरर समाधान सहित)",
      cmdNoMatch: "कोई मिलता टूल नहीं",
      cmdNoMatchHint: "nmap, go install, permission या python जैसे शब्द आज़माएं।",
      cmdSec1: "1. यह कैसे काम करता है? (यह टूल क्या करता है?)",
      cmdSec2: "2. इंस्टॉल और रन कमांड",
      cmdSec3: "3. प्रैक्टिकल यूज़ेज कमांड",
      cmdSec4: "4. आम एरर और समाधान (एरर आए तो क्या करें?)",
      cmdSec5: "🛡 लैब-सेफ़ नोट्स",
      cmdInstallLabel: "इंस्टॉल",
      cmdCloneLabel: "GitHub से क्लोन करें",
      cmdNoInstall: "ऑटोमेटेड इंस्टॉल कमांड उपलब्ध नहीं — प्रोजेक्ट पेज खोलें या Kali में पहले से हो तो सीधे चलाएं।",
      cmdRunLabel: "रन / जांच",
      cmdNoUsage: "क्यूरेटेड चीटशीट अभी नहीं है — सुरक्षित रूप से --help या ऑफ़िशियल डॉक्स देखें।",
      cmdDocsLink: "↗ ऑफ़िशियल प्रोजेक्ट / डॉक्स",
      copy: "कॉपी",
      copied: "कॉपी हो गया!",
      copiedToast: "क्लिपबोर्ड में कॉपी किया गया",
      notesAddTitle: "फ़ाइंडिंग / नोट जोड़ें",
      notesAddDesc: "यह केवल आपके ब्राउज़र में सुरक्षित रहता है। अधिकृत लैब, CTF और बग-बाउंटी नोट्स के लिए उपयोगी।",
      noteTitleLbl: "शीर्षक *",
      noteTitlePh: "जैसे स्टेजिंग पर खुली .git डायरेक्टरी",
      noteTargetLbl: "टारगेट / स्कोप",
      noteTargetPh: "जैसे https://lab.example.com",
      noteSeverityLbl: "गंभीरता (Severity)",
      noteToolLbl: "उपयोग किया गया टूल",
      noteToolPh: "जैसे nmap, ffuf, httpx",
      noteDescLbl: "विवरण और प्रभाव",
      noteDescPh: "क्या दिखा और यह क्यों महत्वपूर्ण है…",
      noteEvLbl: "साक्ष्य / कमांड आउटपुट",
      noteEvPh: "सुरक्षित कमांड या आउटपुट यहाँ पेस्ट करें…",
      saveFinding: "नोट सेव करें",
      savedFindings: "सेव किए गए नोट्स",
      exportMd: "Markdown डाउनलोड",
      exportJson: "JSON डाउनलोड",
      clearAll: "सभी साफ़ करें",
      notesEmpty: "अभी कोई नोट सेव नहीं है। बाईं ओर से अधिकृत लैब नोट जोड़ें।",
      findingSaved: "नोट ब्राउज़र में सेव हो गया",
      noNotesExport: "एक्सपोर्ट करने के लिए कोई नोट नहीं",
      notesCleared: "सभी नोट साफ़ कर दिए गए",
      sevInfo: "सूचना",
      sevLow: "कम",
      sevMedium: "मध्यम",
      sevHigh: "उच्च",
      sevCritical: "गंभीर",
      modalFav: "☆ पसंदीदा",
      modalFaved: "★ पसंदीदा में",
      modalNoDesc: "कैटलॉग में विवरण उपलब्ध नहीं है।",
      modalOfficial: "↗ ऑफ़िशियल प्रोजेक्ट पेज",
      modalInstallTitle: "इंस्टॉल कमांड",
      modalInstallHint: "(Linux / Kali / macOS)",
      modalRunTitle: "रन कमांड",
      modalUsageTitle: "यूज़ेज चीटशीट",
      modalTargetApplied: "लागू टारगेट: {t}",
      modalTargetHint: "कमांड में टारगेट भरने के लिए सर्च बार में 'लैब टारगेट' सेट करें",
      modalLabNotesTitle: "🛡 लैब-सेफ़ नोट्स",
      footerAuth: "केवल अधिकृत परीक्षण और शिक्षा के लिए",
      footerSearch: "खोज",
      footerClose: "बंद करें",
      hasCheatsheetChip: "चीटशीट उपलब्ध ✕",
      hasInstallChip: "इंस्टॉल उपलब्ध ✕",
      favoritesChip: "पसंदीदा ✕",
    },

    gu: {
      pageTitle: "Hacking Tools Lab — અધિકૃત સિક્યુરિટી ટૂલકિટ",
      brandBadge: "વેબ કન્સોલ",
      labReady: "લેબ તૈયાર · ફક્ત અધિકૃત ઉપયોગ",
      safeTooltip: "ઓફલાઇન રેફરન્સ અને રોડમેપ. કમાન્ડ ફક્ત કોપી કરવા અને અધિકૃત લેબ માટે છે.",
      tabCatalog: "કેટલોગ",
      tabRecommender: "ભલામણ",
      tabRoadmap: "રોડમેપ",
      tabCommands: "કમાન્ડ",
      tabNotes: "નોટ્સ અને રિપોર્ટ",
      splashKicker: "[ સિસ્ટમ તૈયાર થઈ રહી છે ]",
      splashMain: "WELCOME TO HACKING TOOLS LAB",
      splashSub: "અધિકૃત સિક્યુરિટી ટેસ્ટિંગ · રોડમેપ · 215+ ટૂલ્સ",
      splashCreditBy: "બનાવનાર:",
      splashSkip: "છોડો ↵",
      categories: "કેટેગરી",
      reset: "રીસેટ",
      allCategories: "બધી કેટેગરી",
      quickFilters: "ઝડપી ફિલ્ટર",
      hasUsage: "યુઝેજ ચીટશીટ ઉપલબ્ધ",
      hasInstall: "ઇન્સ્ટોલ કમાન્ડ ઉપલબ્ધ",
      favOnly: "ફક્ત મનપસંદ",
      popularTags: "લોકપ્રિય ટેગ્સ",
      searchPlaceholder: "નામ, ટેગ, કમાન્ડ કે વર્ણનથી 215+ ટૂલ્સ શોધો… (/ દબાવો)",
      labTarget: "લેબ ટાર્ગેટ:",
      targetPlaceholder: "જેમ કે 10.10.10.5",
      showingTools: "{t} માંથી {n} ટૂલ્સ દેખાય છે",
      metaSummary: "{c} કેટેગરી · {t} ટૂલ્સ · {g} ટેગ્સ · {u} ચીટશીટ",
      noMatchTitle: "કોઈ મેળ ખાતું ટૂલ મળ્યું નથી",
      noMatchDesc: "સરળ શબ્દ અજમાવો, ટેગ ફિલ્ટર હટાવો, અથવા પૂછો",
      emptyCardDesc: "લિંક, ટેગ્સ અને વિગત જોવા માટે ટૂલ કાર્ડ ખોલો.",
      cmdsBadge: "{n} કમાન્ડ",
      installBadge: "ઇન્સ્ટોલ",
      errorFixesBadge: "એરર ઉકેલ",
      recTitle: "સ્માર્ટ ટૂલ ભલામણ",
      recDesc: "તમારા અધિકૃત લેબ ટાર્ગેટ પર શું કરવું છે તે લખો. સ્કોરિંગ 100% તમારા બ્રાઉઝરમાં જ થાય છે.",
      recPlaceholder: "ઉદાહરણ: find subdomains, scan open ports, crack hash, analyze pcap…",
      recBtn: "ટૂલ્સ શોધો",
      recEmptyPrompt: "ઉપર તમારું લક્ષ્ય લખો અથવા નીચેના ઉદાહરણ પર ક્લિક કરો.",
      recNoMatch: "સીધો મેળ મળ્યો નથી",
      recNoMatchHint: "સરળ શબ્દો અજમાવો જેમ કે ports, subdomain, hash, osint, pcap કે mobile.",
      scoreLabel: "સ્કોર",
      recChips: [
        ["scan open ports and detect services", "ઓપન પોર્ટ સ્કેન"],
        ["find subdomains and DNS records", "સબડોમેન શોધો"],
        ["identify and crack password hashes", "હેશ ઓળખ / ક્રેક"],
        ["analyze pcap network traffic forensics", "PCAP વિશ્લેષણ"],
        ["find secrets in git repository", "Git સિક્રેટ્સ"],
        ["web directory fuzzing enumeration", "વેબ ફઝિંગ"],
        ["osint username email lookup", "OSINT ઈમેઈલ"],
        ["android mobile apk security analysis", "મોબાઈલ APK તપાસ"],
      ],
      rmTitle: "કરિયર અને લર્નિંગ રોડમેપ",
      rmBadge: "roadmap.sh સ્ટાઇલ",
      rmDesc: "સરળ સ્ટેપ-બાય-સ્ટેપ ફ્યુચર ગાઇડ — શું શીખવું, નોકરી માટે શું કરવું અને તમે કઈ જગ્યાએ જઈ શકો તે જાણો.",
      rmGuideSuffix: "સ્ટેપ-બાય-સ્ટેપ ગાઇડ",
      rmGoal: "લક્ષ્ય",
      rmWhereToGo: "તમે ક્યાં જઈ શકો",
      rmJobsTitle: "ભવિષ્યની જોબ રોલ્સ અને કરિયર વિકલ્પો",
      rmJobsTitleWarn: "સુરક્ષિત અને કાનૂની કરિયર વિકલ્પો",
      rmNotice: "ચેતવણી:",
      rmCompareTitle: "વ્હાઇટ હેટ vs ગ્રે હેટ vs બ્લેક હેટ (સરળ સરખામણી)",
      rmColType: "પ્રકાર",
      rmColPerm: "મંજૂરી?",
      rmColGoal: "હેતુ",
      rmColLegal: "કાનૂની સ્થિતિ",
      rmCertsTitle: "સૂચવેલા સર્ટિફિકેશન અને લર્નિંગ પાથ",
      cmdTitle: "બધા ટૂલ્સના કમાન્ડ અને એરર સોલ્યુશન ગાઇડ",
      cmdDesc: "કેટલોગના દરેક ટૂલના સાચા કમાન્ડ, તે કેવી રીતે કામ કરે છે, અને એરર આવે તો શું કરવું — ફક્ત અધિકૃત લેબ ટાર્ગેટ માટે.",
      expandVisible: "બધા ખોલો",
      collapseAll: "બધા બંધ કરો",
      cmdSearchPlaceholder: "ટૂલ નામ, કમાન્ડ, ટેગ કે એરર શોધો (જેમ કે nmap, go install, permission)…",
      targetShort: "ટાર્ગેટ:",
      onlyCheatsheet: "ફક્ત ચીટશીટ વાળા",
      onlyInstall: "ફક્ત ઇન્સ્ટોલ કમાન્ડ વાળા",
      cmdCount: "{t} માંથી {n} ટૂલ્સ (કમાન્ડ અને એરર ઉકેલ સાથે)",
      cmdNoMatch: "કોઈ મેળ ખાતું ટૂલ નથી",
      cmdNoMatchHint: "nmap, go install, permission કે python જેવા શબ્દ અજમાવો.",
      cmdSec1: "1. આ કેવી રીતે કામ કરે છે? (આ ટૂલ શું કરે છે?)",
      cmdSec2: "2. ઇન્સ્ટોલ અને રન કમાન્ડ",
      cmdSec3: "3. પ્રેક્ટિકલ યુઝેજ કમાન્ડ",
      cmdSec4: "4. સામાન્ય એરર અને ઉકેલ (એરર આવે તો શું કરવું?)",
      cmdSec5: "🛡 લેબ-સેફ નોટ્સ",
      cmdInstallLabel: "ઇન્સ્ટોલ",
      cmdCloneLabel: "GitHub પરથી ક્લોન કરો",
      cmdNoInstall: "ઓટોમેટેડ ઇન્સ્ટોલ કમાન્ડ નથી — પ્રોજેક્ટ પેજ ખોલો અથવા Kali માં પહેલેથી હોય તો સીધું ચલાવો.",
      cmdRunLabel: "રન / ચકાસણી",
      cmdNoUsage: "ક્યુરેટેડ ચીટશીટ હજી નથી — સુરક્ષિત રીતે --help અથવા ઓફિશિયલ ડોક્સ જુઓ.",
      cmdDocsLink: "↗ ઓફિશિયલ પ્રોજેક્ટ / ડોક્સ",
      copy: "કોપી",
      copied: "કોપી થયું!",
      copiedToast: "ક્લિપબોર્ડમાં કોપી થયું",
      notesAddTitle: "ફાઇન્ડિંગ / નોટ ઉમેરો",
      notesAddDesc: "આ ફક્ત તમારા બ્રાઉઝરમાં જ સેવ રહે છે. અધિકૃત લેબ, CTF અને બગ-બાઉન્ટી નોટ્સ માટે ઉત્તમ.",
      noteTitleLbl: "શીર્ષક *",
      noteTitlePh: "જેમ કે સ્ટેજિંગ પર ખુલ્લું .git ફોલ્ડર",
      noteTargetLbl: "ટાર્ગેટ / સ્કોપ",
      noteTargetPh: "જેમ કે https://lab.example.com",
      noteSeverityLbl: "ગંભીરતા (Severity)",
      noteToolLbl: "વપરાયેલ ટૂલ",
      noteToolPh: "જેમ કે nmap, ffuf, httpx",
      noteDescLbl: "વર્ણન અને અસર",
      noteDescPh: "શું જોવા મળ્યું અને તે કેમ મહત્વનું છે…",
      noteEvLbl: "પુરાવો / કમાન્ડ આઉટપુટ",
      noteEvPh: "સુરક્ષિત કમાન્ડ અથવા આઉટપુટ અહીં પેસ્ટ કરો…",
      saveFinding: "નોટ સેવ કરો",
      savedFindings: "સેવ કરેલી નોટ્સ",
      exportMd: "Markdown ડાઉનલોડ",
      exportJson: "JSON ડાઉનલોડ",
      clearAll: "બધું સાફ કરો",
      notesEmpty: "હજી કોઈ નોટ સેવ નથી. ડાબી બાજુથી અધિકૃત લેબ નોટ ઉમેરો.",
      findingSaved: "નોટ બ્રાઉઝરમાં સેવ થઈ",
      noNotesExport: "એક્સપોર્ટ કરવા માટે કોઈ નોટ નથી",
      notesCleared: "બધી નોટ્સ સાફ થઈ",
      sevInfo: "માહિતી",
      sevLow: "ઓછી",
      sevMedium: "મધ્યમ",
      sevHigh: "વધુ",
      sevCritical: "ગંભીર",
      modalFav: "☆ મનપસંદ",
      modalFaved: "★ મનપસંદમાં",
      modalNoDesc: "કેટલોગમાં વર્ણન ઉપલબ્ધ નથી.",
      modalOfficial: "↗ ઓફિશિયલ પ્રોજેક્ટ પેજ",
      modalInstallTitle: "ઇન્સ્ટોલ કમાન્ડ",
      modalInstallHint: "(Linux / Kali / macOS)",
      modalRunTitle: "રન કમાન્ડ",
      modalUsageTitle: "યુઝેજ ચીટશીટ",
      modalTargetApplied: "લાગુ ટાર્ગેટ: {t}",
      modalTargetHint: "કમાન્ડમાં ટાર્ગેટ ઓટો-ફિલ કરવા સર્ચ બારમાં 'લેબ ટાર્ગેટ' લખો",
      modalLabNotesTitle: "🛡 લેબ-સેફ નોટ્સ",
      footerAuth: "ફક્ત અધિકૃત ટેસ્ટિંગ અને શિક્ષણ માટે",
      footerSearch: "શોધ",
      footerClose: "બંધ કરો",
      hasCheatsheetChip: "ચીટશીટ ઉપલબ્ધ ✕",
      hasInstallChip: "ઇન્સ્ટોલ ઉપલબ્ધ ✕",
      favoritesChip: "મનપસંદ ✕",
    },
  };

  const CAT_NAMES = {
    hi: {
      "anonymously-hiding-tools": "गोपनीयता / प्रॉक्सी टूल्स",
      "information-gathering-tools": "जानकारी जुटाने के टूल्स",
      "wordlist-generator": "वर्डलिस्ट जनरेटर",
      "wireless-attack-tools": "वायरलेस सुरक्षा टूल्स",
      "sql-injection-tools": "SQL इंजेक्शन टूल्स",
      "phishing-attack-tools": "फ़िशिंग जागरूकता टूल्स",
      "web-attack-tools": "वेब सुरक्षा टूल्स",
      "post-exploitation-tools": "पोस्ट-एक्सप्लॉयटेशन टूल्स",
      "forensic-tools": "फ़ॉरेंसिक टूल्स",
      "payload-creation-tools": "पेलोड संदर्भ टूल्स",
      "exploit-framework": "एक्सप्लॉयट फ़्रेमवर्क",
      "reverse-engineering-tools": "रिवर्स इंजीनियरिंग टूल्स",
      "ddos-attack-tools": "स्ट्रेस / लोड टेस्ट टूल्स",
      "remote-administrator-tools-rat": "रिमोट एडमिन टूल्स",
      "xss-attack-tools": "XSS सुरक्षा टूल्स",
      "steganography-tools": "स्टेगनोग्राफ़ी टूल्स",
      "active-directory-tools": "Active Directory टूल्स",
      "cloud-security-tools": "क्लाउड सुरक्षा टूल्स",
      "mobile-security-tools": "मोबाइल सुरक्षा टूल्स",
      "other-tools": "अन्य टूल्स",
      "password-hash-cracking": "पासवर्ड / हैश ऑडिट",
    },
    gu: {
      "anonymously-hiding-tools": "પ્રાઇવસી / પ્રોક્સી ટૂલ્સ",
      "information-gathering-tools": "માહિતી એકત્ર કરવાના ટૂલ્સ",
      "wordlist-generator": "વર્ડલિસ્ટ જનરેટર",
      "wireless-attack-tools": "વાયરલેસ સિક્યુરિટી ટૂલ્સ",
      "sql-injection-tools": "SQL ઇન્જેક્શન ટૂલ્સ",
      "phishing-attack-tools": "ફિશિંગ જાગૃતિ ટૂલ્સ",
      "web-attack-tools": "વેબ સિક્યુરિટી ટૂલ્સ",
      "post-exploitation-tools": "પોસ્ટ-એક્સપ્લોઈટેશન ટૂલ્સ",
      "forensic-tools": "ફોરેન્સિક ટૂલ્સ",
      "payload-creation-tools": "પેલોડ રેફરન્સ ટૂલ્સ",
      "exploit-framework": "એક્સપ્લોઈટ ફ્રેમવર્ક",
      "reverse-engineering-tools": "રિવર્સ એન્જિનિયરિંગ ટૂલ્સ",
      "ddos-attack-tools": "સ્ટ્રેસ / લોડ ટેસ્ટ ટૂલ્સ",
      "remote-administrator-tools-rat": "રિમોટ એડમિન ટૂલ્સ",
      "xss-attack-tools": "XSS સિક્યુરિટી ટૂલ્સ",
      "steganography-tools": "સ્ટેગનોગ્રાફી ટૂલ્સ",
      "active-directory-tools": "Active Directory ટૂલ્સ",
      "cloud-security-tools": "ક્લાઉડ સિક્યુરિટી ટૂલ્સ",
      "mobile-security-tools": "મોબાઈલ સિક્યુરિટી ટૂલ્સ",
      "other-tools": "અન્ય ટૂલ્સ",
      "password-hash-cracking": "પાસવર્ડ / હેશ ઓડિટ",
    },
  };

  function getSavedLang() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.has(v) ? v : "en";
    } catch {
      return "en";
    }
  }

  let current = getSavedLang();

  function t(key, vars) {
    const dict = UI[current] || UI.en;
    let val = dict[key] !== undefined ? dict[key] : UI.en[key];
    if (typeof val === "string" && vars) {
      Object.keys(vars).forEach((k) => {
        val = val.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return val;
  }

  function catName(id, fallback) {
    if (current === "en") return fallback;
    return (CAT_NAMES[current] && CAT_NAMES[current][id]) || fallback;
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function setPlaceholder(id, val) {
    const el = document.getElementById(id);
    if (el) el.placeholder = val;
  }

  function applyStaticDom() {
    document.documentElement.lang = current;
    document.title = t("pageTitle");

    const sel = document.getElementById("langSelect");
    if (sel && sel.value !== current) sel.value = current;

    // Header & tabs
    setText("brandBadge", t("brandBadge"));
    setText("safePillText", t("labReady"));
    const safePill = document.getElementById("safePill");
    if (safePill) safePill.title = t("safeTooltip");

    setText("tabLabelCatalog", t("tabCatalog"));
    setText("tabLabelRecommender", t("tabRecommender"));
    setText("tabLabelRoadmap", t("tabRoadmap"));
    setText("tabLabelCommands", t("tabCommands"));
    setText("tabLabelNotes", t("tabNotes"));

    // Splash
    setText("splashKicker", t("splashKicker"));
    setText("splashCreditBy", t("splashCreditBy"));
    setText("splashSkipBtn", t("splashSkip"));

    // Catalog static
    setText("catSidebarHeading", t("categories"));
    setText("resetFiltersBtn", t("reset"));
    setText("quickFiltersHeading", t("quickFilters"));
    setText("lblHasUsage", t("hasUsage"));
    setText("lblHasInstall", t("hasInstall"));
    setText("lblFavOnly", t("favOnly"));
    setText("popularTagsHeading", t("popularTags"));
    setPlaceholder("searchInput", t("searchPlaceholder"));
    setText("labTargetLbl", t("labTarget"));
    setPlaceholder("globalTargetInput", t("targetPlaceholder"));
    setText("emptyTitle", t("noMatchTitle"));
    setText("emptyDescPrefix", t("noMatchDesc"));
    setText("emptyJumpRec", t("tabRecommender"));

    // Recommender static
    setText("recHeading", t("recTitle"));
    setText("recSub", t("recDesc"));
    setPlaceholder("recInput", t("recPlaceholder"));
    setText("recBtn", t("recBtn"));
    const chips = t("recChips");
    if (Array.isArray(chips)) {
      document.querySelectorAll("#recExamples .chip-btn").forEach((btn, idx) => {
        if (chips[idx]) {
          btn.dataset.q = chips[idx][0];
          btn.textContent = chips[idx][1];
        }
      });
    }

    // Roadmap static
    setText("rmHeadingText", t("rmTitle"));
    setText("rmStyleBadge", t("rmBadge"));
    setText("rmSubText", t("rmDesc"));

    // Commands static
    setText("cmdHeading", t("cmdTitle"));
    setText("cmdSub", t("cmdDesc"));
    setText("cmdExpandAllBtn", t("expandVisible"));
    setText("cmdCollapseAllBtn", t("collapseAll"));
    setPlaceholder("cmdSearchInput", t("cmdSearchPlaceholder"));
    setText("cmdTargetLbl", t("targetShort"));
    setPlaceholder("cmdTargetInput", t("targetPlaceholder"));
    setText("lblCmdOnlyUsage", t("onlyCheatsheet"));
    setText("lblCmdOnlyInstall", t("onlyInstall"));
    const allOpt = document.querySelector('#cmdCatSelect option[value="all"]');
    if (allOpt) allOpt.textContent = t("allCategories");

    // Notes static
    setText("notesAddHeading", t("notesAddTitle"));
    setText("notesAddSub", t("notesAddDesc"));
    setText("lblNoteTitle", t("noteTitleLbl"));
    setPlaceholder("noteTitle", t("noteTitlePh"));
    setText("lblNoteTarget", t("noteTargetLbl"));
    setPlaceholder("noteTarget", t("noteTargetPh"));
    setText("lblNoteSeverity", t("noteSeverityLbl"));
    setText("lblNoteTool", t("noteToolLbl"));
    setPlaceholder("noteTool", t("noteToolPh"));
    setText("lblNoteDesc", t("noteDescLbl"));
    setPlaceholder("noteDesc", t("noteDescPh"));
    setText("lblNoteEvidence", t("noteEvLbl"));
    setPlaceholder("noteEvidence", t("noteEvPh"));
    setText("noteSubmitBtn", t("saveFinding"));
    setText("savedFindingsHeading", t("savedFindings"));
    setText("exportMdBtn", t("exportMd"));
    setText("exportJsonBtn", t("exportJson"));
    setText("clearNotesBtn", t("clearAll"));

    ["Info", "Low", "Medium", "High", "Critical"].forEach((sev) => {
      const opt = document.querySelector(`#noteSeverity option[value="${sev}"]`);
      if (opt) opt.textContent = t(`sev${sev}`);
    });

    // Modal static
    setText("modalInstallHeading", t("modalInstallTitle"));
    setText("modalInstallHint", t("modalInstallHint"));
    setText("modalRunHeading", t("modalRunTitle"));
    setText("modalUsageHeading", t("modalUsageTitle"));
    setText("modalLabNotesHeading", t("modalLabNotesTitle"));

    // Footer static
    setText("footerBuiltBy", t("splashCreditBy"));
    setText("footerAuthText", t("footerAuth"));
    setText("footerSearchTxt", t("footerSearch"));
    setText("footerCloseTxt", t("footerClose"));
  }

  function setLang(lang) {
    if (!SUPPORTED.has(lang)) return;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
    applyStaticDom();
    window.dispatchEvent(new CustomEvent("ht-lang-changed", { detail: { lang } }));
  }

  window.HT_I18N = {
    getLang: () => current,
    setLang,
    t,
    catName,
    applyStaticDom,
  };

  function wire() {
    applyStaticDom();
    const sel = document.getElementById("langSelect");
    if (sel) {
      sel.value = current;
      sel.addEventListener("change", (e) => setLang(e.target.value));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }
})();
