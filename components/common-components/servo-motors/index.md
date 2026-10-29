---
title: "Servo Motors"
category: "common-components"
order: 3
summary: "Compact motors that rotate to an exact angle, typically 0 to 180 degrees."
thumbnail: "images/servo_motor.jpg"
keywords: ["servo", "SG90", "Servo library"]
---

## Description

Micro servo motors are compact and precise actuators used in robotics, hobby projects, and RC vehicles. They typically offer 180 degrees of rotation and operate on 4.8V-6V DC. 

{% include figure.html src="images/servo_motor.jpg" caption="Image of Servo Continuous motor" link="https://www.newark.com/dfrobot/dfr0063/lcd-display-module-i2c-16x2-arduino/dp/52AJ4987" width = "60%" caption_prefix="Fig 1:" %}

### How it works

A servo is a small DC motor, a gearbox, a **potentiometer** attached to the output shaft, and a control circuit, all in one case. The Arduino sends the angle it wants; the circuit reads the potentiometer to check the current angle and drives the motor until the two match. This constant checking is called **closed-loop control**, and it's why a servo holds its position when pushed.

The angle is set by the length of a pulse sent **50 times per second**:

| Pulse width | Position |
| ----------- | -------- |
| About 1 ms | 0° |
| About 1.5 ms | 90° (center) |
| About 2 ms | 180° |

The **Servo** library generates these pulses for you: `myServo.write(90)` moves to 90°.

### Key specs (SG90 micro servo)

| Spec | Value |
| ---- | ----- |
| Operating voltage | 4.8 – 6 V |
| Rotation | About 180° |
| Torque | About 1.8 kg·cm (at 4.8 V) |
| Speed | About 0.1 s per 60° |
| Weight | About 9 g |

### Positional vs. continuous rotation

**Continuous rotation** servos look identical but spin freely instead of moving to an angle:

- `write(90)` stops the servo.
- Values below 90 spin it one way and values above 90 spin it the other way; the further from 90, the faster.

Check which type you have before using one.

### Things to know

- **Servos draw bursts of current** (several hundred mA) when they start moving or are pushed against something. One micro servo is fine on the Arduino's 5V pin; for more, use a separate 5–6 V supply and connect its GND to the Arduino's GND.
- **The Servo library disables PWM on pins 9 and 10** on the Uno, so `analogWrite()` won't work on those pins while a servo is attached.
- **Don't force the arm by hand.** Turning the horn while the servo is powered (or even unpowered) can strip its plastic gears.
- **Common uses:** robot arms and grippers, steering, pan/tilt camera mounts, and moving pointers or flags.


## Pinout

{% include figure.html src="images/servo_motor_pinout.png" caption="Pinout of micro Servo motor" link="https://lastminuteengineers.com/servo-motor-arduino-tutorial/" caption_prefix="Fig 2:" width="60%" %}

| Pin | Function | Description |
| :---- | :---- | :---- |
| 5V (red wire) | Power | Supplies 5V to micro servo |
| GND (brown wire) | Ground | Ground pin |
| Data/Control (yellow wire) | Control Signal from Arduino | Receives PWM (Pulse Width Modulation) signal. Controls rotation position |

## Wiring

{% include figure.html src="images/servo_motor_wiring.png" caption="Servo Motor Wiring" caption_prefix="Fig 3:" width="80%" %}

On the servo motor, wire the brown pin to ground (GND), the red pin to 5V, and the orange wire to 9.

## Example Code

```arduino
// C++ code
//
/*
  Sweep

  by BARRAGAN <http://barraganstudio.com>
  This example code is in the public domain.

  modified 8 Nov 2013  by Scott Fitzgerald
  http://www.arduino.cc/en/Tutorial/Sweep
*/

#include <Servo.h>

int pos = 0;
int servo_num = 9;

Servo servo;

void setup()
{
  servo.attach(servo_num, 500, 2500);
}

void loop()
{
  // sweep the servo from 0 to 180 degrees in steps
  // of 1 degrees
  for (pos = 0; pos <= 180; pos += 1) {
    // tell servo to go to position in variable 'pos'
    servo.write(pos);
    // wait 15 ms for servo to reach the position
    delay(15); // Wait for 15 millisecond(s)
  }
  for (pos = 180; pos >= 0; pos -= 1) {
    // tell servo to go to position in variable 'pos'
    servo.write(pos);
    // wait 15 ms for servo to reach the position
    delay(15); // Wait for 15 millisecond(s)
  }
}

```
{: data-filename="servo_motors.ino"}
