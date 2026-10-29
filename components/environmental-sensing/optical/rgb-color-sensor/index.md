---
title: "RGB Color Sensor"
category: "optical"
order: 3
summary: "Detect the red, green, and blue components of light with the TCS34725."
thumbnail: "images/rgb_sensor.png"
keywords: ["TCS34725", "color", "I2C"]
---

## Description

The TCS34725 is a digital RGB color sensor that detects the red, green, and blue components of light, as well as clear (unfiltered) light intensity. It communicates over I2C and includes an IR blocking filter for more accurate color measurement. This sensor can be used in projects involving color sorting, color matching, or ambient light detection.

{% include figure.html src="images/rgb_sensor.png" caption="RGB Color Sensor" link="https://www.adafruit.com/product/1334?srsltid=AfmBOooCsJQEmlVn82cySGJbk3ObV2XMaplOYnqlzIRke3fyFVgjIUzp" caption_prefix="Fig 1:" width="60%" %}

### How it works

The TCS34725 has a small grid of light sensors (photodiodes) under **red, green, blue, and clear (no filter)** color filters. Over a set integration time, each group collects light, and a built-in converter turns it into a 16-bit number. A white LED on the board lights up the object you're measuring, and an infrared-blocking filter keeps invisible IR light from skewing the colors.

The sensor doesn't directly report a color name. Instead, you compare the **ratios** of the red, green, and blue values: a red object gives a high red reading compared to green and blue.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage (breakout) | 3.3 – 5 V |
| Interface | I2C (address `0x29`) |
| Channels | Red, green, blue, clear |
| Resolution | 16-bit per channel (0 – 65535) |
| Integration time | 2.4 – 700 ms (adjustable) |
| Gain | 1×, 4×, 16×, or 60× |

### Things to know

- **Hold the object close and block outside light.** About 3–10 mm from the sensor works well, and ambient light changes the readings a lot.
- **The raw numbers aren't 0–255 RGB values.** Divide red, green, and blue by the clear reading to get proportions, then scale those if you want standard RGB.
- **Calibrate with known colors.** Take readings of a white and a black card first, then measure other colors relative to them.
- **Longer integration time = more sensitive but slower.** Use longer times for dim objects.
- **You can turn the LED off** by connecting the LED pin to GND, or control it from a digital pin.


## Pinout

{% include figure.html src="images/rbg_sensor_pinout.png" caption="RGB Color Sensor Pinout" link="https://electropeak.com/learn/interfacing-tcs34725-color-sensor-with-arduino/?srsltid=AfmBOop9B5PJpdfsL7wORdzTls7kr6y55IxnuLGTIIC_n0C9q0KWFGfJ" caption_prefix="Fig 2:" width="80%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VIN | 5V | Power supply (3.3V–5V) |
| GND | GND | Common ground |
| SDA | SDA (A4) | I2C data line |
| SCL | SCL (A5) | I2C clock line |
| LED | — | Onboard LED enable (can leave unconnected, or connect to a digital pin to control) |

## Wiring

{% include figure.html src="images/rgb_sensor_wiring.png" caption="RGB Color Sensor Wiring" link="https://www.makerguides.com/tcs34725-rgb-color-sensor-with-arduino/" caption_prefix="Fig 3:" width="80%" %}

Connect VIN to 5V and GND to ground. Connect SDA to Arduino pin A4 and SCL to Arduino pin A5 (the default I2C pins on the Arduino Uno). The onboard LED can be left connected by default to illuminate the surface being measured, or tied to a digital pin if you want to control it.

## Example Code

The `Adafruit_TCS34725` library must first be downloaded from the Arduino Library Manager.

```arduino
#include <Wire.h>
#include "Adafruit_TCS34725.h"

// Initialize the sensor with integration time and gain
Adafruit_TCS34725 tcs = Adafruit_TCS34725(TCS34725_INTEGRATIONTIME_50MS, TCS34725_GAIN_4X);

void setup() {
  Serial.begin(9600);

  if (tcs.begin()) {
    Serial.println("Found TCS34725 sensor");
  } else {
    Serial.println("No TCS34725 found ... check your connections");
    while (1);
  }
}

void loop() {
  uint16_t r, g, b, c;

  // Read raw red, green, blue, and clear values
  tcs.getRawData(&r, &g, &b, &c);

  Serial.print("R: "); Serial.print(r); Serial.print("  ");
  Serial.print("G: "); Serial.print(g); Serial.print("  ");
  Serial.print("B: "); Serial.print(b); Serial.print("  ");
  Serial.print("C: "); Serial.println(c);

  delay(500);
}
```
{: data-filename="rgb_color_sensor.ino"}
