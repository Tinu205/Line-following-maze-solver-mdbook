## Path Shortening (Optional)

This page builds on [LSRB / RSLB](LSRB%20RSLB.md), so do that one first.

Look back at the LSRB answer to [Trace It Yourself](LSRB%20RSLB.md#trace-it-yourself), Question 1: **L B L L**. The bot wasted time driving into the dead end at C. If the bot **writes down** every move as it goes, it can tidy up the list afterwards and run the maze a second time much faster, without a single dead end.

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

Why is −270° the same as 90°? Turn three quarter turns to the left (−270°) and you end up facing exactly the same way as after one quarter turn to the right (+90°). Try it standing up!

For example, `L B L` is −90 + 180 − 90 = **0°**, so it becomes **S**. That makes sense: in Question 1, the bot turned left into C, U-turned, and turned left again. It ended up pointing exactly the way it started, as if it had just gone straight through J2.

### The shortcut table

You don't have to do the maths every time. These are all the detours you'll meet, and the same table works for both LSRB and RSLB.

| Recorded | Add up | Replace with |
| --- | --- | --- |
| L B L | −90 + 180 − 90 = 0 | **S** |
| L B S | −90 + 180 + 0 = 90 | **R** |
| L B R | −90 + 180 + 90 = 180 | **B** |
| S B L | 0 + 180 − 90 = 90 | **R** |
| S B S | 0 + 180 + 0 = 180 | **B** |
| S B R | 0 + 180 + 90 = 270 | **L** |
| R B L | 90 + 180 − 90 = 180 | **B** |
| R B S | 90 + 180 + 0 = 270 | **L** |
| R B R | 90 + 180 + 90 = 360 | **S** |

### Let's try it

Keep replacing until there are no B's left. The first two rows are the [Trace It Yourself](LSRB%20RSLB.md#trace-it-yourself) answers, and the last is the [walkthrough](LSRB%20RSLB.md#walking-through-an-example):

| Run | Start with | Step 1 | Step 2 | Shortest path |
| --- | --- | --- | --- | --- |
| Question 1 (LSRB) | L **B** L L | `L B L` → S, giving **S L** | | **S L** |
| Question 2 (RSLB) | R **B** R R **B** S | `R B R` → S, giving S R **B** S | `R B S` → L, giving **S L** | **S L** |
| Walkthrough (LSRB) | L **B** L L **B** S | `L B L` → S, giving S L **B** S | `L B S` → R, giving **S R** | **S R** |

Look at that: LSRB and RSLB took completely different routes through the Question 1 maze, but after shortening, **both** found the same best path: straight through J2, then left at J1. On its second run, the bot drives straight to the end without a single wrong turn.

This is an optional extra: first make sure your bot can solve the maze once.

**Next up:** [Putting It Together](Putting%20It%20Together.md): the full pseudocode combining PD line following and LSRB/RSLB into one algorithm.
