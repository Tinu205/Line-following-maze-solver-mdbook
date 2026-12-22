## When the Line Splits

<div style="text-align:center;">
    <img src="../../Assets/Images/mascot_maze.png" alt="The robot mascot projecting a maze for a group of students" width="400">
</div>

So far, your bot's only job has been to stay on the line, and your PD controller handles that beautifully. But a maze isn't one long line. Every so often, the line splits, turns, or simply ends, and your bot has to make a decision: *which way now?*

## The Big Idea: A Hand on the Wall

Imagine you're dropped into a maze in the dark. You can't see where the exit is. What do you do?

Here is a trick that really works: **put your left hand on the wall and never take it off.** Then just walk. Your hand drags you into every left turning you pass. When you hit a dead end, your hand slides around it and you come back out. Keep walking, and you will reach the exit.

Your bot can't touch walls, but it can do exactly the same thing with a simple rule: **at every junction, go left if you can.** If you can't go left, go straight. If you can't go straight, go right. If you can't go anywhere, turn around. That rule has a name: **LSRB**.

*Question:* What would change if you used your **right** hand instead?

## What the Bot Sees

Here are all the shapes the line can make in front of your bot. In every drawing the bot is at the bottom (`^`), driving **up** the page.

```
   Straight      Left turn     Right turn     Dead end

      |                                       
      |          ----+          +----             |
      |              |          |                 |
      ^              ^          ^                 ^

  T-junction    Left+Straight  Right+Straight   Cross

                     |          |                 |
  ----+----      ----+          +----        -----+-----
      |              |          |                 |
      ^              ^          ^                 ^
```

**Watch out:** a **Left turn** and a **Left + Straight** look exactly the same when the bot first arrives, because the sensors can only see the floor right underneath them. The bot can't tell whether the line carries on ahead until it rolls forward a little and looks again. The same goes for a **T-junction** and a **Cross**. [Putting It Together, Step 2](Putting%20It%20Together.md#step-2-is-this-a-junction) shows how the bot does this "creep forward and check" move.

A plain corner (Left turn or Right turn with nothing else) is not really a choice: there is only one way to go, so the bot just follows it.

## The Rules: LSRB and RSLB

**LSRB: Left, Straight, Right, Back.** At every junction, ask these questions *in this order* and do the first one that says yes:

1. Can I turn **Left**? If yes, turn left. Done.
2. If not, can I go **Straight**? If yes, go straight. Done.
3. If not, can I turn **Right**? If yes, turn right. Done.
4. Nothing open? It's a dead end, so turn around and go **Back**.

**RSLB** is the mirror image:

| Rule | Order of checking | Real-world version |
| --- | --- | --- |
| LSRB | Left → Straight → Right → Back | keep your **left** hand on the wall |
| RSLB | Right → Straight → Left → Back | keep your **right** hand on the wall |

The order never changes, so the bot never has to guess. And remember: **left and right belong to the bot, not the page.** If the bot is driving down the page, its left is *your* right!

> **Tip:** When you trace a maze on paper, turn the paper so the bot is pointing up. Then the bot's left is your left. Or pretend you're sitting on the bot.

## Walking Through an Example

Let's follow a bot using **LSRB** through a small maze. North is up the page, the **red dot** is the bot, the **green arrow** shows its first move, and the **white box** at the top is the end.

<div style="text-align:center;">
    <img src="../../Assets/Images/lsrb_1.png" alt="The example maze: the bot reaches a cross junction heading west and turns left (south)" width="250">
</div>

At every junction and dead end, the bot works down its checklist. ✅ means open, ❌ means blocked, and "–" means the bot didn't need to check, because it had already found its answer.

| Decision | Bot is facing | Left? | Straight? | Right? | Bot does |
| --- | --- | --- | --- | --- | --- |
| 1 | West | ✅ | – | – | **L** |
| 2 (dead end) | South | ❌ | ❌ | ❌ | **B** |
| 3 | North | ✅ | – | – | **L** |
| 4 | West | ✅ | – | – | **L** |
| 5 (dead end) | South | ❌ | ❌ | ❌ | **B** |
| 6 | North | ❌ | ✅ | – | **S** |

Notice the pattern: the bot never guessed once. It just worked down the list until it hit a ✅. Its full record is **L B L L B S**.

## Trace It Yourself

Here is a tiny maze. The bot starts at **S** heading **north** (up the page). **C**, **D** and **B** are dead ends, **E** is the end.

