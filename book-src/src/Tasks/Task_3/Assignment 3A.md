# Task 3A: Reading Sensors

<div style="text-align:center;">
    <img src="../../Assets/Images/mascot_assignment.png" alt="The robot mascot writing at a desk" width="300">
</div>

Your bot's IR sensor array gives you a stream of analog values, exactly like the thermistor example in [Sensor Integration](../../Learning/Introduction%20to%20a%20Microcontroller/Arduino%20Interfacing/Sensor%20integration.md), just several sensors instead of one.

## What to do

1. Wire up the IR sensor array to your Arduino's analog pins.
2. Read each sensor with `analogRead()` and print all the values to the Serial Monitor in a loop, so the numbers update live as you move the sensor array over different surfaces (black line vs. white floor).

## Starter code

> **Important:** this code uses `Serial.begin(115200)`. In the Serial Monitor, set the speed (bottom-right drop-down) to **115200 baud**, or you will see strange characters instead of numbers.

```cpp
// Task 3A: Reading the IR sensor array
// A0 is the far-left sensor, A4 is the far-right sensor.
const int sensorPins[5] = {A0, A1, A2, A3, A4};

void setup() {
  Serial.begin(115200);    // set the Serial Monitor to 115200 baud too!
}

void loop() {
  // TODO: use a for loop (i = 0 to 4) to:
  //         1. read sensor i with analogRead(sensorPins[i])
  //         2. print the value
  //         3. print a tab ('\t') so the numbers line up in columns

  Serial.println();        
  delay(100);               
}
```

**Before you finish: find your threshold.** Hold the sensor array over the black line and write down the numbers, then do the same over the white floor. Pick a number halfway between them. That number is your `THRESHOLD`: anything below it means "black line". You will need it in Tasks 4, 5 and 6.

## Submission

Record a single screen-capture video showing:

1. Your code.
2. The Serial Monitor scrolling live analog values as you move the sensor array over a light surface and then a dark one.

 Upload it to YouTube as **unlisted** and submit the link [here](#).

> Note: replace the link above with your actual submission form once it's set up.
