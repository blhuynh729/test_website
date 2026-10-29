---
title: "Microphone (Mic Amp)"
category: "acoustic"
order: 1
summary: "Detect sound and measure noise levels with an electret microphone amplifier."
thumbnail: "images/microphone_amp.png"
keywords: ["MAX4466", "MAX9814", "sound", "noise"]
---

## Description

A microphone amplifier (mic amp) module detects sound and outputs an analog signal proportional to the sound level. These modules typically include a small electret microphone and an onboard amplifier. They can be used in projects to detect claps, measure ambient noise, or trigger actions based on sound.

A commonly used module is the MAX4466 or MAX9814 electret microphone amplifier breakout.

{% include figure.html src="images/microphone_amp.png" caption="Microphone Amplifier Module" link="https://www.adafruit.com/product/1713?srsltid=AfmBOorZY5-FQK52ayblhvqeEPnR02qrWt6GO-TZkDdzxfxOmsC1ytNu" caption_prefix="Fig 1:" width="60%" %}

### How it works

An **electret microphone** has a thin, permanently charged membrane that vibrates when sound waves hit it. That movement creates a tiny voltage of only a few millivolts, far too small for the Arduino to read. The amplifier chip on the board boosts it to a usable level.

The output is a wave **centered at half the supply voltage**. In silence, the output sits near the middle (around 512 on `analogRead()` with a 5V supply), and sound makes it swing above and below that point. Louder sounds make bigger swings, which is why the example code measures the **peak-to-peak** difference over a short window instead of a single reading.

### Comparing common modules

| Module | Gain | Supply |
| ------ | ---- | ------ |
| MAX4466 | Adjustable 25× – 125× with the small potentiometer on the back | 2.4 – 5.5 V |
| MAX9814 | Automatic gain control: boosts quiet sounds and limits loud ones | 2.7 – 5.5 V |

### Things to know

- **Great for loudness, not for recording.** An Arduino Uno can only take about 10,000 analog readings per second, which is enough to detect claps and noise levels but not to record clear audio.
- **Readings aren't in decibels.** To convert to dB you'd need to calibrate against a real sound level meter.
- **3.3V is quieter.** Powering the MAX4466 from the 3.3V pin usually gives a cleaner signal with less electrical noise. The center point then becomes about 1.65 V.
- **Common uses:** clap switches, noise-level meters, sound-reactive LEDs, and detecting when a machine or alarm turns on.


## Pinout

{% include figure.html src="images/microphone_amp_pinout.png" caption="Microphone Amplifier Pinout" link="https://www.datasheethub.com/max9814-microphone-amplifier-module/" caption_prefix="Fig 2:" width="60%" %}

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VCC | 3.3V or 5V | Power supply |
| GND | GND | Common ground |
| OUT | Analog Pin (A0) | Amplified audio signal output |

## Wiring

{% include figure.html src="images/microphone_amp_wiring.png" caption="Microphone Amplifier Wiring" caption_prefix="Fig 3:" width="80%" %}

Connect VCC to 3.3V (or 5V depending on the module), GND to ground, and OUT to an analog input pin. In the example below, A0 is used. Some modules also have a small potentiometer on the back to adjust the gain (sensitivity).

## Example Code

The code below reads the analog output from the microphone and calculates a simple peak-to-peak amplitude over a sample window, which represents the volume level.

```arduino
const int micPin = A0;
const int sampleWindow = 50; // Sample window width in ms (50 ms = 20Hz)

void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long startMillis = millis();
  unsigned int signalMax = 0;
  unsigned int signalMin = 1024;

  // Collect data for the duration of the sample window
  while (millis() - startMillis < sampleWindow) {
    int sample = analogRead(micPin);
    if (sample > signalMax) {
      signalMax = sample;
    }
    if (sample < signalMin) {
      signalMin = sample;
    }
  }

  unsigned int peakToPeak = signalMax - signalMin; // peak-to-peak amplitude
  float voltage = peakToPeak * (5.0 / 1023.0);     // convert to voltage

  Serial.print("Peak-to-Peak: ");
  Serial.print(peakToPeak);
  Serial.print(" | Voltage: ");
  Serial.println(voltage, 3);

  delay(100);
}
```
{: data-filename="microphone.ino"}