```
        E ---- J1 ---- B
                |
        C ---- J2 ---- D
                |
                S
```

J2 is a cross (left, straight and right are all open). J1 is a T: you can go left (toward E) or right (toward B), but not straight.

*Question 1:* Using **LSRB**, write down the move the bot makes each time it reaches a junction or a dead end.

<details>
<summary>Show the answer</summary>

| Where | Bot is facing | Left? | Straight? | Right? | Bot does |
| --- | --- | --- | --- | --- | --- |
| J2 | North | ✅ (to C) | – | – | **L** |
| C (dead end) | West | ❌ | ❌ | ❌ | **B** |
| J2 | East | ✅ (north, to J1) | – | – | **L** |
| J1 | North | ✅ (to E) | – | – | **L**, and that's the end! |

Its record is **L B L L**. It never visited D or B.

Watch it happen: the bot turns **left** into C, U-turns, then keeps choosing left until it reaches the flag at E.

<div style="text-align:center;">
    <img src="../../Assets/Gifs/lsrb_demo.gif" alt="Animation: a robot follows the LSRB rule through the Question 1 maze, turning left into dead end C, coming back, and turning left twice more to reach the flag at E" width="380">
</div>

</details>

*Question 2:* Now do the same maze with **RSLB**. Does the bot take the same route?

<details>
<summary>Show the answer</summary>

| Where | Bot is facing | Right? | Straight? | Left? | Bot does |
| --- | --- | --- | --- | --- | --- |
| J2 | North | ✅ (to D) | – | – | **R** |
| D (dead end) | East | ❌ | ❌ | ❌ | **B** |
| J2 | West | ✅ (north, to J1) | – | – | **R** |
| J1 | North | ✅ (to B) | – | – | **R** |
| B (dead end) | East | ❌ | ❌ | ❌ | **B** |
| J1 | West | ❌ | ✅ (to E) | – | **S**, and that's the end! |

Its record is **R B R R B S**. A different route, with two dead ends instead of one, but it still gets there. Neither rule is "better": it depends on the maze.

</details>

## Does It Always Work?

In a **loop-free** maze (no path ever leads back round to a place you've already been), LSRB and RSLB always reach the end, even if they take a long route. In a maze **with loops**, the bot can sometimes drive round and round forever. Our competition maze is loop-free, so the simple rule is enough.

<details>
<summary>Extra challenge: a maze with a loop</summary>


<div style="text-align:center;">
    <img src="../../Assets/Images/maze.png" alt="A larger maze from Start (bottom right) to Stop (bottom left), with a square loop at the top" width="350">
</div>

This bigger maze has a loop: look at the square at the top. The bot starts at **Start** heading north, and the thick bar is **Stop**.

*Question:* Trace it with LSRB. Does the loop trap the bot, or does it still reach Stop? (Remember: plain corners aren't decisions, just follow them.)

<details>
<summary>Show the answer</summary>

It still reaches Stop! Loops don't *always* cause trouble, it depends on where they are. Here are the decisions:

1. First junction, heading west: Left (south) is open → **L**, into a short dead end.
2. Dead end → **B**, now heading north.
3. Same junction, heading north: Left is blocked, Straight is open → **S**.
4. Next junction, heading north: Left (west) is open → **L**.
5. Next junction, heading west: Left is blocked, Straight is open → **S**. (Then a plain corner takes it north.)
6. The T at the top, heading north: Left (west) is open → **L**. (Then a plain corner takes it south.)
7. Last junction, heading south: Left (east) is open → **L**. A corner then takes it down to **Stop**.

Its record is **L B S L S L L**.

</details>

</details>

## Turning at a Junction

One catch: in the middle of a sharp turn the sensors briefly see no line, and the bot must not mistake that for a dead end. It has to **commit to the turn** until the middle sensor finds the new line. [Putting It Together, Step 4](Putting%20It%20Together.md#step-4-turning-without-losing-the-line) shows how.

**Further reading:**
- [Pololu's line maze algorithm guide](https://www.pololu.com/file/0j195/line-maze-algorithm.pdf)
- [Coding a line follower robot using LSRB and finding the shortest path](https://towardinfinity.medium.com/coding-a-line-follower-robot-using-lsrb-and-finding-the-shortest-path-d906ffec71d)

**Optional:** [Path Shortening](Path%20Shortening.md): teach the bot to remember its route and run the maze a second time with no dead ends.

**Next up:** [Putting It Together](Putting%20It%20Together.md): the full pseudocode combining PD line following and LSRB/RSLB into one algorithm.
