# Task 6: Assignment

<div style="text-align:center;">
    <img src="../../Assets/Images/mascot_assignment.png" alt="The robot mascot writing at a desk" width="220">
</div>

Implement the LSRB (or RSLB) priority algorithm so your bot can navigate a maze: detect junctions with the IR array, pick a direction using your chosen priority order, and keep the turn committed until the line is found again.

## Starter code

Copy this into the Arduino IDE. The **hardware section** at the top (pins, motors and sensors) is ready to use, so you don't need to change it. Your job is everything marked `TODO`.

The main program, junction detection, creeping and dead-end handling are all done for you. You fill in three parts:

1. **`followLine()`**: paste your PD controller from Task 5.
2. **`spinToLine()`**: the two phases of a turn: leave the old line, then find the new one (see [Putting It Together, Step 4](../../Learning/Introduction%20to%20robotics/Putting%20It%20Together.md#step-4-turning-without-losing-the-line)).
3. **`handleJunction()`**: choose `L`, `S`, `R` or `B` using LSRB (or RSLB).

Open the Serial Monitor (115200 baud) while testing: the bot prints every junction it finds and the move it chose.

```cpp
// Task 6: LSRB maze solver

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
//  SETTINGS: tune these on your own track
// ======================================================================
int   turnSpeed  = 100;    // spin speed at a junction
int   creepSpeed = 40;     // slow speed for creeping forward

const unsigned long CONTROL_MS           = 5;     // run the control loop every 5 ms
const unsigned long CREEP_MS             = 250;   // creep forward over a junction
const unsigned long FINISH_CREEP_MS      = 150;   // extra creep to check the end square
const unsigned long GAP_CREEP_MS         = 300;   // creep to bridge a gap in the line
const unsigned long TURN_BLIND_MS        = 150;   // ignore sensors at the start of a turn
const unsigned long UTURN_BLIND_MS       = 600;   // ignore sensors at the start of a U-turn
const unsigned long TURN_TIMEOUT_MS      = 3000;  // give up a turn after this long
const unsigned long JUNCTION_COOLDOWN_MS = 300;   // ignore junctions just after a turn
const int           JUNCTION_CONFIRM     = 2;     // see a junction twice before believing it
const int           LOST_CONFIRM         = 3;     // lose the line 3 times before believing it

float error = 0, lastError = 0;
bool  stopped = false;
int   junctionHits = 0, lostHits = 0;
unsigned long lastJunction = 0, lastControl = 0;

bool middleOnLine() {
  return onLine[1] || onLine[2] || onLine[3];
}

// dir = -1 spins left, +1 spins right (on the spot)
void turnInPlace(int dir, int speed) {
  drive(dir * speed, -dir * speed);
}

void stopForever(const char *msg) {
  brake();
  stopped = true;
  Serial.println(msg);
}

// Call after every turn so the PD controller starts fresh
void resetFollow() {
  error = 0;
  lastError = 0;
  junctionHits = 0;
  lostHits = 0;
  lastJunction = millis();
}

// ======================================================================
//  YOUR PART 1: PD line following
// ======================================================================
void followLine() {
  // TODO: paste your PD controller from Task 5 here
  //       (Kp, Kd, error, derivative, correction and drive()).
  //       Keep using lastError when count == 0.
}

// ======================================================================
//  YOUR PART 2: commit to a turn until the line is found again
// ======================================================================
// Returns true if the line was found, false if it gave up.
bool spinToLine(int dir, unsigned long blindMs) {
  turnInPlace(dir, turnSpeed);
  unsigned long start = millis();
  while (millis() - start < blindMs) readSensors();   // ignore the sensors for a moment

  // Phase 1: leave the old line
  while (millis() - start < TURN_TIMEOUT_MS) {
    readSensors();
    // TODO: if the middle sensors are OFF the line, break out of this loop
    //       hint: if (!middleOnLine()) break;
  }

  // Phase 2: find a line again
  while (millis() - start < TURN_TIMEOUT_MS) {
    readSensors();
    // TODO: if the middle sensors are ON the line: brake() and return true
  }

  brake();
  return false;            // took too long
}

// ======================================================================
//  YOUR PART 3: decide at a junction with LSRB (or RSLB)
// ======================================================================
void handleJunction() {
  bool L = onLine[0];      // was there a path to the left?
  bool R = onLine[4];      // was there a path to the right?

  // Creep forward over the junction, still watching for left/right paths
  drive(creepSpeed, creepSpeed);
  unsigned long start = millis();
  while (millis() - start < CREEP_MS) {
    readSensors();
    L |= onLine[0];
    R |= onLine[4];
  }
  brake();
  delay(80);
  readSensors();

  // All five sensors black, even after creeping a bit more? That's the end square!
  if (count == 5) {
    drive(creepSpeed, creepSpeed);
    delay(FINISH_CREEP_MS);
    brake();
    delay(80);
    readSensors();
    if (count == 5) {
      stopForever("END POINT -> STOP");
      return;
    }
  }

  bool S = middleOnLine(); // does the line carry on straight ahead?

  // TODO: choose a move with LSRB: Left first, then Straight, then Right, else Back.
  //       Set move to 'L', 'S', 'R' or 'B'.
  //       (For RSLB, check R before S before L.)
  char move = 'B';

  Serial.print("JUNCTION L:"); Serial.print(L);
  Serial.print(" S:");         Serial.print(S);
  Serial.print(" R:");         Serial.print(R);
  Serial.print(" -> ");        Serial.println(move);

  bool ok = true;
  if      (move == 'L') ok = spinToLine(-1, TURN_BLIND_MS);
  else if (move == 'R') ok = spinToLine(+1, TURN_BLIND_MS);
  else if (move == 'B') ok = spinToLine(+1, UTURN_BLIND_MS);
  // 'S': nothing to do, just keep following the line

  if (!ok) {
    stopForever("HALT: LINE NOT FOUND AFTER TURN");
    return;
  }
  resetFollow();
}

// No sensor sees the line: is it a gap, a drift, or a dead end?
void handleLostLine() {
  lostHits = 0;
  bool centred = fabs(lastError) <= 2;   // was the bot going straight when it lost the line?

  if (centred) {
    // Maybe just a gap in the line: creep forward a little and look again
    drive(creepSpeed, creepSpeed);
    unsigned long start = millis();
    while (millis() - start < GAP_CREEP_MS) {
      readSensors();
      if (count > 0) return;             // found it: carry on following
    }
    brake();
    delay(80);
    Serial.println("DEAD END -> B (U-turn)");
    if (!spinToLine(+1, UTURN_BLIND_MS)) stopForever("HALT: LINE NOT FOUND AFTER U-TURN");
  } else {
    // Drifted off a curve: spin back toward the side the line was on
    int dir = (lastError < 0) ? -1 : +1;
    if (!spinToLine(dir, 0)) stopForever("HALT: LINE LOST");
  }
  resetFollow();
}

// ======================================================================
//  MAIN PROGRAM: you don't need to change this part
// ======================================================================
void setup() {
  setupHardware();
  delay(2000);             // 2 seconds to put the bot on the line
  resetFollow();
}

void loop() {
  if (stopped) { brake(); return; }

  if (millis() - lastControl < CONTROL_MS) return;
  lastControl = millis();

  readSensors();

  // Junction? An outer sensor plus at least 3 sensors on black, seen twice in a row
  bool outer = onLine[0] || onLine[4];
  if (millis() - lastJunction > JUNCTION_COOLDOWN_MS && outer && count >= 3) {
    if (++junctionHits >= JUNCTION_CONFIRM) {
      handleJunction();
      return;
    }
  } else {
    junctionHits = 0;
  }

  // Line lost? Must be lost for a few cycles in a row before we believe it
  if (count == 0) {
    if (++lostHits >= LOST_CONFIRM) {
      handleLostLine();
      return;
    }
  } else {
    lostHits = 0;
  }

  followLine();
}
```

## Submission

Submit both of the following:

1. A video of your bot navigating a maze using your LSRB/RSLB logic, showing it correctly choosing a direction at more than one junction.
2. Your code, zipped, uploaded to [this link](#).

Say your name at the start of the video. Upload it to YouTube as **unlisted** and submit the link [here](#).

