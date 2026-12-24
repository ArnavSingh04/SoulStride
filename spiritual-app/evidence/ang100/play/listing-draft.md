# Store listing draft · SoulStride

**24 December 2026, 14:00 AEDT (Sydney).** Part of [PLAY-READINESS.md](../../../PLAY-READINESS.md). This is a draft for the owner to edit. Nothing has been entered in Play Console.

Rules applied, all read on 24 December 2026:

- [Metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842?hl=en)
  - Title of 30 characters or fewer, with no emoji, no ALL CAPS and no repeated special characters.
  - No ranking or performance claims ("#1", "App of the year").
  - No unattributed or anonymous testimonials.
  - No misleading, excessive or repetitive text.
- [Preview assets](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en)
  - Short description of 80 characters or fewer.
  - Screenshots "must demonstrate the actual in-app or in-game experience".
  - Screenshots must not include fingers or people holding the device.

The [Target audience](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en) page also reviews marketing that appeals to children.

**Claims deliberately avoided:**

- perfect or general recognition, or "recognises any shabad or kirtan"
- endorsement or affiliation with SGPC, Shabad OS, any Gurdwara, scholar or organisation
- "authentic translation" or "scholar-approved"
- "AI guru" or "answers from the Guru"
- offline Guide
- any number that is not verified at release

## Text fields

**App name** (25 of 30 characters): `SoulStride: Learn Gurbani`

Alternative: `SoulStride` (10 characters). The owner should run a trademark check first.

**Short description** (79 of 80 characters):

> Read Gurbani in your script and learn one teaching at a time, at your own pace.

**Full description** (about 2,330 of 4,000 characters). Bracketed items must be confirmed against the signed release candidate.

> SoulStride is a quiet companion for reading and learning from Sri Guru Granth Sahib Ji.
>
> READ
> • The full Sri Guru Granth Sahib Ji, all 1,430 Angs, in continuous reading with bookmarks and resume.
> • Ten paaths, including Japji Sahib, Jaap Sahib, Sukhmani Sahib, Rehras Sahib, Anand Sahib, Kirtan Sohila and Ardas.
> • Choose your layers: Gurmukhi, Roman letters or Devanagari, with short reading notes in English, Hindi or Punjabi. Pronunciation aids are approximate and reading notes are provisional — they are not translations.
> • A daily reading on the home screen and optional, gentle reminders for your own routine.
>
> LEARN
> • A guided course from Japji Sahib onward [through Ang 100 — confirm the exact scope shipped].
> • Each lesson starts from an everyday moment, places the shabad in context, and asks you to choose between real responses. Explanations show why each choice appeals and where it falls short.
> • Stories adapt for young readers (set up with a parent), teens, young adults and adults, in English, Hindi and Punjabi.
> • Later reviews check whether the idea carries into a new situation. Private reflections are never scored or sent.
>
> GUIDE (online, optional)
> • Ask a personal question and receive an AI-assisted reflection that may point to a relevant passage. Every reference opens the exact line in the Reader so you can read it in context.
> • Guide is AI-generated and can be wrong. It does not speak for the Guru, and it is not a substitute for your Gurdwara, family elders, teachers or professional help. You can report any reply from within the app.
> • Questions are sent to our service in Australia only after you turn Guide on, and you can turn it off at any time.
>
> LISTEN (experimental)
> • [Confirm what ships:] Optionally download a speech model and let SoulStride suggest where you are while Japji Sahib is recited aloud. Recognition is experimental and often uncertain; you can always search, pin and follow manually. Audio is processed on your phone [— update if cloud listening ships].
>
> ABOUT THE TEXT
> Gurmukhi text comes from the Shabad OS digital edition of the historical works. SoulStride preserves the original words and order and does not alter scripture. SoulStride is an independent project and is not affiliated with or endorsed by any Sikh institution.
>
> No ads. No account needed to read and learn.

Hindi and Punjabi listing translations are optional. They need native-speaker review before use.

**Category:** Education (or Books & Reference). The owner decides.

