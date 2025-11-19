# AI Face Aging Progression

A production-ready Windows 11 desktop application for AI-powered face aging progression. Built with Electron, React, TypeScript, and Python FastAPI.

![Windows 11](https://img.shields.io/badge/Windows-11-0078D6?style=for-the-badge&logo=windows&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)

## Features

- **Modern Windows 11 UI**: Beautiful, fluent design that feels native to Windows 11
- **AI-Powered Aging**: Advanced algorithms to simulate facial aging progression
- **Easy to Use**: Simple drag-and-drop interface with real-time preview
- **Age Range**: Support for ages 18-80 years
- **High Quality**: Maintains image quality throughout processing
- **Offline Capable**: Works without internet connection
- **Production Ready**: Professional packaging with installer and portable versions

## Screenshots

[Screenshots would go here]

## System Requirements

### Minimum
- **OS**: Windows 10 (64-bit) or Windows 11
- **Processor**: Intel Core i3 or equivalent
- **RAM**: 4 GB
- **Storage**: 500 MB available space
- **Display**: 1280x720 resolution

### Recommended
- **OS**: Windows 11 (64-bit)
- **Processor**: Intel Core i5 or equivalent
- **RAM**: 8 GB
- **Storage**: 1 GB available space
- **Display**: 1920x1080 resolution

## Installation

### For Users

1. Download the latest release from the [Releases](https://github.com/yourusername/ai-face-aging-progression/releases) page
2. Choose your preferred installation method:
   - **Installer**: `AI-Face-Aging-1.0.0-x64.exe` (Recommended)
   - **Portable**: `AI-Face-Aging-1.0.0-portable.exe` (No installation required)
3. Run the downloaded file
4. Follow the installation wizard (installer version only)
5. Launch the application from your Start Menu or Desktop

### For Developers

#### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and npm
- [Python](https://www.python.org/) 3.8+
- [Git](https://git-scm.com/)
- Windows 10/11

#### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-face-aging-progression.git
   cd ai-face-aging-progression
   ```

2. **Install dependencies** (Windows)
   ```bash
   install-dependencies.bat
   ```

   Or manually:
   ```bash
   # Install Node.js dependencies
   npm install

   # Setup Python environment
   cd python-backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Start development** (Windows)
   ```bash
   start-dev.bat
   ```

   Or manually:
   ```bash
   # Terminal 1: Start Python backend
   cd python-backend
   venv\Scripts\activate
   python main.py

   # Terminal 2: Start Electron app
   npm run dev
   ```

## Usage

1. **Launch the application**
2. **Select an image**: Click "Select Image" and choose a face photo
3. **Adjust target age**: Use the slider to set the desired age (18-80 years)
4. **Generate**: Click "Generate Aged Face" to process
5. **Save result**: Click "Save Result" to export the aged image
6. **Reset**: Click "Reset" to start over with a new image

### Tips for Best Results
- Use clear, front-facing photos
- Ensure good lighting in the original image
- Higher resolution images produce better results
- Works best with ages between 20-70

## Building from Source

### Development Build
```bash
npm run build
```

### Package for Windows
```bash
# Create installer and portable version
npm run package

# Or use the batch script
build-windows.bat
```

Build outputs will be in the `build/` directory:
- `AI Face Aging-1.0.0-x64.exe` - NSIS installer
- `AI Face Aging-1.0.0-portable.exe` - Portable executable
- `AI Face Aging-1.0.0-win.zip` - Zipped application

## Project Structure

```
ai-face-aging-progression/
├── src/
│   ├── main/                   # Electron main process
│   │   ├── main.ts            # Application entry point
│   │   └── preload.ts         # Preload scripts
│   └── renderer/              # React frontend
│       ├── components/        # React components
│       ├── styles/           # CSS styles
│       ├── App.tsx           # Main app component
│       └── index.tsx         # Renderer entry point
├── python-backend/            # Python FastAPI backend
│   ├── main.py               # FastAPI server
│   ├── requirements.txt      # Python dependencies
│   └── README.md            # Backend documentation
├── resources/                 # Application resources
│   └── icon.ico              # App icon
├── models/                    # AI model files
├── build/                     # Build output (generated)
├── dist/                      # Distribution files (generated)
├── package.json              # Node.js configuration
├── tsconfig.json             # TypeScript configuration
├── webpack.*.config.js       # Webpack configurations
├── build-windows.bat         # Windows build script
├── install-dependencies.bat  # Dependency installation script
├── start-dev.bat            # Development startup script
└── README.md                # This file
```

## Technology Stack

### Frontend
- **Electron**: Desktop application framework
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Webpack**: Module bundler
- **CSS3**: Modern styling

### Backend
- **Python 3.8+**: Backend runtime
- **FastAPI**: Modern web framework
- **Pillow**: Image processing
- **NumPy**: Numerical computations
- **SciPy**: Scientific algorithms

### Build Tools
- **Electron Builder**: Application packaging
- **NSIS**: Windows installer creation
- **ts-loader**: TypeScript compilation
- **Webpack Dev Server**: Development server

## API Documentation

The Python backend provides a REST API on `http://localhost:8000`

### Endpoints

#### Health Check
```http
GET /health
```

Response:
```json
{
  "status": "healthy",
  "service": "ai-face-aging"
}
```

#### Process Image
```http
POST /process
Content-Type: application/json

{
  "image": "base64_encoded_image_data",
  "target_age": 50
}
```

Response:
```json
{
  "processed_image": "base64_encoded_result",
  "target_age": 50,
  "message": "Image processed successfully"
}
```

Interactive API docs: http://localhost:8000/docs

## Development

### Available Scripts

```bash
# Development
npm run dev              # Start development mode
npm run dev:renderer     # Start renderer dev server
npm run dev:main        # Build main process in watch mode

# Building
npm run build           # Build production version
npm run build:main      # Build main process
npm run build:renderer  # Build renderer process

# Packaging
npm run package         # Package for current platform
npm run package:dir     # Package without installer
npm run dist           # Build and create distributables
npm run dist:win       # Build Windows distributables

# Utilities
npm run clean          # Clean build artifacts
npm start              # Start built application
```

### Python Backend Scripts

```bash
# Activate virtual environment
cd python-backend
venv\Scripts\activate     # Windows
source venv/bin/activate  # Linux/Mac

# Run server
python main.py

# Install new dependencies
pip install package-name
pip freeze > requirements.txt
```

## Configuration

### Environment Variables

Copy `.env.example` to `.env` and customize:

```env
NODE_ENV=production
LOG_LEVEL=info
PYTHON_HOST=127.0.0.1
PYTHON_PORT=8000
MODEL_PATH=./models
MODEL_TYPE=algorithmic
```

### Electron Builder

Configuration is in `package.json` under the `build` key. Customize:
- Application ID
- Product name
- Icons
- File associations
- Build targets

## Troubleshooting

### Application won't start
- Ensure Python is installed and in PATH
- Check that all dependencies are installed: `npm install`
- Try rebuilding: `npm run clean && npm run build`

### Backend connection errors
- Verify Python backend is running on port 8000
- Check firewall settings
- Review logs in `%APPDATA%/ai-face-aging/logs`

### Build failures
- Clear node_modules: `rm -rf node_modules && npm install`
- Update dependencies: `npm update`
- Check Node.js version: `node --version` (should be 18+)

### Image processing issues
- Ensure image is in supported format (JPG, PNG, BMP, GIF)
- Try smaller image sizes
- Check that SciPy is installed: `pip show scipy`

## Performance Optimization

For better performance:
1. Use SSD storage
2. Allocate more RAM to the application
3. Close unnecessary background applications
4. Use images under 5MB for faster processing

## Future Enhancements

- [ ] Integration with pre-trained deep learning models (SAM, Age-cGAN)
- [ ] Batch processing multiple images
- [ ] Custom aging parameters (wrinkles, hair color, etc.)
- [ ] Before/After comparison slider
- [ ] Export to multiple formats
- [ ] GPU acceleration support
- [ ] Video aging progression
- [ ] Cloud processing option

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Electron team for the amazing framework
- React team for the UI library
- FastAPI for the excellent Python framework
- All open-source contributors

## Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/ai-face-aging-progression/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/ai-face-aging-progression/discussions)
- **Email**: support@example.com

## Changelog

### Version 1.0.0 (2025-01-19)
- Initial release
- Windows 11 support
- Basic aging algorithm
- Modern UI
- Offline capability
- NSIS installer
- Portable version

---

**Made with ❤️ for Windows 11**

*Note: This application uses algorithmic aging effects. For production use with deep learning models, integrate trained models in the `models/` directory and update the backend processing logic.*
