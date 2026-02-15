
# ☁️ Smart Environment & Airflow Control System (CPS Project)

[![Deploy with Vercel](https://vercel.com/button)](https://smart-environment-control-system.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A professional-grade IoT dashboard for real-time environmental monitoring and remote servo control. Built for the Cyber-Physical Systems (CPS) final project.

**🚀 Live Demo:** [https://smart-environment-control-system.vercel.app/](https://smart-environment-control-system.vercel.app/)

---

## 📸 Screenshots

| **Dashboard (Light)** | **Dashboard (Dark)** |
|:---:|:---:|
| <img src="assets/dashboard-light.png" alt="Dashboard Light" width="500" /> | <img src="assets/dashboard-dark.png" alt="Dashboard Dark" width="500" /> |


---

## ✨ Features

- **Real-time Monitoring**: Live temperature and humidity updates every 3 seconds.
- **Interactive Visualization**: Smooth area charts with gradient fills using `Recharts`.
- **Smart Airflow Control**: Remote control of a servo motor (0°, 90°, 180°) via Supabase commands.
- **Responsive Design**: Fully optimizing layout for Mobile, Tablet, and Desktop screens.
- **Dark Mode**: Sleek UI with toggleable light/dark themes.
- **Historical Data**: View trends over time with auto-scaling y-axes.

---

## 🛠 Tech Stack

### **Frontend**
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: React Hooks + Supabase Realtime
- **Charts**: Recharts

### **Backend & IoT**
- **Database**: Supabase (PostgreSQL)
- **Hardware**: ESP32 Dev Module
- **Sensors**: DHT22 (Temp/Hum), SG90 Servo motor
- **Communication**: HTTP REST API / WebSocket

---

## 🔌 Circuit Diagram

**Connections:**
- **DHT22**: Pin 4 (Data)
- **Servo**: Pin 18 (PWM)
- **VCC/GND**: 3.3V/GND


---

## 💾 Firmware (ESP32)

The firmware code is located in [`firmware/esp32_firmware.ino`](firmware/esp32_firmware.ino).

### **Setup Instructions:**
1. Install [Arduino IDE](https://www.arduino.cc/en/software).
2. Install `ESP32` board manager.
3. Install libraries: `DHT sensor library`, `Adafruit Unified Sensor`.
4. Update `ssid`, `password`, and `supabaseUrl` in the `.ino` file.
5. Flash to ESP32.

---

## 🚀 Getting Started (Web)

1. **Clone the repo:**
   ```bash
   git clone https://github.com/yourusername/smart-environment-control.git
   cd smart-environment-control
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create `.env.local` and add your Supabase keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run local server:**
   ```bash
   npm run dev
   ```

---

## 📊 Database Schema

### Table: `sensor_data`
| Column | Type | Description |
|---|---|---|
| id | bigint | Primary Key |
| temperature | float | Temperature in Celsius |
| humidity | float | Relative Humidity % |
| created_at | timestamp | Auto-generated timestamp |

### Table: `device_commands`
| Column | Type | Description |
|---|---|---|
| id | bigint | Primary Key |
| servo_angle | int | Target angle (0, 90, 180) |
| created_at | timestamp | Command timestamp |

---

## 👨‍💻 Author

Built with ❤️ for CPS Project.
