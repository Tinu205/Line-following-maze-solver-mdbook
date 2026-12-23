## Switch / Push Button
A switch is a simple yet essential electrical or electronic device used to control the flow of electric current in a circuit. It's designed to either allow or interrupt the electrical connection between two or more conducting points within the circuit.

<div style="text-align:center;">
    <img src="../../../Assets/Images/Pull-up-and-Pull-down-Resistor.png" width="250">
</div>

> **Why do we need these resistors?** An input pin that isn't connected to anything is **floating**: like a door left unlatched in the wind, it swings randomly between HIGH and LOW, so your code reads nonsense. A **pull-up resistor** is like a gentle spring holding the door shut on HIGH until you press the button, which pulls it to LOW. A **pull-down resistor** is the same spring, but it holds the pin on LOW instead. (**VCC** just means the power supply's + side, 5 V on our Arduino.)

**Pull-Up Resistor:**

- In a pull-up configuration, the resistor is connected between the input pin of a microcontroller or other device and the VCC (power supply) line.

- When the switch is open (not pressed), the resistor pulls the voltage at the input pin to VCC, ensuring a HIGH state.

- When the switch is pressed, it provides a low resistance path to ground, pulling the voltage at the input pin to a LOW state.

**Pull-Down Resistor:**

- In a pull-down configuration, the resistor is connected between the input pin and the ground (GND).

- When the switch is open, the resistor pulls the voltage at the input pin to GND, ensuring a LOW state.

- When the switch is pressed, it provides a low resistance path to VCC, pulling the voltage at the input pin to a HIGH state.

These resistors prevent the input pin from floating (undefined state) when the switch is open, ensuring reliable and predictable behavior in digital circuits. The choice between pull-up and pull-down configurations depends on the specific requirements of the circuit and the desired default state when the switch is not active.

Now look at the reference image:

<div style="text-align:center;">
    <img src="../../../Assets/Images/switch_interfacing.png" width="250">
</div>

The button is an input, and when it's pushed it connects the pin straight to GND. That's why we use the internal pull-up resistor (`INPUT_PULLUP`) it means the pin always reads HIGH (1) when the button is not pushed, and reads LOW (0) when it is pushed.

We use `digitalRead()` to read the button's current value, and use that to control the LED.

The code below is a **starting point**, not the final answer right now it makes the LED turn on while the button is *pressed*.

```cpp
void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(8, OUTPUT);
}

void loop() {
  int value = digitalRead(2);
  if (value == LOW) {
    digitalWrite(8, HIGH);
  } else {
    digitalWrite(8, LOW);
  }
}
```

>**Try it.** Change the code so the LED glows when the button is *not* pressed, and turns off while it's being pressed. (Hint: you only need to swap what happens inside the `if` and `else`.)

**Next up:** [Serial Communication](Serial%20communication.md)
