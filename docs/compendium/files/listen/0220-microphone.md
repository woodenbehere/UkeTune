---
title: The microphone
summary: Asking, listening, letting go, and keeping the screen on.
---
@@ ^
@@ mic
One record for the whole app. `state` is off, asking (the phone's permission box is open) or on. `trouble` is a message to show.

@@ awake
@@ MIC_TROUBLE
The browser's error names, turned into something to do.

@@ startMic
If it's already on, only wake the sound. Away from https there's no microphone to ask for.

@@ startMic / // the clean-up meant for voices
**The three settings that matter most.** Phones clean up sound for calls: they remove steady tones as noise and keep changing the volume. A ringing string is a steady tone, so all of it is turned off.

@@ startMic / if (mic.state !== 'asking')
Permission can take a while. If the page was left in the meantime, let go at once.

@@ startMic / mic.stream = stream
The chain: microphone, a filter that takes out rumble below 60 Hz, and a listener that keeps the latest 8,192 samples, about a sixth of a second. Nothing is connected to the speaker. If the microphone is unplugged or a call takes it, say so.

@@ stopMic
Stops the tracks, which turns off the phone's microphone light.

@@ hearWave
The latest sound, into the same row of numbers each time.

@@ handsBusy
@@ holdScreen
Asks the phone to keep the screen on while listening or strumming. The phone may let go by itself when the app is hidden; `onrelease` notices, so it can be asked again.

@@ letScreenSleep
