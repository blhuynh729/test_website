---
title: "Push Button and Switch"
category: "inputs"
order: 1
summary: "Momentary buttons and toggle switches for controlling your project."
thumbnail: "images/pushbutton.png"
keywords: ["button", "switch", "digital input"]
---

## Description

{% include figure.html src="images/pushbutton.png" caption="Push Button" caption_prefix="Fig 1:" width="60%" %}

A push button is a simple momentary switch that completes a circuit when pressed and breaks it when released. A toggle switch, by contrast, stays in the position you set it to (on or off). Both are commonly used to control LEDs, trigger actions, or navigate menus in Arduino projects.

### How it works

Inside a tactile push button, a small metal dome sits above two contacts. Pressing the button flattens the dome and connects the contacts; releasing it lets the dome spring back.

**Why you need a pull-up or pull-down resistor:** when the button isn't pressed, the Arduino pin isn't connected to anything. A "floating" pin picks up electrical noise and reads random HIGHs and LOWs. A resistor gives the pin a default value:

| Setup | Not pressed | Pressed |
| ----- | ----------- | ------- |
| `INPUT_PULLUP` (built-in resistor, button to GND) | HIGH | LOW |
| External 10 kΩ pull-down (button to 5V) | LOW | HIGH |

### Buttons vs. switches

| Type | Behavior | Example |
| ---- | -------- | ------- |
| Momentary (push button) | On only while held | Doorbell, keyboard key |
| Toggle / slide switch | Stays in the position you set | Light switch, power switch |

### Things to know

- **Buttons "bounce."** When pressed, the contacts flicker on and off for a few milliseconds, so one press can be counted several times. Wait about 20–50 ms after a change before trusting the reading (debouncing).
- **Place 4-leg buttons across the breadboard's center gap.** Not sure which legs are connected? Use two legs that are **diagonally opposite** each other; they're always on opposite sides of the switch.
- **Common uses:** start/stop controls, menu navigation, counters, and game controllers.


## Pinout

A standard push button has 4 legs. The legs are connected in pairs internally — pressing the button connects the two pairs together.

| Pin | Description |
| :---- | :---- |
| Leg 1 / Leg 2 | Connected internally (one side of the switch) |
| Leg 3 / Leg 4 | Connected internally (other side of the switch) |

## Wiring

Connect one side of the push button to a digital pin (pin 2 in the example below) and the other side to GND. The code uses the Arduino's built-in pull-up resistor (`INPUT_PULLUP`), so no external resistor is needed. When the button is not pressed, the pin reads HIGH. When pressed, the pin reads LOW.

Alternatively, you can wire one side to 5V and the other side to a digital pin with a 10K pull-down resistor to GND.

## Example Code

The code below turns the built-in LED on when the button is pressed and off when it is released.

```arduino
const int buttonPin = 2;

void setup() {
  pinMode(buttonPin, INPUT); 
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int buttonState = digitalRead(buttonPin);

  if (buttonState == LOW) { // LOW means button is pressed (with pull-up)
    digitalWrite(LED_BUILTIN, HIGH);
    Serial.println("Button pressed!");
  } else {
    digitalWrite(LED_BUILTIN, LOW);
  }

  delay(50); // Small delay for debouncing
}
```
{: data-filename="push_button.ino"}
