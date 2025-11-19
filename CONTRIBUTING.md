# Contributing to AI Face Aging Progression

Thank you for your interest in contributing!

## Development Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Git
- Windows 10/11 (for Windows-specific testing)

### Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-face-aging-progression
```

2. Install dependencies:
```bash
# On Windows
install-dependencies.bat

# On Linux/Mac
npm install
cd python-backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate.bat
pip install -r requirements.txt
```

3. Start development:
```bash
# On Windows
start-dev.bat

# On Linux/Mac
npm run dev
```

## Project Structure

```
ai-face-aging-progression/
├── src/
│   ├── main/           # Electron main process
│   ├── renderer/       # React frontend
│   └── preload/        # Electron preload scripts
├── python-backend/     # FastAPI backend
├── resources/          # Application resources
├── models/            # AI models
└── build/             # Build output
```

## Code Style

- **TypeScript/JavaScript**: Follow ESLint configuration
- **Python**: Follow PEP 8
- **Commits**: Use conventional commit messages

## Testing

```bash
# Run tests
npm test

# Python tests
cd python-backend
pytest
```

## Building

```bash
# Development build
npm run build

# Production package
npm run package

# Windows installer
npm run dist:win
```

## Pull Requests

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Questions?

Open an issue for any questions or problems!
