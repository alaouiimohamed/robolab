from machine import Pin
import time

button = Pin(4, Pin.IN, Pin.PULL_UP)
led = Pin(23, Pin.OUT)

while True:
    if button.value() == 0:
        led.on()
    else:
        led.off()
    time.sleep(0.01)
