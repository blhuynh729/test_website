---
title: "Arduino Setup"
category: "getting-started"
order: 1
summary: "Install the Arduino IDE, connect your board, and upload your first sketch."
thumbnail: "images/arduino_uno_r4_wifi.jpg"
keywords: ["IDE", "install", "upload", "Blink", "port"]
---

## Overview

This page will help you get your Arduino environment ready so you can run the example code and build the wiring diagrams in this course.

{% include figure.html src="images/arduino_uno_r4_wifi.jpg" caption="Arduino UNO R4 WiFi" link="https://store.arduino.cc/products/uno-r4-wifi" width="60%" caption_prefix="Fig 1:" %}

## What you need

### Hardware
- Arduino Uno R4 
- USB cable (USB-C for Uno, USB-B/Micro-USB for some boards)


### Software
- Arduino IDE (recommended)

## Install the Arduino IDE

1. Download Arduino IDE (v2.x recommended) from the [official Arduino website](https://www.arduino.cc/en/software).
2. Install it like a normal app.
3. Open the IDE once after installing.

## Connect your board

1. Plug your Arduino into your computer using the USB cable.
2. The **ON** light on the Arduino should turn on.

If nothing lights up:
- try a different USB cable (some cables are "power-only")
- try a different USB port

## Select the correct Board and Port

Before you can upload, the IDE needs to know **which board** you have and **which USB port** it's plugged into.

### Install the UNO R4 board package (first time only)

The UNO R4 isn't built into the IDE, so it needs a quick one-time install:

1. Click the **Boards Manager** icon in the left sidebar (or go to **Tools → Board → Boards Manager…**).
2. Search for **UNO R4**.
3. Find **Arduino UNO R4 Boards** and click **Install**.

{% include callout.html type="tip" content="When you plug in an UNO R4 for the first time, the IDE may pop up a message offering to install this package. Clicking **Install** there does the same thing." %}

### Choose the board and port

1. Plug the Arduino into your computer.
2. Click the **board selector** at the top of the window, next to the Upload button.
3. Pick **Arduino UNO R4 WiFi**. The port is listed next to it.

If your board doesn't appear in the list, or shows up as "Unknown":

1. Click **Select other board and port…** at the bottom of the board selector.
2. Under **Boards**, search for and select **Arduino UNO R4 WiFi**.
3. Under **Ports**, select the port your board is on.
4. Click **OK**.

The port name depends on your computer:

| Computer | Port looks like |
| -------- | --------------- |
| Windows  | `COM3`, `COM5`, … |
| macOS    | `/dev/cu.usbmodem…` |
| Linux    | `/dev/ttyACM0` |

{% include callout.html type="tip" title="Not sure which port?" content="Open the port list, unplug the Arduino, and look again. The port that disappeared is your board." %}

## Upload your first test program (Blink)

1. In Arduino IDE: **File → Examples → 01.Basics → Blink**
2. Click **Upload** (right arrow button)

You should see the built-in LED on the Arduino blink once per second.

## Common issues and fixes

### "Port not found" or no port shows up
- Try a different USB cable
- Try a different USB port
- Restart Arduino IDE
- On Windows: install the driver for your board (common with CH340 clone boards)

### "Upload failed" / "avrdude" errors
- Make sure **Tools → Board** and **Tools → Port** are correct
- Close any program using the port (Serial Monitor, other IDEs)
- Try pressing **Reset** once right before uploading

### Serial Monitor doesn’t show anything
- Make sure baud rate matches the code (commonly `9600`)
- Try unplugging/replugging the board
- Add a small delay after `Serial.begin(...)` if needed

## Course wiring conventions (recommended)
- Red wire: **5V**
- Black wire: **GND**
- Yellow/White: **Signal**
- Blue/Green: **I2C/SPI lines** (when used)

**Important safety note:** Never connect a component if you’re unsure about power (5V vs 3.3V). Ask first.