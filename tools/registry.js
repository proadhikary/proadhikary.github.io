/* POCKET REGISTRY
 * Every tool or game in Pocket is one entry here. tools.html renders the
 * grid from this list, so adding a tool = make tools/<id>/index.html + add an entry.
 *
 *   id        folder name under tools/
 *   category  one of the keys in LAB_CATEGORIES
 *   icon      Font Awesome class (fa-solid ...)
 *   color     card icon background
 *   isNew     shows a "new" tag on the card
 */
window.LAB_CATEGORIES = {
	pdf: { en: "PDF", es: "পিডিএফ" },
	image: { en: "Image", es: "ছবি" },
	research: { en: "Research", es: "গবেষণা" },
	text: { en: "Text", es: "লেখা" },
	therapists: { en: "For Therapists", es: "থেরাপিস্টদের জন্য" }
};

window.LAB_TOOLS = [
	{
		id: "pdf-merge",
		category: "pdf",
		icon: "fa-solid fa-object-group",
		color: "#8a2b22",
		title: { en: "Merge PDF", es: "পিডিএফ যুক্ত করুন" },
		desc: { en: "Combine several PDFs into one, in the order you choose.", es: "একাধিক পিডিএফ আপনার পছন্দের ক্রমে একটিতে যুক্ত করুন।" }
	},
	{
		id: "pdf-split",
		category: "pdf",
		icon: "fa-solid fa-scissors",
		color: "#a8432f",
		title: { en: "Split & Extract PDF", es: "পিডিএফ ভাগ করুন" },
		desc: { en: "Pull out page ranges, or split every page into its own file.", es: "নির্দিষ্ট পৃষ্ঠা বের করুন বা প্রতিটি পৃষ্ঠা আলাদা করুন।" }
	},
	{
		id: "images-to-pdf",
		category: "pdf",
		icon: "fa-solid fa-file-image",
		color: "#b8582f",
		title: { en: "Images to PDF", es: "ছবি থেকে পিডিএফ" },
		desc: { en: "Turn JPG/PNG scans or photos into a single PDF.", es: "জেপিজি/পিএনজি ছবি দিয়ে একটি পিডিএফ তৈরি করুন।" }
	},
	{
		id: "image-compress",
		category: "image",
		icon: "fa-solid fa-compress",
		color: "#2f6b5f",
		title: { en: "Compress & Resize Image", es: "ছবি ছোট করুন" },
		desc: { en: "Shrink, resize and convert images to JPG, PNG or WebP.", es: "ছবির আকার কমান, রিসাইজ ও ফরম্যাট বদলান।" }
	},
	{
		id: "bibtex-format",
		category: "research",
		icon: "fa-solid fa-quote-right",
		color: "#1e3a5f",
		title: { en: "BibTeX Formatter", es: "বিবটেক্স ফরম্যাটার" },
		desc: { en: "Paste BibTeX, get APA, IEEE, MLA or Chicago references.", es: "বিবটেক্স থেকে APA, IEEE, MLA রেফারেন্স তৈরি করুন।" },
		isNew: true
	},
	{
		id: "word-count",
		category: "text",
		icon: "fa-solid fa-paragraph",
		color: "#4a4f7a",
		title: { en: "Word Counter & Readability", es: "শব্দ গণনা" },
		desc: { en: "Words, characters, reading time and Flesch readability for abstracts.", es: "শব্দ, অক্ষর, পড়ার সময় ও পাঠযোগ্যতা দেখুন।" }
	},
	{
		id: "qr-code",
		category: "text",
		icon: "fa-solid fa-qrcode",
		color: "#3d4148",
		title: { en: "QR Code Maker", es: "কিউআর কোড" },
		desc: { en: "QR codes for posters and slides. Download as PNG or SVG.", es: "পোস্টার ও স্লাইডের জন্য কিউআর কোড তৈরি করুন।" }
	},
	{ id: "pdf-page-numbers", category: "pdf", icon: "fa-solid fa-list-ol", color: "#8a2b22", isNew: true, title: { en: "Add Page Numbers to PDF", es: "পিডিএফে পৃষ্ঠা নম্বর যোগ করুন" }, desc: { en: "Number the pages of a PDF, with your choice of position, format and start number.", es: "পছন্দমতো অবস্থান, ধরন ও শুরুর নম্বর দিয়ে পিডিএফের পৃষ্ঠায় নম্বর বসান।" } },
	{ id: "md-to-pdf", category: "pdf", icon: "fa-brands fa-markdown", color: "#8a2b22", isNew: true, title: { en: "Markdown to PDF", es: "মার্কডাউন থেকে পিডিএফ" }, desc: { en: "Turn Markdown notes into a clean PDF, with tables, code and LaTeX maths.", es: "টেবিল, কোড ও LaTeX গণিতসহ মার্কডাউন নোটকে পরিষ্কার পিডিএফে রূপান্তর করুন।" } },
	{ id: "pdf-rotate", category: "pdf", icon: "fa-solid fa-rotate-right", color: "#8a2b22", isNew: true, title: { en: "Rotate & Delete PDF Pages", es: "পিডিএফ পৃষ্ঠা ঘোরান ও মুছুন" }, desc: { en: "Turn sideways pages upright and remove pages you don't need, with previews.", es: "প্রিভিউ দেখে কাত হওয়া পৃষ্ঠা সোজা করুন আর অপ্রয়োজনীয় পৃষ্ঠা বাদ দিন।" } },
	{ id: "strip-metadata", category: "image", icon: "fa-solid fa-location-dot", color: "#2f6b5f", isNew: true, title: { en: "Remove Photo Metadata", es: "ছবির মেটাডেটা মুছুন" }, desc: { en: "See the camera, date and GPS location hidden in your photos, then save clean copies.", es: "ছবিতে লুকানো ক্যামেরা, তারিখ ও জিপিএস অবস্থান দেখুন, তারপর পরিষ্কার কপি সংরক্ষণ করুন।" } },
	{ id: "latex-table", category: "research", icon: "fa-solid fa-table", color: "#1e3a5f", isNew: true, title: { en: "LaTeX Table Maker", es: "লেটেক টেবিল নির্মাতা" }, desc: { en: "Paste cells from a spreadsheet or CSV and get a booktabs LaTeX table.", es: "স্প্রেডশিট বা CSV থেকে ঘর পেস্ট করে booktabs লেটেক টেবিল পান।" } },
	{ id: "author-format", category: "research", icon: "fa-solid fa-users", color: "#1e3a5f", isNew: true, title: { en: "Author List Formatter", es: "লেখক তালিকা বিন্যাসক" }, desc: { en: "Turn a list of author names into IEEE, APA, Vancouver, plain or BibTeX format.", es: "লেখকদের নামের তালিকাকে IEEE, APA, Vancouver, সাধারণ বা BibTeX বিন্যাসে রূপান্তর করুন।" } },
	{ id: "agreement", category: "research", icon: "fa-solid fa-handshake", color: "#1e3a5f", isNew: true, title: { en: "Annotator Agreement", es: "অ্যানোটেটর সম্মতি" }, desc: { en: "Percent agreement, Cohen's and Fleiss' kappa, and a confusion matrix for your annotation labels.", es: "আপনার অ্যানোটেশন লেবেলের জন্য শতকরা সম্মতি, কোহেন ও ফ্লেইস কাপ্পা এবং কনফিউশন ম্যাট্রিক্স।" } },
	{ id: "metrics", category: "research", icon: "fa-solid fa-bullseye", color: "#1e3a5f", isNew: true, title: { en: "Classification Metrics", es: "ক্লাসিফিকেশন মেট্রিক্স" }, desc: { en: "Precision, recall and F1 per class from a confusion matrix or label lists, copied as Markdown or LaTeX.", es: "কনফিউশন ম্যাট্রিক্স বা লেবেল তালিকা থেকে প্রতি ক্লাসের প্রিসিশন, রিকল ও F1, মার্কডাউন বা LaTeX হিসেবে কপি করুন।" } },
	{ id: "deadline", category: "research", icon: "fa-solid fa-hourglass-half", color: "#1e3a5f", isNew: true, title: { en: "Deadline Converter (AoE)", es: "ডেডলাইন রূপান্তর (AoE)" }, desc: { en: "See an AoE or other time zone deadline in your local time, with a live countdown and a shareable link.", es: "AoE বা অন্য টাইম জোনের ডেডলাইন আপনার স্থানীয় সময়ে দেখুন, লাইভ কাউন্টডাউন ও শেয়ারযোগ্য লিংকসহ।" } },
	{ id: "sample-size", category: "research", icon: "fa-solid fa-square-poll-vertical", color: "#1e3a5f", isNew: true, title: { en: "Sample Size & Margin of Error", es: "নমুনার আকার ও ত্রুটির সীমা" }, desc: { en: "Find how many survey responses you need, or the margin of error for the responses you have.", es: "জরিপে কতগুলো উত্তর দরকার, অথবা আপনার উত্তরগুলোর ত্রুটির সীমা কত, তা বের করুন।" } },
	{ id: "clean-text", category: "text", icon: "fa-solid fa-broom", color: "#3d4148", isNew: true, title: { en: "Clean Pasted Text", es: "পেস্ট করা লেখা পরিষ্কার করুন" }, desc: { en: "Fix text copied from a PDF: join broken lines, repair split words and tidy spaces and quotes.", es: "পিডিএফ থেকে কপি করা লেখা ঠিক করুন: ভাঙা লাইন জোড়া দিন, ভাঙা শব্দ মেলান, ফাঁকা জায়গা ও উদ্ধৃতিচিহ্ন গুছিয়ে নিন।" } },
	{ id: "md-preview", category: "text", icon: "fa-solid fa-eye", color: "#3d4148", isNew: true, title: { en: "Markdown Preview", es: "মার্কডাউন প্রিভিউ" }, desc: { en: "See Markdown rendered as you type, then copy the HTML or save it as a web page.", es: "লিখতে লিখতে মার্কডাউনের রূপ দেখুন, তারপর HTML কপি করুন বা ওয়েব পেজ হিসেবে রাখুন।" } },
	{ id: "html-preview", category: "text", icon: "fa-solid fa-code", color: "#3d4148", isNew: true, title: { en: "HTML Preview", es: "এইচটিএমএল প্রিভিউ" }, desc: { en: "Paste HTML, CSS and JavaScript and see the page live, at desktop, tablet or phone width.", es: "HTML, CSS ও জাভাস্ক্রিপ্ট পেস্ট করে পেজটি সরাসরি দেখুন, ডেস্কটপ, ট্যাবলেট বা ফোনের মাপে।" } },
	{ id: "text-diff", category: "text", icon: "fa-solid fa-code-compare", color: "#3d4148", isNew: true, title: { en: "Compare Texts", es: "লেখা তুলনা করুন" }, desc: { en: "See what changed between two versions of a text, word by word or line by line.", es: "একটি লেখার দুটি সংস্করণের মধ্যে কী বদলেছে তা শব্দ বা লাইন ধরে দেখুন।" } },
	{ id: "team-picker", category: "text", icon: "fa-solid fa-shuffle", color: "#3d4148", isNew: true, title: { en: "Random Picker & Groups", es: "এলোমেলো বাছাই ও দল গঠন" }, desc: { en: "Pick a random name, draw several, split a list into groups or shuffle the order.", es: "এলোমেলোভাবে একটি নাম বাছুন, কয়েকটি তুলুন, তালিকা দলে ভাগ করুন বা ক্রম এলোমেলো করুন।" } },
	// Games for therapists: built by scripts/build_games.mjs
	{ id: "myth-busters", category: "therapists", icon: "fa-solid fa-circle-check", color: "#3d4148", isNew: true, title: { en: "AI Myth Busters", es: "এআই মিথ বাস্টার্স" }, desc: { en: "Fact or fiction? Swipe through claims about what AI can and can't do.", es: "সত্যি না মিথ্যা? এআই কী পারে আর কী পারে না, তা যাচাই করুন।" } },
	{ id: "memory-matrix", category: "therapists", icon: "fa-solid fa-clone", color: "#3d4148", isNew: true, title: { en: "Memory Matrix", es: "মেমরি ম্যাট্রিক্স" }, desc: { en: "Match tech words with what they mean, in plain language.", es: "প্রযুক্তির শব্দের সঙ্গে সহজ ভাষায় তার অর্থ মেলান।" } },
	{ id: "prompt-architect", category: "therapists", icon: "fa-solid fa-cubes", color: "#3d4148", isNew: true, title: { en: "Prompt Architect", es: "প্রম্পট আর্কিটেক্ট" }, desc: { en: "Build a good AI prompt for a clinical task, piece by piece.", es: "ক্লিনিক্যাল কাজের জন্য ধাপে ধাপে ভালো প্রম্পট তৈরি করুন।" } },
	{ id: "secure-the-space", category: "therapists", icon: "fa-solid fa-magnifying-glass", color: "#3d4148", isNew: true, title: { en: "Secure the Space", es: "সিকিউর দ্য স্পেস" }, desc: { en: "Spot the privacy risks hiding in three rooms, before time runs out.", es: "সময় শেষ হওয়ার আগে তিনটি ঘরে লুকানো গোপনীয়তার ঝুঁকি খুঁজুন।" } },
	{ id: "data-redactor", category: "therapists", icon: "fa-solid fa-marker", color: "#3d4148", isNew: true, title: { en: "Data Redactor", es: "ডেটা রিড্যাক্টর" }, desc: { en: "Black out the identifying details in a session note before it's shared.", es: "শেয়ার করার আগে সেশন নোট থেকে পরিচয় প্রকাশ করে এমন তথ্য ঢেকে দিন।" } },
	{ id: "privacy-patrol", category: "therapists", icon: "fa-solid fa-shield-halved", color: "#3d4148", isNew: true, title: { en: "Privacy Patrol", es: "প্রাইভেসি প্যাট্রোল" }, desc: { en: "Pick the right defence for each threat and keep client records safe.", es: "প্রতিটি হুমকির জন্য সঠিক প্রতিরক্ষা বেছে ক্লায়েন্টের রেকর্ড নিরাপদ রাখুন।" } },
	{ id: "bias-blaster", category: "therapists", icon: "fa-solid fa-crosshairs", color: "#3d4148", isNew: true, title: { en: "Bias Blaster", es: "বায়াস ব্লাস্টার" }, desc: { en: "Hit the flawed data, let the good data through, keep the model fair.", es: "ত্রুটিপূর্ণ ডেটা আটকান, ভালো ডেটা যেতে দিন।" } },
	{ id: "firewall-hopper", category: "therapists", icon: "fa-solid fa-stairs", color: "#3d4148", isNew: true, title: { en: "Firewall Hopper", es: "ফায়ারওয়াল হপার" }, desc: { en: "Jump up through the security layers and dodge the malware.", es: "নিরাপত্তার স্তর পেরিয়ে লাফিয়ে উঠুন আর ম্যালওয়্যার এড়ান।" } },
	{ id: "algorithm-rhythm", category: "therapists", icon: "fa-solid fa-music", color: "#3d4148", isNew: true, title: { en: "Algorithm Rhythm", es: "অ্যালগরিদম রিদম" }, desc: { en: "Catch the real data to the beat and let the hallucinations go.", es: "তালে তালে আসল ডেটা ধরুন, বানানো তথ্য ছেড়ে দিন।" } }
];
