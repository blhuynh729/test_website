---
title: "Vibration Sensor"
category: "motion-detection"
order: 2
summary: "Am I vibrating? Converts vibration into an electrical signal."
thumbnail: "images/vibration_sensor.png"
keywords: ["vibration", "piezo", "knock"]
---

## Description

The vibration sensor converts vibration into an electric signal.

{% include figure.html src="images/vibration_sensor.png" caption="Vibration Sensor" link="https://www.keyestudio.com/products/keyestudio-analog-piezoelectric-ceramic-vibration-sensor-for-arduino" caption_prefix="Fig 1:" width="60%" %}

### How it works

The sensor is a **piezoelectric ceramic disc**: a thin layer of special ceramic bonded to a brass plate. Piezoelectric materials produce a small voltage whenever they're squeezed or bent. When the surface the disc is attached to vibrates or gets tapped, the disc flexes and produces voltage spikes. The breakout board protects the Arduino from large spikes and turns the signal into something an analog pin can read.

At rest, the output is close to 0. A knock or vibration creates a brief spike, and stronger vibrations make bigger spikes.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 3.3 – 5 V |
| Output | Analog voltage (spikes when vibrating) |
| Sensing element | Piezoelectric ceramic disc |

### Things to know

- **Read quickly.** The spikes only last a moment, so a long `delay()` in your loop can miss them entirely. Keep the loop fast, or track the highest value over a short time window.
- **Attach the disc firmly** to the surface you're monitoring, with tape or glue. How well the vibration reaches the disc matters more than anything else.
- **Pick a threshold by experiment.** Watch the Serial Monitor while tapping, then choose a value above the background noise.
- **The effect also works in reverse:** apply a changing voltage to a piezo disc and it makes sound. That's how piezo buzzers work.
- **Common uses:** knock detectors and secret-knock locks, tap sensors, electronic drum triggers, and monitoring whether a machine is running.


## Pinout

{% include figure.html src="images/vibration_sensor_pinout.png" caption="Vibration Sensor Pinout" caption_prefix="Fig 2:" width="60%" %}

The ceramic disc is the actual sensor, which connects to the breakout board.

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| NC | 5V | Power supply |
| - | GND | Common ground |
| S | Analog Pin (A0) | Signal output |

## Wiring

{% include figure.html src="images/vibration_sensor_wiring.png" caption="Vibration Sensor Wiring" caption_prefix="Fig 3:" width="80%" %}

The device is very simple. Connect "NC" on the breakout board to 5V and "-" to ground. Connect the "S" pin to an analog input pin.

## Example Code

Below is example code from the [keyestudio wiki](https://wiki.keyestudio.com/Ks0272_keyestudio_Analog_Piezoelectric_Ceramic_Vibration_Sensor):

```arduino
void setup()
{
  Serial.begin(9600); // Open the serial to set the baud rate for 9600bps
}

void loop()
{
  int val;
  val = analogRead(0); // Connect the analog piezoelectric ceramic vibration sensor to analog interface 0
  Serial.print("Vibration is ");
  Serial.println(val, DEC); // Print the analog value read via serial port
  delay(100);
}
```
{: data-filename="vibration_sensor.ino"}

This code outputs the analog value from the sensor to the serial monitor. In a practical application you will likely not output that value, as it is not particularly meaningful, but you might decide that above certain analog values the sensor is vibrating.
