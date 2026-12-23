## Bang-Bang Controller

### Steering with only two moves

Imagine riding a bike whose handlebar can only do two things: snap **fully left** or snap **fully right**. Nothing in between.

You drift a little to the right, so you snap left. Now you're heading left, so you snap right. Then left again. You still get where you're going, but your path looks like a snake: a **zig-zag**.

That is a **bang-bang controller**. It looks at the situation and picks one of a few fixed, all-or-nothing moves. "Bang" one way, "bang" the other way.

> A **controller** is the "Think" part of [Sense-Think-Act](Sense-Think-Act%20paradigm.md): it reads the sensors and decides what the motors should do. Bang-bang is the simplest controller there is, which makes it the perfect first one to build.

### You already know bang-bang

Lots of everyday machines work this way:

- A **water heater** is either fully ON or fully OFF. Too cold? Switch ON. Hot enough? Switch OFF.
- A clothes **iron** clicks on and off to stay hot.
- A **fridge** motor runs, stops, runs, stops.

None of them ever runs at "half power". They just switch between two states.

<details>
<summary>Did you know? Why the heater doesn't flicker on and off</summary>

If a heater switched ON below 40°C and OFF above 40°C, then right at 40°C it would flick on and off many times a second, and wear itself out.

So real heaters use a small gap: switch ON below **39°C**, switch OFF above **41°C**, and in between, keep doing whatever you were already doing. This gap is called **hysteresis** (say "hiss-ter-EE-sis").

The graph below shows the heater jumping between OFF and ON, "bang" and then "bang" again.

<div style="text-align:center;">
    <img src="../../Assets/Images/bang-bang-symbol.png" alt="The bang-bang controller symbol and a graph of a heater switching between ON and OFF as the temperature changes" width="500">
</div>

</details>

## Bang-Bang on Your Robot

Your bot has 5 IR sensors in a row under its front: **S0** on the far left to **S4** on the far right. Each one says just "I see the line" or "I don't".

```
   S0   S1   S2   S3   S4
   ○    ○    ●    ○    ○        line under the middle  → go straight

   ○    ●    ○    ○    ○        line under a left sensor → turn left

   ○    ○    ○    ●    ○        line under a right sensor → turn right

   ○    ○    ○    ○    ○        no sensor sees the line → stop
```

(● = this sensor sees the line)

The rule is simple: **turn toward the line.** If the line is on the left, the bot turns left to get back on top of it.

How does the bot turn? By running one wheel slower than the other (see [Motion Control](motion%20control.md)). The slow wheel is on the inside of the turn.

| Which sensor sees the line | What the bot does | Left wheel | Right wheel |
| --- | --- | --- | --- |
| Middle (S2) | Go straight | fast | fast |
| Left (S0 or S1) | Turn left | slow | fast |
| Right (S3 or S4) | Turn right | fast | slow |
| None | Stop | 0 | 0 |

Here it is as pseudocode. This is exactly what you'll write in [Task 4, Part A](../../Tasks/Task_4/Assignment.md):

```
fastSpeed = 90
slowSpeed = 30

repeat forever:
    read the sensors

    if the middle sensor (S2) sees the line:
        drive(fastSpeed, fastSpeed)          // straight
    else if a left sensor (S0 or S1) sees the line:
        drive(slowSpeed, fastSpeed)          // turn left
    else if a right sensor (S3 or S4) sees the line:
        drive(fastSpeed, slowSpeed)          // turn right
    else:
        brake()                              // lost the line: stop
```

`drive(left, right)` sets the speed of the left wheel and the right wheel.

## Why It Zig-Zags

Bang-bang only asks **which side** the line is on. It never asks **how far**.

- The line is *just a tiny bit* to the left? Full left turn.
- The line is *a long way* to the left? The same full left turn.

So even a tiny drift gets a big correction. The bot swings past the line, sees it on the other side, swings back, and overshoots again. That back-and-forth is the zig-zag you'll see in Task 4.

<div style="text-align:center;">
    <img src="../../Assets/Gifs/bangbang_demo.gif" alt="Animation: a robot using bang-bang control zig-zags up a curved black line, swinging past the line on each side, while a panel shows which sensors see the line, the action (straight, turn left, turn right) and the speed of each wheel" width="600">
</div>

Watch the panel on the right: the bot reacts a split second *after* the sensors change. Real robots do this too, which makes the overshoot even bigger.

### Think about it

1. What happens if you set `slowSpeed = 0`? (Hint: one wheel stops completely. Are the turns gentler or sharper?)
2. What happens if you make `fastSpeed` much bigger, like 200? Does the zig-zag get better or worse?

<details>
<summary>Show the answers</summary>

1. The turns get **sharper**: the bot pivots around the stopped wheel. It reacts faster, but it overshoots even more, so the zig-zag gets wilder.
2. **Worse.** The bot moves further between sensor readings, so by the time it notices it has drifted, it's already far off. Faster usually means more wobble, or losing the line completely.

</details>

## Recap

- A bang-bang controller picks from a few **all-or-nothing** moves: straight, full left, full right, or stop.
- On your bot: **turn toward the line**, using one slow wheel and one fast wheel.
- It works, but it **zig-zags**, because a small drift and a big drift get the same correction.

**Next up:** [PID Controller](PID%20controller.md): a smarter controller that corrects a *little* for a small drift and a *lot* for a big one.
