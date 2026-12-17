## Analog-to-Digital Conversion (ADC)

<div style="text-align:center;">
    <img src="../../../Assets/Images/Analog to Digital Converter .png" alt="An analog signal going into an ADC and coming out as numbers" width="250">
</div>

Sensors in the real world give **analog** signals: a voltage that can be *any* value, like 1.2 V, 1.27 V or 3.9 V. But a microcontroller only understands **numbers**. Something has to measure the voltage and turn it into a number.

That something is the **ADC**, the **Analog-to-Digital Converter**. Your Arduino Nano has one built in, and you use it every time you call `analogRead()`.

## A ruler with 1024 marks

Imagine measuring the voltage on a pin with a ruler that goes from **0 V** to **5 V** and has **1024 marks** on it, numbered **0 to 1023**. The ADC looks at where the voltage lands and tells you the number of the nearest mark.

| Voltage on the pin | `analogRead()` gives you |
| --- | --- |
| 0 V | 0 |
| 1.25 V | about 256 |
| 2.5 V (halfway) | about 512 |
| 5 V | 1023 |

```cpp
int value = analogRead(A0);   // a number from 0 to 1023
```

The marks are very close together: 5 V ÷ 1023 steps is about **0.005 V** (5 thousandths of a volt) per step. So the Arduino can notice tiny changes in a sensor's voltage.

**Going back to volts:** to turn the number back into a voltage, multiply by `5.0 / 1023.0`.

*Worked example:* `analogRead()` returns **300**. Then `300 × 5.0 / 1023.0 ≈ 1.47 V`.

> **Why 1024? A quick look at bits.** Computers store numbers using **bits**. A bit is a tiny switch that can only be 0 or 1. With 1 bit you can count 2 values (0, 1). Every extra bit **doubles** that: 2 bits → 4 values, 3 bits → 8, 4 bits → 16, and so on. The Nano's ADC uses **10 bits**: 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = **1024** values, numbered 0 to 1023. That's why people call it a "10-bit ADC".

## What happens inside: three steps

<div style="text-align:center;">
    <img src="../../../Assets/Images/SQE.png" alt="Sampling, quantization and encoding of an analog signal" width="250">
</div>

Each time you call `analogRead()`, the ADC does three quick steps:

1. **Sampling:** it takes a "snapshot" of the voltage at that moment. (A sensor's voltage can change all the time, so the ADC grabs it at one instant.)
2. **Quantization:** it finds the nearest mark on the 1024-mark ruler, so it rounds 2.503 V to mark 512.
3. **Encoding:** it stores that mark number as bits, so your program can use it as an ordinary number.

All of this takes about a ten-thousandth of a second, so you can call `analogRead()` thousands of times every second.

## Why your robot needs this

Your bot's IR sensors give out a voltage that changes depending on whether they see the black line or the white floor. Without an ADC, the Arduino couldn't measure that. With `analogRead()`, each sensor becomes a number you can compare and calculate with. That's exactly what you'll do in the Tasks.

>**Try it.** In Velxio, connect a **potentiometer**: one outer leg to 5V, the other outer leg to GND, the middle leg to A0. Print `analogRead(A0)` to the Serial Monitor and turn the knob. Can you get it to show 0? 1023? About 512?

## Recap

- The ADC turns a voltage (0 V to 5 V) into a number (0 to 1023).
- `analogRead(pin)` does the whole conversion for you.
- Number to volts: `value * 5.0 / 1023.0`.
- 10 bits give 1024 possible values.

**Next up:** [Sensor Integration](Sensor%20integration.md)
