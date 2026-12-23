# C++ Extras You'll Meet in the Tasks

The starter code in the Tasks uses a few small tricks that the earlier C++ pages didn't show. **You don't need to learn these now.** Skim the list, and come back whenever you spot something new in a task's code. Each one has a tiny example.

## Shortcuts

**`x--`: subtract 1**

```cpp
int brightness = 255;
brightness--;          // now 254 (the same as brightness = brightness - 1)
```

You already know `x++` adds 1. `x--` is the opposite, handy for counting **down** in a loop: `for (int b = 255; b >= 0; b--)`.

**`++x` vs `x++`: when does the +1 happen?**

```cpp
int x = 5;
int a = x++;   // a = 5, then x becomes 6   (use first, add after)
int b = ++x;   // x becomes 7, then b = 7   (add first, use after)
```

On its own line both do the same thing. The difference only matters inside a bigger expression, like `if (++hits >= 2)`, which adds 1 *first* and then checks.

**Several variables in one line**

```cpp
int a = 1, b = 2, c = 3;          // the same as three separate lines
const int PWMA = 9, AIN1 = 7;     // works with const too
```

**`|=`: "becomes true if either is true"**

```cpp
bool sawLeft = false;
sawLeft |= true;      // sawLeft is now true
sawLeft |= false;     // still true: once true, it stays true
```

`a |= b` means `a = a || b`. Task 6 uses it to remember "did the left sensor see the line at *any* moment?".

## Decisions in one line

**`? :`: an if-else in one line**

```cpp
int speed = -40;
int dir = (speed >= 0) ? HIGH : LOW;    // dir = LOW, because speed is negative
```

Read it as: *"is `speed >= 0`? If yes, use `HIGH`, otherwise use `LOW`."* It's exactly the same as:

```cpp
int dir;
if (speed >= 0) dir = HIGH;
else            dir = LOW;
```

**Storing a comparison in a `bool`**

```cpp
int raw = 120;
bool onLine = raw < 500;    // onLine = true, because 120 < 500
```

A comparison like `raw < 500` already *is* a true/false answer, so you can store it directly.

## Controlling the flow

**`return;` inside a `void` function: leave early**

```cpp
void drive(int left, int right) {
  if (DEBUG_MODE) return;    // in debug mode, stop here and don't move the motors
  // ... the rest only runs when DEBUG_MODE is false
}
```

A `void` function gives nothing back, but `return;` still means "stop this function right now".

**`while (true) { }`: stop forever**

```cpp
brake();
while (true) { }    // loop forever, doing nothing
```

An Arduino program can't "exit", because `loop()` always runs again. This empty loop that never ends is how you freeze the program once the job is done.

## Names and text

**`#define`: a nickname for a value**

```cpp
#define DEBUG_MODE false
```

Before compiling, the computer swaps every `DEBUG_MODE` in your code for `false`. It works much like `const`. Notice: no `=` and no `;`.

**`'\t'` and `'\n'`: invisible characters**

```cpp
Serial.print(raw);
Serial.print('\t');    // a tab: jumps to the next column, so numbers line up neatly
```

`'\t'` is a **tab** and `'\n'` is a **new line** (the Enter key). The backslash `\` means "a special character".

**`const char*`: a piece of fixed text**

```cpp
const char* msg = "Turning left";
Serial.println(msg);
```

Read `const char*` simply as "some text that won't change". (The `*` has a deeper meaning in C++, but you don't need it here.)

## Arduino helpers

**`unsigned long` and `millis()`: a stopwatch**

```cpp
unsigned long start = millis();       // milliseconds since the Arduino switched on
// ... do something ...
if (millis() - start > 250) {         // has more than a quarter of a second passed?
  // ...
}
```

`millis()` counts milliseconds since power-on. The numbers get huge, too big for an `int` (on the Nano an `int` only goes up to 32,767, about 32 seconds). An `unsigned long` holds whole numbers up to about 4 billion and never goes negative.

**`map()`: rescale a number from one range to another**

```cpp
int potValue   = 512;                              // 0 .. 1023 from analogRead()
int brightness = map(potValue, 0, 1023, 0, 255);   // 127, for analogWrite()
```

Read it as "`potValue` is somewhere between 0 and 1023; give me the same spot between 0 and 255".

**`constrain()`: keep a number inside limits**

```cpp
int speed = constrain(300, 0, 255);    // 255, because 300 is too big
int other = constrain(-20, 0, 255);    // 0, because -20 is too small
```

**`abs()` and `fabs()`: drop the minus sign**

```cpp
int   a = abs(-7);      // 7
float b = fabs(-2.5);   // 2.5   (fabs is for decimal numbers)
```

**`float` vs `double`**

Both hold decimal numbers. In C++ on a computer, `double` is more precise. On the Arduino Nano they are exactly the same, and Arduino code usually writes `float`.

## Quick reference

| You see | It means |
| --- | --- |
| `x--` | subtract 1 |
| `++x` / `x++` | add 1 (before / after using it) |
| `a \|= b` | `a` becomes true if `b` is true |
| `c ? x : y` | if `c`, then `x`, else `y` |
| `return;` in a `void` function | leave the function now |
| `while (true) { }` | stop here forever |
| `#define NAME value` | nickname for a value |
| `'\t'`, `'\n'` | tab, new line |
| `const char*` | fixed text |
| `millis()` | milliseconds since power-on |
| `map(v, a, b, c, d)` | rescale `v` from `a..b` to `c..d` |
| `constrain(v, lo, hi)` | keep `v` between `lo` and `hi` |
| `abs(v)`, `fabs(v)` | `v` without its minus sign |
