---
title: "Ambient Temperature Sensor"
category: "atmosphere"
order: 1
summary: "Measure the air temperature with the TMP36 analog sensor."
thumbnail: "images/ambient_temp_sensor.png"
keywords: ["TMP36", "temperature", "analog"]
---

## Description

Ambient temperature sensors measure the air temperature around the sensor and output a signal you can read with an Arduino. These sensors can be used in projects like greenhouse monitoring, room comfort monitors, and any system that needs to react to heat (turning on a fan, triggering alarms, etc.).

One of the most common ambient temperature sensors used for this class is the TMP36. The TMP36 is an analog temperature sensor, meaning it outputs a voltage that changes smoothly with temperature. The Arduino reads that voltage using an analog input pin (A0–A5) and converts it into a temperature value.

{% include figure.html src="images/ambient_temp_sensor.png" caption="TMP36 Ambient Temperature Sensor" link="https://www.adafruit.com/product/165?srsltid=AfmBOooTGwxKLsPFQ2FJ7tr43eBsvh276IYVaKMpOEjXb2NZx1ToVAF8" caption_prefix="Fig 1:" width="60%" %}

### How it works

Inside the TMP36 is a small circuit whose voltage changes in a very predictable way with temperature. The chip turns that into an output voltage that rises by **10 mV for every 1 °C**. To be able to show temperatures below freezing, the output is shifted up by 0.5 V, so 0 °C reads as 0.5 V and room temperature (25 °C) reads as about 0.75 V. That offset is why the conversion formula below subtracts 0.5.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 2.7 – 5.5 V |
| Temperature range | −40 °C to +125 °C |
| Output scale | 10 mV per °C (0.5 V at 0 °C) |
| Output at 25 °C | 0.75 V |
| Accuracy | ±1 °C at 25 °C, ±2 °C over the full range |
| Current draw | Under 50 µA |

### Things to know

- **It looks just like a transistor.** Check the label on the flat side. If you wire it backwards it heats up quickly; unplug it right away if it feels hot.
- **It measures its own temperature.** Keep it away from your fingers, the Arduino's voltage regulator, and other warm parts, or your readings will drift upward.
- **Readings depend on the 5V supply.** Over USB, the "5V" pin is often closer to 4.8 V, which can throw readings off by a few degrees. Averaging several readings also smooths out noise.


## Pinout

{% include figure.html src="images/ambient_temp_pinout.png" caption="TMP36 Pinout" link="https://lastminuteengineers.com/tmp36-temperature-sensor-arduino-tutorial/" caption_prefix="Fig 2:" width="60%" %}

With the flat side facing you and the legs pointing downward:

| TMP36 Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| +Vs | 5V | Takes in 2.7-5.5V for Power |
| Vout | Analog Pin | The temperature signal that will be read |
| GND | GND | Must share common ground with Arduino |

## Wiring

{% include figure.html src="images/ambient_temp_wiring.png" caption="Wiring for TMP36 sensor" link="https://lastminuteengineers.com/dht11-dht22-arduino-tutorial/" caption_prefix="Fig 3:" width="80%" %}

To wire the TMP36 temperature sensor, connect the Arduino 5V to the sensor's +Vs pin, and connect the Arduino ground to the sensor's GND pin. To read the temperature data from the TMP36, connect the sensor's Vout (OUT) pin to an Arduino analog input pin. For our example, we connected Vout to A0.

## Converting the Reading to Temperature

To turn the TMP36 reading into an interpretable temperature value, there are two primary steps to take.

1. **Convert the read bits into voltage**

   When you read from the analog pin, the Arduino converts the analog signal into digital using a 10-bit analog to digital converter (ADC). The resulting value ranges from 0 to 1023 bits. This bit value can then be mapped into voltage using the relationship that 0 bits corresponds to 0.0V and 1023 bits corresponds to approximately 5.0V.

   `voltage = ADCbits * (5.0 / 1023.0)`

2. **Convert the voltage into temperature**

   The TMP36 was engineered such that the temperature, in celsius, can be directly calculated using:

   `TempC = (voltage - 0.5) * 100`

## Example Code

```arduino
const int temp_pin = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int bits = analogRead(temp_pin);

  // Convert ADC reading to voltage
  float voltage = bits * (5.0 / 1023.0);

  // TMP36: 0.5V offset, 10mV per deg C
  float tempC = (voltage - 0.5) * 100.0;

  Serial.print("Raw: ");
  Serial.print(bits);
  Serial.print(" | V: ");
  Serial.print(voltage, 3);
  Serial.print(" | TempC: ");
  Serial.println(tempC, 1);

  delay(1000);
}
```
{: data-filename="ambient_temperature.ino"}
