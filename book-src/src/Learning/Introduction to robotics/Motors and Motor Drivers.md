## MOTORS

A motor turns electrical energy into motion. It's the "muscle" of a robot. In the Sense-Think-Act loop, motors are how a robot **Acts**: once the controller has decided what to do, the motors carry it out.

## Types of Motors

### DC Motors (Brushed)

<div style="text-align:center;">
    <img src="../../Assets/Images/n20_motor.png" alt="An N20 micro metal gear motor: a small DC brushed motor with a brass gearbox on the front" width="350">
</div>

- The simplest and cheapest motor, and the most common one in beginner robot kits. **Our bot uses two of these.**
- It has just **two wires**. Connect them to a battery and the shaft spins.
- **Swap the two wires (reverse the polarity) and it spins the other way.**
- The harder you "push" it with electricity (higher voltage), the faster it spins.
- Inside, small contacts called "brushes" pass current to the spinning part. They wear out over time and make a little noise.

**Gear motors:** a DC motor on its own spins very fast but is weak. Most robots use a *gear motor*: a DC motor with a small gearbox attached. The gears slow the wheel down and make it stronger (more torque). The small yellow motors in many kits are gear motors.

### Brushless DC Motors (BLDC)

<div style="text-align:center;">
    <img src="../../Assets/Images/bldc_motor.png" alt="A brushless DC motor with three wires (yellow, black, red) coming out of it" width="350">
</div>

- Do the same job as a brushed motor, but use electronics instead of brushes.
- Look at the wires: a BLDC motor has **three**, a brushed DC motor has only two.
- More efficient and longer lasting, but they need a special driver called an **ESC (Electronic Speed Controller)**. You'll find them in drones.

### Servo Motors

<div style="text-align:center;">
    <img src="../../Assets/Images/servo_motor.png" alt="A small blue SG90 micro servo motor with three wires (brown, red, orange) ending in a plug" width="350">
</div>

- Built to turn to a particular **angle** (for example "go to 90 degrees") and hold it, rather than spin continuously.
- Used for steering, grippers and robot arms.

### Stepper Motors

<div style="text-align:center;">
    <img src="../../Assets/Images/stepper_motor.png" alt="A black, square-bodied stepper motor with a metal shaft and four coloured wires" width="300">
</div>

- Move in small, fixed "steps", so you can command an exact number of steps.
- Common in 3D printers.

| Motor type | Key trait | Common use |
| --- | --- | --- |
| DC (Brushed) | simple, cheap, 2 wires | basic robots, **our bot** |
| Brushless (BLDC) | efficient, needs an ESC | drones |
| Servo | turns to an exact angle | steering, grippers |
| Stepper | precise, repeatable steps | 3D printers |

## Why Motors Need a Driver

A microcontroller pin can only safely supply a tiny current (about 20 mA on an Arduino), but a small DC motor can need 500 mA or more. Plug a motor straight into a pin and, at best, nothing happens; at worst, you damage the pin.

A **motor driver** sits between the microcontroller and the motor. It takes small, safe signals from the microcontroller and uses them to switch a much larger current from a separate power source to the motor.

### The H-Bridge: How Direction Is Reversed

To reverse a DC motor, we need to swap which wire gets plus and which gets minus. An **H-bridge** does this with four switches arranged like the letter H, with the motor in the middle:

- Close the top-left and bottom-right switches: current flows one way, and the motor spins **forward**.
- Close the top-right and bottom-left switches: current flows the other way, and the motor spins **backward**.

<div style="text-align:center;">
    <img src="../../Assets/Images/Motor driver direction.jpg" width="500">
</div>

A motor driver chip contains H-bridges, so the microcontroller never has to switch the big current itself.

## The TB6612FNG Motor Driver

<div style="text-align:center;">
    <img src="../../Assets/Images/TB6612FNG_motor_driver.jpg" width="250">
</div>

The TB6612FNG is the driver we use. Key facts:

- It has **two channels** (A and B), so it can drive **two motors**, one for each wheel.
- Each channel has a **PWM pin** (PWMA / PWMB) to set the **speed**. PWM is a way of switching power on and off very fast; on Arduino, `analogWrite(pin, 0..255)` gives 0 (stopped) to 255 (full speed).
- Each channel has two **direction pins** (AIN1/AIN2 and BIN1/BIN2) to set the direction.
- **STBY** (standby) must be set HIGH to turn the driver on. If it's LOW, the motors are off.
- **VM** is the motor power supply, connected to the battery. **VCC** is the small logic supply (from the Arduino, 5 V).
- The driver, Arduino and battery must **share a common ground (GND)**.

Direction truth table for one channel (the PWM pin sets the speed in each case):

| IN1 | IN2 | Motor does |
| --- | --- | --- |
| HIGH | LOW | spins forward |
| LOW | HIGH | spins backward |
| LOW | LOW | stops (coasts) |
| HIGH | HIGH | brakes (stops quickly) |

