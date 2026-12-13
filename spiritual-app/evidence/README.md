# Android acceptance record · 13 December 2026

All captures are reduced screenshots of synthetic data from local Android 13 x86_64 emulators. None show private invitations or download URLs. [Release hashes and commands](../OPERATIONS.md) pair each device result with its source. The same app package and signing certificate were used for each update.

| Build | Checks observed | Selected evidence |
|---|---|---|
| 101 | Clean guest launch in airplane mode. Pick English and Young adult, open the line in Reader, choose an incorrect response, retry, force-stop midway, resume, complete and reopen offline. Replay in Hindi and Punjabi. | [Question feedback](101/wrong.png), [completed](101/complete.png), [reopened](101/offline-reopen.png), [Hindi](101/hi-teen.png), [Punjabi](101/pa-adult.png) |
| 102 | Upgrade retained 25 XP. Open all four prayers, move across Angs, jump to the last five Sukhmani lines and relaunch. Deny, grant and tap a real local reminder. Two Jaap slots keep independent positions. Manual initials search, pin, next and back. Offline Guide links. | [Library](102/library.png), [Ang 1430](102/ang-1430.png), [Sukhmani](102/sukhmani-resumed.png), [denied](102/denied.png), [repeat](102/repeats.png), [notification opened](102/reminder-open.png), [manual pin](102/pinned.png), [citation](102/citation.png) |
| 103 | Upgrade and separate fresh install. All four stage options available. Roll back the signed content from 1.2.0 to 1.1.0, then restore 1.2.0. Each survives force-stop in airplane mode with the same completion, bookmark location and upcoming Jaap slot. | [Language](103/language.png), [guest](103/offline-reopen.png), [rollback](103/home-1.1.0.png), [restore](103/home-1.2.0.png) |
| 104 | Upgrade retained 25 XP. Sign in using a separate test invite. Verify 0 XP, explicitly import guest progress, verify 25 XP. Ask the hosted Guide a preset question, open the exact citation and sign out to the same guest. Install two private lesson updates and force-stop offline. | [Upgrade](104/upgrade.png), [import](104/synced.png), [Guide](104/hosted.png), [Ang 6](104/hosted-citation.png), [28 lessons](104/home-1.4.0.png), [43 lessons](104/home-1.5.0.png) |

## Independent checks

A separate checkout of 102 exposed five issues that were addressed before 103. The subsequent clean 103 check covered 54 application tests, 10 platform tests, 1,716 profile changes and 2,858 Ang boundary transitions. Independent editorial checks sampled all three languages for each batch. The [ledger](../curriculum/ledger.json) and teaching notes record exact ranges. These checks do not constitute native-speaker or scholarly sign-off.

## Remaining field work

- Try an arm64 handset with large text, TalkBack, phone-local notification and battery settings and a change of day. A PC emulator does not validate OEM scheduling. Confirm that the family uses this named Rehras edition.
- A separate preview cannot access an existing production Android sandbox. Verify that migration only on an authorized, matching signed upgrade with a recovery copy. No production changes were made.
- See [the audio benchmark](../bench/README.md) for the four modes and evidence limits. No physical microphone, real-room kirtan tracking or continuous 60-minute cloud session is claimed.
