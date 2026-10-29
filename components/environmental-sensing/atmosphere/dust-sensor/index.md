---
title: "Dust Sensor"
category: "atmosphere"
order: 4
summary: "Measure dust concentration in the air with an infrared optical sensor."
thumbnail: "images/dust_sensor.png"
keywords: ["GP2Y1010AU", "particulate", "air quality"]
---

## Description

This is an optical dust sensor, which uses an [infrared emitting diode (IRED) and a phototransistor to measure dust concentration](https://global.sharp/products/device/lineup/data/pdf/datasheet/gp2y1010au_e.pdf). Essentially, the IR light is reflected by dust, which the phototransistor detects. The higher the dust concentration, the more light the phototransistor receives, and the higher the output voltage from the sensor. Since this sensor is light sensitive, try to keep ambient light from hitting the hole in the sensor.

{% include figure.html src="images/dust_sensor.png" caption="Dust Sensor" caption_prefix="Fig 1:" width="60%" %}

### How it works

The sensor has a small chamber with a hole through the middle. An infrared LED and a light sensor (phototransistor) face the chamber at an angle, so in clean air very little light reaches the light sensor. When dust drifts through the hole, the particles **scatter** the infrared light toward the light sensor, and the output voltage rises.

The LED isn't left on all the time; it's pulsed. The datasheet timing is: turn the LED on, wait **0.28 ms**, read the output, and turn the LED off again, repeating every **10 ms**. That's why the example code uses `delayMicroseconds(280)`.

### Key specs (Sharp GP2Y1010AU0F)

| Spec | Value |
| ---- | ----- |
| Supply voltage | 5 V (4.5 – 5.5 V) |
| Output | Analog voltage |
| Sensitivity | About 0.5 V per 0.1 mg/m³ of dust |
| Output in clean air | About 0.9 V (varies from sensor to sensor) |
| Current draw | Up to about 20 mA |

### Things to know

- **The bare sensor needs two extra parts.** A 150 Ω resistor and a 220 µF capacitor are required on the LED supply. Breakout boards like the one pictured usually include them, so check which one you have.
- **Calibrate the clean-air reading.** Every sensor's baseline is slightly different, so record its reading in clean air and measure changes from there.
- **Average many readings.** A single reading is noisy. Averaging 10 to 100 samples gives a much steadier value.
- **It can't tell particle sizes apart.** It gives one overall dust level. Sensors that report PM2.5 and PM10 separately (like the laser-based PMS5003) work differently.


## Pinout

{% include figure.html src="images/dust_sensor_pinout.png" caption="Dust Sensor Pins" caption_prefix="Fig 2:" width="60%" %}

The dust sensor has the following pins:

| Pin | Connect to Arduino | Description |
| :---- | :---- | :---- |
| VCC | 5V | Power supply |
| GND | GND | Common ground |
| OUT | Analog Pin (A0) | Sends the output voltage of the sensor |
| LED | Digital Pin (7) | Turns the infrared emitting diode on and off |

## Wiring

The dust sensor's VCC pin must be connected to 5V, the GND pin connected to ground, the AOUT pin connected to an analog input pin, and the ILED pin connected to a digital pin. The ILED pin turns the infrared emitting diode on and off, while the AOUT pin sends the output voltage of the sensor. In the code below, AOUT is connected to analog input pin A0, and ILED is controlled by digital pin 7.

## Example Code

```arduino
/***************************************************************************************************
*
* File                : DustSensor
* Hardware Environment:
* Build Environment   : Arduino
* Version             : V1.0.5-r2
* By                  : WaveShare
*
* Wiring Instructions:
*
* GND -> Arduino GND
* VCC -> Arduino 5V
* LED -> Pin 7
* OUT -> Analog Pin A0
*
* This code looks at the Dust sensor, it uses a light inside of it to detect if there is any dust
* in the way, it attempts to count the particles.
* To test if your code is working and your wiring is correct I would recommend getting something
* non-metal and small and insert it into the hole.
* When there is nothing in the hole it should read 0.00 ug/m3
* When there is something in the hole it means there is something (it assumes dust) in the way
* and will be greater than 0.00
****************************************************************************************************/

#define COV_RATIO      0.2            // ug/mmm / mv
#define NO_DUST_VOLTAGE 400           // mv
#define SYS_VOLTAGE    5000

/*
I/O define
*/
const int iled = 7;                    // drive the led of sensor
const int vout = A0;                   // analog input

/*
variable
*/
float density, voltage;
int   adcvalue;

/*
private function
*/
int Filter(int m)
{
  static int flag_first = 0, _buff[10], sum;
  const int _buff_max = 10;
  int i;

  if(flag_first == 0)
  {
    flag_first = 1;
    for(i = 0, sum = 0; i < _buff_max; i++)
    {
      _buff[i] = m;
      sum += _buff[i];
    }
    return m;
  }
  else
  {
    sum -= _buff[0];
    for(i = 0; i < (_buff_max - 1); i++)
    {
      _buff[i] = _buff[i + 1];
    }
    _buff[9] = m;
    sum += _buff[9];

    i = sum / 10.0;
    return i;
  }
}

void setup(void)
{
  pinMode(iled, OUTPUT);
  digitalWrite(iled, LOW);                                     // iled default closed

  Serial.begin(9600);                                          // send and receive at 9600 baud
  Serial.println("Initialized!");
}

void loop(void)
{
  /*
  get adcvalue
  */
  digitalWrite(iled, HIGH);
  delayMicroseconds(280);
  adcvalue = analogRead(vout);
  digitalWrite(iled, LOW);

  adcvalue = Filter(adcvalue);

  /*
  convert voltage (mv)
  */
  voltage = (SYS_VOLTAGE / 1024.0) * adcvalue * 11;

  /*
  voltage to density
  */
  if(voltage >= NO_DUST_VOLTAGE)
  {
    voltage -= NO_DUST_VOLTAGE;

    density = voltage * COV_RATIO;
  }
  else
    density = 0;

  /*
  display the result
  */
  Serial.print("The current dust concentration is: ");
  Serial.print(density);
  Serial.print(" ug/m3\n");

  delay(1000);
}
```
{: data-filename="dust_sensor.ino"}
