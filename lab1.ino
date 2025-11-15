float V2;

// PINS 

int potPin = A0;
int redPin = 7;
int yellowPin = 5;
int buttonRed = 8;
int buttonYellow = 6;

// VALUES

float potValue;
float dimmer;
int buttonRedVal;
int buttonYellowVal;



void setup() {
  // put your setup code here, to run once:
  Serial.begin(9600);

  // POT AND LEDS
  pinMode(potPin, INPUT);
  pinMode(redPin, OUTPUT);
  pinMode(yellowPin, OUTPUT);

  // BUTTONS
  pinMode(buttonRed, INPUT);
  pinMode(buttonYellow, INPUT);


}

void loop() {
  // put your main code here, to run repeatedly:
  potValue = analogRead(potPin);   // lee el valor del potenciometro

  // BOTONES 
  buttonRedVal = digitalRead(buttonRed);
  buttonYellowVal = digitalRead(buttonYellow);

  // ANALOG TO SPEED  

  dimmer = 0.01 + (potValue / 1023.0) * (0.1 - 0.01); // Convierte el valor analogico a valor digital para graduar la velocidad

  if(buttonRedVal == 0) {
    digitalWrite(redPin, 1);
  }
  else {
    digitalWrite(redPin, 0);
  }

  if(buttonYellowVal == 0) {
    digitalWrite(yellowPin, 1);
  }
  else {
    digitalWrite(yellowPin, 0);
  }

  // SEND JSON STRING

  String jsonString = "{";
  jsonString += "\"potValue\":" + String(dimmer);
  jsonString += ",\"redValue\":" + String(buttonRedVal);
  jsonString += ",\"yellowValue\":" + String(buttonYellowVal);
  jsonString += "}";

  Serial.println(jsonString);  // send data through serial to any device or server who wants to read those data
  
  delay(100);

}
