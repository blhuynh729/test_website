---
title: "Pulse Oximeter"
category: "biometrics"
order: 2
summary: "Measure blood oxygen saturation (SpO2) using red and infrared light."
thumbnail: "images/oximeter.png"
keywords: ["SpO2", "blood oxygen", "oximeter"]
---

## Description

{% include figure.html src="images/oximeter.png" caption="Pulse Oximeter (MAX30102)" link="https://www.amazon.com/Rakstore-MAX30102-Detection-Concentration-Arduino/dp/B099DPPSW9" caption_prefix="Fig 1:" width="60%" %}

A pulse oximeter measures blood oxygen saturation (SpO2) by shining red and infrared light through the skin and comparing how much of each wavelength is absorbed. Oxygenated blood absorbs more infrared light, while deoxygenated blood absorbs more red light. The ratio between these measurements is used to estimate SpO2 percentage. A commonly used module is the MAX30102 or MAX30105.

### How it works

The MAX30102 has two LEDs, **red (660 nm)** and **infrared (880 nm)**, plus a light sensor, all facing the same direction. It flashes the LEDs many times per second and measures how much of each color reflects back from your fingertip.

Two measurements come out of this:

- **Heart rate:** the reflected light rises and falls with each heartbeat, just like the heart rate sensor.
- **SpO₂:** comparing how much red versus infrared light is absorbed gives the percentage of hemoglobin carrying oxygen. Healthy people typically read about 95–100 %.

### Key specs (MAX30102)

| Spec | Value |
| ---- | ----- |
| Supply voltage (breakout) | 3.3 – 5 V (check your module) |
| LEDs | Red 660 nm, infrared 880 nm |
| Resolution | 18-bit |
| Interface | I2C (address `0x57`) |
| Extras | Built-in die temperature sensor |

The **MAX30105** is a close relative with an extra green LED, which also lets it detect smoke particles. The same SparkFun library works with both.

### Things to know

- **Use the IR value to detect a finger.** With a finger on the sensor, the IR reading jumps to a much higher value (often above 50,000), which makes a simple "finger present" check.
- **Hold still with steady, light pressure.** Readings take several seconds to settle, and any movement throws them off.
- **Raw values need an algorithm.** The example prints raw red and IR readings. Turning them into BPM and SpO₂ requires the `heartRate.h` and `spo2_algorithm.h` code mentioned below.
- **This is not a medical device.** Readings can be far off; use it for learning and projects only.


## Pinout

{% include figure.html src="images/oximeter_pinout.png" caption="MAX30102 Pinout" link="https://docs.sunfounder.com/projects/umsk/en/latest/01_components_basic/14-component_max30102.html" caption_prefix="Fig 2:" width="60%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VIN | 3.3V or 5V | Power supply |
| GND | GND | Common ground |
| SDA | SDA (A4) | I2C data line |
| SCL | SCL (A5) | I2C clock line |
| INT | — | Optional interrupt pin (can be left unconnected for basic use) |

## Wiring

{% include figure.html src="images/oximeter_wiring.png" caption="Oximeter Wiring" link="https://forum.arduino.cc/t/red-led-not-working-in-gy-30102/1024887" caption_prefix="Fig 3:" width="80%" %}

Connect VIN to 3.3V (or 5V if the module has a voltage regulator), GND to ground, SDA to Arduino pin A4, and SCL to Arduino pin A5. Place your finger gently over the sensor window to take readings.

## Example Code

The `SparkFun_MAX3010x` library must first be downloaded from the Arduino Library Manager. Search for "SparkFun MAX3010x" and install it.

```arduino
#include <Wire.h>
#include "MAX30105.h"

MAX30105 particleSensor;

void setup() {
  Serial.begin(9600);
  Serial.println("MAX30102 Oximeter Test");

  // Initialize sensor
  if (!particleSensor.begin(Wire, I2C_SPEED_FAST)) {
    Serial.println("MAX30102 was not found. Check wiring.");
    while (1);
  }

  // Configure sensor with default settings
  particleSensor.setup();
  particleSensor.setPulseAmplitudeRed(0x0A);  // Turn Red LED low to indicate sensor is running
  particleSensor.setPulseAmplitudeIR(0x1F);    // Set IR LED brightness
}

void loop() {
  long irValue = particleSensor.getIR();
  long redValue = particleSensor.getRed();

  // A basic check: if IR value is low, no finger is detected
  if (irValue < 50000) {
    Serial.println("No finger detected. Place your finger on the sensor.");
  } else {
    Serial.print("IR: ");
    Serial.print(irValue);
    Serial.print("  Red: ");
    Serial.println(redValue);
  }

  delay(100);
}
```
{: data-filename="oximeter.ino"}

**Note:** For accurate SpO2 and BPM calculations, use the `heartRate.h` and `spo2_algorithm.h` files included with the SparkFun library. The example above outputs raw IR and Red values as a starting point.
