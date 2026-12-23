## Arduino
Arduino is an open-source platform for building projects, made of simple hardware and software. It has two parts:

- A **board** you can program, which carries a microcontroller chip (such as the ATmega328P).
- Free software called the **Arduino IDE** (Integrated Development Environment), where you write your code and upload it to the board.

The board puts the microcontroller chip, its power parts and its pins together in one easy-to-use package, so you don't have to wire up the bare chip yourself.

### Why Arduino?
- Arduino boards can read data from sensors and use it to do something, like turning a motor or an LED on or off.

- You control how your board behaves by writing instructions in the Arduino IDE and sending them to the board.

- Many older boards needed a separate tool called a "programmer" to load new code. An Arduino only needs a USB cable.

- The Arduino IDE uses a simplified form of C++, which makes learning to program easier.

### Different Flavors of Arduino
<div style="text-align:center;">
    <img src="../../../Assets/Images/flavors of Arduino.jpg" alt="Different Arduino boards side by side" width="450">
</div>

Arduino comes in many sizes, like the big Mega, the popular Uno and the tiny Nano. **We use the Nano**, which is a small version of the Uno.

<details>
<summary>Go deeper: the full list of Arduino boards</summary>

- **Arduino Uno:** One of the most common Arduino boards. It has an ATmega328P microcontroller and a good balance between features and simplicity. It has 14 digital input/output pins, 6 analog inputs, a USB connection for programming and power, and other essential components.

- **Arduino Mega:** Mega boards, such as the Mega 2560, have an ATmega2560 microcontroller with many more digital and analog I/O pins than the Uno. This makes it good for bigger projects that need lots of inputs and outputs.

- **Arduino Nano:** A small version of the Uno board. It is used in projects where space is limited. It has the same microcontroller as the Uno.

- **Arduino Leonardo:** Uses the ATmega32U4 microcontroller and can pretend to be a USB keyboard or mouse. This makes it good for projects where you type or click.

- **Arduino Due:** Based on the more powerful Atmel SAM3X8E ARM Cortex M3 CPU. It is faster and has more memory than the boards above, so it suits projects that do a lot of calculating.

- **Arduino Lilypad:** A round Arduino you can sew, designed for wearables and e-textiles. It can be stitched into clothing and accessories.

- **Arduino Mini:** A small Arduino board, smaller than the standard Uno. It works with the same microcontroller as the Uno and suits projects with limited space and small gadgets.

</details>

**Next up:** [Arduino UNO R3](Arduino%20UNO%20R3.md), then the [Arduino Nano](Arduino%20nano.md) we will use in this competition.
