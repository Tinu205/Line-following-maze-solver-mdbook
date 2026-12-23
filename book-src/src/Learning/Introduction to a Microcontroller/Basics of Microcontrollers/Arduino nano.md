## Arduino Nano

<div style="text-align:center;">
    <img src="../../../Assets/Images/nano.jpg" alt="Arduino Nano board" width="250">
</div>

This is the board we use on our robot.

* The Arduino Nano is a small board (about 18 mm × 45 mm) that can do almost everything the Arduino Uno can.
* It uses the same **ATmega328P** chip as the Uno, so code written for the Uno usually runs on the Nano without any changes.
* It plugs straight into a breadboard, which makes it great for robots and other small projects.
* A **Mini-B USB** cable is used to upload your program and to power the board while you work.

## Pins and parts you will use

* **USB Connector (Mini-B):** Connects to a computer to upload (flash) the program, for Serial Communication, and to power the board.
* **5V and GND pins:** 5V gives out 5 volts to power small parts like sensors. GND is ground, the "minus" side that every circuit must connect back to.
* **Analog Pins [A0 to A7, 8 pins]:** Read changing voltages from sensors like LDRs, potentiometers, temperature sensors or microphones.
  * A0 to A5 can also be used as digital pins.
  * A6 and A7 are **analog input only**.
* **Digital Pins [D2 to D13]:** Can be set HIGH or LOW. Used for LEDs, switches, digital sensors and other devices.
  * **Note:** D0 and D1 are also digital pins, but they are shared with the USB serial connection (RX and TX). Avoid using them for LEDs or sensors while you are uploading code or using the Serial Monitor.
* **PWM Pins:** 6 digital pins, marked by the ~ sign [D3, D5, D6, D9, D10, D11]. They give an analog-like output by changing the width of the pulse. Used for LED brightness, motor speed, servo position etc.
* **Built-in LED (L):** Connected to pin D13. Useful for testing (for example the Blink sketch).
* **Reset Button:** Restarts the program running on the board.

> **Current limit:** Each I/O pin can safely give about **20 mA** (40 mA is the absolute maximum). That is enough for an LED, but not for a motor.

## Quick specs

| Parameter | Value |
|---|---|
| Microcontroller | ATmega328P (8-bit AVR) |
| Operating Voltage | 5V |
| Digital I/O Pins | 14 (D0 to D13) |
| PWM Pins | 6 (D3, D5, D6, D9, D10, D11) |
| Analog Input Pins | 8 (A0 to A7) |
| DC Current per I/O Pin | 20 mA recommended (40 mA absolute max) |
| USB Connector | Mini-B USB |

<details>
<summary>Go deeper: more Nano details (chips, memory, full pin summary)</summary>

**More about the board:**

* It has a total of **30 header pins**, including **22 I/O pins** (14 digital + 8 analog). Of these, **20 can be used as general purpose digital I/O**, since A6 and A7 are analog input only.
* It is an 8-bit microcontroller running at 16 MHz, so it processes data in 8-bit chunks.
* It has **2 more analog inputs** than the Uno (A0 to A7 instead of A0 to A5).
* Unlike the Uno, the Nano has **no DC barrel jack** (the round power socket).

**More parts on the board:**

* **Power Supply Pins:** VIN, 5V, 3V3, GND.
* **USB-to-Serial Chip:** Manages communication between the microcontroller and the computer. Original boards use the **FT232RL**; many clone boards use the **CH340**, which may need a separate driver. A driver here means a small program that lets your computer talk to the board (not the same as a motor driver).
* **Crystal Oscillator:** Gives the 16 MHz clock signal [precise timing].
* **Voltage Regulator:** Converts the VIN supply to a steady 5V for the microcontroller and other components.
* **ICSP Header:** 6-pin header for In Circuit Serial Programming, used to burn the bootloader or program the chip directly.
* **Power LED:** Shows the board is powered.
* **TX/RX LEDs:** Blink when data is sent or received over the serial connection.

**More specs:**

| Parameter | Value |
|---|---|
| Input Voltage (VIN, recommended) | 7-12V |
| Clock Speed | 16 MHz |
| Flash Memory | 32 KB (2 KB used by bootloader) |
| SRAM | 2 KB |
| EEPROM | 1 KB |
| Dimensions | 18 mm × 45 mm |
| Weight | ~7 g |

### Pin Summary

| Category | Pins | Count |
|---|---|---|
| Digital I/O | D0 to D13 | 14 |
| PWM | D3, D5, D6, D9, D10, D11 | 6 |
| Analog Input | A0 to A7 | 8 |
| UART | D0 (RX), D1 (TX) | 2 |
| I2C | A4 (SDA), A5 (SCL) | 2 |
| SPI | D10 (SS), D11 (MOSI), D12 (MISO), D13 (SCK) | 4 |
| External Interrupts | D2, D3 | 2 |
| Power | VIN, 5V, 3V3, GND × 2 | 5 |
| Control | RESET × 2, AREF | 3 |
| **Total header pins** | | **30** |

</details>
