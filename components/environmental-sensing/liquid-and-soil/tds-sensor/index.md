---
title: "Total Dissolved Solids (TDS) Sensor"
category: "liquid-and-soil"
order: 5
summary: "Measure how many solids are dissolved in water, in parts per million."
thumbnail: "images/tds_sensor.png"
keywords: ["TDS", "water quality", "ppm"]
---

## Description

{% include figure.html src="images/tds_sensor.png" caption="TDS Sensor" link="https://thepihut.com/products/gravity-analog-tds-sensor-meter-for-arduino?srsltid=AfmBOoprNNL752X1ntjNTqKYJHSKP2efikKXjvtQfWK30nnou1Rm7Pvp" caption_prefix="Fig 1:" width="60%" %}

The total dissolved solids sensor reads and [prints out how many solids are dissolved in water, in parts per million](http://www.cqrobot.wiki/index.php/TDS_(Total_Dissolved_Solids)_Meter_Sensor_SKU:_CQRSENTDS01).

### How it works

Pure water barely conducts electricity, but dissolved minerals and salts break apart into **ions** that do. The TDS probe has two metal electrodes; the board measures how well the water conducts between them (its **electrical conductivity**, or EC) and outputs a matching voltage. The code then converts conductivity into an estimated TDS in **parts per million (ppm)**.

The board uses an alternating (AC) signal instead of steady DC. This keeps the probe from building up a charge on its surface (polarization) and from corroding.

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 3.3 – 5.5 V |
| Output voltage | 0 – 2.3 V |
| Measuring range | 0 – 1000 ppm |
| Accuracy | ±10 % of full scale (at 25 °C) |
| Probe | Waterproof (the board is not) |

### Typical values

| Water | Approximate TDS |
| ----- | --------------- |
| Distilled / reverse-osmosis water | Under 50 ppm |
| Typical tap water | About 100 – 400 ppm (varies by location) |
| U.S. EPA recommended maximum for drinking water | 500 ppm |

### Things to know

- **It only detects substances that form ions.** Salt and minerals show up, but sugar dissolved in water barely changes the reading. A low TDS doesn't guarantee water is safe to drink.
- **Temperature affects conductivity.** Conductivity rises about 2 % per °C, so the example code corrects to 25 °C. For best accuracy, measure the real water temperature, for example with the submersible temperature sensor.
- **Use one probe at a time in the same container.** Two powered probes in the same water can interfere with each other.
- **Rinse the probe after use** and keep the circuit board dry.


## Pinout

{% include figure.html src="images/tds_sensor_pinout.png" caption="TDS Sensor Pinout" link="https://www.hackster.io/GAURAVK5/dfrobot-tds-meter-sensor-with-arduino-and-lcd-92853d" caption_prefix="Fig 2:" width="60%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| + | 5V | Power supply |
| - | GND | Common ground |
| A (S) | Analog Pin (A0) | Analog signal output |

## Wiring

{% include figure.html src="images/tds_wiring.png" caption="TDS Sensor Wiring" caption_prefix="Fig 3:" width="80%" %}

To connect the TDS sensor to the Arduino, connect the "+" pin to 5V, the "-" pin to ground, and the "A" pin to an analog input pin. In the code below, analog input pin 0 is used.

## Example Code

```arduino
/*
* ------------------------------------------------------------------------------
* This is example code of how to use the TDS (total dissolved solids) water sensor with the Arduino.
* ------------------------------------------------------------------------------
* Wiring directions
*
* S (green) -> Pin A0
* VCC -> Arduino 5V
* GND -> Arduino GND
*/

// Original source code: https://wiki.keyestudio.com/KS0429_keyestudio_TDS_Meter_V1.0#Test_Code
// Project details: https://RandomNerdTutorials.com/arduino-tds-water-quality-sensor/

#define TdsSensorPin A0
#define VREF 5.0              // analog reference voltage(Volt) of the ADC
#define SCOUNT  30            // sum of sample point

int analogBuffer[SCOUNT];     // store the analog value in the array, read from ADC
int analogBufferTemp[SCOUNT];
int analogBufferIndex = 0;
int copyIndex = 0;
float averageVoltage = 0;
float tdsValue = 0;
float temperature = 16;       // current temperature for compensation

// median filtering algorithm
int getMedianNum(int bArray[], int iFilterLen) {
  int bTab[iFilterLen];
  for (byte i = 0; i < iFilterLen; i++)
    bTab[i] = bArray[i];
  int i, j, bTemp;
  for (j = 0; j < iFilterLen - 1; j++) {
    for (i = 0; i < iFilterLen - j - 1; i++) {
      if (bTab[i] > bTab[i + 1]) {
        bTemp = bTab[i];
        bTab[i] = bTab[i + 1];
        bTab[i + 1] = bTemp;
      }
    }
  }
  if ((iFilterLen & 1) > 0) {
    bTemp = bTab[(iFilterLen - 1) / 2];
  }
  else {
    bTemp = (bTab[iFilterLen / 2] + bTab[iFilterLen / 2 - 1]) / 2;
  }
  return bTemp;
}

void setup() {
  Serial.begin(115200);
  pinMode(TdsSensorPin, INPUT);
}

void loop() {
  static unsigned long analogSampleTimepoint = millis();
  if (millis() - analogSampleTimepoint > 40U) {     // every 40 milliseconds, read the analog value from the ADC
    analogSampleTimepoint = millis();
    analogBuffer[analogBufferIndex] = analogRead(TdsSensorPin);    // read the analog value and store into the buffer
    analogBufferIndex++;
    if (analogBufferIndex == SCOUNT) {
      analogBufferIndex = 0;
    }
  }

  static unsigned long printTimepoint = millis();
  if (millis() - printTimepoint > 800U) {
    printTimepoint = millis();
    for (copyIndex = 0; copyIndex < SCOUNT; copyIndex++) {
      analogBufferTemp[copyIndex] = analogBuffer[copyIndex];

      // read the analog value more stable by the median filtering algorithm, and convert to voltage value
      averageVoltage = getMedianNum(analogBufferTemp, SCOUNT) * (float)VREF / 1024.0;

      // temperature compensation formula: fFinalResult(25^C) = fFinalResult(current)/(1.0+0.02*(fTP-25.0));
      float compensationCoefficient = 1.0 + 0.02 * (temperature - 25.0);
      // temperature compensation
      float compensationVoltage = averageVoltage / compensationCoefficient;

      // convert voltage value to tds value
      tdsValue = (133.42 * compensationVoltage * compensationVoltage * compensationVoltage - 255.86 * compensationVoltage * compensationVoltage + 857.39 * compensationVoltage) * 0.5;

      Serial.print("TDS Value:");
      Serial.print(tdsValue, 0);
      Serial.println("ppm");
    }
  }
}
```
{: data-filename="tds_sensor.ino"}
