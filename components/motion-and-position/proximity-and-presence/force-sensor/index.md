---
title: "Force Sensitive Resistor (FSR)"
category: "proximity-and-presence"
order: 2
summary: "Is there something sitting here? A pad whose resistance drops as you press harder."
thumbnail: "images/force_sensitive_resistor.png"
keywords: ["FSR", "force", "pressure", "weight"]
---

## Description

{% include figure.html src="images/force_sensitive_resistor.png" caption="Force Sensitive Resistor" caption_prefix="Fig 1:" width="60%" %} 

A force-sensitive resistor (FSR) decreases in resistance the more force is applied to it. When no force is applied it has practically infinite resistance. At small amounts of force the resistance changes very rapidly, then levels out. [At large forces the nonlinear relationship can be linearized on a log-log graph](https://learn.adafruit.com/force-sensitive-resistor-fsr).

Force-sensitive resistors aren't ideal for determining exact weights, but can be used to differentiate between a "light" and "heavy" object.

### How it works

An FSR is a thin sandwich of layers. One layer is printed with a special conductive ink containing tiny particles, and the other has two interlocking sets of metal fingers. A thin spacer keeps the layers apart. Pressing pushes the ink against the fingers: the harder you press, the more particles touch, and the lower the resistance between the two leads.

Because the Arduino reads voltage, not resistance, the FSR is paired with a fixed resistor in a **voltage divider** (see Wiring). More force means lower FSR resistance, a higher voltage at A0, and a higher `analogRead()` value.

### Key specs (typical small round FSR, e.g. Interlink 402)

| Spec | Value |
| ---- | ----- |
| Sensing area | About 13 mm diameter |
| Force range | About 0.2 N – 20 N (roughly 20 g – 2 kg) |
| Resistance with no force | Over 1 MΩ (essentially an open circuit) |
| Resistance at full force | About 200 Ω – 1 kΩ |
| Part-to-part variation | About ±10 % or more |

### Things to know

- **The fixed resistor sets the sensitivity.** The 1 kΩ resistor in the wiring below suits firm presses; a larger resistor such as 10 kΩ responds better to light touches.
- **Don't bend the tail near the sensing area**, and don't solder directly to the tabs because the plastic melts. Use a breadboard or crimp connectors.
- **Press only on the round sensing area.** Force on the edges or tail gives unreliable readings.
- **Common uses:** detecting whether a seat or shelf is occupied, squeeze-controlled games, drum pads, and pressure-sensitive buttons.


## Pinout

{% include figure.html src="images/force_sensitive_resistor_pinout.png" caption="FSR Pinout" caption_prefix="Fig 2:" width="60%" %}

The ends of a FSR are ambiguous — either end can be used to complete the wiring.

## Wiring

{% include figure.html src="images/force_sensitive_resistor_wiring.png" caption="FSR Wiring" caption_prefix="Fig 3:" width="80%" %}

FSRs need to be connected in series with a standard resistor to convert the change of resistance into a change in voltage. The diagram below shows wiring with a 1 kilohm resistor.

Connect one end of the FSR to power, the other end to Analog 0. Then connect one end of a 1K resistor from Analog 0 to ground.

If you are interested in learning how to use the voltage to change the brightness of an LED, refer to [Adafruit's overview on FSRs](https://learn.adafruit.com/force-sensitive-resistor-fsr/using-an-fsr).

## Example Code

The example code below takes the reading from analog pin A0. If the reading is above 300, then the yellow LED turns on.

```arduino
// C++ code
//
int sensor = 0;
int led_pin = 8;

void setup()
{
  pinMode(A0, INPUT);
  pinMode(led_pin, OUTPUT);
  Serial.begin(9600);
}

void loop()
{
  sensor = analogRead(A0);
  if (sensor > 300) {
    digitalWrite(led_pin, HIGH);
  } else {
    digitalWrite(led_pin, LOW);
  }
  Serial.print("sensor = ");
  Serial.println(sensor);
  delay(100); // Wait for 100 millisecond(s)
}
```
{: data-filename="force_sensor.ino"}
