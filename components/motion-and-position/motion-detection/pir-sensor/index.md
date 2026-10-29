---
title: "PIR Motion Sensor"
category: "motion-detection"
order: 1
summary: "Did an object move? Detects people and animals moving nearby by sensing infrared light."
thumbnail: "images/PIR_sensor_image_1.png"
keywords: ["PIR", "passive infrared", "motion"]
---

## Description

PIR stands for [“passive infrared” or “passive IR”](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor/how-pirs-work) motion sensor. These sensors detect whether large mammals (such as dogs or humans) are moving within 20 feet of the sensor; PIR sensors are often used to operate automatic lights.

All bodies emit infrared light, but warm bodies emit more infrared light. The PIR sensor has two pyroelectric sensors that detect infrared light; when the difference between the pyroelectric sensors changes, the PIR sensor registers this as detecting motion.

{% include figure.html src="images/PIR_sensor_image_1.png" caption="PIR sensor" link="https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor/overview" caption_prefix="Fig 1:" width="60%" %}

{% include figure.html src="images/PIR_sensor_image_2.png" caption="A look under the plastic dome, revealing the pyroelectric sensor" caption_prefix="Fig 2:" width="60%" %}

### How it works

The white dome is a **Fresnel lens**. It splits the area in front of the sensor into many small zones and focuses infrared light from each one onto the two halves of the sensor underneath. When a warm body moves from one zone to another, one half sees more infrared light than the other. The circuit on the board detects that change and sets **OUT** HIGH.

Because it reacts to *changes* in infrared light, a PIR sensor detects **motion, not presence**: a person sitting perfectly still may stop triggering it.

### Key specs (HC-SR501 module)

| Spec | Value |
| ---- | ----- |
| Supply voltage | 4.5 – 20 V (5 V is typical) |
| Output | Digital: 3.3 V when motion is detected, 0 V when not |
| Detection range | Up to about 7 m (adjustable) |
| Field of view | About 110° cone |
| Hold time | Adjustable, from a few seconds to several minutes |
| Warm-up time | About 30 – 60 seconds after power-on |

### Adjusting the module

Most PIR modules have two orange potentiometers and a jumper on the back:

- **Sensitivity:** how far away motion is detected.
- **Time delay:** how long OUT stays HIGH after motion is detected.
- **Trigger mode jumper:**
  - *Single trigger:* OUT goes LOW after the delay even if motion continues.
  - *Repeat trigger:* the delay keeps restarting as long as there's motion.

### Things to know

- **Ignore readings during warm-up.** The sensor may trigger randomly for the first minute after power-on.
- **It can't see through glass.** Windows block the infrared light it senses.
- **Heat sources can cause false triggers:** heaters, air vents, and direct sunlight.


## Pinout

{% include figure.html src="images/PIR_pinout.png" caption="Pinout of PIR sensor" caption_prefix="Fig 3:" width="60%" %}

A standard PIR sensor has 3 pins: VCC, OUT, and GND

| Pin Name | Function | Description |
|---------|----------|-------------|
| VCC | Power | Supplies +5 V to the sensor |
| OUT | Output | If movement is detected, the pin goes **HIGH** (3.3 V). When no movement is detected, the pin stays **LOW** (0 V). |
| GND | Ground | Common ground |

## Wiring

{% include figure.html src="images/PIR_wiring.png" caption="Wiring for PIR sensor with Arduino" caption_prefix="Fig 4:" %}

| Pin Name | Arduino Pin |
|--------|------------|
| VCC | 5V |
| OUT | 7 |
| GND | GND |

## Example Code

```arduino
int pirPin = 7;

void setup() {
  pinMode(pirPin, INPUT);
  Serial.begin(9600);
}

void loop() {
  int motion = digitalRead(pirPin);
  if (motion == HIGH) {
    Serial.println("Motion detected!");
  }
  delay(500);
}
```
{: data-filename="pir_sensor.ino"}
