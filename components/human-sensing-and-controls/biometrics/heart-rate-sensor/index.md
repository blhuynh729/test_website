---
title: "Heart Rate Sensor"
category: "biometrics"
order: 1
summary: "Detect your pulse by measuring light reflected from your skin."
thumbnail: "images/heart_rate_sensor.png"
keywords: ["pulse", "heartbeat", "BPM"]
---

## Description

{% include figure.html src="images/heart_rate_sensor.png" caption="Heart Rate Sensor" link="https://shop.openbci.com/products/pulse-sensor?srsltid=AfmBOoq2JoBNfwmvyQKz3LFO2fXroQMu2uw9Bk4OC7PctKdZaLHAWv5P" caption_prefix="Fig 1:" width="60%" %}

A heart rate sensor detects your pulse by shining a light (usually green or infrared) into the skin and measuring the amount of light reflected back. As blood pulses through your veins, the amount of reflected light changes, allowing the sensor to detect each heartbeat. A commonly used module is the KY-039 or a basic pulse sensor (such as the PulseSensor from pulsesensor.com).

### How it works

This technique is called **photoplethysmography (PPG)**, the same method smartwatches use. Every heartbeat pushes a small wave of blood through the tiny blood vessels in your fingertip. More blood absorbs more light, so the amount of light reaching the light sensor dips slightly with each beat. The sensor turns that into an analog signal that rises and falls with your pulse.

There are two common designs:

| Design | How it measures | Example |
| ------ | --------------- | ------- |
| **Reflective** | LED and light sensor sit side by side; you place your finger on top | PulseSensor (green LED) |
| **Transmissive** | Light shines *through* your finger from an LED on one side to a sensor on the other | KY-039 (infrared LED) |

### Key specs

| Spec | Value |
| ---- | ----- |
| Supply voltage | 3.3 – 5 V |
| Output | Analog voltage (a wave that follows your pulse) |
| Light source | Green or infrared LED |

### Calculating heart rate

Measure the time between two beats in milliseconds, then:

`BPM = 60000 ÷ time between beats (ms)`

Averaging over several beats gives a steadier number. A typical resting heart rate is 60–100 BPM.

### Things to know

- **Stay still and press lightly.** Moving creates large false spikes, and pressing too hard squeezes the blood out of your fingertip so the signal disappears.
- **Block outside light.** Room lights (especially flickering ones) and sunlight add noise. Cover the sensor and your finger with your other hand or a piece of tape.
- **Use the Serial Plotter** (**Tools → Serial Plotter**) to see your pulse as a wave and to pick a good threshold.
- **This is not a medical device.** Use it for learning and projects, not for health decisions.


## Pinout

{% include figure.html src="images/heart_rate_sensor_pinout.png" caption="Heart Rate Sensor Pinout" link="https://lastminuteengineers.com/pulse-sensor-arduino-tutorial/" caption_prefix="Fig 2:" width="60%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| S (Signal) | Analog Pin (A0) | Analog pulse signal output |
| + (VCC) | 5V or 3.3V | Power supply |
| - (GND) | GND | Common ground |

## Wiring

{% include figure.html src="images/heartrate_sensor_wiring.png" caption="Heart Rate Sensor Wiring" link="https://lastminuteengineers.com/pulse-sensor-arduino-tutorial/" caption_prefix="Fig 3:" width="80%" %}

Connect the signal pin (S) to an analog input pin (A0 in the example below), the + pin to 5V (or 3.3V depending on the module), and the - pin to GND. Place your fingertip gently on the sensor surface to get a reading.

## Example Code

The code below reads the analog value from the pulse sensor. The raw values fluctuate with each heartbeat — a simple threshold can be used to detect beats. For more accurate BPM calculation, consider using the [PulseSensor Playground library](https://github.com/WorldFamousElectronics/PulseSensorPlayground).

```arduino
const int pulsePin = A0;
int threshold = 550;          // Adjust based on your sensor and placement
bool beatDetected = false;
unsigned long lastBeatTime = 0;
int bpm = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int sensorValue = analogRead(pulsePin);

  // Simple beat detection using threshold
  if (sensorValue > threshold && !beatDetected) {
    beatDetected = true;
    unsigned long currentTime = millis();
    unsigned long interval = currentTime - lastBeatTime;

    if (interval > 300 && interval < 2000) { // Filter out noise
      bpm = 60000 / interval;
      Serial.print("BPM: ");
      Serial.println(bpm);
    }

    lastBeatTime = currentTime;
  }

  if (sensorValue < threshold) {
    beatDetected = false;
  }

  delay(10);
}
```
{: data-filename="heart_rate_sensor.ino"}
