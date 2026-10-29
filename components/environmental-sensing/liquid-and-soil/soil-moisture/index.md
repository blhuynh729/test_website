---
title: "Soil Moisture Sensor"
category: "liquid-and-soil"
order: 2
summary: "Measure how wet soil is with a capacitive moisture sensor."
thumbnail: "images/soil_moisture_sensor.png"
keywords: ["soil", "capacitive", "plants", "irrigation"]
---

## Description

The capacitive soil moisture sensor measures how wet soil is. This sensor is not terribly precise, and does not calibrate to output data in any particular units. To use the sensor it must be calibrated in a way that serves its intended use. [The code below requires that you collect the analog value for air and for water, then divides the values between those values into three categories: very wet, wet, and dry](https://www.datocms-assets.com/28969/1662716326-hw-101-hw-moisture-sensor-v1-0.pdf). There are other ways to calibrate the sensor and define its values, such as measuring fully wet soil, but ultimately the sensor will deliver qualitative, not quantitative measurements.

{% include figure.html src="images/soil_moisture_sensor.png" caption="Soil Moisture Sensor" link="https://protosupplies.com/product/capacitive-soil-moisture-sensor-module/" caption_prefix="Fig 1:" width="60%" %}

### How it works

Wet soil conducts electricity and stores electric charge better than dry soil. Soil moisture sensors use one of these two effects:

| Type | How it senses | Pros and cons |
| ---- | ------------- | ------------- |
| **Resistive** (two bare metal prongs) | Measures how easily current flows through the soil between the prongs | Cheap and simple, but the prongs corrode over time |
| **Capacitive** (one coated blade) | Measures how the soil changes the probe's capacitance, with no metal touching the soil | Lasts much longer, and is less affected by fertilizer and salts |

Either way, the sensor gives an analog voltage that changes with moisture. Depending on the type, the reading may go *up* or *down* as the soil gets wetter. That's why the example code has you record the "air" and "water" values first.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 3.3 – 5 V |
| Output | Analog voltage |
| Units | None; calibrate for your soil |

### Things to know

- **Only insert up to the line on the board.** The electronics at the top aren't waterproof.
- **Soil type matters.** Sand, clay, potting mix, and fertilizer all shift the readings, so calibrate in the soil you'll actually use.
- **Push it in firmly and wait a few seconds.** Air gaps around the probe give low readings, and values settle shortly after inserting it.
- **Resistive probes: power them only when reading.** Switching power from a digital pin greatly slows corrosion.
- **Common uses:** plant-watering reminders, automatic irrigation, and garden monitoring.


## Pinout

{% include figure.html src="images/soil_moisture_pinout.png" caption="Soil Moisture Sensor Pinout" link="https://lastminuteengineers.com/capacitive-soil-moisture-sensor-arduino/" caption_prefix="Fig 2:" width="60%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VCC | 5V | Power supply |
| GND | GND | Common ground |
| AOUT | Analog Pin (A0) | Analog output signal |

## Wiring

{% include figure.html src="images/soil_moisture_wiring.png" caption="Soil Moisture Sensor Wiring" link="https://lastminuteengineers.com/capacitive-soil-moisture-sensor-arduino/" caption_prefix="Fig 3:" width="80%" %}

Connect VCC to 5V, GND to ground, and AOUT to an analog input pin (A0 in the example below). Insert the sensor into the soil to take readings.

## Example Code

```arduino
const int AirValue = 520;    // you need to change this value that you had recorded in the air
const int WaterValue = 260;  // you need to change this value that you had recorded in the water
int intervals = (AirValue - WaterValue) / 3;
int soilMoistureValue = 0;

void setup() {
  Serial.begin(9600); // open serial port, set the baud rate to 9600 bps
}

void loop() {
  soilMoistureValue = analogRead(A0); // put Sensor insert into soil
  if (soilMoistureValue > WaterValue && soilMoistureValue < (WaterValue + intervals)) {
    Serial.println("Very Wet");
  }
  else if (soilMoistureValue > (WaterValue + intervals) && soilMoistureValue < (AirValue - intervals)) {
    Serial.println("Wet");
  }
  else if (soilMoistureValue < AirValue && soilMoistureValue > (AirValue - intervals)) {
    Serial.println("Dry");
  }
  delay(100);
}
```
{: data-filename="soil_moisture.ino"}
