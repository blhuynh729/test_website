---
# ------------------------------------------------------------------
# COMPONENT PAGE TEMPLATE
# 1. Copy this file to components/<group>/<category>/<component-name>/index.md
# 2. Put this component's images in .../<component-name>/images/
# 3. Fill in the fields below and the sections.
# Folders starting with "_" (like this one) are never published.
# ------------------------------------------------------------------
title: Component Name
category: motion-detection  # must match the `category:` in the parent folder's index.md
order: 1                    # position within its category (lower = first)
summary: One sentence describing what this component does.
thumbnail: images/thumbnail.jpg   # optional: card image; delete this line to show the category icon
difficulty: Beginner        # optional: Beginner / Intermediate / Advanced
keywords: [model-number, other, search, words]   # optional: helps search
specs:                      # optional: shown in the "Specs" card
  - label: Supply voltage
    value: 5 V
  - label: Output
    value: Digital
parts:                      # optional: shown in the "What you need" card
  - Arduino Uno
  - The component
  - Jumper wires
---

## Description

Write the description here. Normal Markdown works: **bold**, *italic*, `code`, lists, links.

{% include figure.html src="images/photo.jpg" caption="What the image shows" caption_prefix="Fig 1:" width="60%" %}

Optional warning box: put the class on the line right after a paragraph.
{: .callout-warning }

## Pinout

{% include figure.html src="images/pinout.png" caption="Pinout" caption_prefix="Fig 2:" width="60%" %}

| Pin | Function | Description |
| --- | -------- | ----------- |
| VCC | Power    | Supplies +5 V |
| GND | Ground   | Common ground |
| OUT | Output   | Goes HIGH when ... |

## Wiring

| Component pin | Arduino pin |
| ------------- | ----------- |
| VCC           | 5V          |
| GND           | GND         |
| OUT           | D2          |

{% include figure.html src="images/wiring.png" alt="Wiring diagram" caption="Wiring diagram" %}

## Example Code

```arduino
void setup() {
  // runs once
}

void loop() {
  // runs forever
}
```
{: data-filename="example.ino"}
