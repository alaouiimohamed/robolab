from machine import Pin, PWM, time_pulse_us
import time

trig = Pin(5, Pin.OUT)
echo = Pin(18, Pin.IN)
led = Pin(23, Pin.OUT)
buzzer = PWM(Pin(19))
buzzer.duty_u16(0)

LIMIT = 20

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


def alarm(on):
    if on:
        led.on()
        buzzer.freq(1000)
        buzzer.duty_u16(32768)
    else:
        led.off()
        buzzer.duty_u16(0)


while True:
    d = measure_cm()
    if 0 < d < LIMIT:
        print("ALARM!", round(d), "cm")
        alarm(True)
    else:
        alarm(False)
    time.sleep(0.2)
