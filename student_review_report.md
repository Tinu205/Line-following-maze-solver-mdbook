# Student review report (simulated Grade 8 first-time reader)

All paths under `book-src/src/`.

### Welcome (index.md)
- DOUBT: "You do not have to finish all of Learning before Task 1" — which pages do I need before Task 3? Task 3 is real hardware but no page tells me how to build/set up the robot.

### Announcements (announcements.md)
- DOUBT: Header "01-09-2026 – 19-10-2026" but Tasks 3–6 start in 2027 ("2027-09-22"). A year gap or a mistake?
- DOUBT: Task 2 is 2026-10-02 to 2026-10-21 (~3 weeks) but Task 2 Brief says "Duration: 1 week". Nothing planned 14 Sep–2 Oct.

### C++ Overview — DOUBT: "control the exact pin you want" — pin not explained until much later.

### Hello World
- HARD: "The `int` before `main` is the type of value it gives back" — gives back to whom?
- DOUBT: `using namespace std;` — namespace never explained.
- DOUBT: `<<` "arrows point away from you" unclear.

### Variables
- BUG: `getline(name, sizeofcharacter);` errors (should be `getline(cin, name)`).
- DOUBT: why is decimal type called `double`? Arduino pages later use `float`.
- DOUBT: first code uses `string` without showing `#include <string>`.

### If-Else — MISSING: `!` has no example.

### Loops
- DOUBT: `int total = 0, n;` two variables in one line never shown; is n 0?
- NOTE: for/while/do-while pictures have no alt text.
- DOUBT: "Ctrl+C to stop" in Programiz? It has a stop button.

### Arrays
- DOUBT: `(double)sum / count` casting never taught.
- HARD: "average the weights of the sensors" — why "weights"? weight in kg? Needs "weight = sensor's seat number from the centre".

### C++ Putting It Together
- DOUBT: bridge table uses pinMode, HIGH, analogRead(A0), Serial.begin(9600) unexplained (ok as preview, 9600 means nothing).
- DOUBT: "hidden main() calls setup()" — hidden where?

### Intro to Electronics — HARD: "understand these concepts in a blink of an eye" made me feel bad.

### What Are Electric Circuits
- DOUBT: five new words in first definition; "inductors" never explained anywhere.
- DOUBT: "charges can't flow" — charge not explained until Current page.

### Types of Circuits
- MISSING: uses voltage before Voltage page (order should swap).
- NOTE: main voltage/current summary table is only an image with alt "Circuit image".

### Voltage — DOUBT: "pushes electrons" before electrons are explained.

### Current
- DOUBT: "coulomb" never explained.
- HARD: conventional current vs electrons opposite — which to believe when wiring?
- DOUBT: "AC easily transformed" — how?

### Ohm's Law
- DOUBT: "at a constant temperature" — why?
- HARD: P = I²R — why do I need power for the robot?

### Semiconductors
- DOUBT: "both types are still electrically neutral" contradicts "extra electrons".
- DOUBT: "amplifier" unexplained. Two images no alt text.

### Basic Components index (Active/Passive)
- HARD: whole page: signal, gain, load never explained.
- DOUBT: battery listed as active, but active parts "need an external power source" — battery IS the source. Passive "don't need external power" — resistor works alone?
- NOTE: examples table is only an image.

### Breadboard
- DOUBT: "ground" used everywhere after this (GND) but never properly explained. Battery minus? Earth?
- DOUBT: soldering, prototyping.
- HARD: row orientation depends on images without alt text.

### Battery
- BORING: list of 6 battery types; never says which one our robot uses.
- DOUBT: energy density, electrolyte, ions, short-circuited, UPS.

### Push Button / Switch (electronics) — HARD: "legs on the same side (1 and 3, 2 and 4)" — which side, which leg is which?

### Resistors
- DOUBT: "voltage is dropped" — voltage drop not explained.
- DOUBT: "variable voltage divider" — only explained later in Sensor Integration.
- DOUBT: "polarity" explained later.

