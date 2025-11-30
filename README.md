# Aegis

**Enterprise Secure Screen Recording & Audit Dashboard**

Aegis is a specialized dashboard designed for managing, auditing, and analyzing secure screen recordings, specifically targeting enterprise environments running on domestic operating systems (e.g., Kylin, UOS, Deepin).

## 📋 PRD Summary

This Proof of Concept (POC) addresses the critical need for compliance monitoring in secure sectors (government, finance, critical infrastructure). It bridges the gap between desktop-level activity monitoring and centralized auditing.

**Core Objectives:**
*   **Automated Capture:** Trigger-based recording of specific high-value processes/windows.
*   **Security:** Real-time encryption of video chunks and secure transmission.
*   **Auditing:** A modern web interface for searching, playing back, and analyzing user sessions.

## 🚀 App Features

The current application represents the **Web Dashboard** component of the Aegis ecosystem.

### 1. 📊 Executive Dashboard
*   **Live Metrics:** Real-time cards displaying active sessions, storage usage, and upload queue health with trend indicators.
*   **Activity Visualization:** Interactive area chart showing recording session density over time using `Recharts`.
*   **Status Monitoring:** Sidebar indicators for system service health and active node counts.

### 2. 🎬 Session Management
*   **Rich Library:** Grid view of recordings featuring thumbnails, duration, file size, and timestamp data.
*   **Status Tracking:** Color-coded badges for various states: `RECORDING`, `UPLOADING`, `COMPLETED`, and `FAILED`.
*   **Search & Filter:** Instant filtering of recordings by process name, window title, or tags.

### 3. 🤖 AI Compliance Agent (Powered by Gemini)
*   **Intelligent Analysis:** Integrates **Google Gemini 2.5 Flash** to analyze recording metadata.
*   **Auto-Summarization:** Generates risk assessments and compliance summaries based on process names and session duration.
*   **Interactive Q&A:** Auditors can ask natural language questions about specific sessions directly within the video player interface.

### 4. 🎥 Enhanced Video Player
*   **Custom Controls:** Built-in player with play/pause, volume control, and progress tracking.
*   **Integrated Insights:** Split-screen view allowing users to watch playback while reviewing AI-generated compliance notes.
*   **Metadata Overlay:** Persistent display of technical details (Resolution, Process ID) during playback.

### 5. ⚙️ System Configuration
*   **Target Definitions:** Interface to configure which processes (e.g., `wps.exe`, `chrome.exe`) trigger auto-recording.
*   **Performance Tuning:** Controls for capture resolution (720p/1080p/4K), FPS, and chunk segmentation size.
*   **Security Policies:** Toggles for AES-256 encryption, server endpoints (OSS/S3), and auto-purge retention periods.

## 🛠 Tech Stack

*   **Framework:** React 19 (TypeScript)
*   **Styling:** Tailwind CSS
*   **AI Engine:** Google GenAI SDK (`@google/genai`)
*   **Visualization:** Recharts
*   **Icons:** Lucide React

## 📦 Getting Started

1.  **Prerequisites:** Node.js installed.
2.  **Environment:** Ensure `process.env.API_KEY` is available for Gemini integration.
3.  **Run:**
    ```bash
    npm install
    npm start
    ```

---
*Note: This dashboard is the frontend control plane. In a production environment, it interfaces with desktop agents installed on client machines handling the low-level capture and encryption.*