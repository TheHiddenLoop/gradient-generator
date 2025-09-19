# 🎨 OpulenX Gradient Generator

A premium, responsive gradient generator built with React and Tailwind CSS. Create beautiful linear, radial, and conic gradients with an intuitive interface and real-time preview.

## ✨ Features

- **🎯 Three Gradient Types**: Linear, Radial, and Conic gradients
- **🎨 Interactive Color Picker**: Add, remove, and customize color stops
- **📱 Fully Responsive**: Works seamlessly on desktop, tablet, and mobile
- **🌓 Dark Theme**: Premium dark UI with glassmorphism effects
- **📋 One-Click Copy**: Copy CSS code instantly
- **🎛️ Advanced Controls**: Fine-tune angles, positions, and color stops
- **⚡ Real-time Preview**: See changes instantly as you design

## 🚀 Demo

[Live Demo](https://opulenx.vercel.app/)

## 🛠️ Tech Stack

- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Font**: Poppins
- **Build Tool**: Vite
- **Language**: JavaScript

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/opulenx-gradient-generator.git
   cd opulenx-gradient-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Color System

The app uses a premium dark theme with a comprehensive color system:

- **Primary Colors**: Deep blacks and blues for professional look
- **Accent Color**: Premium gold (#f59e0b) for highlights
- **Background Layers**: Multiple background tones for depth
- **Glass Effects**: Modern glassmorphism with backdrop blur
- **Premium Gradients**: Multi-stop gradients for UI elements

## 🏗️ Project Structure

```
src/
├── components/
│   ├── buttons/
│   │   └── Button.jsx
│   ├── progressbar/
│   │   └── ProgressBar.jsx
│   ├── ColorPallet.jsx
│   ├── ColorPalletControl.jsx
│   ├── Conic.jsx
│   ├── GradientControls.jsx
│   ├── Linear.jsx
│   ├── Navbar.jsx
│   ├── PalletCard.jsx
│   ├── Preview.jsx
│   └── Radial.jsx
├── context/
│   └── GradientContext.jsx
├── assets/
├── App.jsx
├── main.jsx
└── index.css
```

## 🎛️ Components Overview

### GradientControls
Main control panel with gradient type selection and color management.

### Preview
Real-time gradient preview with CSS code generation and copy functionality.

### ColorPalletControl
Individual color stop controls with position sliders and color pickers.

### Linear/Radial/Conic
Specific controls for each gradient type with angle and position settings.

## 🎨 Gradient Types

### Linear Gradients
- **Angle Control**: 0-360 degrees with visual slider
- **Color Stops**: Unlimited color stops with position control
- **Real-time Preview**: Instant visual feedback

### Radial Gradients
- **Center Point**: X/Y position controls
- **Shape**: Circle gradients with customizable center
- **Color Distribution**: Multiple color stops with precise positioning

### Conic Gradients
- **Angle Control**: Starting angle adjustment
- **Center Point**: X/Y position for gradient center
- **Color Wheel Effect**: Create beautiful conic color transitions


## 🎯 Usage

1. **Select Gradient Type**: Choose Linear, Radial, or Conic
2. **Add Colors**: Click "Add Color Stop" to add new colors
3. **Adjust Positions**: Use sliders to position color stops
4. **Fine-tune**: Adjust angles and center points as needed
5. **Copy CSS**: Click copy button to get the CSS code


## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
