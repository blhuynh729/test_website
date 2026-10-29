---
title: "Accelerometer (ADXL345)"
category: "orientation-and-navigation"
order: 1
summary: "Which way is down? Measures acceleration and gravity on the X, Y, and Z axes."
keywords: ["ADXL345", "acceleration", "gravity", "I2C"]
---

## Description

An accelerometer measures the direction and magnitude of acceleration forces acting on the sensor, including gravity. By reading the acceleration on the X, Y, and Z axes, you can determine which way is "down" (gravity pulls at ~9.8 m/s²), detect tilt, freefall, or sudden movement. A commonly used module is the ADXL345, a 3-axis digital accelerometer that communicates over I2C or SPI.

For projects that need both an accelerometer and a compass (magnetometer), see also the [LSM9DS1 Accelerometer, Compass, and Gyroscope](../accelerometer-compass/) page.

### How it works

The ADXL345 is a **MEMS** (micro-electro-mechanical system) sensor. Inside the chip is a microscopic weight suspended on tiny silicon springs, surrounded by fixed plates. When the chip accelerates or tilts, the weight shifts slightly, changing the capacitance between it and the plates. The chip measures that change on all three axes.

Gravity pulls on that weight even when the sensor is sitting still, so a flat, motionless sensor reads about **+1 g (9.8 m/s²) on the Z axis** and about 0 on X and Y. Tilting the board shifts that 1 g between the axes. That's how an accelerometer tells which way is down.

### Key specs (ADXL345)

| Spec | Value |
| ---- | ----- |
| Supply voltage (breakout) | 3.3 – 5 V |
| Axes | 3 (X, Y, Z) |
| Measurement range | ±2, ±4, ±8, or ±16 g (selectable) |
| Resolution | Up to 13-bit (about 0.004 g per step) |
| Interface | I2C (address `0x53`) or SPI |
| Built-in detection | Tap, double tap, free fall, activity / inactivity |

### Things to know

- **Use the smallest range that fits your motion.** ±2 g (as in the example code) gives the finest detail; switch to ±8 or ±16 g for impacts and fast movements.
- **Tilt angles only work when the sensor isn't otherwise accelerating.** While it's moving, motion and gravity get mixed together.
- **It can't measure turning around the vertical axis** (like spinning a phone flat on a table). For that you need a gyroscope or a compass.
- **Readings are a little noisy.** Averaging a few samples smooths them out.
- **Common uses:** tilt controllers, step counters, crash and fall detection, and self-leveling platforms.


## Pinout (ADXL345)

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VCC | 5V or 3.3V | Power supply |
| GND | GND | Common ground |
| SDA | SDA (A4) | I2C data line |
| SCL | SCL (A5) | I2C clock line |
| CS | 5V | Chip select (tie HIGH for I2C mode) |

## Wiring

Connect VCC to 5V (or 3.3V), GND to ground, SDA to Arduino pin A4, and SCL to Arduino pin A5. Tie the CS pin to 5V to select I2C communication mode. Install the `Adafruit_ADXL345_U` and `Adafruit_Sensor` libraries from the Arduino Library Manager.

## Example Code

```arduino
#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_ADXL345_U.h>

// Assign a unique ID to this sensor
Adafruit_ADXL345_Unified accel = Adafruit_ADXL345_Unified(12345);

void setup() {
  Serial.begin(9600);
  Serial.println("ADXL345 Accelerometer Test");

  if (!accel.begin()) {
    Serial.println("No ADXL345 detected ... check your wiring!");
    while (1);
  }

  // Set the range (2G, 4G, 8G, or 16G)
  accel.setRange(ADXL345_RANGE_2_G);
}

void loop() {
  sensors_event_t event;
  accel.getEvent(&event);

  Serial.print("X: "); Serial.print(event.acceleration.x); Serial.print("  ");
  Serial.print("Y: "); Serial.print(event.acceleration.y); Serial.print("  ");
  Serial.print("Z: "); Serial.print(event.acceleration.z); Serial.print("  ");
  Serial.println("m/s^2");

  // When the sensor is flat, Z should read ~9.8 m/s^2 (gravity)
  if (event.acceleration.z > 9.0) {
    Serial.println("Sensor is roughly level (flat).");
  }

  delay(500);
}
```
{: data-filename="accelerometer.ino"}
