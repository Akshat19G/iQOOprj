# iQOO Guardian — Figma Make Master Prompt (Mobile + Desktop/Laptop)

> Copy everything below into Figma Make as a single prompt.

---

Act as a world-class product design director, UX architect, visual designer, interaction designer, and Figma Make expert. Design the complete, production-quality UI/UX and interactive prototype for **iQOO Guardian**, an AI-powered emergency safety platform for iQOO smartphones — designed as if a world-class team had spent years and billions of dollars building it. The product name is always **iQOO Guardian**, never renamed. This must NOT read as a hackathon template, a college project, a generic AI dashboard, a generic SOS app, or a hospital portal — it should look like a real product that could ship globally on an iQOO flagship, presentable to an iQOO executive as "this is what iQOO Guardian could look like as a real product."

Build this as **two connected experiences sharing one design system**:
1. **Mobile app** (primary, phone-first — this is where the actual protection lives)
2. **Desktop/laptop web companion** ("Guardian Web" — a browser-based control center for setup, family monitoring, incident history, and account/privacy management)

Treat mobile as the emergency-response surface and desktop as the calm, administrative surface — same product, same visual language, different jobs. Explicitly design responsive layouts for both; do not just stretch the phone UI onto a larger canvas.

## Product Concept
iQOO Guardian is a smartphone-only AI emergency safety system. There is **no external hardware, IoT device, wearable, or custom sensor** — only capabilities already on the phone: camera, microphone, accelerometer, gyroscope, GPS/location, network status, battery status, voice, notifications, and on-device/cloud AI.

Core philosophy: **"We don't detect events. We understand situations."**

Example scenario: user is traveling with Guardian ON. A sudden impact is detected. The camera detects a person on the ground. Audio detects a distress sound. GPS indicates a road environment. The AI fuses these signals into **Emergency Confidence: 94%**, then asks "Are you okay?" — "I'm okay" cancels; "I need help" or no response escalates.

Guardian is never passively surveilling. It runs in one of three states, and the UI must make the distinction unmistakable in both mobile and desktop:
- **Guardian OFF** — no active safety monitoring
- **Guardian ON** — lightweight monitoring active (activated via an Android Quick Settings toggle on mobile, or a status switch on desktop)
- **Safety Session** — temporary monitoring for a defined journey/time (e.g. "Walking Home," 30 min, destination Home, contact Mom)

## Core Design Principles
1. **Trust** — the user must feel Guardian is reliable
2. **Speed** — emergency actions require minimum interaction
3. **Clarity** — under stress, the user instantly understands what's happening
4. **Privacy** — the interface visibly communicates on-device-first processing
5. **Intelligence** — Guardian feels like a system that understands context, not a button that fires an SOS
6. **Premium quality** — every spacing, type choice, animation, icon, and transition is polished and consistent across mobile and desktop

## Visual Direction
Premium dark, iQOO-inspired interface: futuristic, confident, minimal, intelligent, high-performance, calm in normal use, extremely clear in emergencies. Sophisticated dark surfaces, subtle gradients, restrained glass/blur where it adds hierarchy (not decoration), strong typographic hierarchy, elegant cards, refined micro-interactions. Do NOT overuse gradients, glow, neon, or glassmorphism — usability always wins over decoration. Emergency states get a strong, distinct warning language; safe states feel calm; Guardian Active feels energetic and intelligent. On desktop, keep the same dark premium palette but use it across a wider, denser information layout (sidebar + multi-column panels) rather than stacked mobile cards.

## Design System (build first, reuse everywhere)

**Typography scale:** Display, Heading, Body, Caption, Label, and a dedicated Emergency typography style (larger, higher-contrast, built to be read at a glance under stress). Modern Android-friendly sans-serif (Google Sans/Inter-style). Desktop should scale the same type ramp up with more generous line-length, not just bigger mobile text.

