# PID Playground

Your turn to tune. The drone must climb to the green dashed line (5 m) and hover there. Its controller is the one from the [PID Controller](PID%20controller.md) page:

```
error  = target height - drone height
thrust = Kp * error + Ki * integral + Kd * derivative
```

Like a real drone, it has gravity, slow motors, a jittery sensor and a thrust limit, so maxing every slider won't win.

<p id="pg-fallback"><em>Open this page in a browser with JavaScript on to use the playground.</em></p>

<div id="pg-widget" hidden data-drone="../../Assets/Images/playground_drone.png" data-tree="../../Assets/Images/playground_tree.png">
<div class="pg-row"><button data-mode="p">P</button><button data-mode="pd">PD</button><button data-mode="pid">PID</button><button id="pg-defaults">Reset</button></div>
<div class="pg-sliders">
<div><label for="pg-kp"><span>Kp</span><output id="pg-kp-val">1.0</output></label><input type="range" id="pg-kp" min="0" max="20" step="0.1" value="1"></div>
<div><label for="pg-ki"><span>Ki</span><output id="pg-ki-val">0.0</output></label><input type="range" id="pg-ki" min="0" max="10" step="0.1" value="0"></div>
<div><label for="pg-kd"><span>Kd</span><output id="pg-kd-val">0.0</output></label><input type="range" id="pg-kd" min="0" max="10" step="0.1" value="0"></div>
</div>
<div class="pg-row"><button id="pg-run">Start</button><span id="pg-readout"></span></div>
<div class="pg-views"><canvas id="pg-scene" aria-label="The drone, a 6 m tall tree and the target height"></canvas><canvas id="pg-graph" aria-label="Graph of the drone's height over the last 10 seconds"></canvas></div>
<div id="pg-card" aria-live="polite"></div>
</div>

<script src="pid_playground.js"></script>

Each flight is scored over its first 8 seconds. Same numbers, same flight, every time.

## Mission 1: P only

Press **P**. Try `Kp` = 1, 4 and 8. Does the drone ever stay on the line?

<details>
<summary>Answer</summary>

No. At `Kp = 1` it ends up about 2 m too low. At 4 or 8 it reaches the line but keeps bouncing, harder the bigger `Kp` is.

</details>

## Mission 2: Add D

Press **PD**. Set `Kp = 4` and raise `Kd` until it stops shooting past the line (about 3). Where does it hover now?

<details>
<summary>Answer</summary>

The bounce is gone, but it hovers about 0.5 m **below** the line. To hold up against gravity it needs some thrust, and P only gives thrust when there's an error. So some error always stays. This is **steady-state error**.

</details>

## Mission 3: Add I

Press **PID** and add a small `Ki` (try 0.5, then 1). Goal: all three scores turn green.

<details>
<summary>One tune that works</summary>

`Kp = 6`, `Ki = 2`, `Kd = 4`. `Kp = 4`, `Ki = 1`, `Kd = 3` works too. Too much `Ki` brings the bounce back.

</details>

**Extra:** max out all three sliders. Why does it fail?

<details>
<summary>Answer</summary>

It races up and shoots past, and the huge `Kd` turns the sensor's tiny jitter into shaky thrust. More is not always better.

</details>

## Back to your robot

Same recipe for your bot in Task 5: P until it wobbles, then D to calm it, then a little I only if needed. The numbers here won't work on the robot, but the method will.

**Next up:** [LSRB / RSLB](LSRB%20RSLB.md)
