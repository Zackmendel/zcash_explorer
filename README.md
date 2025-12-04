# Zcash Explorer 🛡️✨

> **The Modern, Privacy-First Block Explorer for the Zcash Ecosystem.**

![Zcash Explorer Banner](/images/zcash_app_1.png)

## 🚀 Overview

**Zcash Explorer** is a next-generation blockchain explorer designed to provide deep insights into the Zcash network while strictly adhering to privacy-first principles. Built for the **Zcash Data & Analytics** hackathon track, this project bridges the gap between transparent data accessibility and shielded transaction privacy.

Unlike traditional explorers that only show public data, Zcash Explorer adopts a **Hybrid Architecture**:
1.  **Web Explorer**: A beautiful, high-performance web dashboard for analyzing transparent (t-addr) transactions, network statistics, and miner activity using the Bitquery API.
2.  **Shielded Viewer Integration**: A dedicated portal to download and interface with our local desktop application, allowing users to view **shielded (z-addr)** transactions entirely client-side without ever exposing their viewing keys to the web.

---

## 🏆 Hackathon Tracks & Bounties

This project is submitted primarily for the **Gemini Bounty** and **Zcash Data & Analytics** track.

### 🎯 Gemini Bounty: Advanced Zcash Block Explorer
* **Goal**: "Build an advanced Zcash block explorer that empowers users to view their own shielded transactions without compromising privacy."
* **Our Solution**: We solved the "client-side" privacy challenge by decoupling the shielded viewer. Instead of asking users to paste sensitive Unified Full Viewing Keys (UFVK) into a browser (which carries security risks), we provide a seamless on-ramp to a local, Rust-based desktop viewer. This ensures keys **never** leave the user's device, meeting the highest standard of "cypherpunk" security.

### 📊 Zcash Data & Analytics
* **Goal**: "Develop applications that enable analysis of Zcash related data creating meaningful insights."
* **Our Solution**: The web explorer features advanced visualization including:
    *   **Money Flow Graphs**: Interactive node-based graphs to visualize fund movements.
    *   **Activity Charts**: Dual-axis charts comparing transaction volume vs. fees.
    *   **Miner Distribution**: Real-time leaderboards of top mining pools.

---

## ✨ Key Features

### 🎨 Zcash Gold Theme & Glassmorphism
A completely rebranded UI featuring the signature **Zcash Gold (#F4B728)** palette. The interface uses modern glassmorphism effects, smooth transitions, and a responsive dark mode to provide a premium user experience.

### 🔍 Advanced Address Inspector
Enter any transparent address to see:
*   **Total Balance & Flow**: Instantly see total received/sent amounts.
*   **Interactive Charts**: Visualize transaction history over time.
*   **Transaction Table**: Detailed breakdown of inputs, outputs, and fees.

### 🌐 Network Intelligence
Real-time dashboard showing:
*   **Latest Blocks & Transactions**: Live feed of network activity.
*   **Fee Analytics**: Track average transaction fees and block sizes.
*   **Top Miners**: Identify which pools are securing the network.

### 🔒 Privacy-Centric Shielded Viewer
A dedicated page educating users on how to view shielded transactions securely. It promotes the "Local-First" approach, guiding users to download the desktop companion app for managing their private transaction history.

---

## 🛠️ Tech Stack

*   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Data Fetching**: [Bitquery GraphQL API](https://bitquery.io/)
*   **Visualization**: [Recharts](https://recharts.org/) & [React Flow](https://reactflow.dev/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Theming**: `next-themes` for seamless Dark/Light mode switching.

---

## ⚡ Getting Started

### Prerequisites
*   Node.js 18+
*   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/zcash-explorer.git
    cd zcash-explorer
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🔮 Future Roadmap

*   **WASM Integration**: Explore compiling `librustzcash` to WASM to allow limited shielded viewing directly in the browser (with strict security warnings).
*   **Cross-Chain Analytics**: Integrate data from other privacy chains (like Monero or Namada) for comparative analytics.
*   **Wallet Connect**: Allow users to connect Zashi or other wallets to high level analytics from the explorer.

---

## 📜 License

This project is open-source and available under the MIT License.

---

*Built with 💛 for the Zcash Community.*
