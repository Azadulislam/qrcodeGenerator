# QR Code Generator

A modern, responsive QR code generator built with Vue.js, Tailwind CSS, and PrimeVue. Generate QR codes for URLs, PDF files, and vCard contact information with a beautiful, user-friendly interface.

## Features

- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS and PrimeVue components
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🔄 **Live Preview** - Real-time QR code generation as you type
- 📥 **Multiple Formats** - Download QR codes as PNG or SVG files
- 🏷️ **Tab System** - Organized interface with tabs for different QR code types

## QR Code Types

### 1. URL QR Code
- Generate QR codes for website links
- Perfect for sharing URLs quickly

### 2. PDF QR Code
- Upload PDF files and generate QR codes
- Ideal for document sharing

### 3. vCard QR Code
- Create contact QR codes with:
  - Name (First & Last)
  - Phone number
  - Email address
  - Company
  - Address

## Technologies Used

- **Vue.js 3** - Progressive JavaScript framework
- **Tailwind CSS** - Utility-first CSS framework
- **PrimeVue** - Rich UI component library
- **QRCode Vue3** - QR code generation library
- **Vite** - Fast build tool and dev server

## Getting Started

### Prerequisites

- Node.js (version 20.19.0 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd QrCodeGenerator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

1. **Select a Tab** - Choose between URL, PDF, or vCard tabs
2. **Fill in the Form** - Enter the required information
3. **View Live Preview** - See the QR code update in real-time
4. **Download** - Save the QR code as PNG or SVG format

## Project Structure

```
src/
├── App.vue              # Main application component
├── main.js              # Application entry point
├── assets/
│   └── main.scss        # Global styles and Tailwind imports
└── router/
    └── index.js         # Vue Router configuration
```

## Customization

### Styling
- Modify `src/assets/main.scss` for custom styles
- Update `tailwind.config.js` for theme customization

### Adding New QR Code Types
1. Add a new tab in the TabView component
2. Create form fields for the new type
3. Add logic to generate the appropriate QR code data
4. Update the `updateQRCode` function

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.
