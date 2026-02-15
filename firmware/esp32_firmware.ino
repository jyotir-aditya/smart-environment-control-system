
#include <WiFi.h>
#include <DHT.h>
#include <HTTPClient.h>

#define DHTPIN 4
#define DHTTYPE DHT22
#define SERVO_PIN 18

const char* ssid = "your_wifi_ssid";        // Replace with your credentials
const char* password = "your_wifi_password"; // Replace with your credentials

const char* supabaseUrl = "your_supabase_url"; // e.g. https://xyz.supabase.co/rest/v1/sensor_data
const char* supabaseKey = "your_supabase_anon_key"; // Replace with key

static int lastAngle = -1;

WiFiServer server(80);
DHT dht(DHTPIN, DHTTYPE);

unsigned long lastSend = 0;

void setup() {
  Serial.begin(115200);
  dht.begin();

  // Initialize Servo
  ledcAttach(SERVO_PIN, 50, 16); 

  WiFi.begin(ssid, password);
  Serial.print("Connecting");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConnected!");
  Serial.println(WiFi.localIP());

  server.begin();
}

int checkServoCommand() {
  HTTPClient http;
  
  // Checking the latest command for servo angle
  String url = String(supabaseUrl).substring(0, String(supabaseUrl).lastIndexOf("/")) + "/device_commands?select=servo_angle&order=id.desc&limit=1";
  
  // Note: Your URL structure in code implies base URL might be without /rest/v1/sensor_data in some contexts, but let's stick to the logic provided.
  // Actually, let's use the explicit URL from your snippet but genericized.
  String commandUrl = "https://your-project-ref.supabase.co/rest/v1/device_commands?select=servo_angle&order=id.desc&limit=1";

  http.begin(commandUrl);
  http.addHeader("apikey", supabaseKey);
  http.addHeader("Authorization", "Bearer " + String(supabaseKey));

  int code = http.GET();

  if (code == 200) {
    String payload = http.getString();
    // Simple parsing logic tailored to Supabase response format [{"servo_angle": 90}]
    // Finds value after : and before }
    int angle = payload.substring(payload.indexOf(":") + 1, payload.indexOf("}")).toInt();
    http.end();
    return angle;
  }

  http.end();
  return -1;
}

void setAngle(int angle) {
  // Servo logic for ESP32 with LEDC
  // Mapping 0-180 to duty cycle range (usually 1638-8192 for 16-bit resolution, 50Hz)
  // Tweaking these values might be necessary for your specific servo
  int duty = map(angle, 0, 180, 1638, 8192);
  ledcWrite(SERVO_PIN, duty);
}

void sendToSupabase(float t, float h) {
  if (WiFi.status() != WL_CONNECTED) return;

  HTTPClient http;
  http.begin(supabaseUrl);

  http.addHeader("Content-Type", "application/json");
  http.addHeader("apikey", supabaseKey);
  http.addHeader("Authorization", String("Bearer ") + supabaseKey);
  http.addHeader("Prefer", "return=minimal");

  String body = "{\"temperature\":" + String(t) + ",\"humidity\":" + String(h) + "}";

  int code = http.POST(body);
  
  Serial.print("Cloud status: ");
  Serial.println(code);

  http.end();
}

void loop() {
  // 🌍 Send to Supabase every 3 sec
  if (millis() - lastSend > 3000) {
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    
    // Check if reading failed
    if (!isnan(t) && !isnan(h)) {
        sendToSupabase(t, h);
    }
    lastSend = millis();
  }

  // Check for servo commands periodically
  if (millis() % 5000 < 50) {
    int angle = checkServoCommand();
    if (angle != -1 && angle != lastAngle) {
      setAngle(angle);
      lastAngle = angle;
      Serial.print("Servo moved to ");
      Serial.println(angle);
    }
  }
  
  // 🌐 Internal Dashboard Server (Optional direct control)
  WiFiClient client = server.available();
  if (client) {
    String request = client.readStringUntil('\r');
    client.flush();

    if (request.indexOf("/LEFT") != -1) setAngle(0);
    if (request.indexOf("/CENTER") != -1) setAngle(90);
    if (request.indexOf("/RIGHT") != -1) setAngle(180);

    float t = dht.readTemperature();
    float h = dht.readHumidity();

    client.println("HTTP/1.1 200 OK");
    client.println("Content-Type: text/html");
    client.println();
    client.println("<html><body>");
    client.println("<h2>ESP32 Dashboard</h2>");
    client.print("Temp: "); client.print(t); client.println("<br>");
    client.print("Humidity: "); client.print(h); client.println("<br><br>");
    client.println("<a href='/LEFT'><button>Close (0)</button></a>");
    client.println("<a href='/CENTER'><button>Half (90)</button></a>");
    client.println("<a href='/RIGHT'><button>Open (180)</button></a>");
    client.println("</body></html>");
    client.stop();
  }
}
