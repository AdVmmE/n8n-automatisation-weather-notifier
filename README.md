# n8n Weather-to-Telegram Automation

An automated workflow for n8n that fetches daily weather updates from OpenWeatherMap and sends a formatted, emoji-rich summary to Telegram every morning.

## 📂 File Structure

```text
n8n-weather-project/
├── .gitignore
├── format_weather.js          # JavaScript logic for the Function node
├── README.md                  # Project documentation
└── weather_notification.json  # Workflow JSON template for n8n
```

## 🚀 Features

- **Daily Schedule**: Runs automatically every morning (default: 8:00 AM).
- **Smart Formatting**: Converts Kelvin to Celsius and selects emojis based on weather conditions.
- **Instant Delivery**: Pushes updates directly to your Telegram chat.
- **Customizable**: Easy to adjust city, time, or message format.

## 🛠️ Node Functions

| Node type | Name | Description |
| :--- | :--- | :--- |
| **Schedule Trigger** | `Schedule Trigger` | Initiates the workflow daily at a set time. |
| **OpenWeatherMap** | `OpenWeatherMap` | Fetches current weather data for a specified city. |
| **Function** | `Format Weather` | Processes raw JSON, performs unit conversion, and builds the message string. |
| **Telegram** | `Telegram` | Sends the final formatted text message to a user or group. |

## ⚙️ Setup Instructions

### 1. Prerequisites
- An active [n8n](https://n8n.io/) instance (Self-hosted or Cloud).
- **OpenWeatherMap API Key**: Sign up [here](https://openweathermap.org/api).
- **Telegram Bot Token**: Create a bot via [@BotFather](https://t.me/BotFather).

### 2. Import Workflow
1. Open your n8n dashboard.
2. Create a new workflow.
3. Click the **three dots** in the top right corner > **Import from File**.
4. Select `weather_notification.json`.

### 3. Configure Credentials
- **OpenWeatherMap Node**: Add your API Key.
- **Telegram Node**: Add your Bot Token and Chat ID.

### 4. Logic Setup (Optional)
The logic is embedded in the JSON, but you can view or modify the source in `format_weather.js`.
To apply changes:
1. Edit `format_weather.js`.
2. Copy the code.
3. Paste it into the "Code" field of the **Format Weather** node in n8n.

## 📸 Workflow Preview

### Workflow Topology
This is the visual representation of the n8n workflow nodes:

![n8n Workflow Topology](./assets/image.png)

### Telegram Notification
Here is an example of what the message looks like in Telegram:

![Telegram Notification](./assets/image%20copy.png)

## 🕹️ How to Use

1. **Activate the Bot**: Open Telegram and start a conversation with your bot (click `Start`).
2. **Run Workflow**:
    - **Manual**: In n8n, click **Execute Workflow** to test immediately.
    - **Automatic**: Ensure the workflow is **Active**. It will run automatically at the scheduled time (default 8:00 AM).
3. **Receive Update**: Check your Telegram chat. You should receive a formatted weather update with emojis! 🌤️

---

*Ready to deploy! Happy automating.* 🤖
