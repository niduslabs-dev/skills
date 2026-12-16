---
name: device
description: Drive an app on the iOS Simulator or an Android emulator with the `device` CLI. Use when launching an app, inspecting its live UI, tapping, typing, scrolling, following a deep link, taking a screenshot, or verifying a mobile code change on a simulator or emulator.
---

# device

`device` is Nidus Labs' CLI (https://github.com/niduslabs-dev/device). One agent holds a device at a time.

```sh
device                                  # who has what
device use ios --as "what you're doing" # or android; prints a short id
device k7 open com.apple.Preferences    # bundle id, package name, or a link like myapp://path
device k7 tap e3 --expect "About"       # wait for a label that appears after the tap
device k7 type e5 "text"                # replaces the field's text
device k7 scroll down                   # or up
device k7 back
device k7 wait "Loaded" --timeout 20
device k7 see                           # read the screen again
device k7 shot /abs/path.png
device k7 done                          # always, when finished
```

- Boot the simulator or emulator first. `use` doesn't boot one.
- Pass the id on every command. It survives separate shells.
- Every action prints the new screen. Take refs from the last printed screen only.
- Use `--expect` whenever you know what should appear. The label must not already be on screen.
- Busy (exit 3) means another agent has the device. Wait or do other work. Don't go around it with `adb` or `simctl`.
- `outcome_unknown` means the action may have happened. Run `see` before doing anything else; never repeat it blind.
- A covered ref is refused with what's on top. Scroll or dismiss that first.
- Run `done` as soon as you stop driving. An idle session is released after 10 minutes.
- If `device` isn't on PATH, ask the user to install it from the repo's README. If a command is missing, `device update` is the user's call, not yours.

Not in `device` yet: long press, sideways swipes, logs, video, React DevTools, performance sampling, installing app binaries, physical devices. If `agent-device` is installed, use it for those (`agent-device help commands`), after `device <id> done`.
