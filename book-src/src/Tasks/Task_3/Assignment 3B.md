# Task 3B: Basic Movement

<div style="text-align:center;">
    <img src="../../Assets/Images/mascot_assignment.png" alt="The robot mascot writing at a desk" width="220">
</div>

Now put the motors to work. Using what you learned in [Motors & Motor Drivers](../../Learning/Introduction%20to%20robotics/Motors%20and%20Motor%20Drivers.md) and [Motion Control](../../Learning/Introduction%20to%20robotics/motion%20control.md), write code that drives your bot through six manoeuvres, one after another, in this exact order:

1. Forward
2. Backward
3. Soft right
4. Soft left
5. Hard right
6. Hard left

## Starter code

Copy this into the Arduino IDE. The **hardware section** at the top (pins and motors) is ready to use, so you don't need to change it. Your job is everything marked `TODO`.

Move 1 is done for you as an example. A **hard** turn is the same as a **pivot** from [Motion Control](../../Learning/Introduction%20to%20robotics/motion%20control.md): one wheel forward, one wheel backward.

```cpp
// Task 3B: Basic Movement
// ---------- Pins: how our bot is wired ----------
const int PWMA = 9, AIN1 = 7, AIN2 = 8;    // RIGHT motor (driver channel A)
const int PWMB = 3, BIN1 = 5, BIN2 = 4;    // LEFT motor  (driver channel B)
const int STBY = 6;                        // motor driver ON/OFF switch (HIGH = on)

#define DEBUG_MODE false   // true = motors stay OFF (safe for testing on your desk)

// ---------- Motor helpers (ready to use, no need to change) ----------

// speed: -255 (full backward) ... 0 (stop) ... +255 (full forward)
void setMotor(int pwm, int in1, int in2, int speed) {
  speed = constrain(speed, -255, 255);
  digitalWrite(in1, speed >= 0 ? HIGH : LOW);   // direction pins
  digitalWrite(in2, speed >= 0 ? LOW : HIGH);
  analogWrite(pwm, abs(speed));                 // how fast (PWM)
}

// Drive both wheels at once. Example: drive(120, 120) = straight ahead
void drive(int left, int right) {
  if (DEBUG_MODE) return;
  setMotor(PWMB, BIN1, BIN2, left);
  setMotor(PWMA, AIN1, AIN2, right);
}

// Stop both wheels quickly
void brake() {
  digitalWrite(AIN1, HIGH); digitalWrite(AIN2, HIGH);
  digitalWrite(BIN1, HIGH); digitalWrite(BIN2, HIGH);
  analogWrite(PWMA, 255);
  analogWrite(PWMB, 255);
}

void setup() {
  pinMode(PWMA, OUTPUT); pinMode(AIN1, OUTPUT); pinMode(AIN2, OUTPUT);
  pinMode(PWMB, OUTPUT); pinMode(BIN1, OUTPUT); pinMode(BIN2, OUTPUT);
  pinMode(STBY, OUTPUT);
  digitalWrite(STBY, DEBUG_MODE ? LOW : HIGH);  // switch the motor driver on
  delay(2000);                                  // 2 seconds to put the bot on the floor
}

void loop() {
  // 1. Forward (done for you as an example)
  drive(120, 120);
  delay(1000);              // keep going for 1 second
  brake();
  delay(500);               // short pause between moves

  // TODO 2. Backward:   both wheels negative, e.g. drive(-120, -120)

  // TODO 3. Soft right: both forward, LEFT wheel faster than RIGHT, e.g. drive(150, 60)

  // TODO 4. Soft left:  both forward, RIGHT wheel faster than LEFT

  // TODO 5. Hard right (a "pivot"): left wheel forward, right wheel backward

  // TODO 6. Hard left  (a "pivot"): left wheel backward, right wheel forward

  // All done: stop and stay stopped
  brake();
  while (true) { }
}
```

> **Tip:** set `DEBUG_MODE` to `true` to upload and test without the wheels moving. Set it back to `false` to drive.

## Submission

This one has two separate parts to submit:

1. **Code** — zip your Arduino sketch and upload it to [this link](#).
2. **Video** — record your bot performing all six manoeuvres consecutively, in the order above, in one continuous take. Upload it to YouTube as **unlisted** and submit the link [here](#).

Say your name at the start of the video.

> Note: replace both links above with your actual code-upload link and submission form once they're set up.
