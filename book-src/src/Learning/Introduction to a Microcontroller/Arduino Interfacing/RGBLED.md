## RGB LED

An **RGB LED** is really three tiny LEDs, **R**ed, **G**reen and **B**lue, packed into one bulb. Turn on one of them and you get that colour. Turn on two or three together and the colours mix, just like mixing paint (red + green looks yellow, all three look white).

It has **four legs**:

- one **long leg**, shared by all three colours,
- three **short legs**, one for each colour.

### Common anode: the shared leg is +

The RGB LED we use is **common anode**: the shared long leg is the **anode** (+), and each short leg is the **cathode** (−) of one colour. (Remember from [Diodes](../../Introductions%20to%20Electronics/Basic%20components%20of%20Electric%20circuits/diodes.md): current flows from the anode to the cathode.)

Wire it like this:

- the **long leg** goes to **5V**, through a resistor,
- each **short leg** goes to its own digital pin.

<div style="text-align:center;">
    <img src="../../../Assets/Images/rgb_interfacing.png" alt="Common-anode RGB LED: long leg to 5V through a resistor, the three short legs to pins D6, D4 and D3" width="250">
</div>

### The surprising part: LOW means ON

Because the long leg is always at 5 V, a colour only lights up when its pin is **LOW** (0 V). Then there's a difference in push between its two ends, so current flows. When the pin is **HIGH** (5 V), both ends are at 5 V, there's no push, and that colour stays off.

| Pin set to | That colour is |
| --- | --- |
| `LOW` | **ON** |
| `HIGH` | **OFF** |

This is the opposite of a normal LED, so it's easy to mix up. If your colours seem "backwards", this is why.

### The code

This sketch shows red, then green, then blue, one second each.

```cpp
const int RED_PIN   = 6;
const int GREEN_PIN = 4;
const int BLUE_PIN  = 3;

void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
  pinMode(BLUE_PIN, OUTPUT);
}

void loop() {
  // Red only (remember: LOW = on, HIGH = off)
  digitalWrite(RED_PIN, LOW);
  digitalWrite(GREEN_PIN, HIGH);
  digitalWrite(BLUE_PIN, HIGH);
  delay(1000);

  // Green only
  digitalWrite(RED_PIN, HIGH);
  digitalWrite(GREEN_PIN, LOW);
  digitalWrite(BLUE_PIN, HIGH);
  delay(1000);

  // Blue only
  digitalWrite(RED_PIN, HIGH);
  digitalWrite(GREEN_PIN, HIGH);
  digitalWrite(BLUE_PIN, LOW);
  delay(1000);
}
```

> **Check your pins:** different RGB LEDs put their colour legs in a different order. If you see green when the code says red, just swap the pin numbers at the top until the colours match.

### Why only one resistor here?

Every LED needs a resistor to limit its current (see [Ohm's Law](../../Introductions%20to%20Electronics/What%20are%20Electric%20circuits/ohms%20law.md)). In this circuit, the one resistor sits on the shared long leg. That works **because only one colour is on at a time**: all the current goes through that one colour.

If you want to **mix colours** (two or three on at once), they would have to share that one resistor, and they would fight over the current, so one colour would hog it and look much brighter. For mixing, connect the long leg **straight to 5V** and put **one resistor on each short leg** instead (three resistors in total). Then each colour gets its own fair share.

>**Try it.** Using one resistor per colour, make the LED show **yellow** (red + green), **purple** (red + blue) and **white** (all three). Which pins need to be LOW for each one?

**Next up:** [Switch](switch.md)
