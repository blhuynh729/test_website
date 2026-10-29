---
title: "Stepper Motors"
category: "common-components"
order: 2
summary: "Motors that rotate in small, precise steps for repeatable positioning."
thumbnail: "images/stepper_motor.jpg"
keywords: ["stepper", "28BYJ-48", "ULN2003"]
---

## Description

A stepper motor is a brushless, synchronous electric motor that converts digital pulses into precise mechanical rotation. In other words, the stepper motor rotates in small, fixed “steps” in comparison to spinning freely like a DC motor. Each step is a known angle (e.g., 1.8° per step = 200 steps per revolution), allowing for precise control through a sequence of pulses to its coils.

Steppers are great for repeatable positioning (3D printers, CNC machines, camera sliders, robotics joints). They typically need a stepper driver (e.g., A4988, DRV8825, TMC drivers) as an Arduino/microcontroller is unable to provide the required current. 

{% include figure.html src="images/stepper_motor.jpg" caption="Image of Stepper Motor" width = "60%" link="https://www.adafruit.com/product/918?srsltid=AfmBOoqkdKM4TfWzcxklg3zFAh1jiX8pufIN6j_QLNabiMXqBBOpznym/" caption_prefix="Fig 1:" %}

### How it works

Inside a stepper motor, a magnetic rotor is surrounded by several coils. Turning the coils on in a specific order pulls the rotor around one small step at a time. Because the motor moves an exact amount for each step, the Arduino knows the position just by counting the steps it has sent, with no sensor needed.

### The motor used in class: 28BYJ-48 + ULN2003

| Spec | Value |
| ---- | ----- |
| Operating voltage | 5 V |
| Type | Unipolar, 4-phase (5 wires) |
| Internal gearbox | About 64 : 1 |
| Steps per revolution | 2048 (full-step), as used in the example code |
| Current draw | Roughly 200 – 250 mA |
| Driver | ULN2003 (switches the coils; its LEDs show which coil is on) |

The internal gearbox makes the 28BYJ-48 slow but precise. For faster, stronger motion, larger **bipolar** steppers (like the NEMA 17 used in 3D printers) take 200 steps per revolution and need a driver such as the A4988 or DRV8825.

### Things to know

- **It can't sense missed steps.** If the motor is overloaded or told to go too fast, it skips steps and the Arduino has no way of knowing. Steppers run without position feedback ("open loop").
- **It holds its position while powered.** That holding torque is useful, but the coils draw current the whole time, so the motor gets warm. Turning off the coils when idle saves power.
- **Common uses:** clock hands, camera sliders, turntables, valve control, and positioning arms.


## Pinout
Since the stepper motor driver will be controlling the stepper motor, we will be describing the pinout of the stepper motor driver board.

For our class, we will be using the ULN2003 Stepper motor driver board to control the stepper motor. 

{% include figure.html src="images/ULN2003_stepper_motor_driver.png" caption="Image of the ULN2003 Stepper Motor Driver" link="https://lastminuteengineers.com/28byj48-stepper-motor-arduino-tutorial/" width = "60%" caption_prefix="Fig 2:" %}

| Pin              | Function |
|------------------|----------|
| IN1 - IN4        | The control inputs that send the step sequence to the motor. These connect to the Arduino’s digital output pins. |
| GND              | Ground pin |
| VCC              | Supplies 5V to motor. Note: since the motor draws a lot of current, it is recommended to supply power to the motor using external power supply over Arduino 5V pin. |
| Motor Connection | Location where motor connects with motor board driver |

## Wiring
{% include figure.html src="images/stepper_motor_wiring.png" caption="Image of the ULN2003 Stepper Motor Driver" link="https://lastminuteengineers.com/28byj48-stepper-motor-arduino-tutorial/" caption_prefix="Fig 3:" %}

 ***IMPORTANT NOTE:***
A stepper motor driver board should never be powered directly with an Arduino. The digital output pins on an Arduino cannot supply enough current to safely power the motor driver. Attempting to do so may damage the Arduino.
{: .callout-warning }

## Example Code
```arduino
* ------------------------------------------------------------------------------
* This is example code of how to use the Stepper Motor with the Arduino.
* ------------------------------------------------------------------------------
*
* INSTALL LIBRARY Stepper.h
*
* Wiring directions
*
* IN1 -> Pin 8
* IN2 -> Pin 9
* IN3 -> Pin 10
* IN4 -> Pin 11
*
* (+) -> Arduino 5V
* (-) -> Arduino GND
*
*/

// Include the Arduino Stepper.h library:
#include "Stepper.h"

// Define number of steps per rotation:
const int stepsPerRevolution = 2048; //DO NOT CHANGE THIS

// Create stepper object called 'myStepper', note the pin order:
Stepper myStepper = Stepper(stepsPerRevolution, 8, 10, 9, 11); //Yes, the order is supposed to be 8, 10, 9, 11

void setup() {
 // Set the speed to 10 rpm:
 myStepper.setSpeed(10); //MAXIMUM SPEED IS 25
  // Begin Serial communication at a baud rate of 9600:
 Serial.begin(9600);
}

void loop() {
 int angleDeg = 720; //This is how many degrees you want the stepper motor to turn/rotate
 int steps = map(angleDeg, 0, 360, 0, stepsPerRevolution); //Converts angle in degrees to the number of steps you want to take, you can exceed 360 degrees
 Serial.println(angleDeg);

 // Step one revolution in one direction:
 Serial.println("clockwise");
 myStepper.step(steps);
 delay(500);
  // Step one revolution in the other direction:
 Serial.println("counterclockwise");
 myStepper.step(-steps);
 delay(500);
}

```
{: data-filename="stepper_motors.ino"}
