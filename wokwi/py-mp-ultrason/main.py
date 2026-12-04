from machine import Pin, time_pulse_us
import time

trig = Pin(5, Pin.OUT)
echo = Pin(18, Pin.IN)

def measure_cm():
    trig.off()
    time.sleep_us(2)
    trig.on()
    time.sleep_us(10)
    trig.off()
    duration = time_pulse_us(echo, 1, 30000)
    if duration < 0:
        return -1
    return duration * 0.0343 / 2


while True:
    d = measure_cm()
    if d < 0:
        print("Out of range")
    else:
        print("Distance:", round(d, 1), "cm")
    time.sleep(0.5)
