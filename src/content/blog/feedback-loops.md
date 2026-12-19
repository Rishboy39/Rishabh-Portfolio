---
title: 'Thinking about feedback loops'
description: 'A simple way to understand how sensors, controllers and actuators work together.'
date: 2026-12-19
tags: ['Engineering', 'Learning']
draft: true
---

One of the concepts behind self-stabilizing robots is the feedback loop. The same idea shows up in everything from a thermostat to a motor controller.

## Measure, compare, act

A feedback system repeatedly measures what is happening, compares it against a desired state, and makes an adjustment. A controller uses that difference to decide how strongly to respond.

For example, a robot trying to stay upright might estimate its angle and command its motors to move in the direction that restores balance. The next sensor measurement reveals how well that correction worked.

## Why the details matter

Measurement noise, delayed feedback, actuator limitations and controller tuning all affect stability. A simple first experiment is to record the measured state and control output, change one parameter at a time, and observe the result.

The process makes an abstract concept concrete: design a small experiment, gather evidence, and improve the next iteration.
