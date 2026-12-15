# Task 2: Assignment

<div style="text-align:center;">
    <img src="../../Assets/Images/mascot_assignment.png" alt="The robot mascot writing at a desk" width="220">
</div>

Same simulator, new skill: instead of just reading and running code, you're wiring up real circuits and watching them respond. Since there's no auto-grading site for hardware the way HackerRank auto-judged Task 1, you'll submit a short video for each sub-task instead.

## What to build

1. **Traffic Light** (digital I/O) — three LEDs (red, yellow, green) that cycle on and off in sequence, each held for a fixed delay (100ms), using `digitalWrite()` and `delay()`.
>Note: To change the color of led after adding it to the sketch area right click on it and and under properties change the color option.

2. **Blinking LED on command** (Serial communication) — an LED that only turns on or off when you send a command through the Serial Monitor.
>The led should glow when command ON is passed on the serial monitor and the led should turn off when command OFF is passed on to the serial monitor.

3. **LED brightness** (PWM) — smoothly fade an LED up and down using `analogWrite()`.

4. **Potentiometer-controlled brightness** (analog input) — read a potentiometer with `analogRead()` and use that value to set the LED's brightness in real time.
>The video demonstration should contain both cranking up and down of the brightness.

## Starter code

Each sketch below is a starting point. Copy it into Velxio, wire the circuit, then fill in every line marked `TODO`.

### 1. Traffic Light

```cpp
// Task 2.1: Traffic Light
// Change these pin numbers to match how you wired your LEDs in Velxio.
const int RED_PIN    = 4;
const int YELLOW_PIN = 3;
const int GREEN_PIN  = 2;

const int HOLD_MS = 100;    // how long each light stays on (in milliseconds)

void setup() {
  // TODO: set RED_PIN, YELLOW_PIN and GREEN_PIN as OUTPUT using pinMode()
}

void loop() {
  // TODO: turn RED on (and the other two off), then wait HOLD_MS

  // TODO: turn YELLOW on (and the other two off), then wait HOLD_MS

  // TODO: turn GREEN on (and the other two off), then wait HOLD_MS
}
```

### 2. LED on command

Reading text from the Serial Monitor is done for you. You only need to decide what to do with the command.

```cpp
// Task 2.2: LED on command
const int LED_PIN = 13;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
  Serial.println("Type ON or OFF and press Enter");
}

void loop() {
  // Has the user typed something in the Serial Monitor?
  if (Serial.available() > 0) {
    String cmd = Serial.readStringUntil('\n');   // read everything up to Enter
    cmd.trim();                                  // remove spaces and the Enter key
    cmd.toUpperCase();                           // so "on", "On" and "ON" all work

    // TODO: if cmd == "ON",  turn the LED on  and print "LED is ON"
    // TODO: else if cmd == "OFF", turn the LED off and print "LED is OFF"
    // TODO: else print "Unknown command"
  }
}
```

### 3. LED brightness

```cpp
// Task 2.3: LED brightness (PWM)
const int LED_PIN = 9;      // must be a PWM pin (marked ~ on the board)

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  // TODO: fade UP: a for loop where brightness goes from 0 to 255,
  //       calling analogWrite(LED_PIN, brightness) and delay(5) each time

  // TODO: fade DOWN: a for loop where brightness goes from 255 back to 0
}
```

### 4. Potentiometer-controlled brightness

```cpp
// Task 2.4: Potentiometer-controlled brightness
const int POT_PIN = A0;     // middle leg of the potentiometer
const int LED_PIN = 9;      // must be a PWM pin (marked ~ on the board)

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // TODO: read the potentiometer with analogRead(POT_PIN)   -> a number from 0 to 1023
  int potValue = 0;

  // TODO: turn 0..1023 into a brightness of 0..255
  //       hint: map(potValue, 0, 1023, 0, 255)
  int brightness = 0;

  // TODO: set the LED with analogWrite(LED_PIN, brightness)

  Serial.print("pot: ");
  Serial.print(potValue);
  Serial.print("   brightness: ");
  Serial.println(brightness);
  delay(50);
}
```

## How to record your video

For each sub-task, record one short screen capture (30–60 seconds), such that the following are visible:

1. **The code** — show the sketch you wrote, scrolled so it's actually readable.
2. **The wired circuit** — show the Velxio circuit view with all your connections visible.
3. **The simulation running** — hit ▶ and let it run long enough to clearly show the behaviour described above: the traffic light cycling, the LED responding to your typed command, fading smoothly, or tracking the potentiometer live.


Not sure what this should look like? Here's a [sample submission video](https://youtu.be/9G3R0EMmaKU) showing the Blinking LED example recorded in the expected format.

## Submitting

Upload all four videos to YouTube as **unlisted** (not public, not private, unlisted means only people with the link can view it), then submit the four links [here](#).


