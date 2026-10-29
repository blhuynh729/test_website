---
title: "Submersible Temperature Sensor"
category: "liquid-and-soil"
order: 6
summary: "Read water temperature with a waterproof one-wire sensor."
thumbnail: "images/submerged_temp_sensor.png"
keywords: ["OneWire", "DallasTemperature", "waterproof", "temperature"]
---

## Description

{% include figure.html src="images/submerged_temp_sensor.png" caption="Submersible Temperature Sensor" link="https://arduinogetstarted.com/tutorials/arduino-temperature-sensor" caption_prefix="Fig 1:" width="60%" %}

The one-wire submerged temperature sensors read the temperature of water, and output data, instead of as an analog output, as a series of pulses. The "OneWire" and "DallasTemperature" libraries must be downloaded to translate those signals into temperature values.

### How it works

The stainless steel tip contains a **DS18B20** digital temperature sensor. Unlike an analog sensor, it measures and converts the temperature itself, then sends the result as a digital message using the **1-Wire** protocol: data travels over a single wire, with ground as the return path. Every DS18B20 has its own unique 64-bit ID, so you can connect several probes to the **same Arduino pin** and read each one separately.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 3.0 – 5.5 V |
| Temperature range | −55 °C to +125 °C |
| Accuracy | ±0.5 °C (from −10 °C to +85 °C) |
| Resolution | 9 – 12 bits (down to 0.0625 °C) |
| Time per reading | Up to 750 ms at 12-bit resolution |
| Interface | 1-Wire digital |

### Things to know

- **The data line needs a 4.7 kΩ pull-up resistor** between data and VCC. The screw-terminal adapter board shown includes it; if you wire the probe directly, add the resistor yourself.
- **Typical wire colors:** red = VCC, black = GND, yellow (sometimes white) = data.
- **A reading of −127 °C means the sensor wasn't found.** Check the wiring and the pull-up resistor.
- **A reading of exactly 85 °C usually means** the value was read before the sensor finished its first measurement after power-up.
- **Common uses:** aquariums, hydroponics, cooking and brewing, and pond or soil temperature logging.


## Pinout

{% include figure.html src="images/submerged_temp_sensor_pinout.png" caption="Submersible Temperature Sensor Pinout" link="https://www.aliexpress.com/i/2251832463242930.html?gatewayAdapt=4itemAdapt" caption_prefix="Fig 2:" width="60%" %}

| Wire/Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VCC | 5V | Power supply |
| GND | GND | Common ground |
| SIG | Digital Pin (4) | Data signal |

## Wiring

{% include figure.html src="images/submerged_temp_sensor_wiring.png" caption="Submersible Temperature Sensor Wiring" link="https://arduinogetstarted.com/tutorials/arduino-temperature-sensor#google_vignette" caption_prefix="Fig 3:" width="80%" %}

To connect the module to the Arduino, connect VCC to 5V, GND to ground and SIG to a digital pin. In the example code below, digital pin 4 is used.

## Example Code

```arduino
#include <OneWire.h>
#include <DallasTemperature.h>

// Data wire is connected to the Arduino digital pin 4
#define ONE_WIRE_BUS 4

// Setup a oneWire instance to communicate with any OneWire devices
OneWire oneWire(ONE_WIRE_BUS);

// Pass our oneWire reference to Dallas Temperature sensor
DallasTemperature sensors(&oneWire);

void setup(void)
{
  // Start serial communication for debugging purposes
  Serial.begin(9600);
  // Start up the library
  sensors.begin();
}

void loop(void) {
  // Call sensors.requestTemperatures() to issue a global temperature and Requests to all devices on the bus
  sensors.requestTemperatures();

  Serial.print("Celsius temperature: ");
  // Why "byIndex"? You can have more than one IC on the same bus. 0 refers to the first IC on the wire
  Serial.print(sensors.getTempCByIndex(0));
  Serial.print(" - Fahrenheit temperature: ");
  Serial.println(sensors.getTempFByIndex(0));
  delay(1000);
}
```
{: data-filename="submersible_temperature.ino"}
