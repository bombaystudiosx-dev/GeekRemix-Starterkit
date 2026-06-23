# Contributing to GeekRemix-Starterkit

Thank you for your interest in contributing! This document outlines how to contribute to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/GeekRemix-Starterkit.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature`

## Development

### Running the Project

```bash
# Start development server
npm run start

# Run on web
npm run web

# Run on iOS/Android simulators
npm run ios
npm run android
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## Code Style

- Use TypeScript for all new code
- Follow the existing code patterns
- Keep components small and focused
- Use meaningful names
- Write no unnecessary comments

## Commit Messages

Follow conventional commits:

```
feat: Add new feature
fix: Fix a bug
refactor: Refactor existing code
docs: Update documentation
test: Add or update tests
```

## Pull Request Process

1. Update your branch: `git pull origin main`
2. Make your changes
3. Run type checking and linting
4. Commit with a clear message
5. Push to your fork
6. Create a pull request with a descriptive title and body

## What We're Looking For

- Bug fixes with clear descriptions
- New components following existing patterns
- Documentation improvements
- Performance optimizations
- Accessibility enhancements

## What We Don't Accept

- Large structural changes without discussion
- New required dependencies without justification
- Removal of features without clear rationale
- Changes to the license or core philosophy

## Questions?

- Open a discussion for questions or ideas
- Check existing issues and pull requests first
- Be respectful and constructive

## License

By contributing, you agree your code is licensed under the MIT License.