**Semantic color tokens:** Background, Surface, Elevated Surface, Primary (accent — restrained cyan-blue/violet-blue, e.g. #4DA3FF–#6C7CFF), Secondary, Success (calm teal-green), Warning (amber), Emergency (high-contrast red, controlled — never strobing), Text Primary, Text Secondary, Divider. Reuse identical tokens on desktop and mobile so the two feel like one product.

**Reusable components (with Default / Active / Warning / Emergency / Disabled / Loading / Success variants where relevant):**
Guardian Status card, Quick Toggle, Emergency Confidence Meter (circular, animated fill), Sensor Status row, AI Message bubble, Voice Waveform, Emergency Alert card, Contact card, Facility card, Safety Session card, Location card, Countdown ring, Bottom Navigation (mobile) / Sidebar Navigation (desktop), Buttons (primary/secondary/emergency), Toggle, Chips, Toasts, Bottom Sheets (mobile) / Modals & Drawers (desktop), Dialogs, Map markers, Status indicators, Data table row (desktop history/family views).

## Required Screens

Design each of the following for **both mobile and desktop**, noting the layout differences called out per screen. All screens share the same design system, iconography (shield, location pin, mic, camera, motion/pulse, battery, signal, hospital cross, police badge, family/people, lock, waveform, siren), and state logic.

**0. Splash Screen** — "iQOO Guardian" / "AI-powered safety for your phone." Smooth transition into onboarding. (Mobile only — desktop goes straight to a sign-in/dashboard entry.)

**1. Onboarding (mobile, 4 screens, swipeable with Skip / Continue / Get Started)**
- "Your phone. Your Guardian." — "AI-powered protection when you need it."
- "Understand situations. Not just events." — visualize motion + camera + audio + location converging into AI
- "Privacy by design." — "Sensitive processing stays on your device whenever possible."
- "You're in control." — "Activate Guardian from Quick Settings whenever you need protection."
On desktop, condense this into a single welcome/setup screen shown on first login.

**2. Home Dashboard**
*Mobile:* large shield visual, "Guardian OFF" / "Your safety layer is currently inactive," primary **ACTIVATE GUARDIAN** CTA, plus current location, battery, network, emergency contacts, recent safety session, safety history, emergency button — using progressive disclosure so it never feels cluttered.
*Desktop:* a wider control-center layout — persistent left sidebar (Home, Sessions, Family, History, Privacy, Settings), a hero Guardian-status panel top-left, and side panels for emergency contacts, recent activity, and quick actions arranged in a grid rather than a stacked scroll.

**3. Guardian Active**
Large shield, "GUARDIAN ACTIVE," "Your safety layer is watching for unusual situations." Monitoring pipeline: **Monitor → Detect → Understand → Verify**. Status cards: Motion — ACTIVE, Location — ACTIVE, Camera — STANDBY, Microphone — STANDBY, AI Analysis — STANDBY. Visually explain that camera/audio/heavy AI only activate on suspicion. Show "Battery Impact: LOW." **TURN OFF GUARDIAN** action. On desktop, render the pipeline and sensor grid as a wider horizontal status board, since there's room to show all signals at once without scrolling.

**4. Quick Settings Panel (mobile-only, Android-style)**
Realistic Android quick-settings sheet: Wi-Fi, Bluetooth, Flashlight, Airplane Mode, and a prominent **🛡️ Guardian** tile, OFF → tap → ON, with a toast "Guardian activated." Must be clickable in the prototype. (On desktop, the equivalent is a status switch in the Home Dashboard header — no OS-panel mockup needed.)

**5. Safety Session**
Setup: "Start a Safety Session" — Destination, Duration (15 min / 30 min / 1 hour / Custom), Emergency Contact; example "Walking Home," 30 minutes, Home, Mom. **START SAFETY SESSION** CTA. Active state: "Safety Session Active," remaining time (24:18), destination, contact, Guardian status. Completion: "🟢 You're Safe — Safety Session completed." Desktop shows the same states in a two-column layout (map/timer left, session details and controls right) since a family member or the user themselves may monitor this from a laptop.

**6. Multi-Signal Detection**
Signals (Motion, Camera, Audio, Location) flowing into a **Context Fusion AI** node, resolving into **Emergency Confidence: 94%** — visually impressive but easy to parse at a glance. Desktop can render this as a richer node-diagram across a full-width canvas.

**7. Context Verification**
"Impact detected" → Motion: High impact, Camera: Person detected on ground, Audio: Distress detected, Location: Road, User: No response → "HIGH CONFIDENCE EMERGENCY — 94%." This screen should demonstrate why Guardian is more than simple threshold detection.

**8. AI Emergency Conversation**
Guardian: "I detected a possible emergency. Are you okay?" Large voice-interaction UI, buttons **I'm Okay** / **I Need Help**, voice input example "Help," branching follow-ups: "Can you move?", "Are you injured?", "Is anyone with you?" The prototype must let the user click through different answer paths. Keep the AI tone contextual, concise, calm, and action-oriented — never a generic "ask me anything" chat.

**9. Emergency Countdown**
"Possible Emergency Detected," Emergency Confidence 94%, "Emergency contact will be notified in…" with an animated 5-4-3-2-1 countdown ring. Primary **CANCEL — I'M SAFE**, secondary **SEND HELP NOW**. Countdown must actually animate in the prototype.

**10. Guardian Mode**
🚨 "GUARDIAN MODE" — "Possible road accident detected." User response: No response. Location: Available. Impact: High. Distress: Detected. Actions: **CONTACT FAMILY**, **SHARE LOCATION**, **NEAREST FACILITY**, **CANCEL EMERGENCY**.

**11. Emergency Brief**
🚨 "iQOO GUARDIAN ALERT — Possible Road Accident." Confidence 94%, Time 9:42 PM, Location: Live Location, Impact: High, Distress: Detected, User Response: No response, Battery 37%, Network 5G, Nearest Hospital 1.2 km. CTA **VIEW LIVE LOCATION**. This is the exact artifact that would be shared with a contact — design it to also work as a standalone shareable card, and show its desktop rendering (e.g. as viewed by a family member on Guardian Web).

**12. AI Voice Emergency Agent**
Contact: Mom, Status: Connected. Guardian AI: "This is iQOO Guardian. A possible emergency has been detected." / "The user has not responded." / "Their approximate location is being shared." Show voice waveform, AI-speaking vs. listening states, call status, contact info — a premium next-gen AI agent feel, not a robocall UI.

**13. Smart Location**
USER → Hospital 1.2 km, Police Station 1.8 km, Safe/Public Area 650 m, each with distance, ETA, type. **GET DIRECTIONS** CTA. Desktop version uses a large map canvas as the primary content area with a side list, since screen real estate allows it.

**14. Family Guardian**
Event-based only, never constant tracking. Mom 🟢 Safe, Dad 🟢 Safe, Akshat 🟡 Safety Session Active; emergency state Akshat 🔴 Emergency Detected — location controls appear only then. Desktop renders this as a richer family roster (table or card grid) since a parent is more likely to check this from a laptop.

**15. Privacy Center**
Camera — On-device processing; Microphone — On-device processing; Motion — On-device; Location — Shared during active safety session/emergency; Evidence — Temporary; Cloud AI — Only when required. **DELETE EMERGENCY DATA**, **PRIVACY SETTINGS**. Give this the same visual polish as the emergency screens — privacy is a flagship feature, not an afterthought.

**16. Evidence Vault**
Incident #001, 9:42 PM, Location/Audio/Video: Available, Expires: 23h 41m (visible countdown). **SAVE** / **DELETE**, with a clear privacy explanation. Desktop shows this as a filterable list/table of incidents rather than a single card.

**17. Offline Mode**
📡 "OFFLINE EMERGENCY MODE" — "No internet connection." AI Detection — ACTIVE, Location — AVAILABLE, Emergency Packet — STORED LOCALLY, Communication — WAITING FOR CONNECTION. On reconnect: "✓ Emergency Packet Synchronized."

**18. History**
Today — Safety Session — Completed; Yesterday — Guardian Activation — No Incident; Aug 20 — Emergency Simulation — Completed. Desktop renders this as a sortable/filterable table; mobile as a scrollable timeline list.

**19. Settings**
Guardian activation, Safety sessions, Emergency contacts, Language (English, Hindi, Marathi, Hinglish), Voice interaction, Privacy, Evidence retention, Notifications, Battery, Accessibility, Emergency preferences. Desktop uses a two-pane settings layout (category list left, detail right); mobile uses a single scrollable list.

**20. Accessibility**
Voice-first mode, Large emergency controls, High contrast, Vibration feedback, Voice confirmation, Simplified emergency UI.

## Interaction Requirement — build real flows, not static screens
Every button must lead somewhere meaningful; no dead-end or placeholder buttons. Wire at minimum:
1. Home → Activate Guardian → Guardian Active
2. Guardian Active → simulated suspicious event → AI analysis → Emergency Confidence → Verification → "I'm Okay" → back to Guardian Active
3. Guardian Active → suspicious event → no response → Countdown → Guardian Mode → Emergency Brief → Location → Emergency Contact
4. Home → Safety Session → Configure → Start → Active Session → Complete
5. Quick Settings → Guardian OFF → tap Guardian → Guardian ON → return to app
6. Guardian Active → Offline → Offline Emergency Mode → Network Restored → Emergency Packet Synchronized
7. Guardian Mode → Family Contact → Emergency Brief → Live Location
8. Settings → Privacy → Evidence → Delete
9. **Desktop-specific:** Family Guardian (desktop) receiving a live Emergency Brief pushed from a mobile-triggered incident, so the two platforms visibly connect as one system

## Realistic Simulated Functionality
Where real device APIs aren't available in Figma, simulate convincingly: GPS changes, battery percentage, network state, motion event, camera detection, microphone detection, AI confidence calculation, countdown, emergency-contact notification, offline synchronization. Never imply Figma is actually accessing phone sensors — clearly separate **Prototype Simulation** from **Future Android/Web Implementation** (e.g. a small annotation layer or a "Demo Mode" label).

## Emergency UX Rules
Reduce clutter during emergencies, make the primary action huge, keep text short, use strong hierarchy, avoid unnecessary animation, always provide "I'm Safe," clearly show what Guardian is doing, never hide critical info, and design against accidental emergency cancellation.

## iQOO Branding
Use "iQOO Guardian" consistently. Subtle iQOO-inspired visual language (accent color, type confidence) without overusing the logo — it should feel like a native iQOO feature, not a bolted-on third-party app.

## Premium Micro-Interactions
Guardian activation animation, shield pulse, confidence-meter fill animation, AI "thinking" state, voice waveform, emergency countdown, location-acquisition animation, emergency-packet generation, notification toast, safety-session progress ring, network-recovery animation. Fast and premium, never flashy.

## Demo Mode
Add a dedicated Demo Simulation control (accessible from Settings or a hidden presenter menu on both mobile and desktop) letting a presenter trigger:
- Scenario A — False alarm
- Scenario B — Real emergency
- Scenario C — No internet
- Scenario D — Safety Session completed

## Final Judge Demo (60–90 seconds, story: Sense → Understand → Verify → Respond → Coordinate)
Open iQOO Guardian → Guardian OFF → open Quick Settings → tap Guardian → Guardian ACTIVE → simulate accident → motion detected → camera context detected → audio distress detected → AI calculates 94% confidence → Guardian asks "Are you okay?" → no response → countdown begins → Guardian Mode activates → Emergency Brief generated → live location appears → nearby hospital appears → family contact receives alert (shown arriving on the desktop Family Guardian view) → emergency packet is prepared → show privacy/on-device processing.

## Final Output Requirements
Generate, for both mobile and desktop/laptop breakpoints:
- Production-quality UI for every screen listed above
- One shared design system (type, color tokens, components, variants)
- Fully interactive prototype wiring for all 9 flows above, with realistic transitions
- Empty, loading, error, offline, emergency, and success states for relevant screens
- Accessibility states
- Every screen visually belonging to the same product, mobile and desktop reading as one coherent system rather than two different apps

Prioritize exceptional UX over raw screen count. The result should be something you could confidently present to an iQOO executive as a real, near-shippable product — not a hackathon UI.