### Capacitors — DOUBT: Q = C × V with no worked example.

### Diodes
- DOUBT: what does "bias" mean?
- DOUBT: RGB section "Common pin: connects to ground" — ground again.

### Transistors
- HARD: BJT/NPN/PNP/FET/MOSFET/JFET part, "pulled high/low", gate/source/drain — understood nothing.
- BORING: do I need JFET for the robot?
- LIKED: "Why a Robot Needs Transistors" (only useful part).

### What is a Microcontroller
- HARD: "Heads up" box (microprocessor, Linux, ARM application processors).
- DOUBT: IoT, MicroPython, peripherals. Difference table only an image.

### Arduino
- HARD: "open-source prototype platform", "standard form factor that condenses...", "a programmer", "cloud".
- BORING: 7 board flavours; we only use Nano.

### Arduino UNO R3
- DOUBT: why learn Uno in detail when we use Nano?
- HARD: GPIO counts, 8-bit, flash, crystal oscillator, regulator, UART, I2C, SPI — gave up halfway.

### Arduino Nano
- HARD: tech table: bootloader, SRAM, EEPROM, ICSP, interrupts, AREF, barrel jack; "CH340 driver" — like a bus driver? (motor driver later is another "driver").

### Arduino Programming index — DOUBT: high-level language, avr-g++.
### Intro to Arduino Programming — DOUBT: LED_BUILTIN before explained.

### Keywords
- DOUBT: C++ taught `double`, here `float` — which, what difference?
- MISSING: switch/case listed but never taught.
- DOUBT: INPUT_PULLUP before pull-up explained; "alias".

### Structure — DOUBT: example includes `<Servo.h>` then says remove if unused, but example doesn't use it.

### Getting Around Velxio (Arduino Interfacing index)
- NOTE: menu says "Arduino Interfacing", page title "Getting Around Velxio".
- MISSING: how to use Velxio (add parts, wire, serial panel) only in a video.

### Analog and Digital Signals — DOUBT: "Time works the same way" — how is time a signal?

### LED
- DOUBT: "Connect the anode to any digital pin" but code uses pin 2.
- DOUBT: "ground" vs "negative side" same?
- NOTE: wiring picture no alt text but page says "use the below image".

### RGB LED — DOUBT: "just like mixing paint (red + green looks yellow)" — paint makes brown.

### Switch (Arduino Interfacing)
- HARD: pull-up/pull-down: VCC, "low resistance path to ground", "floating (undefined state)". Hardest page in Microcontroller section. Needs an analogy.

### Serial Communication
- DOUBT: "9600 bits per second" — bits explained 3 pages later (ADC).
- DOUBT: "debugging".
- MISSING: how to TYPE into the Serial Monitor (Task 2 needs it).

### PWM
- HARD: square wave, average power to the load, 490 Hz, hardware timers. Hz never explained.
- DOUBT: `brightness--` never taught.
- DOUBT: buzzer note random. Images/gif no alt text.

### ADC — LIKED (best page in section).

### Sensor Integration
- DOUBT: change thermistor temperature in Velxio — only video shows how.
- DOUBT: threshold only hinted ("compare a sensor reading to a limit"); wish it said black = small number, white = big.

### Intro to Robotics index — BORING: hype words, no info.

### Basics of Robotics
- DOUBT: "actuators" used before defined.
- BORING: robot types (AMRs, AGVs, Cobots), logistics.
- DOUBT: multidisciplinary, autonomously, tele-operated.

### Sense-Think-Act
- DOUBT: PD controller and LSRB mentioned before taught (add "you'll learn later").
- DOUBT: "algorithm" not explained.

### Major Components
- DOUBT: "TB6612FNG" scary; HOW does IR sensor know black from white? Never explained.

### Motors & Motor Drivers
- DOUBT: "truth table"; "VCC is the small logic supply" vs Switch page "power supply line"; why share common ground?; coast vs brake.
- MISSING: `? :` mentioned but never taught, yet in every task's starter code.
- DOUBT: `const int PWMA = 9, AIN1 = 7, AIN2 = 8;` multiple constants per line never shown.