**Contact details:** the owner's support email (required), website (optional) and the privacy policy URL (required; see PLAY-READINESS item 9).

**Tags:** choose neutral tags (education, religion and spirituality if offered). Avoid competitor app names.

## Required graphic assets

| Asset | Requirement (read today) | Status and source |
|---|---|---|
| App icon | 512 × 512, 32-bit PNG with alpha, ≤ 1024 KB | **To make** from the design owner's new vector artwork (brief §D). Do not reuse `assets/dawn.png` until its provenance is recorded ([rights.md](rights.md) row 17). |
| Feature graphic | 1024 × 500, JPEG or 24-bit PNG without alpha | **To make.** Original artwork, app name only. No sacred text as decoration, no photos of Gurdwaras, no logos of Sikh institutions. |
| Phone screenshots | 2–8; PNG or JPEG; each side 320–3,840 px; longest side ≤ 2.3 × shortest. To qualify for recommendations: at least 4 at ≥ 1080 px, 9:16 portrait (≥ 1080 × 1920). | **To capture** from the signed release candidate (plan below) |
| Tablet screenshots | Optional: at least 4, 1,080–7,680 px, 16:9 or 9:16 | Only if tablets are declared supported. Production is portrait-locked (`app.config.js:13`). |
| Promo video | Optional. Public or unlisted YouTube, ads off. | Not planned. It would need rights for any recitation audio ([rights.md](rights.md) row 20). |

## Screenshot plan

Capture from the **signed release candidate**, not Preview 120 and not design mock-ups.

**Setup.**

- Use a clean install on a 1080 × 1920 (9:16) emulator or a physical phone, with no notification clutter and the system clock hidden or neutral.
- Use synthetic profiles only. No real names, invitations or private questions.
- Record the build, commit and device for each image in `evidence/ang100/play/screens/README.md` when captured.

| # | Screen | Profile and settings | Shows | Caption (optional, ≤ 6 words) |
|---|---|---|---|---|
| 1 | Home, returning learner | English adult, light theme | What to do next, daily reading | "Know what to do next" |
| 2 | Lesson story with the decision step | English adult, a rewritten lesson (for example `japji.33` or `group.0T7`) | Everyday dilemma and credible choices | "Learn from real moments" |
| 3 | Lesson feedback after a choice | Same | Why the choice appeals and where it falls short, with the source placed in context | "Understand the teaching" |
| 4 | Reader, Japji Sahib | Gurmukhi plus Roman plus English note | Independent layers and continuous reading | "Read in your script" |
| 5 | Reader in Hindi | Devanagari layer, Hindi UI, dark theme | Script support and night reading | "हिंदी और देवनागरी में" (native review first) |
| 6 | Learn path | Teen or young adult, Punjabi UI | Compact navigation to the current step | "ਆਪਣੀ ਰਫ਼ਤਾਰ ਨਾਲ" (native review first) |
| 7 | Guide with a synthetic question and a cited source card | English adult, Guide consented, real hosted reply from staging | The "AI reflection. Check the source." label and the **Report** control must be visible | "Reflect, then read the source" |
| 8 | Routine with reminders, **or** Live | — | Use Live **only** if the frame comes from a real recognition session with its experimental label visible. Never use a scripted or injected demo. If no honest capture exists, use Routine. | "Keep a gentle routine" |

**Do not use:**

- the child profile as a hero image, because it would draw child-appeal review
- screens showing prices or budget widgets
- error states
- any screen with a real person's question or name
- device frames with hands

Captions must not claim accuracy, completeness or endorsement.

## Other listing items for the owner

- **App category and contact verification** in Play Console.
- **Content rating, Target audience, Data safety, Ads and App access** declarations: see PLAY-READINESS items 10, 13, 17 and 19. The listing copy must match the Data safety answers. For example, "No account needed to read and learn" is true only while Reader and lessons stay guest-accessible.
- **Release notes for the first version.** Keep them short and factual. For example: "First release: Reader with ten paaths, guided lessons from Japji Sahib [scope], optional Guide reflections, experimental listening."
