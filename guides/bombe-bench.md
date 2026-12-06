---
checked: 2026-12-06
---

## Encrypt a message of your own first

The Bombe is easier to follow when you already know the answer, so start on the **Machine** tab. Say you set rotors II IV I, reflector B, ring settings `AAA`, start positions `KDR` and ten plug pairs, `AQ BJ CW DK EZ FN GT HX LP MR`, then type a sample 46-letter message, `WEATHERFORECASTFORTHENORTHSEARAINLATERCLEARING`. The output is `PCINA OMCJZ MWMWN WRXIO AIQWI RBMUL JZZRN VADXP WOYKH B`.

The slider under the lampboard steps back through all 46 keypresses, and the wiring view draws the current one, orange on the way in and blue on the way back. The windows ended at KEL, so the middle rotor stepped once along the way. Have a look at the **Permutations and cycles** panel too. At KEL the whole rotor stack plus reflector is 13 swapped pairs, every letter paired with exactly one other, so no letter can ever come out as itself. The attack leans on that fact before anything else.

![Screenshot: the Machine tab after typing the sample message](/media/guides/bombe-bench-1.jpg "The Machine tab after typing the sample message: settings, the B lamp lit for the last letter G, and that keypress traced through plugboard, three rotors and reflector")

## Breaking it with a guessed word

Bletchley Park describes a crib as ["a guessed piece of message text that gave the Codebreakers a starting point"](https://www.bletchleypark.org.uk/our-story/enigma-red-messages/), and the same page notes that one could open up a whole day's worth of messages on an Enigma network. Here the crib is `WEATHERFORECAST`.

1. On the **Attack** tab, press **Use the Machine tab's output** and type the crib.
2. Slide it along the ciphertext. 19 of the 32 offsets are possible; at the other 13 some crib letter sits over the same cipher letter, which the machine cannot produce.
3. Read the menu at offset 0. It has 16 letters, 15 edges, 1 loop (N to T and back, positions 4 and 15) and 2 components.
4. Press **Run Bombe**. It tested 60 rotor orders times 17,576 positions, 1,054,560 in all, in 3.0 seconds. Your time depends on your computer.
5. It reported 217 stops, and 1 passed the checking machine: rotors II IV I at KDS, test plug A↔Q, all 15 crib letters reproduced. Wound back one step to the message start, that is KDR, exactly what you set.

The decrypt came back as `WEATHERFORECASTFORTHENORTHSEARAINLATELCLEARCNG`. Nine of the ten plugs were recovered. D and K never appear in the menu, so their plug stayed unknown and two letters near the end are wrong. **Load into the Machine tab**, add `DK` to the plugboard and the tail reads LATER CLEARING.

![Screenshot: the Attack tab](/media/guides/bombe-bench-2.jpg "The Attack tab: the menu for WEATHERFORECAST with its one loop, and the Bombe run with 217 stops, one passing the checking machine at II IV I, KDS")

## Why loops matter

Each edge in the menu says that at one crib position, the scramblers map the plug partner of one letter to the plug partner of the other. Around a loop the plugboard cancels out, so the loop becomes a test with no unknowns in it. The app checks loops through the test letter first, then floods the implications through the rest of the menu with a diagonal board ("A is plugged to K" also means "K is plugged to A"). At a wrong position all 26 guesses for the test letter contradict themselves and the Bombe moves on. A position where a guess survives is a stop.

The sample crib had one loop, and the test letter A was not on it, so the diagonal board did nearly all the work. **Trace one hypothesis** makes this visible. At the true position, 1 of 26 hypotheses survived. With **Diagonal board** unticked, all 26 survived. **Random wrong position** gave 0 of 26 three times in a row with the board on, and 26 of 26 with it off. For contrast, a generated challenge with a 24-letter crib had 4 loops and produced exactly 1 stop in 0.6 seconds.

A little history. Bletchley Park says Alan Turing [originally developed the Bombe](https://www.bletchleypark.org.uk/our-story/6-facts-about-the-bombe/) to work out the settings of Naval Enigma, which the existing hand methods could not break, and that a Bombe was like several Enigma machines strapped together. GCHQ credits Gordon Welchman, head of Hut 6, with [conceiving the diagonal board](https://www.gchq.gov.uk/person/gordon-welchman), "a dramatic improvement to Turing's Bombe."

## Challenges for a class

On the **Challenge** tab, pick a message from the bank (or random), the number of plug pairs (10 by default), whether ring settings are random, and whether to tell students where the crib sits. **Generate** shows you the settings and the plaintext, plus a link. The student who opens the link sees the intercept and the crib, takes it to the Attack tab, pastes a decryption and gets it checked letter by letter. A **Reveal the settings** button is there for when they give up. The settings ride inside the link, lightly scrambled, and the app says plainly that a determined student can decode them. Hand out the link, not the panel.

## What the model leaves out

- The Bombe here assumes the middle rotor does not step inside the crib. Generated challenges guarantee it; your own messages may not. Starting the sample message at KDK instead, so the middle rotor steps at the seventh letter, gave 4,553 stops, and the three that passed the checking machine were all wrong. Pick start positions so the right rotor does not reach its notch during the crib.
- Stops are reported with ring settings at A. If the message used other ring settings, the decrypt is right through the crib and drifts after the first turnover, and adjusting ring and position together is left to you.
- The checking machine is a consistency check on the implied plugs and the other parts of the menu. It is not a model of the historical checking machine, and there are no drums, relays or mechanical stop.
- Enigma I only, with rotors I to V and reflectors A, B and C. There is no four-rotor naval machine.
- Only one crib position is tested per run. If you guessed the wrong offset, slide and run again.
