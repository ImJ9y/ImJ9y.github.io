---
title: Real-Time Firmware on STM32
context: Embedded Systems, Santa Clara University
date: 2026-09-25
when: Fall 2026
tech: [C, FreeRTOS, CMSIS-RTOS, ARM Cortex-M4, SWV trace]
---
An interrupt-driven FreeRTOS temperature monitor that defers interrupt work to a task through a binary semaphore and loses **no readings** while handling alerts. A three-task accelerometer classifier sends each 50-sample window as a single queue item, cutting model wake-ups **50×**. ARM SWV trace caught a serial-port call silently returning `HAL_BUSY` (task runs of just 3.4 µs) and a 100 → 160 ms period drift, which I fixed with `vTaskDelayUntil`.
