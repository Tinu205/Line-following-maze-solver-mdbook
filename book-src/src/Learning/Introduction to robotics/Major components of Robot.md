## MAJOR COMPONENTS OF A ROBOT

Every robot, from a toy to a factory machine, is built from a few key parts. Here they are, along with the matching part in **our line-following maze bot**.

**1. Sensors**

<div style="text-align:center;">
    <img src="../../Assets/Images/major component -sensor.jpg" width="250">
</div>

- Sensors are the robot's senses. They collect information about the world.
- Common examples are cameras, distance sensors and infrared (IR) sensors.
- **In our bot:** the **IR sensor array**. It shines infrared light on the floor and tells us which sensors are over the black line.

### How does an IR sensor see the black line?

Each of the 5 sensors has two tiny parts side by side: an **IR LED** that shines invisible infrared light down at the floor, and a **receiver** that measures how much of that light bounces back.

- **White floor** bounces most of the light back, so the receiver sees a lot of light.
- **Black line** soaks up (absorbs) most of the light, so very little comes back.

The sensor turns "how much light came back" into a voltage, and the Arduino reads it with `analogRead()` as a number from 0 to 1023 (see [ADC](../Introduction%20to%20a%20Microcontroller/Arduino%20Interfacing/ADC.md)). On our sensor array:

| Floor under the sensor | Reading |
| --- | --- |
| White | **big** number (for example around 900) |
| Black line | **small** number (for example around 100) |

To turn that into a simple yes/no, we pick a **threshold**: a dividing number halfway between the two, like `(900 + 100) / 2 = 500`.

- Reading **below** the threshold → this sensor **sees the line** (1)
- Reading **above** the threshold → this sensor **doesn't** (0)

That 1 or 0 is what the [Arrays](../Cpp/Arrays.md) and [Bang-Bang](Bang%20bang%20controller.md) pages use. Your own numbers depend on your sensors, floor and lighting, which is why you measure them yourself in Task 3A.

**2. Actuators**

- Actuators turn the robot's decisions into physical action. Motors are the most common actuator.
- **In our bot:** two **DC motors** with wheels, driven by the **TB6612FNG motor driver**.

**3. Controller**

<div style="text-align:center;">
    <img src="../../Assets/Images/major component - control system.png" width="250">
</div>

- The controller is the robot's brain. It reads the sensors, decides what to do, and tells the actuators.
- **In our bot:** the **Arduino Nano**, running our PD and LSRB code.

**4. Power Supply**

<div style="text-align:center;">
    <img src="../../Assets/Images/major components - power supply.jpg" width="250">
</div>

- Nothing works without power. Most small robots use batteries.
- **In our bot:** a **battery** that powers the Arduino, the sensors and (through the driver) the motors.

Sensors, controller and actuators together make up the Sense-Think-Act loop from the previous page. Larger robots add other parts, like communication modules (Wi-Fi, Bluetooth) for talking to other devices, but our bot doesn't need them.
