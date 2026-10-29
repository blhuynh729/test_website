---
title: "Compass (Magnetometer)"
category: "orientation-and-navigation"
order: 2
summary: "Which way is north? Calculates a compass heading from the Earth's magnetic field."
keywords: ["HMC5883L", "magnetometer", "heading"]
---

## Description

A magnetometer (digital compass) detects the direction and strength of magnetic fields, including the Earth's magnetic field. By reading the magnetic field on the X and Y axes, you can calculate the compass heading and determine which way is north. A commonly used module is the HMC5883L 3-axis digital compass. The LSM9DS1 module also includes a magnetometer — see the [LSM9DS1 Accelerometer, Compass, and Gyroscope](../accelerometer-compass/) page for a combined approach.

**Note:** Magnetometers are sensitive to nearby magnetic fields from electronics (laptops, motors, etc.), so keep the sensor away from such devices for accurate readings.

### How it works

The HMC5883L contains three **magnetoresistive** sensors at right angles to each other. Their resistance changes with the strength of the magnetic field along their axis. With the sensor held flat, the X and Y readings point toward magnetic north, and the heading is calculated with `atan2(y, x)` (as in the example code).

**Magnetic north isn't true north.** The difference, called **declination**, depends on where you are; in Northern California it's about 13° east. Look up yours with NOAA's online magnetic field calculator and add it in your code.

### Key specs (HMC5883L)

| Spec | Value |
| ---- | ----- |
| Supply voltage (breakout) | 3.3 – 5 V |
| Axes | 3 (X, Y, Z) |
| Field range | ±1.3 to ±8.1 gauss (Earth's field is about 0.25 – 0.65 gauss) |
| Heading accuracy | About 1 – 2° (after calibration) |
| Interface | I2C (address `0x1E`) |

### Things to know

- **Keep it level.** Tilting the sensor changes the heading. For a compass that works at any angle, see the [LSM9DS1](../accelerometer-compass/) page.
- **Calibrate it.** Nearby metal and the board itself add a constant offset. Rotating the sensor slowly through a full circle and recording the minimum and maximum X and Y values lets you correct for it.
- **Check which chip you actually have.** Many low-cost "HMC5883L" / GY-271 boards now use a **QMC5883L** chip (I2C address `0x0D`), which needs a different library. If the sensor isn't found, run an I2C scanner sketch to see its address.
- **Common uses:** robot navigation, digital compasses, and detecting nearby magnets (for example, a magnet on a door).


## Pinout (HMC5883L)

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VCC | 3.3V or 5V | Power supply |
| GND | GND | Common ground |
| SDA | SDA (A4) | I2C data line |
| SCL | SCL (A5) | I2C clock line |

## Wiring

Connect VCC to 3.3V (or 5V if the module has a voltage regulator), GND to ground, SDA to Arduino pin A4, and SCL to Arduino pin A5. Install the `Adafruit_HMC5883_U` and `Adafruit_Sensor` libraries from the Arduino Library Manager.

## Example Code

```arduino
#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_HMC5883_U.h>

// Assign a unique ID to this sensor
Adafruit_HMC5883_Unified mag = Adafruit_HMC5883_Unified(12345);

void setup() {
  Serial.begin(9600);
  Serial.println("HMC5883L Compass Test");

  if (!mag.begin()) {
    Serial.println("No HMC5883L detected ... check your wiring!");
    while (1);
  }
}

void loop() {
  sensors_event_t event;
  mag.getEvent(&event);

  Serial.print("X: "); Serial.print(event.magnetic.x); Serial.print("  ");
  Serial.print("Y: "); Serial.print(event.magnetic.y); Serial.print("  ");
  Serial.print("Z: "); Serial.print(event.magnetic.z); Serial.print("  ");
  Serial.println("uT");

  // Calculate heading from X and Y magnetic values
  // This assumes the sensor is lying flat
  float heading = atan2(event.magnetic.y, event.magnetic.x);

  // Normalize to 0-360 degrees
  if (heading < 0) {
    heading += 2 * PI;
  }

  // Convert radians to degrees
  float headingDegrees = heading * 180.0 / PI;

  Serial.print("Heading: ");
  Serial.print(headingDegrees);
  Serial.println(" degrees");

  delay(500);
}
```
{: data-filename="compass.ino"}
