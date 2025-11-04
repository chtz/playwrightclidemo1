# Quick Start Guide

## Installation

```bash
cd /Users/chrigi/git/playwrightcli
npm install
npx playwright install chromium
```

## Usage

### Basic Usage

```bash
node index.js <email> <password>
```

### Example - Failed Login

```bash
node index.js test@example.com wrongpassword
```

Output:
```
login failed
```

### Example - Successful Login

```bash
node index.js your@email.com yourpassword
```

Output:
```
[Text content of the first h2 element on the logged-in page]
```

## Testing

The CLI has been tested and works correctly for:
- ✅ Missing arguments (shows usage message)
- ✅ Invalid credentials (outputs "login failed")
- ✅ Headless browser operation (no visible window)
- ✅ Clean stdout output (suitable for piping)

To test with valid credentials, you'll need to use actual working credentials for https://devdroopbox.unliked.in

## Exit Codes

- `0` - Success (either logged in or login failed message displayed)
- `1` - Error (missing arguments or unexpected error)

