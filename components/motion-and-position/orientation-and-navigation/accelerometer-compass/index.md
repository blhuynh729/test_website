---
title: "Accelerometer, Compass, and Gyroscope (LSM9DS1)"
category: "orientation-and-navigation"
order: 3
summary: "How am I moving? Measures acceleration, rotation, and magnetic heading on one 9-DOF board."
thumbnail: "images/LSM9DS1.png"
keywords: ["LSM9DS1", "IMU", "9-DOF", "gyroscope", "accelerometer", "magnetometer", "compass"]
---

## Description

The LSM9DS1 has three sensors: an accelerometer, a gyroscope, and a magnetometer. The accelerometer detects the direction and magnitude of forces on the sensor, the gyroscope measures rotational rate around each axis, and the magnetometer detects the direction and magnitude of magnetic fields.

{% include figure.html src="images/LSM9DS1.png" caption="The breakout board of the LSM9DS1" link="https://learn.adafruit.com/adafruit-lsm9ds1-accelerometer-plus-gyro-plus-magnetometer-9-dof-breakout/overview" caption_prefix="Fig 1:" width="60%" %}

### How it works

The LSM9DS1 is an **IMU** (inertial measurement unit) with three sensors, each measuring along three axes (X, Y, Z). That's 9 measurements in total, which is why the board is called **9-DOF** (nine degrees of freedom).

| Sensor | Measures | Tells you |
| ------ | -------- | --------- |
| **Accelerometer** | Acceleration, including gravity (m/s²) | Which way is down, tilt, bumps, and shakes (see the [Accelerometer](../accelerometer/) page) |
| **Gyroscope** | How fast it's rotating (degrees per second) | Turning speed around each axis |
| **Magnetometer** | Magnetic field (µT) | Which way magnetic north is (see the [Compass](../compass/) page) |

Each sensor has weaknesses that the others make up for:

- The **gyroscope** responds quickly and smoothly, but it measures *rotation speed*, not angle. To get an angle you add up its readings over time, and small errors build up, so the angle slowly "drifts."
- The **accelerometer** always knows which way is down, which corrects that drift, but it's jumpy whenever the board moves.
- The **magnetometer** adds the compass heading. Combined with the accelerometer's tilt reading, it can work out the heading even when the board isn't flat (a **tilt-compensated compass**).

Combining the sensors this way is called **sensor fusion**, and it's how phones, game controllers, and drones know their orientation.

### Key specs (LSM9DS1)

| Spec | Value |
| ---- | ----- |
| Supply voltage (breakout) | 3 – 5 V |
| Accelerometer range | ±2, ±4, ±8, or ±16 g (the example uses ±2 g) |
| Gyroscope range | ±245, ±500, or ±2000 °/s (the example uses ±245 °/s) |
| Magnetometer range | ±4, ±8, ±12, or ±16 gauss (the example uses ±4 gauss) |
| Interface | I2C (accelerometer/gyroscope `0x6B`, magnetometer `0x1E`) or SPI |
| Extras | Built-in temperature sensor |

### Things to know

- **A flat board reads about 9.8 m/s² on Z.** That's gravity, not motion. The example code uses this to light the LED when the sensor is flat.
- **The gyroscope reads close to, but not exactly, 0 when still.** Average a few seconds of readings at rest and subtract that offset to reduce drift.
- **The heading in the example assumes the board is flat.** Tilting it changes the heading unless you add tilt compensation.
- **Calibrate the magnetometer** by rotating the board slowly in all directions and recording the minimum and maximum readings on each axis.
- **Correct for declination.** Magnetic north differs from true north by about 13° east in Northern California.
- **Keep it away from motors, speakers, laptops, and steel,** which bend the magnetic field it's measuring.


## Pinout

{% include figure.html src="images/LSM9DS1_Pinout.png" caption="Pins of a LSM9DS1" link="https://learn.adafruit.com/adafruit-lsm9ds1-accelerometer-plus-gyro-plus-magnetometer-9-dof-breakout/pinouts" caption_prefix="Fig 2:" width="60%" %}

As you can see, there are many pins on the LSM9DS1, but we only need 4 of them.

| Pin | Function | Description |
| :---- | :---- | :---- |
| VIN | Power Supply | Supplies 5V to sensor |
| GND | Common Ground | Common Ground |
| SDA | Serial Data | I2C data line |
| SCL | Serial Clock | I2C clock line |

## Wiring

{% include figure.html src="images/LSM9DS1_wiring.png" caption="Wiring for LSM9DS1" link="https://learn.adafruit.com/adafruit-lsm9ds1-accelerometer-plus-gyro-plus-magnetometer-9-dof-breakout/arduino-code" caption_prefix="Fig 3:" width="80%" %}

