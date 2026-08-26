# iQOO Guardian — Figma AI / Figma Make Generation Prompt

> Copy everything below into Figma AI / Figma Make as a single prompt.

---

Design a complete, high-fidelity, interactive mobile app prototype for **iQOO Guardian**, a software-only AI-powered emergency safety layer for iQOO Android smartphones. This is a hackathon prototype that must demo flawlessly in 60–90 seconds, so prioritize visual clarity, realistic Android UX, and premium iQOO-inspired aesthetics over decorative complexity.

## Product Philosophy
Guardian does not passively spy on the user. It is activated manually (Quick Settings toggle) or for a defined window (Safety Session). Its core idea: **"We don't detect events. We understand situations."** It fuses motion, audio, camera-context, and location signals, verifies with the user before escalating, and only then coordinates an emergency response. Privacy and user control must be visually reinforced throughout — never make this feel like constant surveillance.

## Design System

**Aesthetic:** Premium dark, futuristic, minimal, trustworthy, AI-native — like an iQOO flagship system feature, not a generic SOS/GPS-tracker app or a hospital portal.

- **Base:** near-black background (#0A0B0D–#101216), layered dark-gray surfaces
- **Surfaces:** rounded cards (20–28px radius), subtle glassmorphism/blur, soft inner glow on active elements, minimal drop shadow (avoid heavy skeuomorphism)
- **Accent palette:** one restrained iQOO-style electric accent (cyan-blue or violet-blue, e.g. #4DA3FF / #6C7CFF) for "active/AI" states; keep it sparse — accent should highlight, not dominate
- **State colors:**
  - Calm/Safe = soft teal-green glow, low intensity
  - Guardian Active = energetic accent blue/violet with a pulsing ring animation
  - Warning/Suspicious = amber
  - Emergency = a distinct, high-contrast red with a stronger but still controlled visual treatment (never flashing/strobing)
- **Typography:** modern Android-friendly sans-serif (Google Sans / Inter-style). Clear 3-tier hierarchy — large bold for emergency/status headlines, medium semi-bold for section titles, small regular/mono-style for sensor readouts and metadata
- **Iconography:** simple modern line icons — shield, location pin, mic, camera, motion/pulse, battery, signal, hospital cross, police badge, family/people, lock (privacy), waveform, siren
- **Motion:** smooth, restrained micro-interactions (state pulses, ring fills, confidence meter animation, countdown ring); explicitly avoid excessive or flashy effects, especially during emergency screens

## Reusable Components
Build these as a component set first, then use them across screens:
1. Guardian Status Card (OFF / ON / Safety Session states)
2. Emergency Confidence Meter (circular %, animated fill, color-coded by threshold)
3. Sensor Status Row/Card (icon + label + state: ACTIVE / STANDBY / OFF)
4. AI Conversation Bubble (voice/chat style, calm tone, timestamp)
5. Emergency Alert Card (incident type, confidence, timestamp, red accent)
6. Contact Card (name, relation, avatar, status dot, call/message actions)
7. Map Facility Card (icon, name, distance, "Get Directions" CTA)
8. Safety Session Card (destination, timer ring, contact)
9. Quick Settings Toggle tile (Android-native style, OFF/ON label)
10. Primary CTA (solid accent, large touch target)
11. Secondary CTA (outline/ghost)
12. Emergency CTA (red, largest touch target, always reachable with one tap)
13. Bottom Navigation bar (Home / Sessions / Family / History / Settings — 5 items, active-state accent)
14. Toast/Notification (slide-in, auto-dismiss, e.g. "Guardian activated")
15. Countdown component (radial ring counting down, large number center)
16. Voice Waveform (animated bars, idle vs. speaking states)
17. Privacy Status Indicator (lock icon + "on-device" / "shared" label)

## Screens to Generate (in this order, with prototype links between them)

**1. Onboarding (4 screens, swipeable, with Skip / Continue / Get Started)**
- S1: "Your AI Safety Companion" — "Guardian understands situations, not just incidents."
- S2: "Activate When You Need It" — "Turn Guardian on from Quick Settings whenever you want protection."
- S3: "AI-Powered Emergency Detection" — "Motion, sound, camera and location work together to understand potential emergencies."
- S4: "Privacy First" — "Your sensitive data stays on your device whenever possible."
Each screen: full-bleed abstract AI/shield illustration or animated gradient, headline, subtext, progress dots.

**2. Home Dashboard**
Large central Guardian status indicator (OFF/ON ring), "Guardian is ready" label, Quick Toggle instruction hint, current location chip, battery %, network status, emergency contacts row, recent safety sessions list, "Start Safety Session" button, primary **ACTIVATE GUARDIAN** CTA, and a persistent, smaller Emergency/SOS entry point. On activation, transition to a **GUARDIAN ACTIVE** state with a strong but smooth visual shift (ring color/animation change).

**3. Guardian Active Screen**
Large shield visual with pulsing ring. "Guardian is actively protecting you." Sensor status list: Motion Monitoring — ACTIVE, Context Analysis — STANDBY, Camera — STANDBY, Microphone — STANDBY, Location — ACTIVE, Battery Impact — LOW. Include a horizontal pipeline visual: **Monitor → Detect → Verify → Respond**, clearly showing that heavy AI processing (camera/mic) only activates on suspicion — not continuously. "Turn Off Guardian" secondary action.

**4. Quick Settings Toggle (Android system panel mockup)**
Realistic Android Quick Settings tile: 🛡️ Guardian, OFF state. On tap → ON state + a subtle toast: "Guardian activated." Keep this visually consistent with stock Android quick-settings styling but with the Guardian accent color.

**5. Safety Session**
Setup screen: title "Walking Home," duration selector chips (15 min / 30 min / 1 hour / Custom), destination field ("Home"), emergency contact field ("Mom"), **START SAFETY SESSION** CTA. Active-session screen: remaining time (radial timer), destination, live location snippet, emergency contact, Guardian monitoring status. Completion screen: "Safety Session Completed" confirmation with a calm checkmark state.

**6. Suspicious Event Detected**
⚠️ "Possible Emergency Detected" header. List of signals being checked: Motion anomaly detected, Camera context check, Audio analysis, Location context. Large animated **Emergency Confidence: 94%** meter. Primary CTA **I'M OKAY**, secondary **I NEED HELP**. Show a small voice-interaction indicator asking "Are you okay?"

**7. AI Emergency Verification (conversational)**
Chat/voice interface. Guardian: "I detected a possible emergency. Are you okay?" User quick-reply chips: "I'm okay" / "I need help" / "I can't move" / "No response" (timeout state). Branch: if "I need help" → Guardian asks follow-ups one at a time — "Are you conscious?", "Can you move?", "Are you injured?", "Is anyone with you?" Tone must read as calm and reassuring, not robotic or alarming — soft rounded bubbles, gentle waveform while "listening."

**8. Emergency Confirmation**
🚨 "GUARDIAN MODE" header. "Possible road accident detected." Emergency Confidence: 94%. Status: "User response: No response." Location: Available. Nearby facility: 1.2 km. "Emergency contact will be notified." Large countdown (5…4…3…) with radial ring. Prominent **CANCEL EMERGENCY** CTA that stays reachable at all times.

**9. Emergency Dashboard**
🚨 "ACTIVE EMERGENCY" header (red accent, calm but urgent). Data grid: Incident — Possible Road Accident, Confidence — 94%, Location — Live Location, Detected — 9:42 PM, Motion — High Impact, Audio — Distress Detected, Camera — Person Detected, User Response — No Response, Battery — 37%, Network — 5G, Nearby Facility — 1.2 km. Action buttons: **CALL CONTACT**, **SHARE LOCATION**, **VIEW FACILITY**, **CANCEL**.

**10. Emergency Brief (shareable summary)**
🚨 "GUARDIAN EMERGENCY ALERT — Possible Road Accident" header card. Fields: User, Incident type, Confidence, Location, Time, User response, Battery, Network, Nearby emergency facility. CTA: **VIEW LIVE LOCATION**. Style as a message/card that would be sent to an emergency contact.

**11. AI Voice Emergency Agent**
Screen showing Guardian AI actively talking to an emergency contact: "This is iQOO Guardian. A possible emergency has been detected." / "The user has not responded for 35 seconds." / "The user's approximate location is being shared." Show animated voice waveform, live call/conversation state, contact name + avatar, call status indicator. Should feel like a next-gen AI voice assistant, not a robocall UI.

**12. Smart Location**
Dark-styled map view: current user location pin → nearest hospital → nearest police station → nearest safer/populated area, connected with a route line. Floating cards: 🏥 Hospital — 1.2 km, 🚓 Police Station — 1.8 km. **GET DIRECTIONS** CTA per card.

**13. Family Guardian**
Family dashboard, explicitly event-based (not live tracking). List: Mom 🟢 Safe, Dad 🟢 Safe, User 🟡 Safety Session Active. Emergency state variant: User 🔴 Emergency Detected, with last emergency event, note that location is shared only during emergency, and contact options.

**14. Privacy Center**
Rows: Camera — On-device processing; Microphone — On-device processing; Location — Shared during Safety Session/Emergency; Emergency Evidence — Temporary storage; Cloud Processing — Only when required. CTAs: **DELETE EMERGENCY DATA**, **PRIVACY SETTINGS**. Give this screen equal visual polish to the emergency screens — privacy should feel like a flagship feature.

**15. Evidence Vault**
"Incident #001" card: Time — 9:42 PM, Location — Available, Audio — Available, Video — Available, Expires — 23 hours 41 minutes (with a visible countdown/expiry bar). CTAs: **SAVE EVIDENCE**, **DELETE NOW**.

**16. Offline Mode**
📡 "OFFLINE EMERGENCY MODE" header. Status list: AI Detection — ACTIVE, Location — AVAILABLE, Emergency Packet — STORED LOCALLY, Communication — WAITING FOR CONNECTION. On reconnect: "Emergency packet synchronized" confirmation toast/state.

**17. Settings**
Standard settings list grouped into sections: Guardian activation, Safety sessions, Emergency contacts, Preferred language (English, Hindi, Marathi, Hinglish), Voice interaction, Privacy, Evidence retention, Notifications, Battery optimization, Accessibility, Emergency preferences.

**18. Accessibility**
Toggle list: Voice-first Guardian, Large emergency buttons, High contrast, Vibration feedback, Voice confirmation, Simplified emergency interface.

## Navigation
Bottom nav with 5 items: **Home, Sessions, Family, History, Settings**. Do NOT put Emergency in the bottom nav — keep it as a prominent, always-reachable contextual action (floating button or persistent card) instead.

## Critical UX Rules (apply to every emergency-adjacent screen)
- Emergency actions require minimal taps — no nested menus
- Critical info (confidence, location, response state) is always immediately visible, never hidden behind a tab or scroll
- Language is short, clear, and calm — no jargon, no alarmist copy
- Animations are subtle during emergency states — no flashing, no strobing
- Every emergency screen has a visible, one-tap "I'm safe / Cancel" action
- Design against accidental activation (e.g., require a clear intentional tap/hold for ACTIVATE GUARDIAN, not a passive gesture)

## Prototype Flow (wire these interactions for the demo)
Onboarding → Home (Guardian OFF) → tap ACTIVATE GUARDIAN → Guardian Active → Quick Settings toggle mockup (parallel path) → Suspicious Event Detected → Emergency Confidence animates in → AI Verification conversation → timeout/"No response" → Emergency Confirmation countdown → Emergency Dashboard → Emergency Brief → AI Voice Emergency Agent → Smart Location → back to Home. Also wire standalone paths to Safety Session (setup → active → completed), Family Guardian, Privacy Center, Evidence Vault, Offline Mode, Settings, and Accessibility from Home/bottom nav so each can be demoed independently.

## Sample Data to Use Throughout
User confidence score: 94%. Incident: "Possible Road Accident." Detected time: 9:42 PM. Location: live GPS available. Nearby hospital: 1.2 km. Nearby police station: 1.8 km. Battery: 37% (Home dashboard can show a higher idle battery, e.g. 82%). Network: 5G. Emergency contact: "Mom." Evidence expiry: 23h 41m remaining.

## Output Requirements
Generate the full mobile app UI (iQOO/Android phone frame, ~390×844 or iQOO-equivalent resolution) covering all 18 screens above, the component library, the design system (colors/type/spacing tokens), the bottom navigation, and clickable prototype connections between all listed states — including Guardian OFF/ON, Safety Session states, the AI conversation branch, and the full emergency escalation path. Ensure the whole flow can be demoed start-to-finish in under 90 seconds without dead ends.