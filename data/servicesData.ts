export interface ServiceItem {
  slug: string;
  title: string;
  breadcrumb: [string, string];
  h1_1: string;
  h1_2: string;
  lead: string;
  ticks: string[];
  hero_photo: string;
  hero_badges: [string, string][];
  svg: string;
  captions: [string, string, string];
  stats: [string, string, string][];
  process_title: string;
  process_sub: string;
  process: [string, string, string, string][];
  compare_before_img: string;
  compare_after_img: string;
  case_title: string;
  case_data: [string, string][];
  faqs: [string, string][];
  cta_h2: string;
  cta_text: string;
}

export const SERVICES_DATA: Record<string, ServiceItem> = {
  "dental-implants": {
    "slug": "dental-implants",
    "title": "Dental Consultations, Implants & Braces | Skin IQ Clinic Bahria Town",
    "breadcrumb": [
      "Dental & Physiotherapy Services",
      "General Dental, Implants & Braces"
    ],
    "h1_1": "Missing teeth or bite alignment?",
    "h1_2": "Precision implants & braces.",
    "lead": "From general dental consultations and orthodontic braces to Swiss titanium dental implants — comprehensive structural care that looks, feels, and functions naturally.",
    "ticks": [
      "General dental checkups, digital X-rays & surgical planning",
      "German/Swiss titanium implants & modern orthodontic braces",
      "Written treatment plan before you decide"
    ],
    "hero_photo": "/assets/services/ai-dental-implants.jpg",
    "hero_badges": [
      [
        "top:10%;left:-6%",
        "Titanium Osseointegration"
      ],
      [
        "bottom:14%;right:-4%",
        "Zirconia Crown Match"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Dental implant procedure illustration\">\n  <rect x=\"50\" y=\"220\" width=\"300\" height=\"200\" rx=\"18\" fill=\"#E9D3A6\" />\n  <g fill=\"#D8B66A\" opacity=\"0.6\">\n    <circle cx=\"80\" cy=\"250\" r=\"2.5\"/><circle cx=\"120\" cy=\"270\" r=\"2\"/><circle cx=\"160\" cy=\"245\" r=\"2.5\"/>\n    <circle cx=\"240\" cy=\"260\" r=\"2\"/><circle cx=\"280\" cy=\"250\" r=\"2.5\"/><circle cx=\"320\" cy=\"275\" r=\"2\"/>\n    <circle cx=\"90\" cy=\"320\" r=\"2\"/><circle cx=\"140\" cy=\"340\" r=\"2.5\"/><circle cx=\"260\" cy=\"330\" r=\"2\"/>\n  </g>\n  <path d=\"M70 220 C70 300 95 330 100 350 C105 330 130 300 130 220 Z\" fill=\"#F4EDE0\"/>\n  <path d=\"M270 220 C270 300 295 330 300 350 C305 330 330 300 330 220 Z\" fill=\"#F4EDE0\"/>\n  <path d=\"M40 200 Q200 220 360 200 L360 230 Q200 250 40 230 Z\" fill=\"#D98F86\"/>\n  <path d=\"M65 210 C65 140 135 140 135 210 Z\" fill=\"#FFFFFF\" stroke=\"#E4D9C4\" stroke-width=\"2\"/>\n  <path d=\"M265 210 C265 140 335 140 335 210 Z\" fill=\"#FFFFFF\" stroke=\"#E4D9C4\" stroke-width=\"2\"/>\n  \n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-160; 0,0; 0,0; 0,0; 0,-160\" keyTimes=\"0; 0.24; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M188 230 L212 230 L208 340 L192 340 Z\" fill=\"#A9A39A\"/>\n    <line x1=\"187\" y1=\"250\" x2=\"213\" y2=\"250\" stroke=\"#5C5242\" stroke-width=\"2\"/>\n    <line x1=\"188\" y1=\"270\" x2=\"212\" y2=\"270\" stroke=\"#5C5242\" stroke-width=\"2\"/>\n    <line x1=\"189\" y1=\"290\" x2=\"211\" y2=\"290\" stroke=\"#5C5242\" stroke-width=\"2\"/>\n    <line x1=\"190\" y1=\"310\" x2=\"210\" y2=\"310\" stroke=\"#5C5242\" stroke-width=\"2\"/>\n    <line x1=\"191\" y1=\"330\" x2=\"209\" y2=\"330\" stroke=\"#5C5242\" stroke-width=\"2\"/>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.30; 0.34; 0.86; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M190 230 L210 230 L206 200 L194 200 Z\" fill=\"#B88A3C\"/>\n  </g>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-120; 0,-120; 0,0; 0,0; 0,-120\" keyTimes=\"0; 0.50; 0.66; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.48; 0.52; 0.86; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M165 210 C165 140 235 140 235 210 Z\" fill=\"#FFFFFF\" stroke=\"#B88A3C\" stroke-width=\"2.5\"/>\n  </g>\n  <circle cx=\"200\" cy=\"180\" fill=\"none\" stroke=\"#B88A3C\" stroke-width=\"3\">\n    <animate attributeName=\"r\" values=\"10; 10; 60; 60; 10\" keyTimes=\"0; 0.66; 0.82; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.66; 0.76; 0.86; 0.90; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Post placed",
      "2. Heals 8\u201312 weeks",
      "3. Crown fitted"
    ],
    "stats": [
      [
        "20+",
        "Years of use",
        "Implants fuse to bone and can last decades with routine dental hygiene."
      ],
      [
        "98%",
        "Five-year success",
        "One of the safest, most documented medical restoration procedures."
      ],
      [
        "1",
        "Day to temporary tooth",
        "Same-day provisional tooth so you never leave with an empty gap."
      ]
    ],
    "process_title": "Four steps from missing tooth to finished smile",
    "process_sub": "You always know what happens next and how long it takes.",
    "process": [
      [
        "Consultation",
        "20\u201330 min",
        "3D CBCT scan, digital jaw mapping, and bespoke clinical plan.",
        "1"
      ],
      [
        "Placement",
        "45\u201360 min",
        "Gentle titanium post positioning under pain-free local anaesthesia.",
        "2"
      ],
      [
        "Healing",
        "8\u201312 weeks",
        "Osseointegration where the implant securely bonds to your jawbone.",
        "3"
      ],
      [
        "Final crown",
        "2 short visits",
        "Custom porcelain crown matched to your natural tooth colour and bite.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/dental-implants-before.jpg",
    "compare_after_img": "/assets/before-after/dental-implants-after.jpg",
    "case_title": "Single front tooth",
    "case_data": [
      [
        "Treatment",
        "Implant and zirconia crown"
      ],
      [
        "Duration",
        "4 months"
      ],
      [
        "Visits",
        "5"
      ]
    ],
    "faqs": [
      [
        "Does dental implant placement hurt?",
        "No. Treatment is performed under local anaesthetic so you feel no sharp pain. Most patients report only mild tenderness the next day, easily managed with standard pain relief."
      ],
      [
        "Can I eat normally after getting an implant?",
        "Yes. Once fully integrated, dental implants withstand full biting force, allowing you to eat apples, steaks, and nuts just like natural teeth."
      ],
      [
        "What if I don't have enough bone?",
        "We perform gentle bone augmentation or sinus lifts if needed, creating a stable solid foundation before implant placement."
      ],
      [
        "How much time off work will I need?",
        "Most patients take only the afternoon of the procedure off and return to work the following morning comfortably."
      ],
      [
        "Who should not get an implant?",
        "Uncontrolled diabetes, heavy smoking, or active untreated gum disease require stabilisation first. We evaluate your suitability during consultation."
      ]
    ],
    "cta_h2": "Ready to smile fully again?",
    "cta_text": "Six consultation slots are open this week. The visit is free and you are under no obligation to book treatment."
  },
  "hydrafacial": {
    "slug": "hydrafacial",
    "title": "HydraFacial & Deep Cleansing Facials | Skin IQ Clinic Bahria Town",
    "breadcrumb": [
      "Aesthetic & Skin Treatments",
      "HydraFacial & Deep Cleansing"
    ],
    "h1_1": "Dull, congested skin?",
    "h1_2": "Reveal your natural glow.",
    "lead": "Signature HydraFacial MD® and medical deep cleansing facials using patented vortex technology to extract impurities, hydrate deeply, and restore glass-skin luminosity with zero downtime.",
    "ticks": [
      "No downtime \u2014 resume your day immediately",
      "Patented vortex extraction removes deep impurities",
      "Customised medical boosters for your skin type"
    ],
    "hero_photo": "/assets/services/ai-hydrafacial.jpg",
    "hero_badges": [
      [
        "top:8%;left:-8%",
        "Patented Vortex-Fusion\u00ae"
      ],
      [
        "bottom:12%;right:-6%",
        "Instant Glass Glow"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"HydraFacial vortex extraction process\">\n  <rect x=\"40\" y=\"240\" width=\"320\" height=\"180\" rx=\"16\" fill=\"#F0E2C2\" opacity=\"0.6\"/>\n  <rect x=\"40\" y=\"190\" width=\"320\" height=\"60\" fill=\"#D98F86\" opacity=\"0.45\"/>\n  <rect x=\"40\" y=\"140\" width=\"320\" height=\"60\" fill=\"#FBF8F2\" opacity=\"0.3\"/>\n  <circle cx=\"120\" cy=\"210\" r=\"7\" fill=\"#E4D9C4\"/>\n  <circle cx=\"200\" cy=\"210\" r=\"7\" fill=\"#E4D9C4\"/>\n  <circle cx=\"280\" cy=\"210\" r=\"7\" fill=\"#E4D9C4\"/>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-100; 0,0; 0,0; 0,-100\" keyTimes=\"0; 0.25; 0.85; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M120 70 L120 180\" stroke=\"#D8B66A\" stroke-width=\"4\" stroke-dasharray=\"6,4\"/>\n    <circle cx=\"120\" cy=\"70\" r=\"14\" fill=\"#B88A3C\"/>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.28; 0.35; 0.85; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <circle cx=\"200\" cy=\"205\" r=\"18\" fill=\"none\" stroke=\"#B88A3C\" stroke-width=\"2.5\">\n      <animate attributeName=\"r\" values=\"8; 26; 8\" dur=\"2s\" repeatCount=\"indefinite\"/>\n    </circle>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.50; 0.58; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <circle cx=\"280\" cy=\"205\" r=\"10\" fill=\"#D8B66A\">\n      <animate attributeName=\"r\" values=\"6; 16; 6\" dur=\"2.5s\" repeatCount=\"indefinite\"/>\n    </circle>\n  </g>\n  <circle cx=\"200\" cy=\"200\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"10; 10; 80; 80; 10\" keyTimes=\"0; 0.66; 0.82; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.7; 0; 0; 0\" keyTimes=\"0; 0.66; 0.76; 0.86; 0.90; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Deep cleanse",
      "2. Vortex extract",
      "3. Peptide infuse"
    ],
    "stats": [
      [
        "30",
        "Minutes treatment",
        "Quick lunchtime procedure with radiant results straight away."
      ],
      [
        "0",
        "Days downtime",
        "No redness or peeling \u2014 apply makeup or attend events same day."
      ],
      [
        "100%",
        "Customised serums",
        "Tailored hyaluronic, salicylic, and peptide infusions."
      ]
    ],
    "process_title": "Four steps from consultation to luminous glow",
    "process_sub": "You always know what happens next and how long it takes.",
    "process": [
      [
        "Consultation",
        "10 min",
        "Skin analysis under clinical magnifying lights to choose targeted serums.",
        "1"
      ],
      [
        "Cleanse & peel",
        "10 min",
        "Gentle exfoliating solution uncovers fresh, receptive new skin cells.",
        "2"
      ],
      [
        "Vortex extraction",
        "10 min",
        "Painless vortex suction dislodges blackheads, debris, and excess sebum.",
        "3"
      ],
      [
        "Antioxidant infusion",
        "10 min",
        "Deep infusion of peptides, antioxidants, and hyaluronic acid.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/hydrafacial-before.jpg",
    "compare_after_img": "/assets/before-after/hydrafacial-after.jpg",
    "case_title": "Congested combination skin",
    "case_data": [
      [
        "Treatment",
        "HydraFacial MD\u00ae Signature with British booster"
      ],
      [
        "Duration",
        "45 minutes"
      ],
      [
        "Visits",
        "1 session (monthly maintenance)"
      ]
    ],
    "faqs": [
      [
        "Does HydraFacial hurt?",
        "Not at all. Patients compare the sensation to a cool, light paintbrush moving over the face with gentle, satisfying suction."
      ],
      [
        "Can I wear makeup immediately after?",
        "You can, but we recommend letting the medical-grade peptides absorb for 4 to 6 hours for the ultimate luminous glow."
      ],
      [
        "How often should I get a HydraFacial?",
        "One session every 4 weeks delivers continuous pore clarity, smooth texture, and balanced hydration."
      ],
      [
        "Is it safe for active acne?",
        "Yes. We use a customised salicylic acid vortex protocol that purifies bacteria without triggering irritation."
      ],
      [
        "Who is the treatment suitable for?",
        "Every skin type and tone, from Fitzpatrick I to VI, including sensitive skin and rosacea-prone individuals."
      ]
    ],
    "cta_h2": "Ready for your healthiest glow?",
    "cta_text": "Consultation slots are open this week in Bahria Town. Enjoy a complimentary skin assessment with our specialists."
  },
  "botox": {
    "slug": "botox",
    "title": "Botox, Dermal Fillers & Anti-Aging | Skin IQ Clinic Bahria Town",
    "breadcrumb": [
      "Aesthetic & Skin Treatments",
      "Botox, Dermal Fillers & Anti-Aging"
    ],
    "h1_1": "Fine lines or volume loss?",
    "h1_2": "Anti-aging with doctor precision.",
    "lead": "Doctor-administered Botox, hyaluronic dermal fillers, and targeted anti-aging protocols restore youthful contours and soften expression lines while keeping your face naturally expressive.",
    "ticks": [
      "Administered exclusively by qualified aesthetic doctors",
      "Authentic FDA-approved Botox & cross-linked dermal fillers",
      "Balanced, subtle anti-aging results that move naturally"
    ],
    "hero_photo": "/assets/services/ai-botox.jpg",
    "hero_badges": [
      [
        "top:10%;left:-8%",
        "Doctor Micro-Dosing"
      ],
      [
        "bottom:10%;right:-6%",
        "Natural Expression"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Botox and scar revision illustration\">\n  <path d=\"M70 200 C70 80 330 80 330 200 C330 360 200 420 200 420 C200 420 70 360 70 200 Z\" fill=\"#F0E2C2\" opacity=\"0.3\" stroke=\"#D8B66A\" stroke-width=\"1.5\"/>\n  <path d=\"M120 150 Q200 130 280 150\" stroke=\"#D98F86\" stroke-width=\"14\" stroke-linecap=\"round\" fill=\"none\"/>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-80; 0,0; 0,0; 0,-80\" keyTimes=\"0; 0.24; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <circle cx=\"160\" cy=\"140\" r=\"5\" fill=\"#B88A3C\"/>\n    <circle cx=\"200\" cy=\"130\" r=\"5\" fill=\"#B88A3C\"/>\n    <circle cx=\"240\" cy=\"140\" r=\"5\" fill=\"#B88A3C\"/>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.30; 0.38; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M120 150 Q200 148 280 150\" stroke=\"#B88A3C\" stroke-width=\"6\" stroke-linecap=\"round\" fill=\"none\"/>\n  </g>\n  <circle cx=\"200\" cy=\"140\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"8; 8; 70; 70; 8\" keyTimes=\"0; 0.66; 0.82; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.66; 0.76; 0.86; 0.90; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Muscle map",
      "2. Micro-dose unit",
      "3. Smooth release"
    ],
    "stats": [
      [
        "15",
        "Minutes session",
        "Quick micro-injection visit with ultra-fine sterile needles."
      ],
      [
        "4-6",
        "Months duration",
        "Long-lasting relaxation before gradual natural reset."
      ],
      [
        "0",
        "Frozen look",
        "Conservative dosing so you smile and express freely."
      ]
    ],
    "process_title": "Four steps from facial mapping to subtle refinement",
    "process_sub": "You always know what happens next and how long it takes.",
    "process": [
      [
        "Facial mapping",
        "15 min",
        "Doctor examines dynamic muscle movements and asymmetry.",
        "1"
      ],
      [
        "Target marking",
        "5 min",
        "Precision micro-points marked to ensure exact dosing and safety.",
        "2"
      ],
      [
        "Micro-injection",
        "10 min",
        "Quick, virtually painless injections with tiny insulin-gauge needles.",
        "3"
      ],
      [
        "Review appointment",
        "2 weeks",
        "Complimentary check-in to assess symmetry and perfect the outcome.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/botoxbefore.png",
    "compare_after_img": "/assets/before-after/botoxafter.png",
    "case_title": "Forehead & frown lines",
    "case_data": [
      [
        "Treatment",
        "Full upper face anti-wrinkle (Allergan)"
      ],
      [
        "Duration",
        "14 days to full effect"
      ],
      [
        "Visits",
        "2 (treatment + 2-week review)"
      ]
    ],
    "faqs": [
      [
        "Will my face look frozen or unnatural?",
        "Never. Our doctors take a conservative, baby-Botox approach. Your facial expressions remain lively and natural."
      ],
      [
        "How long until I see results?",
        "Initial relaxation begins in 3 to 4 days, with complete, polished results settling in by day 14."
      ],
      [
        "Is the treatment painful?",
        "We use ultra-fine needles and topical cooling. Patients describe feeling only a tiny bug bite sensation."
      ],
      [
        "What about acne scar subcision?",
        "Deep tethered scars are released underneath the skin and combined with skin boosters to rebuild collagen permanently."
      ],
      [
        "Are there any restrictions afterwards?",
        "Keep upright for 4 hours and avoid vigorous gym workouts or saunas for 24 hours."
      ]
    ],
    "cta_h2": "Soft, natural elegance awaits",
    "cta_text": "Doctor consultation slots are open this week. Get an honest, pressure-free assessment of your skin goals."
  },
  "laser-hair-removal": {
    "slug": "laser-hair-removal",
    "title": "Laser Hair Removal (Face, Body, Full Face & Full Body) | Skin IQ Clinic",
    "breadcrumb": [
      "Laser Services",
      "Laser Hair Removal"
    ],
    "h1_1": "Face, body, full face or full body?",
    "h1_2": "Permanent smooth freedom.",
    "lead": "Triple-wavelength diode laser for targeted face, underarms, limbs, full face, and full body hair removal. Engineered with -4°C sapphire chill cooling specifically safe for Pakistani skin tones.",
    "ticks": [
      "Sub-zero sapphire contact cooling for pain-free treatment",
      "Safe and effective for Fitzpatrick skin types III to V",
      "Permanent hair reduction in 6 to 8 sessions"
    ],
    "hero_photo": "/assets/services/ai-laser-hair-removal.jpg",
    "hero_badges": [
      [
        "top:10%;left:-8%",
        "Triple 808nm Diode"
      ],
      [
        "bottom:12%;right:-6%",
        "-4\u00b0C Sapphire Ice"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Triple-wavelength laser treatment illustration\">\n  <rect x=\"40\" y=\"220\" width=\"320\" height=\"200\" rx=\"16\" fill=\"#F0E2C2\" opacity=\"0.6\"/>\n  <rect x=\"40\" y=\"180\" width=\"320\" height=\"45\" fill=\"#D98F86\" opacity=\"0.5\"/>\n  <line x1=\"120\" y1=\"180\" x2=\"120\" y2=\"280\" stroke=\"#14110D\" stroke-width=\"4\"/>\n  <circle cx=\"120\" cy=\"285\" r=\"8\" fill=\"#14110D\"/>\n  <line x1=\"200\" y1=\"180\" x2=\"200\" y2=\"290\" stroke=\"#14110D\" stroke-width=\"4\"/>\n  <circle cx=\"200\" cy=\"295\" r=\"8\" fill=\"#14110D\"/>\n  <line x1=\"280\" y1=\"180\" x2=\"280\" y2=\"275\" stroke=\"#14110D\" stroke-width=\"4\"/>\n  <circle cx=\"280\" cy=\"280\" r=\"8\" fill=\"#14110D\"/>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-120; 0,0; 0,0; 0,-120\" keyTimes=\"0; 0.24; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <polygon points=\"180,60 220,60 250,180 150,180\" fill=\"url(#laserGrad)\" opacity=\"0.8\"/>\n    <defs>\n      <linearGradient id=\"laserGrad\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n        <stop offset=\"0%\" stop-color=\"#D8B66A\"/>\n        <stop offset=\"100%\" stop-color=\"#B88A3C\" stop-opacity=\"0.3\"/>\n      </linearGradient>\n    </defs>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.9; 0.9; 0; 0\" keyTimes=\"0; 0.28; 0.35; 0.86; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <rect x=\"150\" y=\"170\" width=\"100\" height=\"16\" rx=\"4\" fill=\"#E8F4F8\" stroke=\"#D8B66A\" stroke-width=\"1.5\"/>\n  </g>\n  <circle cx=\"200\" cy=\"280\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"8; 8; 75; 75; 8\" keyTimes=\"0; 0.66; 0.82; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.66; 0.76; 0.86; 0.90; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Sapphire cool",
      "2. Laser zap root",
      "3. Zero regrowth"
    ],
    "stats": [
      [
        "808",
        "nm Triple wave",
        "Simultaneous 755nm, 808nm, 1064nm wavelengths for all hair depths."
      ],
      [
        "90%",
        "Reduction rate",
        "Clinically verified follicle disabling after a complete treatment cycle."
      ],
      [
        "-4\u00b0C",
        "Sapphire cooling",
        "Sub-zero tip keeps epidermis chilled and completely comfortable."
      ]
    ],
    "process_title": "Four steps from patch test to lasting smoothness",
    "process_sub": "You always know what happens next and how long it takes.",
    "process": [
      [
        "Consultation & patch test",
        "15 min",
        "Assessment of skin phototype and test pulse to configure energy levels.",
        "1"
      ],
      [
        "Cleansing & gel",
        "5 min",
        "Cooling ultrasound transmission gel applied to glide smoothly over skin.",
        "2"
      ],
      [
        "Laser gliding",
        "15\u201340 min",
        "Rapid in-motion pulses target hair roots with zero skin burning.",
        "3"
      ],
      [
        "Soothing aftercare",
        "5 min",
        "Cooling aloe vera lotion and SPF application before you head home.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/laser-hair-removal-before.jpg",
    "compare_after_img": "/assets/before-after/laser-hair-removal-after.jpg",
    "case_title": "Full legs & underarms",
    "case_data": [
      [
        "Treatment",
        "Triple-Wavelength Diode Laser"
      ],
      [
        "Duration",
        "6 sessions spaced 5 weeks apart"
      ],
      [
        "Visits",
        "6"
      ]
    ],
    "faqs": [
      [
        "Does laser hair removal hurt?",
        "With our sub-zero sapphire cooling, most patients only feel a soothing, cool glide with occasional light tingling."
      ],
      [
        "How many sessions will I need?",
        "Hair grows in distinct biological cycles. Between 6 and 8 sessions are recommended to catch every follicle."
      ],
      [
        "Is it safe for Asian and tanned skin?",
        "Yes. Our triple-wavelength machine includes 1064nm Nd:YAG bypass technology, safe for olive and deeper skin tones."
      ],
      [
        "How should I prepare before a session?",
        "Shave the treatment area 24 hours prior with a clean razor. Avoid waxing, threading, or plucking for 3 weeks."
      ],
      [
        "Will hair grow back thicker?",
        "No. Medical laser weakens follicles permanently. Any sparse residual regrowth is ultra-fine vellus hair."
      ]
    ],
    "cta_h2": "Experience lasting silkiness",
    "cta_text": "Free patch tests and consultation slots are available this week in Bahria Town. Say goodbye to razor burn forever."
  },
  "hair-prp": {
    "slug": "hair-prp",
    "title": "Hair PRP & GFC Therapy | Skin IQ Clinic Bahria Town",
    "breadcrumb": [
      "Hair Restoration",
      "Hair PRP & GFC"
    ],
    "h1_1": "Hair thinning or falling?",
    "h1_2": "Stimulate dense regrowth.",
    "lead": "Swiss centrifuge technology concentrates autologous platelets and Growth Factor Concentrates (GFC) to awaken dormant hair follicles, halt shedding, and restore natural density.",
    "ticks": [
      "100% autologous \u2014 uses your own biological growth factors",
      "High-concentration Swiss double-spin centrifuge",
      "Proven reduction in shedding within 3 to 4 weeks"
    ],
    "hero_photo": "/assets/services/ai-hair-prp.jpg",
    "hero_badges": [
      [
        "top:10%;left:-8%",
        "Swiss Centrifuged PRP"
      ],
      [
        "bottom:12%;right:-6%",
        "Autologous GFC"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Hair PRP follicle restoration illustration\">\n  <rect x=\"40\" y=\"200\" width=\"320\" height=\"220\" rx=\"16\" fill=\"#F0E2C2\" opacity=\"0.6\"/>\n  <rect x=\"40\" y=\"160\" width=\"320\" height=\"45\" fill=\"#D98F86\" opacity=\"0.5\"/>\n  <g>\n    <path d=\"M120 160 C120 280 140 280 140 160\" stroke=\"#1D1812\" stroke-width=\"2\" fill=\"none\"/>\n    <circle cx=\"130\" cy=\"270\" r=\"10\" fill=\"#B88A3C\" opacity=\"0.7\"/>\n    <path d=\"M200 160 C200 290 220 290 220 160\" stroke=\"#1D1812\" stroke-width=\"3\" fill=\"none\"/>\n    <circle cx=\"210\" cy=\"280\" r=\"14\" fill=\"#B88A3C\" opacity=\"0.8\"/>\n    <path d=\"M280 160 C280 270 300 270 300 160\" stroke=\"#1D1812\" stroke-width=\"2\" fill=\"none\"/>\n    <circle cx=\"290\" cy=\"265\" r=\"10\" fill=\"#B88A3C\" opacity=\"0.7\"/>\n  </g>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-100; 0,0; 0,0; 0,-100\" keyTimes=\"0; 0.24; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M210 80 Q210 130 210 250\" stroke=\"#D8B66A\" stroke-width=\"4\" stroke-dasharray=\"8,4\"/>\n    <circle cx=\"210\" cy=\"80\" r=\"14\" fill=\"#B88A3C\"/>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.30; 0.38; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <line x1=\"205\" y1=\"160\" x2=\"205\" y2=\"60\" stroke=\"#14110D\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"125\" y1=\"160\" x2=\"125\" y2=\"80\" stroke=\"#14110D\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n    <line x1=\"285\" y1=\"160\" x2=\"285\" y2=\"80\" stroke=\"#14110D\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  </g>\n  <circle cx=\"210\" cy=\"270\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"8; 8; 75; 75; 8\" keyTimes=\"0; 0.66; 0.82; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.66; 0.76; 0.86; 0.90; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Blood draw",
      "2. Swiss centrifuge",
      "3. Regrowth active"
    ],
    "stats": [
      [
        "5x",
        "Platelet concentration",
        "Swiss sterile tubes yield maximum pure regenerative growth factors."
      ],
      [
        "88%",
        "Reduction in shedding",
        "Patients notice dramatic reduction in daily hair loss within 30 days."
      ],
      [
        "4",
        "Initial sessions",
        "Monthly progressive stimulation protocol for optimal root thickening."
      ]
    ],
    "process_title": "Four steps from consultation to stronger hair",
    "process_sub": "You always know what happens next and how long it takes.",
    "process": [
      [
        "Trichoscopy analysis",
        "15 min",
        "Digital microscopic scalp scan measures follicle density and hair shaft diameter.",
        "1"
      ],
      [
        "Gentle blood draw",
        "5 min",
        "A standard small sample is placed in high-purity medical separator tubes.",
        "2"
      ],
      [
        "Swiss spin",
        "15 min",
        "Centrifuge separates gold active platelets and GFC from red blood cells.",
        "3"
      ],
      [
        "Micro-injection",
        "15 min",
        "Doctor micro-doses growth factors into thinning scalp zones under local cooling.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/hair-prp-before.jpg",
    "compare_after_img": "/assets/before-after/hair-prp-after.jpg",
    "case_title": "Male androgenetic thinning",
    "case_data": [
      [
        "Treatment",
        "Swiss PRP + GFC Growth Factors"
      ],
      [
        "Duration",
        "4 months"
      ],
      [
        "Visits",
        "4 sessions"
      ]
    ],
    "faqs": [
      [
        "Is hair PRP painful?",
        "We apply topical anaesthetic gel and pneumatic vibration anaesthesia, making injections easily tolerable."
      ],
      [
        "How soon will I see results?",
        "Hair shedding slows dramatically in 3 to 4 weeks. New baby hair growth becomes visible between months 2 and 3."
      ],
      [
        "Is PRP safe?",
        "Completely. Because it utilizes your own blood, there is zero risk of allergic reaction, foreign rejection, or infection."
      ],
      [
        "Can women undergo PRP?",
        "Yes. PRP is highly effective for female pattern hair loss, hormonal thinning, and post-pregnancy hair shedding."
      ],
      [
        "How many sessions are required?",
        "We recommend 4 sessions spaced 4 weeks apart, followed by a maintenance session every 6 months."
      ]
    ],
    "cta_h2": "Reclaim thicker, fuller hair",
    "cta_text": "Scalp mapping appointments are available this week at Skin IQ Clinic. Book your confidential consultation today."
  },
  "cosmetic-dentistry": {
    "slug": "cosmetic-dentistry",
    "title": "Cosmetic Dental Care, Teeth Whitening & Smile Makeovers | Skin IQ Clinic",
    "breadcrumb": [
      "Dental & Physiotherapy Services",
      "Cosmetic Dental, Whitening & Smile Makeovers"
    ],
    "h1_1": "Ready to transform your smile?",
    "h1_2": "Design your ideal makeover.",
    "lead": "Comprehensive cosmetic dental care including Philips Zoom teeth whitening, composite bonding, custom e.max porcelain veneers, and complete Digital Smile Design makeovers.",
    "ticks": [
      "Digital 3D smile preview before any procedure starts",
      "Ultra-thin e.max porcelain handcrafted in German labs",
      "Stain-resistant, natural translucency matching real enamel"
    ],
    "hero_photo": "/assets/services/ai-cosmetic-dentistry.jpg",
    "hero_badges": [
      [
        "top:8%;left:-8%",
        "Digital Smile Design"
      ],
      [
        "bottom:12%;right:-6%",
        "e.max\u00ae Porcelain"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Cosmetic smile design illustration\">\n  <path d=\"M40 180 Q200 130 360 180 L360 220 Q200 170 40 220 Z\" fill=\"#D98F86\"/>\n  <path d=\"M50 210 Q200 170 350 210 Q200 320 50 210 Z\" fill=\"#14110D\"/>\n  <g fill=\"#FFFFFF\" stroke=\"#D8B66A\" stroke-width=\"2\">\n    <path d=\"M90 200 C90 280 130 280 130 200 Z\"/>\n    <path d=\"M135 195 C135 295 180 295 180 195 Z\"/>\n    <path d=\"M185 190 C185 305 235 305 235 190 Z\"/>\n    <path d=\"M240 195 C240 295 285 295 285 195 Z\"/>\n    <path d=\"M290 200 C290 280 330 280 330 200 Z\"/>\n  </g>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-120; 0,0; 0,0; 0,-120\" keyTimes=\"0; 0.24; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <line x1=\"80\" y1=\"120\" x2=\"340\" y2=\"120\" stroke=\"#D8B66A\" stroke-width=\"3\" stroke-dasharray=\"10,6\"/>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.30; 0.38; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <polygon points=\"210,170 215,185 230,190 215,195 210,210 205,195 190,190 205,185\" fill=\"#D8B66A\"/>\n  </g>\n  <circle cx=\"210\" cy=\"210\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"8; 8; 80; 80; 8\" keyTimes=\"0; 0.66; 0.82; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.66; 0.76; 0.86; 0.90; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. 3D Smile scan",
      "2. e.max Crafting",
      "3. Luminous smile"
    ],
    "stats": [
      [
        "8",
        "Shades lighter",
        "Philips Zoom laser whitening delivers rapid bright results in 45 min."
      ],
      [
        "15+",
        "Years lifespan",
        "High-strength e.max lithium disilicate porcelain resists wear and staining."
      ],
      [
        "2",
        "Visits to finish",
        "Walk away with your finished Hollywood smile in as few as two clinic visits."
      ]
    ],
    "process_title": "Four steps from digital design to confident smile",
    "process_sub": "You always know what happens next and how long it takes.",
    "process": [
      [
        "Digital Smile Design",
        "30 min",
        "3D intraoral scan and facial photographs create an interactive simulation.",
        "1"
      ],
      [
        "Smile trial",
        "30 min",
        "Try on temporary resin mock-up in your mouth to verify shape, shade, and bite.",
        "2"
      ],
      [
        "Precision prep",
        "60 min",
        "Ultra-conservative preparation removing as little as 0.3mm of enamel.",
        "3"
      ],
      [
        "Bonding & polish",
        "60 min",
        "Permanent bonding of custom veneers with dual-cure medical resin.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/cosmetic-dentistry-before.jpg",
    "compare_after_img": "/assets/before-after/cosmetic-dentistry-after.jpg",
    "case_title": "Full upper cosmetic arch",
    "case_data": [
      [
        "Treatment",
        "8 e.max Porcelain Veneers + Zoom Whitening"
      ],
      [
        "Duration",
        "10 days"
      ],
      [
        "Visits",
        "3"
      ]
    ],
    "faqs": [
      [
        "Do veneers look like fake teeth?",
        "Not with e.max porcelain. We replicate the micro-texture, light reflection, and incisal translucency of natural enamel."
      ],
      [
        "How much tooth enamel is removed?",
        "Very little. Our minimally invasive protocols require only 0.3mm to 0.5mm preparation, keeping your natural teeth sound."
      ],
      [
        "Will my veneers stain over time?",
        "No. Medical dental porcelain is completely non-porous and resists staining from tea, coffee, and spices permanently."
      ],
      [
        "Can I see my smile before committing?",
        "Yes! Our Digital Smile Design mock-up lets you see and physically preview your new smile in your mouth before treatment."
      ],
      [
        "What is the recovery period?",
        "None. You walk out with temporary veneers, and once final veneers are bonded, you eat and speak normally immediately."
      ]
    ],
    "cta_h2": "Smile with total confidence",
    "cta_text": "Schedule a complimentary Digital Smile Design consultation in Bahria Town this week. Discover what your smile can look like."
  },
  "physiotherapy": {
    "slug": "physiotherapy",
    "title": "Physiotherapy, Rehab & Pain Management | Skin IQ Clinic Bahria Town",
    "breadcrumb": [
      "Dental & Physiotherapy Services",
      "Physiotherapy & Rehabilitation"
    ],
    "h1_1": "Injury, stiffness or chronic pain?",
    "h1_2": "Restore pain-free motion.",
    "lead": "Doctor-led rehabilitation therapy, targeted pain management, accelerated sports injury recovery, and structured post-surgical programs tailored to restore your mobility safely.",
    "ticks": [
      "Targeted pain management & orthopedic rehabilitation therapy",
      "Structured sports injury recovery & return-to-play protocols",
      "Dedicated post-surgical physiotherapy & mobility restoration"
    ],
    "hero_photo": "/assets/services/ai-physiotherapy.jpg",
    "hero_badges": [
      [
        "top:10%;left:-8%",
        "Computerized Traction"
      ],
      [
        "bottom:12%;right:-6%",
        "Pain-Free Mobility"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Spinal decompression therapy illustration\">\n  <g>\n    <rect x=\"160\" y=\"50\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#E9D3A6\" stroke=\"#D8B66A\" stroke-width=\"1.5\"/>\n    <rect x=\"175\" y=\"88\" width=\"50\" height=\"12\" rx=\"4\" fill=\"#D98F86\"/>\n    <rect x=\"160\" y=\"100\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#E9D3A6\" stroke=\"#D8B66A\" stroke-width=\"1.5\"/>\n    <rect x=\"175\" y=\"138\" width=\"50\" height=\"12\" rx=\"4\" fill=\"#D98F86\"/>\n    <rect x=\"160\" y=\"150\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#E9D3A6\" stroke=\"#D8B66A\" stroke-width=\"1.5\"/>\n    <rect x=\"175\" y=\"188\" width=\"50\" height=\"10\" rx=\"3\" fill=\"#B88A3C\"/>\n    <rect x=\"160\" y=\"198\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#E9D3A6\" stroke=\"#D8B66A\" stroke-width=\"1.5\"/>\n    <rect x=\"175\" y=\"236\" width=\"50\" height=\"12\" rx=\"4\" fill=\"#D98F86\"/>\n    <rect x=\"160\" y=\"248\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#E9D3A6\" stroke=\"#D8B66A\" stroke-width=\"1.5\"/>\n  </g>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,0; 0,-15; 0,-15; 0,0\" keyTimes=\"0; 0.24; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <polygon points=\"200,20 185,40 215,40\" fill=\"#B88A3C\"/>\n  </g>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,0; 0,15; 0,15; 0,0\" keyTimes=\"0; 0.24; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <polygon points=\"200,310 185,290 215,290\" fill=\"#B88A3C\"/>\n  </g>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.30; 0.38; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <rect x=\"170\" y=\"186\" width=\"60\" height=\"14\" rx=\"5\" fill=\"#D8B66A\"/>\n  </g>\n  <circle cx=\"200\" cy=\"193\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"8; 8; 75; 75; 8\" keyTimes=\"0; 0.66; 0.82; 0.86; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.66; 0.76; 0.86; 0.90; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Spinal scan",
      "2. Decompression",
      "3. Free mobility"
    ],
    "stats": [
      [
        "86%",
        "Success rate",
        "Significant pain reduction documented without surgery or invasive injections."
      ],
      [
        "30",
        "Minutes per session",
        "Comfortable, targeted manual therapy and mechanical spinal relief."
      ],
      [
        "0",
        "Surgical risks",
        "Non-invasive, drug-free rehabilitation with long-term postural stability."
      ]
    ],
    "process_title": "Four steps from pain to restored active life",
    "process_sub": "You always know what happens next and how long it takes.",
    "process": [
      [
        "Clinical diagnosis",
        "20 min",
        "Postural check, range of motion, and nerve reflex testing.",
        "1"
      ],
      [
        "Spinal decompression",
        "20 min",
        "Gentle computerized table unloads compressed lumbar or cervical discs.",
        "2"
      ],
      [
        "Manual therapy & dry needling",
        "15 min",
        "Myofascial trigger point release restores blood flow and breaks muscle spasm.",
        "3"
      ],
      [
        "Rehabilitation exercises",
        "15 min",
        "Core stabilizer strengthening exercises designed to prevent pain recurrence.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/service-physio.jpg",
    "compare_after_img": "/assets/compare-physio-after.jpg",
    "case_title": "L4-L5 lumbar disc bulge",
    "case_data": [
      [
        "Treatment",
        "Spinal Decompression + Manual Mobilization"
      ],
      [
        "Duration",
        "6 weeks"
      ],
      [
        "Visits",
        "8 sessions"
      ]
    ],
    "faqs": [
      [
        "Does spinal decompression hurt?",
        "No. The procedure is deeply relaxing. Many patients even fall asleep while the computer gently unloads spinal pressure."
      ],
      [
        "What conditions do you treat?",
        "Sciatica, herniated discs, chronic neck stiffness, frozen shoulder, knee osteoarthritis, and sports injuries."
      ],
      [
        "How many visits will I need?",
        "Most acute pain settles significantly within 4 to 6 sessions; full rehabilitative stabilization typically takes 8 to 10 visits."
      ],
      [
        "Is dry needling the same as acupuncture?",
        "No. Dry needling uses Western neuro-anatomy to directly release contracted muscle trigger points and relieve nerve tension."
      ],
      [
        "Do I need an MRI before starting?",
        "If you already have MRI or X-ray reports, please bring them along. Otherwise, our doctor will perform clinical diagnostic tests first."
      ]
    ],
    "cta_h2": "Live without persistent pain",
    "cta_text": "Spine, sports injury & post-surgical physiotherapy slots are available this week in Bahria Town. Start your recovery journey today."
  },
  "skin-rejuvenation": {
    "slug": "skin-rejuvenation",
    "title": "Skin Rejuvenation, Brightening & Chemical Peels | Skin IQ Clinic",
    "breadcrumb": [
      "Aesthetic & Skin Treatments",
      "Skin Rejuvenation, Brightening & Peels"
    ],
    "h1_1": "Uneven tone or pigmentation?",
    "h1_2": "Rejuvenate & brighten safely.",
    "lead": "Doctor-formulated chemical peels, glutathione skin brightening protocols, and dermal cellular rejuvenation engineered specifically for South Asian skin tones without harsh peeling.",
    "ticks": [
      "Melanin-safe protocols tailored for Pakistani skin phototypes",
      "Targets melasma, sun spots, dullness, and uneven skin texture",
      "Minimal redness with visible brightness from session one"
    ],
    "hero_photo": "/assets/services/ai-skin-rejuvenation.jpg",
    "hero_badges": [
      [
        "top:10%;left:-6%",
        "Melanin-Safe Peels"
      ],
      [
        "bottom:14%;right:-4%",
        "Radiance Renewal"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Skin rejuvenation and chemical peel layer illustration\">\n  <rect x=\"45\" y=\"230\" width=\"310\" height=\"180\" rx=\"18\" fill=\"#F0E2C2\" opacity=\"0.65\"/>\n  <rect x=\"45\" y=\"180\" width=\"310\" height=\"55\" fill=\"#D98F86\" opacity=\"0.45\"/>\n  <rect x=\"45\" y=\"135\" width=\"310\" height=\"48\" fill=\"#FBF8F2\" opacity=\"0.4\"/>\n  <g>\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-60; 0,0; 0,0; 0,-60\" keyTimes=\"0; 0.25; 0.85; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M100 135 Q200 115 300 135\" stroke=\"#D8B66A\" stroke-width=\"5\" fill=\"none\"/>\n    <circle cx=\"200\" cy=\"100\" r=\"16\" fill=\"#B88A3C\"/>\n  </g>\n  <circle cx=\"200\" cy=\"190\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"10; 10; 75; 75; 10\" keyTimes=\"0; 0.6; 0.82; 0.88; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.6; 0.74; 0.88; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Pigmentation scan",
      "2. Controlled peel",
      "3. Luminous renewal"
    ],
    "stats": [
      [
        "35",
        "Minutes session",
        "Fast clinical resurfacing and brightening visit with clear aftercare."
      ],
      [
        "4-6",
        "Sessions cycle",
        "Progressive dermal renewal that builds brighter, even-toned clarity."
      ],
      [
        "100%",
        "Doctor-calibrated",
        "Acid strengths and brightening boosters tailored to your Fitzpatrick score."
      ]
    ],
    "process_title": "Four steps from dull tone to radiant clarity",
    "process_sub": "Controlled, medical-grade skin renewal at every step.",
    "process": [
      [
        "Dermal mapping",
        "10 min",
        "Evaluates pigment depth, barrier strength, and sensitivity.",
        "1"
      ],
      [
        "Barrier prep",
        "5 min",
        "Medical degreasing cleanse ensures even, predictable solution penetration.",
        "2"
      ],
      [
        "Peel & infusion",
        "15 min",
        "Layered brightening acid or bio-revitalizer followed by neutralisation.",
        "3"
      ],
      [
        "Barrier seal & SPF",
        "5 min",
        "Soothing peptide mask and broad-spectrum mineral UV protection.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/chemical-peel-before.jpg",
    "compare_after_img": "/assets/before-after/chemical-peel-after.jpg",
    "case_title": "Melasma & sun pigmentation",
    "case_data": [
      [
        "Treatment",
        "Brightening Chemical Peel + Peptide Renewal"
      ],
      [
        "Duration",
        "8 weeks"
      ],
      [
        "Visits",
        "4 sessions"
      ]
    ],
    "faqs": [
      [
        "Will my skin peel heavily or look red?",
        "Most of our signature brightening peels produce gentle micro-exfoliation rather than heavy downtime sheets."
      ],
      [
        "Is this safe for South Asian / darker skin tones?",
        "Yes. We carefully avoid overly aggressive concentrations that can trigger post-inflammatory hyperpigmentation."
      ],
      [
        "How many sessions will I need?",
        "Clients see noticeable radiance after 1 visit; stubborn melasma and uneven pigmentation clear over 4 to 6 sessions."
      ],
      [
        "What aftercare is required?",
        "Daily broad-spectrum SPF 50+ and gentle hydrating cleansers are essential to protect fresh new skin cells."
      ],
      [
        "Can I combine this with HydraFacial?",
        "Yes — alternating HydraFacial and brightening peels gives superior hydration and clarity."
      ]
    ],
    "cta_h2": "Brighter, clearer skin starts here",
    "cta_text": "Consultation slots are open this week in Bahria Town. Get a custom skin brightening plan from our doctors."
  },
  "acne-scar-care": {
    "slug": "acne-scar-care",
    "title": "Acne & Acne Scar Care | Skin IQ Clinic Bahria Town",
    "breadcrumb": [
      "Aesthetic & Skin Treatments",
      "Acne & Acne Scar Care"
    ],
    "h1_1": "Active breakouts or pitted scars?",
    "h1_2": "Rebuild smooth skin.",
    "lead": "Targeted dermatological acne control paired with subcision, TCA Cross, RF microneedling, and collagen remodeling to resolve breakouts and permanently smooth scar depressions.",
    "ticks": [
      "Treats active hormonal, cystic, and inflammatory acne",
      "Targets rolling, boxcar, and ice-pick acne scars at the root",
      "Medical combination protocols customized per scar type"
    ],
    "hero_photo": "/assets/services/ai-acne-scar-care.jpg",
    "hero_badges": [
      [
        "top:10%;left:-6%",
        "Subcision & RF Needling"
      ],
      [
        "bottom:14%;right:-4%",
        "Collagen Remodeling"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Acne scar remodeling illustration\">\n  <rect x=\"45\" y=\"230\" width=\"310\" height=\"180\" rx=\"18\" fill=\"#F0E2C2\" opacity=\"0.65\"/>\n  <path d=\"M45 190 L150 190 Q200 225 250 190 L355 190 L355 240 L45 240 Z\" fill=\"#D98F86\" opacity=\"0.5\"/>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.30; 0.42; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <path d=\"M150 190 Q200 190 250 190\" stroke=\"#B88A3C\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n  </g>\n  <circle cx=\"200\" cy=\"198\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"10; 10; 70; 70; 10\" keyTimes=\"0; 0.6; 0.82; 0.88; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.6; 0.74; 0.88; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Scar mapping",
      "2. Fiber release",
      "3. Dermal rebuild"
    ],
    "stats": [
      [
        "70%",
        "Texture improvement",
        "Visible smoothing of deep tethered scars across a planned treatment series."
      ],
      [
        "45",
        "Minutes procedure",
        "Performed comfortably under strong prescription numbing cream."
      ],
      [
        "3-4",
        "Sessions spacing",
        "Spaced monthly to allow your natural collagen matrix to thicken."
      ]
    ],
    "process_title": "Four steps from acne scarring to smoother texture",
    "process_sub": "Every scar type gets its own clinically targeted approach.",
    "process": [
      [
        "Clinical classification",
        "15 min",
        "Physician identifies active acne vs rolling, boxcar, and ice-pick scars.",
        "1"
      ],
      [
        "Topical anaesthesia",
        "25 min",
        "High-strength medical numbing ensures comfortable subcision or microneedling.",
        "2"
      ],
      [
        "Targeted remodeling",
        "25 min",
        "Doctor performs subcision, TCA Cross, or RF microneedling.",
        "3"
      ],
      [
        "Calming recovery",
        "10 min",
        "Growth-factor serum infusion and soothing LED light therapy.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/acne-before.png",
    "compare_after_img": "/assets/before-after/acne-after.png",
    "case_title": "Atrophic cheek acne scars",
    "case_data": [
      [
        "Treatment",
        "Subcision + RF Microneedling + Scar Booster"
      ],
      [
        "Duration",
        "3 months"
      ],
      [
        "Visits",
        "3 sessions"
      ]
    ],
    "faqs": [
      [
        "Can acne scars really go away?",
        "While scars cannot always be erased 100%, tethered depressions can be lifted and smoothed 60–80% permanently through combined remodeling."
      ],
      [
        "Do I need to clear active acne first?",
        "Yes, calming active breakouts prevents new scars while preparing skin safely for subcision or microneedling."
      ],
      [
        "How long is the recovery time?",
        "Mild redness or swelling lasts 48–72 hours. Most patients resume daily routine smoothly within two days."
      ],
      [
        "What treatments are used together?",
        "Depending on scar depth, doctors combine subcision, TCA Cross, medical peels, RF microneedling, and facial PRP."
      ],
      [
        "Are results permanent?",
        "New collagen built inside released scar tissue stays permanently once your acne is kept under control."
      ]
    ],
    "cta_h2": "Smooth, confident skin is possible",
    "cta_text": "Book your acne and scar assessment this week in Bahria Town for a tailored dermatologist plan."
  },
  "facial-prp": {
    "slug": "facial-prp",
    "title": "PRP (Platelet-Rich Plasma) for the Face | Skin IQ Clinic Bahria Town",
    "breadcrumb": [
      "Aesthetic & Skin Treatments",
      "PRP for the Face"
    ],
    "h1_1": "Tired, dull or thinning skin?",
    "h1_2": "Regenerate from within.",
    "lead": "Autologous facial PRP channels your body’s own natural healing growth factors via precision micro-needling or micro-infusion to rebuild elastin, brighten under-eyes, and refine pores.",
    "ticks": [
      "100% natural — derived purely from your own platelets",
      "Boosts collagen, elasticity, and under-eye vibrancy",
      "Zero synthetic chemicals with sterile Swiss centrifuge prep"
    ],
    "hero_photo": "/assets/services/ai-facial-prp.jpg",
    "hero_badges": [
      [
        "top:10%;left:-6%",
        "Natural Growth Factors"
      ],
      [
        "bottom:14%;right:-4%",
        "Collagen & Under-Eyes"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Facial PRP regeneration illustration\">\n  <rect x=\"45\" y=\"210\" width=\"310\" height=\"200\" rx=\"18\" fill=\"#F0E2C2\" opacity=\"0.6\"/>\n  <rect x=\"45\" y=\"165\" width=\"310\" height=\"48\" fill=\"#D98F86\" opacity=\"0.48\"/>\n  <circle cx=\"140\" cy=\"190\" r=\"10\" fill=\"#D8B66A\" opacity=\"0.7\"/>\n  <circle cx=\"200\" cy=\"190\" r=\"12\" fill=\"#D8B66A\" opacity=\"0.85\"/>\n  <circle cx=\"260\" cy=\"190\" r=\"10\" fill=\"#D8B66A\" opacity=\"0.7\"/>\n  <circle cx=\"200\" cy=\"190\" fill=\"none\" stroke=\"#B88A3C\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"12; 12; 78; 78; 12\" keyTimes=\"0; 0.55; 0.8; 0.88; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.85; 0; 0; 0\" keyTimes=\"0; 0.55; 0.7; 0.88; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Blood centrifuge",
      "2. Micro-infusion",
      "3. Collagen boost"
    ],
    "stats": [
      [
        "100%",
        "Autologous plasma",
        "Pure patient-derived growth factors with zero allergy risk."
      ],
      [
        "40",
        "Minutes visit",
        "Quick clinical session with medical numbing for total comfort."
      ],
      [
        "3",
        "Recommended visits",
        "Monthly sessions build lasting dermal thickness and luminosity."
      ]
    ],
    "process_title": "Four steps from consultation to natural cellular renewal",
    "process_sub": "Clean, sterile regenerative medicine without synthetic fillers.",
    "process": [
      [
        "Skin check & draw",
        "10 min",
        "Small venous sample drawn into sterile Swiss PRP separator tube.",
        "1"
      ],
      [
        "Centrifuge spin",
        "12 min",
        "Dual-spin separation isolates golden platelet-rich growth plasma.",
        "2"
      ],
      [
        "Precision application",
        "15 min",
        "Applied via micro-needling or targeted micro-deposits under anaesthetic.",
        "3"
      ],
      [
        "LED recovery",
        "10 min",
        "Calming cooling mask and healing guidance for rapid radiance.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/facial-prp-before.jpg",
    "compare_after_img": "/assets/before-after/facial-prp-after.jpg",
    "case_title": "Fine lines & under-eye vitality",
    "case_data": [
      [
        "Treatment",
        "Full Face & Under-Eye PRP Vampire Facial"
      ],
      [
        "Duration",
        "10 weeks"
      ],
      [
        "Visits",
        "3 sessions"
      ]
    ],
    "faqs": [
      [
        "What is facial PRP good for?",
        "It excels at smoothing fine lines, tightening enlarged pores, brightening dark under-eyes, and fading superficial scars."
      ],
      [
        "How long does redness last?",
        "Skin stays slightly pink for 24 hours after micro-needling, settling cleanly by day two."
      ],
      [
        "How is PRP different from dermal fillers?",
        "Fillers restore structural volume instantly, whereas PRP stimulates your own living cells to generate new collagen naturally."
      ],
      [
        "Is facial PRP safe?",
        "Completely — since it uses your own blood plasma, there is zero risk of synthetic reactions."
      ],
      [
        "When do results peak?",
        "Glow appears in 7–10 days while new collagen firmness continues building over 4 to 8 weeks."
      ]
    ],
    "cta_h2": "Awaken your natural skin radiance",
    "cta_text": "Facial PRP consultation slots are available this week at Skin IQ Clinic in Bahria Town."
  },
  "fue-hair-transplant": {
    "slug": "fue-hair-transplant",
    "title": "FUE Hair Transplants, Beard & Eyebrow Restoration | Skin IQ Clinic",
    "breadcrumb": [
      "Hair Restoration",
      "FUE Transplant, Beard & Eyebrow"
    ],
    "h1_1": "Receding hairline or thin beard?",
    "h1_2": "Permanent natural restoration.",
    "lead": "Doctor-performed Follicular Unit Extraction (FUE) hair transplants, high-density beard sculpting, and delicate eyebrow restoration with natural angle artistry and zero linear scars.",
    "ticks": [
      "Natural hairline, beard & eyebrow angle design by surgical doctors",
      "Scarless sapphire/micro-FUE extraction under local anaesthesia",
      "High graft survival rate with structured post-op PRP support"
    ],
    "hero_photo": "/assets/services/ai-fue-hair-transplant.jpg",
    "hero_badges": [
      [
        "top:10%;left:-6%",
        "Micro-FUE Precision"
      ],
      [
        "bottom:14%;right:-4%",
        "Beard & Eyebrow Design"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"FUE hair graft implantation illustration\">\n  <rect x=\"45\" y=\"220\" width=\"310\" height=\"190\" rx=\"18\" fill=\"#F0E2C2\" opacity=\"0.6\"/>\n  <rect x=\"45\" y=\"175\" width=\"310\" height=\"48\" fill=\"#D98F86\" opacity=\"0.5\"/>\n  <path d=\"M125 175 L125 275\" stroke=\"#14110D\" stroke-width=\"3\"/>\n  <path d=\"M200 175 L200 285\" stroke=\"#14110D\" stroke-width=\"3.5\"/>\n  <path d=\"M275 175 L275 275\" stroke=\"#14110D\" stroke-width=\"3\"/>\n  <g>\n    <animate attributeName=\"opacity\" values=\"0; 0; 1; 1; 0; 0\" keyTimes=\"0; 0.30; 0.42; 0.86; 0.94; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <line x1=\"125\" y1=\"175\" x2=\"125\" y2=\"95\" stroke=\"#14110D\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n    <line x1=\"200\" y1=\"175\" x2=\"200\" y2=\"85\" stroke=\"#14110D\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n    <line x1=\"275\" y1=\"175\" x2=\"275\" y2=\"95\" stroke=\"#14110D\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  </g>\n  <circle cx=\"200\" cy=\"225\" fill=\"none\" stroke=\"#D8B66A\" stroke-width=\"2.5\">\n    <animate attributeName=\"r\" values=\"10; 10; 80; 80; 10\" keyTimes=\"0; 0.6; 0.82; 0.88; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n    <animate attributeName=\"opacity\" values=\"0; 0; 0.8; 0; 0; 0\" keyTimes=\"0; 0.6; 0.74; 0.88; 0.92; 1\" dur=\"10s\" repeatCount=\"indefinite\"/>\n  </circle>\n</svg>",
    "captions": [
      "1. Graft harvest",
      "2. Sapphire channels",
      "3. Natural density"
    ],
    "stats": [
      [
        "97%",
        "Graft survival",
        "Strict chilled storage and gentle micro-punch extraction maximize growth."
      ],
      [
        "1",
        "Day outpatient",
        "Comfortable awake procedure — return home the very same evening."
      ],
      [
        "100%",
        "Permanent hair",
        "DHT-resistant donor follicles continue growing naturally for life."
      ]
    ],
    "process_title": "Four steps from hairline design to lifelong density",
    "process_sub": "Meticulous surgical artistry across scalp, beard, and eyebrows.",
    "process": [
      [
        "Hairline & donor plan",
        "30 min",
        "Digital density scan maps donor capacity and natural hairline contours.",
        "1"
      ],
      [
        "Micro-FUE harvest",
        "2 hours",
        "Individual follicles extracted cleanly without stitches or linear scarring.",
        "2"
      ],
      [
        "Sapphire implantation",
        "2-3 hours",
        "Micro-slits placed at natural exit angles for seamless scalp, beard or brow flow.",
        "3"
      ],
      [
        "PRP & recovery checks",
        "Day 3 & 10",
        "Guided clinic wash and follow-up PRP to accelerate graft anchorage.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/fue-hair-transplant-before.jpg",
    "compare_after_img": "/assets/before-after/fue-hair-transplant-after.jpg",
    "case_title": "Frontal hairline & crown FUE",
    "case_data": [
      [
        "Treatment",
        "3,000 Grafts Micro-FUE + Post-Op PRP"
      ],
      [
        "Duration",
        "6-9 months mature growth"
      ],
      [
        "Procedure Time",
        "1 day session"
      ]
    ],
    "faqs": [
      [
        "Does an FUE hair transplant hurt?",
        "Only local numbing feels like mild pinches for a few minutes; during extraction and implantation you feel zero pain."
      ],
      [
        "Do you also perform beard and eyebrow transplants?",
        "Yes! Using ultra-fine single-hair grafts, we naturally fill patchy beards, sideburns, and thin or scarred eyebrows."
      ],
      [
        "Will there be any visible scar?",
        "No linear scar. Micro-FUE leaves microscopic pin-dots that heal invisibly even under short haircuts."
      ],
      [
        "When does transplanted hair start growing?",
        "New permanent hair begins sprouting around month 3, thickening progressively through months 6 to 12."
      ],
      [
        "How soon can I return to work?",
        "Most office patients return comfortably within 3 to 5 days following our clinic first-wash guidance."
      ]
    ],
    "cta_h2": "Permanent natural hair starts today",
    "cta_text": "Book a confidential FUE donor and hairline assessment in Bahria Town with our surgical hair team."
  },
  "hair-fall-consultation": {
    "slug": "hair-fall-consultation",
    "title": "Hair Fall Consultations & Restoration Planning | Skin IQ Clinic",
    "breadcrumb": [
      "Hair Restoration",
      "Hair Fall Consultations & Planning"
    ],
    "h1_1": "Unsure why your hair is thinning?",
    "h1_2": "Get a clear medical plan.",
    "lead": "Thorough trichoscopy scalp imaging, nutritional & hormonal screening, and honest long-term restoration roadmaps before you commit to PRP, medication, or FUE surgery.",
    "ticks": [
      "High-magnification digital trichoscopy follicle mapping",
      "Identifies telogen effluvium, pattern loss, and scalp inflammation",
      "Written medical & restoration plan with zero sales pressure"
    ],
    "hero_photo": "/assets/services/ai-hair-fall-consultation.jpg",
    "hero_badges": [
      [
        "top:10%;left:-6%",
        "Digital Trichoscopy"
      ],
      [
        "bottom:14%;right:-4%",
        "Bespoke Roadmap"
      ]
    ],
    "svg": "<svg class=\"sd-hero-svg\" viewBox=\"0 0 400 460\" aria-label=\"Trichoscopy diagnostic hair consultation illustration\">\n  <circle cx=\"200\" cy=\"210\" r=\"110\" fill=\"#F0E2C2\" opacity=\"0.4\" stroke=\"#D8B66A\" stroke-width=\"2\"/>\n  <circle cx=\"200\" cy=\"210\" r=\"70\" fill=\"none\" stroke=\"#B88A3C\" stroke-width=\"1.5\" stroke-dasharray=\"6,4\"/>\n  <line x1=\"120\" y1=\"210\" x2=\"280\" y2=\"210\" stroke=\"#B88A3C\" stroke-width=\"2\">\n    <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,-50; 0,50; 0,-50\" dur=\"6s\" repeatCount=\"indefinite\"/>\n  </line>\n  <circle cx=\"200\" cy=\"210\" r=\"10\" fill=\"#B88A3C\"/>\n</svg>",
    "captions": [
      "1. Scalp scan",
      "2. Root check",
      "3. Tailored plan"
    ],
    "stats": [
      [
        "50x",
        "Digital magnification",
        "High-definition trichoscopy reveals early miniaturization years before baldness."
      ],
      [
        "25",
        "Minutes consult",
        "Unrushed 1-on-1 session with our hair restoration doctor."
      ],
      [
        "100%",
        "Root-cause focus",
        "Checks medical, nutritional, stress, and genetic hair fall triggers."
      ]
    ],
    "process_title": "Four steps from diagnosis to lasting hair protection",
    "process_sub": "Know the exact reason behind shedding before starting any treatment.",
    "process": [
      [
        "History & triggers",
        "10 min",
        "Review timeline of shedding, family pattern, lifestyle, and medications.",
        "1"
      ],
      [
        "Digital trichoscopy",
        "10 min",
        "Painless microscopic imaging counts hairs per follicular unit.",
        "2"
      ],
      [
        "Lab review (if needed)",
        "Optional",
        "Targeted screening for ferritin, vitamin D, thyroid, or hormones.",
        "3"
      ],
      [
        "Written roadmap",
        "10 min",
        "Clear step-by-step plan covering PRP, serums, medications, or FUE.",
        "4"
      ]
    ],
    "compare_before_img": "/assets/before-after/hair-loss-consultation-before.jpg",
    "compare_after_img": "/assets/before-after/hair-loss-consultation-after.jpg",
    "case_title": "Early diffuse thinning roadmap",
    "case_data": [
      [
        "Diagnosis",
        "Digital Trichoscopy + Targeted PRP & Medical Care"
      ],
      [
        "Duration",
        "4-6 months monitoring"
      ],
      [
        "Follow-ups",
        "Every 8 weeks"
      ]
    ],
    "faqs": [
      [
        "Do I definitely need a hair transplant?",
        "Not at all. Many early shedding cases respond brilliantly to targeted medical care, nutrition, and non-surgical PRP without surgery."
      ],
      [
        "What is checked during trichoscopy?",
        "We measure hair shaft thickness variations, empty pores, scalp oil/inflammation, and donor density."
      ],
      [
        "Should I bring recent blood tests?",
        "Yes — if you have CBC, Ferritin, Vitamin D, or Thyroid panels from the last 3 months, please bring them along."
      ],
      [
        "Is this suitable for both men and women?",
        "Yes. Female pattern thinning, PCOS hair fall, and postpartum shedding all require customized planning."
      ],
      [
        "Can I start treatment on the same day?",
        "Yes, if you choose non-surgical therapy like Hair PRP, you can start straight after your consultation."
      ]
    ],
    "cta_h2": "Stop guessing about hair fall",
    "cta_text": "Reserve a thorough hair fall consultation and restoration planning visit in Bahria Town today."
  }
};

export const ALL_SERVICE_SLUGS = Object.keys(SERVICES_DATA);
