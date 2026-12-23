## Transistors

Transistors are tiny electronic parts that control the flow of electricity. They are inside almost every device, like computers and smartphones. A transistor can work as a **switch** (turning current on and off) or as an **amplifier** (making a small current control a bigger one). The word "transistor" comes from "transfer" and "resistor".

<div style="text-align:center;">
    <img src="../../../Assets/Images/Transistor-1.png" alt="A transistor with its three legs" width="500">
</div>

**How it works:** A transistor has three legs. A small current into the middle leg (the **base**) controls a much bigger current flowing between the other two legs (the **collector** and the **emitter**). Think of it like a tap: a small turn of the handle controls a big flow of water.

## The common types

There are two big families of transistors: **BJT** (Bipolar Junction Transistor) and **FET** (Field Effect Transistor). They do similar jobs in slightly different ways. BJTs come in two kinds, NPN and PNP.

<div style="text-align:center;">
    <img src="../../../Assets/Images/pnp-npn-transistor.png" alt="Symbols of NPN and PNP transistors" width="500">
</div>

### NPN BJT

**Structure:** It has three layers of semiconductor material. The middle layer is very thin and is called the base.

**Operation:** The three legs are the **base (B)**, **collector (C)** and **emitter (E)**. When a small current is sent into the base, a much larger current can flow from the collector to the emitter. In other words, it amplifies the current. An NPN transistor turns **ON when the base is pulled high** (positive).

<details>
<summary>Go deeper: PNP transistors, FETs, MOSFETs and JFETs</summary>

### PNP BJT

**Structure:** It also has three layers (base, collector, emitter), but the layers are arranged the opposite way to NPN.

**Operation:** A PNP transistor works the opposite way round. It turns **ON when the base is pulled low** (towards ground), so current flows from the emitter to the collector. When the base is high, it is OFF.

BJTs are commonly used in analog circuits, such as amplifiers, and in switching applications.

### FET (Field Effect Transistor)

There are two main types of FETs: MOSFET and JFET.

<div style="text-align:center;">
    <img src="../../../Assets/Images/jfet_mosfet.jpg" alt="Symbols of JFET and MOSFET transistors" width="500">
</div>

**MOSFET (Metal Oxide Semiconductor Field Effect Transistor):**

**Structure:** It has a gate, a source and a drain. There is a thin insulating layer between the gate and the channel.

**Operation:** When you apply a voltage to the gate, it controls the flow of current between the source and drain.

There are two main types of MOSFETs: N-channel and P-channel. N-channel MOSFETs are the most common choice for switching things on and off.

**JFET (Junction Field Effect Transistor):**

**Structure:** It has a single, unbroken bar of semiconductor material.

**Operation:** The flow of current between the source and drain is controlled by the voltage applied to the gate. JFETs are generally used for low-power amplification and switching.

</details>

## Why a Robot Needs Transistors

An Arduino pin can only supply about 20 mA of current. A motor needs far more than that, so a pin cannot drive it directly. Trying to do so could damage the Arduino.

Instead, the Arduino pin sends a tiny signal to a transistor (or a motor driver chip, which has several transistors inside), and the transistor switches the larger motor current from the battery. The small signal controls the big current.
