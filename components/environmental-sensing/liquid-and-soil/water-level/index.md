---
title: "Water Level Sensor"
category: "liquid-and-soil"
order: 3
summary: "Detect when water touches the sensor's exposed traces."
thumbnail: "images/water_level_sensor.png"
keywords: ["water", "leak", "liquid", "level"]
---

## Description

{% include figure.html src="images/water_level_sensor.png" caption="Water Level Sensor" caption_prefix="Fig 1:" width="60%" %}

[This water sensor generates a high signal when water bridges the long exposed lines (traces) on the board](https://www.adafruit.com/product/4965#technical-details). The output may vary somewhat based on how much water hits the plates, but this sensor uses a binary sensor to detect whether or not the sensor is touching water.

### How it works

The board has ten long exposed traces. Every other trace is connected to power, and the ones in between are connected to the sense circuit. Water conducts a small current between neighboring traces, and a transistor on the board amplifies it into a voltage on the **S** pin.

The reading jumps up as soon as water touches the traces and then rises more slowly as more of the board is submerged. That makes it most reliable for detecting **whether water is present**, plus rough "low / medium / high" levels.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 3 – 5 V |
| Output | Analog voltage |
| Sensing area | About 40 × 16 mm |
| Current draw | Under 20 mA |

### Things to know

- **Keep the top of the board dry.** Only the traces should go in the water, never the pins or components.
- **The traces corrode.** Power the sensor from a digital pin and turn it on only while taking a reading.
- **Water type changes the readings.** Tap water conducts much better than distilled water (which barely registers), so calibrate with the water you'll actually use.
- **Common uses:** leak detectors, low-water alarms for plants or pets, and rain gauges.


## Pinout

{% include figure.html src="images/water_level_sensor_pinout.png" caption="Water Level Sensor Pinout" link="https://lastminuteengineers.com/water-level-sensor-arduino-tutorial/" caption_prefix="Fig 2:" width="60%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| + | 5V | Power supply |
| - | GND | Common ground |
| S | Analog Pin (A0) | Signal output |

## Wiring

{% include figure.html src="images/water_level_sensor_wiring.png" caption="Water Level Sensor Wiring" caption_prefix="Fig 3:" width="80%" %}

To wire the water sensor, connect the "-" pin to ground, the "+" pin to 5V and the "S" pin to an analog input pin for detecting the sensor signal. In the example code below, analog input pin 0 is used.

## Example Code

```arduino
/*
* ------------------------------------------------------------------------------
* This is example code of how to use the RED Water Level Sensor with the Arduino.
* ------------------------------------------------------------------------------
* Wiring directions
*
* VCC -> Arduino 5V
* GND -> Arduino GND
* S -> A0
*
* ------------------------------------------------------------------------------
* This code is for the RED Water Sensor
*
* It will detect if there is water present
* When it is submerged at all it is about 620
* If there is any water on it (residual or a drop) it will be 150-500
* No water = 0
* ------------------------------------------------------------------------------
*/

const int analogPin = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int analogVal = analogRead(analogPin);

  Serial.println(analogVal);

  if (analogVal > 500) // arbitrary number
  {
    // do something
  }
  else
  {
    // do something else
  }

  delay(1000);
}
```
{: data-filename="water_level.ino"}
