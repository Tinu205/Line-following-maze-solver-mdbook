# Task 4: Assignment

<div style="text-align:center;">
    <img src="../../Assets/Images/mascot_assignment.png" alt="The robot mascot writing at a desk" width="220">
</div>

## Part A: Bang-Bang

Implement a bang-bang line follower: full correction one way when the sensor sees the line drift left, full correction the other way when it drifts right. Run it on the actual line and notice the wobble.

## Part B: P Controller

Implement a P controller instead, correction proportional to how far off the line you are, and try a few different `Kp` values. Notice how too low a `Kp` barely reacts, and too high a `Kp` overshoots and oscillates.

## Starter code

Copy this into the Arduino IDE. The **hardware section** at the top (pins, motors and sensors) is ready to use, so you don't need to change it. Your job is everything marked `TODO`.

Set `THRESHOLD` to the number you found in Task 3A.

### Part A: Bang-bang

```cpp
// Task 4 Part A: Bang-bang line follower

// ======================================================================
//  HARDWARE SECTION: ready to use, you don't need to change this part
// ======================================================================
const int PWMA = 9, AIN1 = 7, AIN2 = 8;    // RIGHT motor (driver channel A)
const int PWMB = 3, BIN1 = 5, BIN2 = 4;    // LEFT motor  (driver channel B)
const int STBY = 6;                        // motor driver ON/OFF switch (HIGH = on)

// S0 (far left) ... S4 (far right)
const int sensorPins[5] = {A0, A1, A2, A3, A4};
// Position of each sensor. The outer sensors get bigger numbers, so the bot
// reacts harder when the line is far off. (Same idea as the -2..+2 weights in
// Putting It Together, just stronger at the edges.)
const int weights[5]    = {-7, -2, 0, 2, 7};
// Black line reads LOW, white floor reads HIGH. Use the black/white readings
// you wrote down in Task 3A to pick this number (halfway between them).
const int THRESHOLD     = 700;

#define DEBUG_MODE false   // true = motors stay OFF (safe for testing on your desk)

int  raw[5];               // raw sensor readings (0..1023)
bool onLine[5];            // true if that sensor sees the black line
int  count   = 0;          // how many sensors see the line
int  lineSum = 0;          // total of the weights of the sensors that see the line

// speed: -255 (full backward) ... 0 (stop) ... +255 (full forward)
void setMotor(int pwm, int in1, int in2, int speed) {
  speed = constrain(speed, -255, 255);
  digitalWrite(in1, speed >= 0 ? HIGH : LOW);
  digitalWrite(in2, speed >= 0 ? LOW : HIGH);
  analogWrite(pwm, abs(speed));
}

// Drive both wheels at once. Example: drive(90, 90) = straight ahead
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

// Reads all 5 sensors and fills in raw[], onLine[], count and lineSum
void readSensors() {
  count = 0;
  lineSum = 0;
  for (int i = 0; i < 5; i++) {
    raw[i]    = (analogRead(sensorPins[i]) + analogRead(sensorPins[i])) / 2;  // average of 2 reads
    onLine[i] = raw[i] < THRESHOLD;
    if (onLine[i]) {
      lineSum += weights[i];
      count++;
    }
  }
}

// Prints the readings, e.g.  "RAW: 845 312 290 830 851 | 01100"
void printSensors() {
  Serial.print("RAW: ");
  for (int i = 0; i < 5; i++) { Serial.print(raw[i]); Serial.print('\t'); }
  Serial.print("| ");
  for (int i = 0; i < 5; i++) Serial.print(onLine[i] ? '1' : '0');
  Serial.println();
}

void setupHardware() {
  pinMode(PWMA, OUTPUT); pinMode(AIN1, OUTPUT); pinMode(AIN2, OUTPUT);
  pinMode(PWMB, OUTPUT); pinMode(BIN1, OUTPUT); pinMode(BIN2, OUTPUT);
  pinMode(STBY, OUTPUT);
  digitalWrite(STBY, DEBUG_MODE ? LOW : HIGH);  // switch the motor driver on
  Serial.begin(115200);                         // Serial Monitor: 115200 baud
}

// ======================================================================
//  YOUR PART: Bang-bang line follower
// ======================================================================
int fastSpeed = 90;        // speed of the outer wheel when turning
int slowSpeed = 30;        // speed of the inner wheel when turning

void setup() {
  setupHardware();
  delay(2000);             // 2 seconds to put the bot on the line
}

void loop() {
  readSensors();

  // TODO: write the bang-bang rules using onLine[0] ... onLine[4]
  //
  //   if only the middle sensor sees the line (onLine[2])  -> go straight:
  //        drive(fastSpeed, fastSpeed);
  //   else if a LEFT sensor sees it (onLine[0] or onLine[1])  -> turn left:
  //        left wheel slow, right wheel fast
  //   else if a RIGHT sensor sees it (onLine[3] or onLine[4]) -> turn right:
  //        left wheel fast, right wheel slow
  //   else (no sensor sees the line) -> brake();

  delay(5);
}
```

