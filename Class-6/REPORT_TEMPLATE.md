# Lab 1 report

Copy this file to `REPORT.md` and replace every line in italics. Keep it short: one page is plenty.

## 1. The tool

*What does it do, in two sentences? What does its structured output look like? Which model?*

## 2. The eval set

*How many examples, and how many in Bangla or Banglish? How did you choose them? Which hard cases did you
include on purpose, and why? Did you find any examples where the right label was unclear? What did you decide?*

## 3. Results, first version

| Version | Fully correct | Slice 1 | Slice 2 | Cost per correct answer |
|---|---|---|---|---|
| v1 | *x / n* | *x / n* | *x / n* | *$...* |

*Paste or describe your confusion matrix, if you have one. What does it tell you?*

## 4. Error analysis

| Category | Count | Example (id and input) | Root cause |
|---|---|---|---|
| *biggest category* | *n* | *...* | *...* |
| *next category* | *n* | *...* | *...* |

*Anything surprising when you read the failures?*

## 5. The improvement

*What one change did you make, and why that one? Paste the diff.*

| Version | Fully correct | Fixed | Broke |
|---|---|---|---|
| v1 | *x / n* | | |
| v2 | *x / n* | *ids* | *ids* |

*For every case that changed, what happened when you ran it three or more times?*

## 6. What I would fix next

*Your next category, and the change you would try. If you think a problem should go to a human instead of
being fixed in the prompt, say so and say why.*