Connect the Vin to 5V and Gnd to ground. Connect the SCL and SDA pins to the respective pins on the Arduino. To operate the board, you'll need to download the "Adafruit_Sensor" and "Adafruit_LSM9DS1" libraries in the Arduino IDE.

## Example Code

The code below outputs acceleration, gyroscope, and magnetic data on the x, y, and z axes.

* The acceleration data is referenced as `accelEvent.acceleration.[]`
* The gyroscope data is referenced as `gyroEvent.gyro.[]`
* The magnetic data is referenced as `magEvent.magnetic.[]`

Where `[]` is x, y, or z.

The code is programmed to light up the built-in LED when acceleration in the z axis is greater than 9.5 m/s², which is to say when the sensor is roughly flat.

For the magnetic data, the code assumes that the sensor is lying flat, and uses arctangent to determine the heading direction of the sensor. The result is a compass heading in degrees from 0 to 360, where 0° is North, 90° is East, 180° is South, and 270° is West.

> **Note:** The magnetometer is easily disrupted by the magnetic fields of nearby electric appliances such as laptops, so getting accurate compass readings in practice can be difficult. Good luck!

```arduino
#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_LSM9DS1.h>

// This is the desired direction of travel
// expressed as a 0-360 degree compass heading
// 0.0   = North
// 90.0  = East
// 180.0 = South
// 270.0 = West
const float targetHeading = 0.0;
const float Pi = 3.14159;

/* Create LSM9DS1 object */
Adafruit_LSM9DS1 lsm = Adafruit_LSM9DS1();

void setupSensor() {
  // Set accelerometer range
  lsm.setupAccel(lsm.LSM9DS1_ACCELRANGE_2G);

  // Set magnetometer sensitivity
  lsm.setupMag(lsm.LSM9DS1_MAGGAIN_4GAUSS);

  // Set gyroscope range
  lsm.setupGyro(lsm.LSM9DS1_GYROSCALE_245DPS);
}

void setup(void) {
#ifndef ESP8266
  while (!Serial);
#endif
  Serial.begin(9600);
  Serial.println("LSM9DS1 Test"); Serial.println("");

  pinMode(LED_BUILTIN, OUTPUT);

  /* Initialise the sensor */
  if (!lsm.begin()) {
    Serial.println("Ooops, no LSM9DS1 detected ... Check your wiring!");
    while (1);
  }

  setupSensor();
}

void loop(void) {
  /* Get a new sensor event */
  sensors_event_t accelEvent, magEvent, gyroEvent, tempEvent;
  lsm.getEvent(&accelEvent, &magEvent, &gyroEvent, &tempEvent);

  // Light up LED when sensor is roughly flat (z acceleration close to gravity)
  if (accelEvent.acceleration.z > 9.5) {
    digitalWrite(LED_BUILTIN, HIGH);
  } else {
    digitalWrite(LED_BUILTIN, LOW);
  }

  /* Display acceleration (m/s^2) */
  Serial.print("acceleration: ");
  Serial.print("X: "); Serial.print(accelEvent.acceleration.x); Serial.print("  ");
  Serial.print("Y: "); Serial.print(accelEvent.acceleration.y); Serial.print("  ");
  Serial.print("Z: "); Serial.print(accelEvent.acceleration.z); Serial.print("  ");
  Serial.println("m/s^2");

  /* Display gyroscope data (degrees per second) */
  Serial.print("gyroscope: ");
  Serial.print("X: "); Serial.print(gyroEvent.gyro.x); Serial.print("  ");
  Serial.print("Y: "); Serial.print(gyroEvent.gyro.y); Serial.print("  ");
  Serial.print("Z: "); Serial.print(gyroEvent.gyro.z); Serial.print("  ");
  Serial.println("dps");

  /* Display magnetic data (micro-Tesla) */
  Serial.print("magnetic data: ");
  Serial.print("X: "); Serial.print(magEvent.magnetic.x); Serial.print("  ");
  Serial.print("Y: "); Serial.print(magEvent.magnetic.y); Serial.print("  ");
  Serial.print("Z: "); Serial.print(magEvent.magnetic.z); Serial.print("  ");
  Serial.println("uT");

  // Calculate heading in degrees (0-360)
  float heading = atan2(magEvent.magnetic.y, magEvent.magnetic.x) * 180.0 / Pi;

  if (heading < 0) {
    heading = 360 + heading;
  }

  Serial.print("heading: "); Serial.println(heading);
  Serial.println("/");

  /* Delay before the next sample */
  delay(1000);
}
```
{: data-filename="accelerometer_compass.ino"}
