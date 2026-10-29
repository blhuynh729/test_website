---
title: "Photoresistor"
category: "optical"
order: 1
summary: "A light-dependent resistor for measuring brightness and building light-activated circuits."
thumbnail: "images/photoresistor_image.jpg"
keywords: ["LDR", "light", "brightness"]
---

## Description

A photoresistor, or light-dependent resistor (LDR), is an electronic component whose resistance decreases as the intensity of light increases. In other words, as more light hits the sensor, the resistance decreases and allows more electricity to flow through.

A common application is utilizing the photoresistor as a simple night-light circuit: the Arduino reads the light level from the photoresistor, and if the environment is dark (low light), the Arduino turns an LED on. If the environment is bright, the LED stays off.

{% include figure.html src="images/photoresistor_image.jpg" caption="Photoresistor" link="https://content.instructables.com/FBD/AXY7/IANRP4H2/FBDAXY7IANRP4H2.jpg?auto=webp" caption_prefix="Fig 1:" width="60%" %}

### How it works

A photoresistor is made from a light-sensitive semiconductor, usually **cadmium sulfide (CdS)**, laid down in a zig-zag pattern. In the dark, the material has very few free electrons and its resistance is very high. Light knocks electrons loose, so the brighter it gets, the more easily current flows.

The Arduino can't measure resistance directly, so the photoresistor is paired with a fixed resistor to form a **voltage divider**. With the photoresistor on the 5V side and the 10 kΩ resistor to ground (as in the wiring below), **more light gives a higher voltage**, and so a higher `analogRead()` value.

### Key specs (typical GL5528 photoresistor)

| Spec | Value |
| ---- | ----- |
| Resistance in darkness | 1 MΩ or more |
| Resistance in room light (~10 lux) | About 10 – 20 kΩ |
| Resistance in bright light | A few hundred Ω to ~1 kΩ |
| Most sensitive to | Green-yellow light (~540 nm), similar to the human eye |
| Response time | About 20 – 30 ms (fairly slow) |

### Things to know

- **It tells you "brighter" or "darker," not exact brightness.** Readings vary between parts and aren't in real units like lux unless you calibrate them.
- **Choose the fixed resistor to match the light you care about.** Use a value close to the photoresistor's resistance at that light level; 10 kΩ works well for indoor lighting.
- **Common uses:** night lights, light-activated alarms, automatic blinds, and detecting when something blocks a beam of light.


## Pinout

Photoresistors are two-terminal resistors whose resistance changes with light. Therefore, unlike other sensors, there are no specific pins for GND or VCC. In other words, either terminal can be used to supply the input voltage or ground.

{% include figure.html src="images/photoresistor_pinout.png" caption="Photoresistor Terminals" caption_prefix="Fig 2:" width="60%" %}

## Wiring

The wiring below represents a circuit that mimics a simple night-light, meaning when the environment is dark, the light turns on and vice-versa.

{% include figure.html src="images/photoresistor_wiring.png" caption="Wiring for photoresistor for a simple night-light circuit" caption_prefix="Fig 3:" width="80%" %}

To build this circuit, connect the Arduino 5V pin to one terminal of the photoresistor (in our case, Terminal 1). Connect the other terminal of the photoresistor (Terminal 2) to a 10 kOhm resistor that runs to GND. The point where the photoresistor and the 10 kOhm resistor meet is the junction. Connect this junction to an Arduino analog input pin (for example, A5). This forms a voltage divider, allowing the Arduino to read a changing voltage that corresponds to the light level.

There is also an LED that is wired to GND and a 220 Ohm resistor that runs from the Anode to a digital pin.

## Example Code

```arduino
// C++ code
//
int led_pin = 13;

void setup() {
  Serial.begin(9600);
  pinMode(led_pin, OUTPUT);
}

void loop() {
  int value = analogRead(A5);
  Serial.println("Analog Value: ");
  Serial.println(value);

  // if the value from the photoresistor is greater than 450
  // LED turns on, else the LED is off
  if (value > 450) {
    digitalWrite(led_pin, LOW);
  } else {
    digitalWrite(led_pin, HIGH);
  }

  delay(500);
}
```
{: data-filename="photoresistor.ino"}
