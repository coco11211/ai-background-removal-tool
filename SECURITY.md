# Security Policy

## Supported Versions

We release patches for security vulnerabilities for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please follow these steps:

### Please DO NOT:
- Open a public GitHub issue
- Disclose the vulnerability publicly before it has been addressed

### Please DO:
1. **Email us** at security@example.com with:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if you have one)

2. **Wait for acknowledgment** - We'll respond within 48 hours

3. **Work with us** - We may need more information to reproduce or understand the issue

### What to Expect

- **Acknowledgment**: Within 48 hours
- **Initial assessment**: Within 1 week
- **Regular updates**: Every week until resolved
- **Public disclosure**: After the fix is released (coordinated with you)

### Security Measures in the App

Our application implements several security measures:

- **No remote code execution**: All code is bundled and signed
- **Content Security Policy**: Strict CSP prevents XSS attacks
- **Context isolation**: Renderer process is isolated from main process
- **No Node integration**: Renderer doesn't have direct Node.js access
- **Secure IPC**: All IPC communication is validated
- **Local processing**: Images never leave your computer
- **No telemetry**: We don't collect user data
- **Auto-updates**: Signed updates via secure channel

### Best Practices for Users

1. **Download only from official sources**
   - GitHub releases
   - Official website

2. **Verify signatures**
   - Check code signing certificate
   - Verify publisher information

3. **Keep updated**
   - Enable auto-updates
   - Check for updates regularly

4. **Report suspicious behavior**
   - Unusual network activity
   - Unexpected file access
   - Performance issues

## Security Acknowledgments

We appreciate security researchers who help keep our users safe. Researchers who responsibly disclose vulnerabilities will be:

- Acknowledged in release notes (if desired)
- Listed in our Hall of Fame
- Eligible for swag (for significant findings)

Thank you for helping keep AI Background Removal secure!