### Part B: P controller

```cpp
// Task 4 Part B: P controller

// ======================================================================
//  HARDWARE SECTION: ready to use, you don't need to change this part
// ======================================================================
const int PWMA = 9, AIN1 = 7, AIN2 = 8;    // RIGHT motor (driver channel A)
const int PWMB = 3, BIN1 = 5, BIN2 = 4;    // LEFT motor  (driver channel B)
const int STBY = 6;                        // motor driver ON/OFF switch (HIGH = on)

// S0 (far left) ... S4 (far right)
const int sensorPins[5] = {A0, A1, A2, A3, A4};
// Position of each sensor. The outer sensors get bigger numbers, so the bot
// reacts harder when the line is far off. (Same idea as the -2..+2 weights in
// Putting It Together, just stronger at the edges.)
const int weights[5]    = {-7, -2, 0, 2, 7};
// Black line reads LOW, white floor reads HIGH. Use the black/white readings
// you wrote down in Task 3A to pick this number (halfway between them).
const int THRESHOLD     = 700;

#define DEBUG_MODE false   // true = motors stay OFF (safe for testing on your desk)

int  raw[5];               // raw sensor readings (0..1023)
bool onLine[5];            // true if that sensor sees the black line
int  count   = 0;          // how many sensors see the line
int  lineSum = 0;          // total of the weights of the sensors that see the line

// speed: -255 (full backward) ... 0 (stop) ... +255 (full forward)
void setMotor(int pwm, int in1, int in2, int speed) {
  speed = constrain(speed, -255, 255);
  digitalWrite(in1, speed >= 0 ? HIGH : LOW);
  digitalWrite(in2, speed >= 0 ? LOW : HIGH);
  analogWrite(pwm, abs(speed));
}

// Drive both wheels at once. Example: drive(90, 90) = straight ahead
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

// Reads all 5 sensors and fills in raw[], onLine[], count and lineSum
void readSensors() {
  count = 0;
  lineSum = 0;
  for (int i = 0; i < 5; i++) {
    raw[i]    = (analogRead(sensorPins[i]) + analogRead(sensorPins[i])) / 2;  // average of 2 reads
    onLine[i] = raw[i] < THRESHOLD;
    if (onLine[i]) {
      lineSum += weights[i];
      count++;
    }
  }
}

// Prints the readings, e.g.  "RAW: 845 312 290 830 851 | 01100"
void printSensors() {
  Serial.print("RAW: ");
  for (int i = 0; i < 5; i++) { Serial.print(raw[i]); Serial.print('\t'); }
  Serial.print("| ");
  for (int i = 0; i < 5; i++) Serial.print(onLine[i] ? '1' : '0');
  Serial.println();
}

void setupHardware() {
  pinMode(PWMA, OUTPUT); pinMode(AIN1, OUTPUT); pinMode(AIN2, OUTPUT);
  pinMode(PWMB, OUTPUT); pinMode(BIN1, OUTPUT); pinMode(BIN2, OUTPUT);
  pinMode(STBY, OUTPUT);
  digitalWrite(STBY, DEBUG_MODE ? LOW : HIGH);  // switch the motor driver on
  Serial.begin(115200);                         // Serial Monitor: 115200 baud
}

// ======================================================================
//  YOUR PART: P controller
// ======================================================================
float Kp        = 10.0;    // try 10, 20, 30, 40 ... and watch what changes
int   baseSpeed = 90;      // speed when the bot is centred on the line
int   maxSpeed  = 150;     // fastest any wheel is allowed to go

float error     = 0;
float lastError = 0;       // remembered, for when the line is briefly lost

void setup() {
  setupHardware();
  delay(2000);             // 2 seconds to put the bot on the line
}

void loop() {
  readSensors();

  // Step 1: how far off the line are we?
  if (count > 0) {
    // TODO: error = the average position of the sensors that see the line
    //       hint: (float)lineSum / count
  } else {
    error = lastError;     // line lost for a moment: keep using the last error
  }
  lastError = error;

  // Step 2: TODO: correction = Kp times the error
  int correction = 0;

  // Step 3: TODO: steer. Line on the right (error > 0) -> left wheel faster:
  //   drive(constrain(baseSpeed + correction, -maxSpeed, maxSpeed),
  //         constrain(baseSpeed - correction, -maxSpeed, maxSpeed));

  delay(5);
}
```

## Submission

Submit all three of the following:

1. A video of your bot following the line using the **bang-bang** controller.
2. A video of your bot following the line using the **P controller**.
3. Your code (both versions), zipped, uploaded to [this link](#).

Say your name at the start of each video. Upload both videos to YouTube as **unlisted** and submit the links [here](#).

> Note: replace both links above with your actual code-upload link and submission form once they're set up.
