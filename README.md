# 🌿 Plant Care Tracker

A beautiful and intuitive web application to help you track and care for your indoor plants. Never forget to water your plants again!

![Plant Care Tracker](https://img.shields.io/badge/React-19.2.0-61dafb?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.18-38bdf8?style=flat&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?style=flat&logo=vite)

## ✨ Features

- 🪴 **Plant Management** - Add, edit, and delete plants with ease
- 💧 **Watering Tracker** - Track watering history and schedules for each plant
- 🔔 **Smart Notifications** - Get in-app reminders for plants that need watering
- 📊 **Plant Status** - Visual indicators (Healthy, Thirsty, Overdue) for plant health
- 💾 **Local Storage** - All your data is saved locally in your browser
- 🎨 **Beautiful Design** - Organic, nature-inspired UI with custom color palette
- 📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile devices

## 🎯 Plant Status System

The app automatically calculates plant status based on watering frequency:

- **🌱 Healthy** - Plant is well-watered (0-80% of watering interval)
- **⚠️ Thirsty** - Plant needs water soon (80-100% of watering interval)
- **🚨 Overdue** - Plant is past its watering date (>100% of watering interval)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd plant-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📦 Tech Stack

### Core
- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool and dev server

### Styling
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **Custom Design System** - Organic color palette (Parchment, Forest, Sage, Terracotta, Amber)
- **Lucide React** - Beautiful icon library

### Utilities
- **date-fns** - Modern date utility library
- **localStorage API** - Client-side data persistence

## 🎨 Design System

### Color Palette

- **Parchment** - Neutral backgrounds (#FAF7F2 - #6D5F48)
- **Forest** - Primary/dark colors (#F3F6F1 - #1A3409)
- **Sage** - Success/secondary (#F5F7F5 - #313E31)
- **Terracotta** - Accent/warning (#FDF5F3 - #5E3421)
- **Amber** - Warning/info (#FDF8F0 - #653C27)

### Typography

- **Display Font** - Playfair Display (headings)
- **Body Font** - DM Sans (body text)

## 📁 Project Structure

```
plant-tracker/
├── public/
│   ├── favicon.svg          # Custom plant-themed favicon
├── src/
│   ├── components/         # React components
│   │   ├── Dashboard.tsx   # Main dashboard
│   │   ├── Header.tsx      # App header
│   │   ├── NotificationBanner.tsx  # Watering reminders
│   │   ├── PlantCard.tsx   # Individual plant display
│   │   ├── PlantForm.tsx   # Add/edit plant form
│   │   ├── PlantGrid.tsx   # Grid layout for plants
│   │   ├── PlantStatusBadge.tsx  # Status indicator
│   │   └── modals/        # Modal components
│   │       ├── AddPlantModal.tsx
│   │       ├── DeleteConfirmModal.tsx
│   │       ├── EditPlantModal.tsx
│   │       ├── Modal.tsx  # Base modal wrapper
│   │       └── WateringHistoryModal.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── usePlants.ts   # Plant data management
│   │   └── usePlantStatus.ts  # Status calculation
│   ├── types/             # TypeScript types
│   │   └── plant.ts       # Plant-related types
│   ├── utils/             # Utility functions
│   │   └── plantStatus.ts # Status calculations
│   ├── App.tsx            # Root component
│   ├── main.tsx           # App entry point
│   └── index.css          # Global styles & theme
├── index.html             # HTML template
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind config
└── vite.config.ts         # Vite config
```

## 💡 Usage

### Adding a Plant

1. Click the "Add Plant" button
2. Enter plant name, species, and watering frequency (in days)
3. Click "Add Plant" to save

### Watering a Plant

1. Find your plant in the grid
2. Click the "Water Now" button
3. The watering history is automatically updated

### Viewing Watering History

1. Click the "History" button on any plant card
2. View all past watering events with timestamps

### Editing a Plant

1. Click the "Edit" button on a plant card
2. Modify the plant details
3. Click "Save Changes"

### Deleting a Plant

1. Click the "Delete" button on a plant card
2. Confirm the deletion in the modal

## 🔔 Notifications

The app displays in-app banner notifications when plants need watering:

- Appears automatically on app load
- Shows separate lists for "Overdue" and "Due Today" plants
- Dismissible with X button
- Re-appears on page refresh if plants still need water
- Automatically updates when you water plants

## 💾 Data Persistence

All plant data is stored in your browser's localStorage:

- Survives page refreshes
- No server or account required
- Data stays private on your device
- Clear browser data to reset

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made for plant lovers