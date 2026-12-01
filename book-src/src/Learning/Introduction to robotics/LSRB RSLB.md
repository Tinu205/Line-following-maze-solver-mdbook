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

**RSLB: Right, Straight, Left, Back.** Exactly the same idea, mirrored: check Right first, then Straight, then Left, and only go Back if nothing else is open.

| Rule | Order of checking | Real-world version |
| --- | --- | --- |
| LSRB | Left → Straight → Right → Back | keep your **left** hand on the wall |
| RSLB | Right → Straight → Left → Back | keep your **right** hand on the wall |

Two things that make this work:

- **Always the same order.** If the bot picked randomly, it could wander round the same part of the maze forever. A fixed order means it never guesses.
- **Left and Right belong to the bot, not the page.** "Left" means the bot's own left, the way it is facing right now. If the bot is driving down the page, its left is *your* right!

> **Tip:** When you trace a maze on paper, turn the paper so the bot is pointing up. Then the bot's left is your left. Or pretend you're sitting on the bot.

## Walking Through an Example

Let's follow a bot using **LSRB** through a small maze. In these pictures:

- **north is up** the page,
- the **red dot** is the bot,
- the **green arrow** shows the move it makes,
- the **white box** at the top is the end.

<div style="text-align:center;">
    <img src="../../Assets/Images/lsrb_1.png" alt="Decision 1: the bot reaches the cross junction heading west and turns left (south)" width="250">
</div>

**Decision 1.** The bot drives in heading west and reaches a cross. Can it go Left? Its left is south, and there's a path there. **Yes, so it turns left.** It doesn't even need to check Straight or Right.

<div style="text-align:center;">
    <img src="../../Assets/Images/lsrb_2.png" alt="Decision 2: dead end, the bot makes a U-turn" width="250">
</div>

**Decision 2.** Dead end. Left? No. Straight? No. Right? No. **So it goes Back**: a U-turn, now heading north.

<div style="text-align:center;">
    <img src="../../Assets/Images/lsrb_3.png" alt="Decision 3: back at the cross heading north, the bot turns left (west)" width="250">
</div>

**Decision 3.** Back at the same cross, but now heading north. Left is west this time, and it's open. **Turn left.**

<div style="text-align:center;">
    <img src="../../Assets/Images/lsrb_4.png" alt="Decision 4: at the next junction heading west, the bot turns left (south)" width="250">
</div>

**Decision 4.** A new junction, heading west. Left is south, and it's open. **Turn left.**

<div style="text-align:center;">
    <img src="../../Assets/Images/lsrb_5.png" alt="Decision 5: another dead end, the bot makes a U-turn" width="250">
</div>

**Decision 5.** Another dead end. Nothing open, **so Back**, heading north.

<div style="text-align:center;">
    <img src="../../Assets/Images/lsrb_6.png" alt="Decision 6: back at the junction heading north, the bot goes straight" width="250">
</div>

**Decision 6.** Back at that junction, heading north. Left is west: **No**, there's no path there. Straight is north: **Yes!** **Go straight**, up to the end.

Here is the whole run as a checklist. ✅ means open, ❌ means blocked, and "–" means the bot didn't need to check, because it had already found its answer.

| Decision | Bot is facing | Left? | Straight? | Right? | Bot does |
| --- | --- | --- | --- | --- | --- |
| 1 | West | ✅ | – | – | **L** |
| 2 (dead end) | South | ❌ | ❌ | ❌ | **B** |
| 3 | North | ✅ | – | – | **L** |
| 4 | West | ✅ | – | – | **L** |
| 5 (dead end) | South | ❌ | ❌ | ❌ | **B** |
| 6 | North | ❌ | ✅ | – | **S** |

Notice the pattern: the bot never guessed once. It just worked down the list until it hit a ✅. Its full record is **L B L L B S**. Keep that in mind for later.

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

Not always, and it's worth knowing why.

A maze is **loop-free** if no path ever leads you back round to a place you've already been. Think of it like a tree: branches split off, but they never join up again.

- **In a loop-free maze**, LSRB (or RSLB) always reaches the end. It might take a long, wandering route with lots of dead ends, but it gets there.
- **In a maze with loops**, it *can* fail. If the end sits beside a loop in just the wrong place, the bot can drive round and round the loop and never reach it.

