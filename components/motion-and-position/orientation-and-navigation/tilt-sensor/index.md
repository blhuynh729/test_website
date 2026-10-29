---
title: "Tilt Sensor"
category: "orientation-and-navigation"
order: 4
summary: "Am I level? A digital switch that reports whether the sensor is upright."
thumbnail: "images/tilt_sensor.png"
keywords: ["tilt", "level", "orientation"]
---

## Description

The tilt sensor outputs a digital signal indicating whether or not the sensor is level. It is used to detect orientation. Inside the sensor, there is a ball that makes contact with the pins when the case is upright. Tilt the sensor over and the balls don't touch, thus not making a connection.

{% include figure.html src="images/tilt_sensor.png" caption="Tilt Sensor" caption_prefix="Fig 1:" link="https://www.dfrobot.com/product-77.html?srsltid=AfmBOopSmltBC2dgRDaqTfH3GknLbupRpcWZ0sWRBWJKcsAZjkriHYYi" width="60%" %}

### How it works

A tilt sensor is a simple **switch**: inside a small metal or plastic can, one or two small metal balls roll around. When the sensor is upright, gravity rolls the balls against two contacts and closes the circuit; when it's tipped past a certain angle, the balls roll away and the circuit opens. The module turns that into a clean HIGH or LOW signal on the OUT pin.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 3.3 – 5 V |
| Output | Digital (HIGH or LOW) |
| Sensing element | Rolling-ball switch |

### Things to know

- **It's on/off only.** It tells you *whether* the sensor is tipped, not *how far*. To measure an actual angle, use an accelerometer.
- **The balls bounce.** Right as it tips, the output can flicker between HIGH and LOW a few times. Wait a few milliseconds and read again (debouncing) before acting on a change.
- **It also responds to shaking**, which makes it a handy cheap shake or vibration detector.
- **Common uses:** detecting when something falls over, tip-over safety cutoffs, shake-to-activate gadgets, and simple orientation detection.


## Pinout

{% include figure.html src="images/tilt_sensor_pinout.png" caption="Tilt Sensor Pinout" link="https://electropeak.com/learn/interfacing-tilt-switch-sensor-with-arduino/?srsltid=AfmBOoovu1MC3yc-suG_CNy6-cnkL2zLMYhqLDuAgY-cwYo6cvzMl0xh" caption_prefix="Fig 2:" width="60%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| OUT | Digital Pin (3) | Output signal |
| VCC | 5V | Power supply |
| GND | GND | Common ground |

## Wiring

{% include figure.html src="images/tilt_sensor_wiring.png" caption="Tilt Sensor Wiring" caption_prefix="Fig 3:" link="https://www.circuitbasics.com/how-to-use-tilt-sensors-on-the-arduino/" width="80%" %}

Connect OUT to a digital pin (pin 3 in the example), VCC to Arduino 5V, and GND to Arduino GND.

## Example Code

```arduino
/*
* ------------------------------------------------------------------------------
* This is example code of how to use the Digital Tilt Sensor with the Arduino.
* ------------------------------------------------------------------------------
* Wiring directions (from LEFT TO RIGHT)
*
* OUT -> Pin 3
* VCC -> Arduino 5V
* GND -> Arduino GND
*/
int ledPin = 13;                      // Connect LED to pin 13
int switcher = 3;                     // Connect Tilt sensor to Pin3

void setup() {
  pinMode(ledPin, OUTPUT);            // Set digital pin 13 to output mode
  pinMode(switcher, INPUT);           // Set digital pin 3 to input mode
}

void loop() {
  if(digitalRead(switcher) == HIGH) { // Read sensor value
    digitalWrite(ledPin, HIGH);       // Turn on LED when the sensor is tilted
  } else {
    digitalWrite(ledPin, LOW);        // Turn off LED when the sensor is not triggered
  }
}
```
{: data-filename="tilt_sensor.ino"}
