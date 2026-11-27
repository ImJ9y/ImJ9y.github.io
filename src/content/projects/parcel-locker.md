---
title: Smart Parcel Locker
context: Embedded Systems, Santa Clara University · Team of two · In progress
date: 2026-11-10
end: present
tech: [C, FreeRTOS, STM32 Cortex-M4, NFC, Time-of-flight sensor, WiFi]
repo: https://github.com/ImJ9y/Secure-Parcel-Dropbox-Two-Factor-Access-on-STM32-with-FreeRTOS
---
A secure parcel locker on an STM32 Cortex-M4 running FreeRTOS. It detects packages with a time-of-flight sensor and unlocks with an NFC phone token. I own the RTOS architecture and bring-up, the WiFi link to the phone, lock and alarm control, and robustness (watchdog, per-state timeouts, I2C error recovery), plus power tuning with tickless idle.