For our competition, we assume the maze is loop-free, so "never guess, always follow the order" is enough.

### Challenge: a maze with a loop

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

## Next Level: Shortening the Path (Optional)

Look back at the LSRB answer to Question 1: **L B L L**. The bot wasted time driving into the dead end at C. If the bot **writes down** every move as it goes, it can tidy up the list afterwards and run the maze a second time much faster, without a single dead end.

### The idea

Every **B** in the list means "I went into a dead end and came back out." Look at the move before the B and the move after it. Together, those three moves (like `L B L`) are a detour. You can always replace the detour with **one single move** that ends up facing the same way.

How do you work out which single move? Count each move as a turn:

| Move | Turn |
| --- | --- |
| L | −90° (a quarter turn left) |
| S | 0° (no turn) |
| R | +90° (a quarter turn right) |
| B | 180° (half turn) |

Add up the three turns, then read off the answer:

| Total | Means | Single move |
| --- | --- | --- |
| 0° or 360° | facing the same way | **S** |
| 90° or −270° | a quarter turn right | **R** |
| −90° or 270° | a quarter turn left | **L** |
| 180° | facing backwards | **B** |

For example, `L B L` is −90 + 180 − 90 = **0°**, so it becomes **S**. That makes sense: in Question 1, the bot turned left into C, U-turned, and turned left again. It ended up pointing exactly the way it started, as if it had just gone straight through J2.

### The shortcut tables

You don't have to do the maths every time. These are all the detours you'll meet:

**For LSRB:**

| Recorded | Add up | Replace with |
| --- | --- | --- |
| L B L | −90 + 180 − 90 = 0 | **S** |
| L B S | −90 + 180 + 0 = 90 | **R** |
| L B R | −90 + 180 + 90 = 180 | **B** |
| S B L | 0 + 180 − 90 = 90 | **R** |
| S B S | 0 + 180 + 0 = 180 | **B** |
| R B L | 90 + 180 − 90 = 180 | **B** |

**For RSLB:**

| Recorded | Add up | Replace with |
| --- | --- | --- |
| R B R | 90 + 180 + 90 = 360 | **S** |
| R B S | 90 + 180 + 0 = 270 | **L** |
| R B L | 90 + 180 − 90 = 180 | **B** |
| S B R | 0 + 180 + 90 = 270 | **L** |
| S B S | 0 + 180 + 0 = 180 | **B** |
| L B R | −90 + 180 + 90 = 180 | **B** |

### Let's try it

Keep replacing until there are no B's left:

| Run | Start with | Step 1 | Step 2 | Shortest path |
| --- | --- | --- | --- | --- |
| Question 1 (LSRB) | L **B** L L | `L B L` → S, giving **S L** | | **S L** |
| Question 2 (RSLB) | R **B** R R **B** S | `R B R` → S, giving S R **B** S | `R B S` → L, giving **S L** | **S L** |
| Walkthrough (LSRB) | L **B** L L **B** S | `L B L` → S, giving S L **B** S | `L B S` → R, giving **S R** | **S R** |

Look at that: LSRB and RSLB took completely different routes through the Question 1 maze, but after shortening, **both** found the same best path: straight through J2, then left at J1. On its second run, the bot drives straight to the end without a single wrong turn.

This is an optional extra: first make sure your bot can solve the maze once.

## Turning at a Junction

One practical catch: in the middle of a sharp turn, the sensors briefly lose the line, because there's nothing under them. The bot must not mistake that for a dead end! The fix is to **commit to the turn**: keep turning until the middle sensor finds the new line, and only then hand control back to the PD controller. [Putting It Together, Step 4](Putting%20It%20Together.md#step-4-turning-without-losing-the-line) shows exactly how.

**Further reading:**
- [Pololu's line maze algorithm guide](https://www.pololu.com/file/0j195/line-maze-algorithm.pdf)
- [Coding a line follower robot using LSRB and finding the shortest path](https://towardinfinity.medium.com/coding-a-line-follower-robot-using-lsrb-and-finding-the-shortest-path-d906ffec71d)

**Next up:** [Putting It Together](Putting%20It%20Together.md): the full pseudocode combining PD line following and LSRB/RSLB into one algorithm.
