# Contributing to AI Background Removal

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Code of Conduct

Please be respectful and considerate in all interactions. We're all here to build something great together.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Screenshots** (if applicable)
- **System information** (Windows version, app version)
- **Log files** from `%APPDATA%\ai-background-removal\logs\`

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Use case** - why would this be useful?
- **Proposed solution** (if you have one)
- **Alternatives considered**

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Follow the code style** - we use ESLint and TypeScript
3. **Test your changes** thoroughly
4. **Update documentation** if needed
5. **Write clear commit messages**
6. **Submit the PR** with a clear description

#### Pull Request Process

1. Update the README.md with details of changes if applicable
2. Update the CHANGELOG.md following the existing format
3. The PR will be merged once it has been reviewed and approved

## Development Setup

See the [Development section](README.md#-development) in README.md for setup instructions.

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Prefer interfaces over types when possible
- Use meaningful variable and function names
- Add JSDoc comments for public APIs

### React

- Use functional components with hooks
- Keep components small and focused
- Use proper React keys for lists
- Follow React best practices

### Styling

- Use CSS variables for theming
- Follow Windows 11 Fluent Design principles
- Ensure responsive design
- Test on different screen sizes

### Git Commits

Follow conventional commits format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:
```
feat(ui): add dark mode support
fix(processing): handle edge case for transparent PNGs
docs(readme): update installation instructions
```

## Testing

- Test on Windows 11 (primary target)
- Test with various image formats and sizes
- Test error conditions and edge cases
- Verify performance with large batches

## Questions?

Feel free to open an issue for questions or join our discussions.

Thank you for contributing! 🎉
