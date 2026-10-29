---
title: "LCD (Liquid Crystal Display)"
category: "common-components"
order: 4
summary: "Show text, numbers, and sensor readings on a display instead of the Serial Monitor."
thumbnail: "images/LCD.png"
keywords: ["LCD", "I2C", "display"]
---

## Description
A Liquid Crystal Display (LCD) is a commonly used display device for Arduinos to  output information like text, numbers, and sensor data. So rather than printing to the Serial Monitor, you can see results directly from the device. LCDs commonly have sizes of 16x2 or 20x4 character displays, as well as an I2C “backpack” module for communicating with the Arduino.

{% include figure.html src="images/LCD.png" caption="Image of LCD" link="https://www.newark.com/dfrobot/dfr0063/lcd-display-module-i2c-16x2-arduino/dp/52AJ4987" width = "60%" caption_prefix="Fig 1:" %}

### How it works

Character LCDs use the **HD44780** controller chip, which has the letters, numbers, and symbols built in. Each character on the screen is a small block of **5 × 8 pixels**, and a 16x2 display shows 32 characters at once.

On its own, the LCD needs about 12 wires. The **I2C backpack** soldered to the back (a PCF8574 chip) cuts that down to just **4 wires**: power, ground, SDA, and SCL. Several I2C devices can share those same two data pins.

### Key specs (16x2 LCD with I2C backpack)

| Spec | Value |
| ---- | ----- |
| Supply voltage | 5 V |
| Display | 16 columns × 2 rows of characters |
| Character size | 5 × 8 pixels |
| Interface | I2C (address usually `0x27` or `0x3F`) |
| Backlight | LED, switchable in code |

### Things to know

- **Blank screen or a row of solid boxes?** Turn the small blue **contrast potentiometer** on the backpack with a screwdriver. This fixes most "my LCD doesn't work" problems.
- **Nothing at all?** Your module may use address `0x3F` instead of `0x27`. Change the address in the code, or run an I2C scanner sketch to find it.
- **Text doesn't wrap automatically.** Anything past column 15 is cut off; use `setCursor()` to start the next line.
- **It shows characters only, not images.** You can design up to 8 custom characters (like a heart or degree symbol).
- **Common uses:** showing sensor readings, timers and clocks, menus, and status messages without a computer attached.


## Pinout 

{% include figure.html src="images/LCD_pinout.png" caption="Image of LCD pinout" link="https://arduinogetstarted.com/tutorials/arduino-lcd-i2c" caption_prefix="Fig 2:" %}

| Pin Name | Function     | Description                                                                 |
|---------|---------------|-----------------------------------------------------------------------------|
| VCC     | Power         | Supplied +5 V to sensor                                                     |
| SDA     | Carries Data  | Serial Data line: carries the actual data between the Arduino and the sensor|
| SCL     | Clock         | Serial Clock line - synchronizes data transfer using a clock signal         |
| GND     | Ground        | Common Ground                                                               |

SDA (Serial Data) and SCL (Serial Clock) are the two signal lines used for the I²C (Inter-Integrated Circuit) communication protocol. I2C allows a microcontroller to communicate with multiple devices on the same bus using shared wiring. SDA carries the data being transmitted, while SCL provides the clock signal that times and synchronizes each bit of data. 

## Wiring
{% include figure.html src="images/LCD_wiring.png" caption="Image of LCD wiring" caption_prefix="Fig 3:" %}

Wire the LCD display by connecting the 5V to VCC and GND to GND. Connect SDA and the SCL on the Arduino to their respective pins on the LCD.

## Example Code

The LCD is arranged like a small grid of columns and rows. For example, a 16×2 LCD has 16 columns (characters across) and 2 rows (lines down). When you position text, you use setCursor(column, row), where the column is how far left-to-right you want to start (0 to 15 on a 16-column display) and the row selects the line (row 0 is the top line, row 1 is the bottom line). So setCursor(0, 0) moves to the top-left corner, while setCursor(0, 1) moves to the start of the second line.

Also, to use the LCD, you have to include the Adafruit_LiquidCrystal library. 

```arduino
/*
   LCD_I2C - Arduino library to control a 16x2 LCD via an I2C adapter based on PCF8574

   Copyright(C) 2020 Blackhack <davidaristi.0504@gmail.com>
   This program is free software : you can redistribute it and /or modify
   it under the terms of the GNU General Public License as published by
   the Free Software Foundation, either version 3 of the License, or
   (at your option) any later version.
   This program is distributed in the hope that it will be useful,
   but WITHOUT ANY WARRANTY; without even the implied warranty of
   MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.See the
   GNU General Public License for more details.
   You should have received a copy of the GNU General Public License
   along with this program.If not, see < https://www.gnu.org/licenses/>.
*/

#include <LCD_I2C.h>

LCD_I2C lcd(0x27, 16, 2); // Default address of most PCF8574 modules

void setup()
{
   lcd.begin(); // If you are using more I2C devices using the Wire library use lcd.begin(false)
                // this stop the library(LCD_I2C) from calling Wire.begin()
   lcd.backlight();
}

void loop()
{
   lcd.print("     Hello"); // You can make spaces using well... spaces
   lcd.setCursor(5, 1); // Or setting the cursor in the desired position.
   lcd.print("World!");
   delay(500);

   // Flashing the backlight
   for (int i = 0; i < 5; ++i)
   {
       lcd.backlight();
       delay(50);
       lcd.noBacklight();
       delay(50);
   }

   lcd.backlight();
   lcd.clear();
   delay(500);
}

```
{: data-filename="lcd.ino"}
