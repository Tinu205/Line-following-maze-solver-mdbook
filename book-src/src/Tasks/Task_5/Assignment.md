# Task 5: Assignment

<div style="text-align:center;">
    <img src="../../Assets/Images/mascot_assignment.png" alt="The robot mascot writing at a desk" width="220">
</div>

Extend your P controller from Task 4 into a PD controller, adding a `Kd` term that reacts to how fast the error is changing.

## Starter code

Copy this into the Arduino IDE. The **hardware section** at the top (pins, motors and sensors) is ready to use, so you don't need to change it. Your job is everything marked `TODO`.

This sketch also lets you **tune while the bot runs**: open the Serial Monitor (115200 baud) and type `p25` to set `Kp` to 25, `d40` to set `Kd` to 40, `b100` for base speed, `m160` for max speed, or `x` to stop and start the motors. No need to upload again after every change! When you find good values, write them into the code.

```cpp
// Task 5: PD controller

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
//  LIVE TUNING: change Kp, Kd and speed from the Serial Monitor
//  without uploading again. Type e.g.  p25  d40  b100  m160  x
// ======================================================================
float Kp        = 30.0;    // start with the best Kp you found in Task 4
float Kd        = 0.0;     // start at 0, then raise it step by step
int   baseSpeed = 90;
int   maxSpeed  = 150;
bool  running   = true;    // 'x' stops / starts the motors

void printSettings() {
  Serial.print("Kp="); Serial.print(Kp);
  Serial.print(" Kd="); Serial.print(Kd);
  Serial.print(" base="); Serial.print(baseSpeed);
  Serial.print(" max="); Serial.print(maxSpeed);
  Serial.println(running ? " RUNNING" : " STOPPED");
}

void handleSerial() {
  if (!Serial.available()) return;
  String cmd = Serial.readStringUntil('\n');
  cmd.trim();
  if (cmd.length() == 0) return;

  char  c = tolower(cmd.charAt(0));     // the letter
  float v = cmd.substring(1).toFloat(); // the number after it

  if      (c == 'p') Kp = v;
  else if (c == 'd') Kd = v;
  else if (c == 'b') baseSpeed = (int)v;
  else if (c == 'm') maxSpeed = (int)v;
  else if (c == 'x') { running = !running; if (!running) brake(); }
  printSettings();
}

// ======================================================================
//  YOUR PART: PD controller
// ======================================================================
float error = 0, lastError = 0, derivative = 0;

void setup() {
  setupHardware();
  Serial.setTimeout(20);
  Serial.println("Commands: p25  d40  b100  m160  x(start/stop)");
  printSettings();
  delay(2000);             // 2 seconds to put the bot on the line
}

void loop() {
  handleSerial();
  if (!running) return;

  readSensors();

  // Step 1: the error (same as your P controller from Task 4)
  error = (count > 0) ? (float)lineSum / count : lastError;

  // Step 2: TODO: derivative = how much the error changed since last time
  //         hint: error - lastError
  derivative = 0;
  lastError = error;

  // Step 3: TODO: correction = Kp * error + Kd * derivative
  int correction = 0;

  // Step 4: steer (same as Task 4)
  drive(constrain(baseSpeed + correction, -maxSpeed, maxSpeed),
        constrain(baseSpeed - correction, -maxSpeed, maxSpeed));

  delay(5);
}
```

## Submission

Submit both of the following:

1. A video of your bot following the line with your PD controller.
2. Your code, zipped, uploaded to [this link](#).

Say your name at the start of the video. Upload it to YouTube as **unlisted** and submit the link [here](#).

> Note: replace both links above with your actual code-upload link and submission form once they're set up.