### Motion Control — NOTE: trajectories picture no alt text.

### Bang-Bang
- DOUBT: "pseudocode" defined only later (Putting It Together).
- DOUBT: `brake()` used but only `drive()` was taught (brake() only in Task 3B starter).
- DOUBT: what if S1 AND S2 both see the line?

### PID Controller
- DOUBT: says bang-bang is "full power ON or completely OFF" but Bang-Bang page used 90/30 speeds — contradiction.
- HARD: block diagram pid.jpg has no alt text.
- DOUBT: Derivative/Integral sound like Class 11/12 maths — say "it's just subtraction / adding up".
- DOUBT: "proportional gain" (gain again); `constrain` used before explained.
- DOUBT: example baseSpeed 150, Kp 10; Task 4 starter baseSpeed 50 and "try Kp 10, 20, 30, 40". Which are real?
- DOUBT: `Kp x error` vs `Kp * error`.

### LSRB / RSLB
- HARD: Walking Through an Example table (West, South, North…) needs lsrb_1.png; alt text only describes first move; couldn't follow decisions 2–6.
- DOUBT: ASCII "Dead end" looks almost the same as "Straight".
- DOUBT: Extra challenge maze entirely image-based.

### Path Shortening — HARD: why is −270 the same as +90? one line needed.

### Robotics Putting It Together
- DOUBT: `for i in 0..4:` not C++ syntax.
- BUG: `position = sum / count` — integer division trap the book warned about.
- DOUBT: "move forward a small fixed distance" — how? (Task 6 uses time, CREEP_MS = 250.)
- DOUBT: after "stop the motors // END OF MAZE!" pseudocode keeps going.
- DOUBT: weights [-2,-1,0,1,2] here vs {-7,-2,0,2,7} in all tasks.
- DOUBT: speeds limited 0..255 here vs ±maxSpeed in tasks.
- DOUBT: sharp curve may make S0 see black — junction false positive?

### Arduino IDE Installation
- ORDER: "Step 2: Launch after installation" before install steps.
- DOUBT: Windows-only path; Mac/Linux?
- DOUBT: COM port, Device Manager, which driver (CH340 not linked).
- MISSING: exact Tools > Board / Processor option for our Nano.
- Typos "Aduino", "Serial Monitor Board Manager". BORING features list.

### Velxio Editor — NOTE: repeats Getting Around Velxio; "According to our … page" odd.

### Task 1
- DOUBT: what is my team ID? where do I get it?
- DOUBT: contest link is just HackerRank home page.
- MISSING: how HackerRank works (cin input, exact output).

### Task 2
- DOUBT: traffic light 100 ms — will flicker.
- MISSING (2.2): how to type into Serial Monitor in Velxio; String methods unexplained.
- DOUBT (2.2): LED_PIN 13 built-in vs LED page pin 2 wired LED.
- MISSING (2.3): counting down `brightness--`.
- MISSING (2.4): `map()` never taught.
- MISSING: how to screen-record; 13-year-old uploading to YouTube; submit links "#".

### Task 3 Brief — MISSING (big): where do I get the robot, assembly, battery, USB cable, from Velxio to real robot.

### Task 3A
- MISSING: no IR sensor wiring table (5V, GND, A0..A4).
- DOUBT: Serial 115200 vs 9600 everywhere before (warning box is good).
- DOUBT: '\t' never taught.
- DOUBT: why black reads lower? IR sensor working never taught.
- DOUBT: Learning says sensors give 1/0; tasks give 0–1023 + threshold; never connected.

### Task 3B
- MISSING: `#define`, `? :`, `return` in void, `while (true) { }` never taught.
- DOUBT: how long should moves 2–6 last?
- DOUBT: how to zip sketch, where saved.
- DOUBT: "say your name" on YouTube — safe? team ID instead?