Which of forward or backward is clockwise depends on how you wired the motor. If a wheel spins the wrong way, just swap its two motor wires.

## Driving a Motor From Arduino

### How our bot is wired

| Driver pin | Arduino Nano pin | What it does |
| --- | --- | --- |
| PWMA | D9 | speed of the **right** motor |
| AIN1, AIN2 | D7, D8 | direction of the **right** motor |
| PWMB | D3 | speed of the **left** motor |
| BIN1, BIN2 | D5, D4 | direction of the **left** motor |
| STBY | D6 | driver on (HIGH) or off (LOW) |

The two speed pins (D9 and D3) must be **PWM pins**, because `analogWrite()` only works on those.

> **Safety tip:** when you test motor code, lift the robot so its wheels spin in the air. Otherwise it may drive off the table!

### Step 1: one motor

This sketch uses the truth table above, line by line. It spins the right motor forward for 1 second, stops, spins it backward for 1 second, stops, and repeats.

```cpp
// Spin ONE motor: forward, stop, backward, stop ... forever
const int PWMA = 9;    // speed pin for motor A (our bot's RIGHT wheel)
const int AIN1 = 7;    // direction pin 1 for motor A
const int AIN2 = 8;    // direction pin 2 for motor A
const int STBY = 6;    // turns the whole driver on or off

void setup() {
  pinMode(PWMA, OUTPUT);
  pinMode(AIN1, OUTPUT);
  pinMode(AIN2, OUTPUT);
  pinMode(STBY, OUTPUT);
  digitalWrite(STBY, HIGH);    // switch the driver ON
}

void loop() {
  // Forward: IN1 HIGH, IN2 LOW
  digitalWrite(AIN1, HIGH);
  digitalWrite(AIN2, LOW);
  analogWrite(PWMA, 150);      // speed: 0 (stopped) to 255 (full speed)
  delay(1000);

  // Stop: IN1 LOW, IN2 LOW
  digitalWrite(AIN1, LOW);
  digitalWrite(AIN2, LOW);
  delay(500);

  // Backward: IN1 LOW, IN2 HIGH
  digitalWrite(AIN1, LOW);
  digitalWrite(AIN2, HIGH);
  analogWrite(PWMA, 150);
  delay(1000);

  // Stop again
  digitalWrite(AIN1, LOW);
  digitalWrite(AIN2, LOW);
  delay(500);
}
```

To make the motor go forward: set the two direction pins (HIGH, LOW), then set the speed with `analogWrite()`. To go backward, swap the direction pins (LOW, HIGH).

> **Try it:** change `150` to `80`, then to `255`. How does the speed change? Is there a speed so low that the motor just hums and doesn't turn?

### Step 2: one function for any speed

Writing three lines every time gets tiring. Instead, we can put them in a **function** and use one number for both speed *and* direction:

- a **positive** speed (like `150`) means forward,
- a **negative** speed (like `-150`) means backward,
- `0` means stop.

```cpp
const int PWMA = 9, AIN1 = 7, AIN2 = 8;    // RIGHT motor (channel A)
const int PWMB = 3, BIN1 = 5, BIN2 = 4;    // LEFT motor  (channel B)
const int STBY = 6;                        // driver ON/OFF

// Run one motor. speed goes from -255 (full backward) to +255 (full forward).
void setMotor(int pwm, int in1, int in2, int speed) {
  if (speed >= 0) {             // forward
    digitalWrite(in1, HIGH);
    digitalWrite(in2, LOW);
  } else {                      // backward
    digitalWrite(in1, LOW);
    digitalWrite(in2, HIGH);
  }
  analogWrite(pwm, abs(speed)); // abs() drops the minus sign: -150 becomes 150
}

// Run both wheels at once
void drive(int left, int right) {
  setMotor(PWMB, BIN1, BIN2, left);
  setMotor(PWMA, AIN1, AIN2, right);
}

void setup() {
  pinMode(PWMA, OUTPUT); pinMode(AIN1, OUTPUT); pinMode(AIN2, OUTPUT);
  pinMode(PWMB, OUTPUT); pinMode(BIN1, OUTPUT); pinMode(BIN2, OUTPUT);
  pinMode(STBY, OUTPUT);
  digitalWrite(STBY, HIGH);
}

void loop() {
  drive(150, 150);     // both forward: straight ahead
  delay(1000);
  drive(0, 0);         // stop
  delay(500);
  drive(-150, -150);   // both backward
  delay(1000);
  drive(0, 0);
  delay(500);
}
```

Now `drive(150, 150)` goes straight, `drive(-150, -150)` goes backward, and `drive(150, 60)` curves to the right. This is the same `setMotor()` and `drive()` you will find in the starter code for Tasks 3B to 6. There, `setMotor()` is written in a shorter way with `? :` (see [C++ Extras](../Cpp/Extras.md#decisions-in-one-line)), but it does exactly the same job.

Now that you can drive both wheels, see [Motion Control](motion%20control.md) to learn how two motors move the whole robot.
