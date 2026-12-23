## Arduino UNO R3

> **Note:** In this competition we use the [Arduino Nano](Arduino%20nano.md), which is basically a small Uno. This page is for background, so don't worry about remembering every detail.

<div style="text-align:center;">
    <img src="../../../Assets/Images/Arduino uno R3.jpg" alt="Arduino Uno R3 board" width="250">
</div>

- The Arduino Uno is a very popular microcontroller board. It is easy to use, which makes it great for beginners.

- Its brain is the **ATmega328P** microcontroller chip (the same chip as on the Nano).

- It has pins you can connect things to, like LEDs, buttons and sensors. Projects can be as simple as blinking an LED or as big as reading many sensors.

- A USB cable is all you need to program it and power it.

## Parts of the Arduino Uno R3
<div style="text-align:center;">
    <img src="../../../Assets/Images/Anatomy of Arduino.jpg" alt="Labelled parts of the Arduino Uno board" width="350">
</div>

- **Microcontroller:** The brain of the board. It runs your program and controls the inputs and outputs. [ATmega328P]

- **Digital Pins:** Can be set HIGH or LOW. Used for LEDs, buttons and digital sensors. [D0 to D13, 14 digital pins]

- **Analog Pins:** Read changing voltages from sensors, like a temperature sensor or a mic. [A0 to A5, 6 analog pins]

- **Power Pins:** For connecting power. [Vin, 5V, 3.3V, GND]

- **USB Connector:** Connects to a computer to upload your program and to talk to the computer (Serial Communication).

- **Reset Button:** Restarts your program.

<details>
<summary>Go deeper: more Uno details (pin counts, PWM, clock, regulator, UART, I2C, SPI)</summary>

**More about the board:**

- With a total of 32 pins, including 23 GPIO pins (20 available for user applications), the Uno can connect to many digital and analog inputs and outputs. (GPIO means "General Purpose Input/Output".)

- It is an 8-bit microcontroller, which means it processes data in 8-bit chunks.

**More parts on the board:**

- **PWM Pins:** 6 digital pins, marked by the ~ sign. They produce an analog-like output by changing the width of the pulse. PWM is often used to control the brightness of LEDs or the speed of motors.

- **USB Interface Chip:** Manages communication between the microcontroller and the computer.

- **Crystal Oscillator:** Gives the clock signal, usually 16 MHz [provides precise timing].

- **Voltage Regulator:** Keeps the power steady for the microcontroller and other components.

- **TX/RX LEDs:** Blink when data is sent or received over serial communication.

### Pin Configuration of Arduino Uno R3

<div style="text-align:center;">
    <img src="../../../Assets/Images/Arduino pin out diagram.jpg" alt="Arduino Uno pin out diagram" width="450">
</div>

- **Power Pins:** Provide voltage and ground for external components. Vin accepts external power (7-12V), 5V and 3.3V supply regulated power, and GND is the ground reference.

- **Reset:** Resets the microcontroller. Useful for restarting the code or when the board behaves strangely.

- **Digital Pins:** Handle digital signals (0 or 1). Used for both input and output, with devices like sensors, LEDs and switches.

- **Analog Pins:** Read analog voltage levels (0-5V). Good for analog sensors, giving a range of values instead of just on or off.

- **PWM (Pulse Width Modulation) Pins:** Make analog-like signals using digital pins. Useful for controlling LEDs and motors, for example their brightness or speed.

- **UART (Serial) Pins:** Used for serial communication. TX (transmit) sends data, and RX (receive) receives data.

- **I2C (TWI, Two-Wire Interface):** Lets many devices talk using only two wires (SDA and SCL). Good for sensors, displays and other add-ons.

- **SPI (Serial Peripheral Interface):** Fast serial communication between the Arduino and add-ons (for example sensors, displays and SD cards). Uses four pins: MISO, MOSI, SCK, and SS for choosing the device.

Here is a picture of all 32 pins and what they do on the Arduino Uno R3:

<div style="text-align:center;">
    <img src="../../../Assets/Images/Arduino UNO pin out.jpg" alt="Full pin out of the Arduino Uno R3" width="450">
</div>

</details>