### Task 4
- DOUBT (big): weights {-7..7} vs Learning {-2..2}; PID worked examples no longer match.
- DOUBT: "Black reads LOW" clashes with digital LOW/HIGH meaning.
- DOUBT: TODO "if ONLY the middle sensor sees" vs Learning "if the middle sensor sees" — S1+S2 case differs.
- DOUBT: `onLine[i] = raw[i] < THRESHOLD;` bool from comparison never shown.
- DOUBT: float Kp into int correction — truncation?
- DOUBT: baseSpeed 50, Kp 40, error 7 → 280 > 255.
- MISSING: what line/track? black tape, width?
- DOUBT: "observe how the output changes" — which output?

### Task 5
- DOUBT (big): live tuning needs USB cable while robot drives — run after it?
- MISSING: handleSerial uses tolower, charAt, substring, toFloat, setTimeout, !, running = !running, return in loop — never taught.
- DOUBT: previous_error vs lastError.

### Task 6
- HARD (hardest in book): 270-line starter with unsigned long, millis(), const char *, |=, fabs(), ++x inside if, brace-less while, drive(dir*speed, -dir*speed), ten _MS constants unexplained.
- DOUBT: followLine() "paste your PD from Task 5" but Kp, Kd, baseSpeed, maxSpeed not declared; error/lastError already declared — what exactly to paste?
- DOUBT: junction = "S0 or S4" (Putting It Together) vs code `outer && count >= 3`, seen twice.
- DOUBT: why U-turn spins right?
- MISSING: what maze, where to get/make, size?

## Top 10 struggles (student ranking)
1. Task 6 starter code full of untaught C++; unclear what to paste into followLine().
2. Simulator → real robot jump (Task 3): no assembly, battery/USB, IDE board/port, IR wiring table, how IR sees black/white, how to make track/maze.
3. Numbers don't match Learning vs Tasks: weights, baseSpeed, Kp, speed limits, previous_error vs lastError, float vs double.
4. Sensors "1/0" in Learning vs 0–1023 + threshold in Tasks; "black reads LOW" clash.
5. `? :`, `#define`, `return` in void, `while(true){}` in every starter from 3B, never taught.
6. Pull-up/pull-down on Arduino Switch page.
7. Electronics jargon: Active/Passive, transistor zoo, "ground" never explained.
8. Uno/Nano board pages too much detail.
9. Serial input never taught (Task 2.2, Task 5); Task 5 tethered tuning; map() and String methods.
10. Admin: dates 2026/2027, durations mismatch, links "#", team ID, screen recording, YouTube as a 13-year-old saying name.
Bugs: getline(name, sizeofcharacter); position = sum / count integer division. PID page "ON/OFF" vs Bang-Bang 90/30.

## Glossary wishlist
Electronics: ground/GND, VCC, inductor, coulomb, charge, signal, amplifier, gain, load, voltage drop, voltage divider, polarity, bias, short circuit, electrolyte, ions, energy density, soldering, prototyping, floating pin, pull-up/down, logic supply, common ground, truth table, coast vs brake, torque, ESC, square wave, Hz, hardware timer, crystal oscillator, voltage regulator, pulled high/low, gate/source/drain, conventional current.
Microcontroller: pin, GPIO, 8-bit, flash, bootloader, ICSP, SRAM, EEPROM, AREF, interrupt, UART/I2C/SPI, header pins, driver (software) vs motor driver, COM port, Device Manager, baud, clock speed, form factor, open-source, emulate, IoT, OS, peripheral, high-level language, avr-g++, compile, debugging, cloud.
C++/Arduino: namespace, casting, float vs double, switch/case, ternary, #define, pointer, |=, ++x vs x++, --, \t \n, unsigned long, millis(), map(), constrain(), abs/fabs, String methods, Serial.available, alias.
Robotics: paradigm, algorithm, pseudocode, actuator, autonomous, differential drive, gain, derivative, integral, oscillation, overshoot, steady-state error, windup, hysteresis, threshold, blind time/timeout/cooldown, loop-free maze.
