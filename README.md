# PlaywrightCLI

A command-line tool that uses Playwright to remotely control a web application in headless mode and extract information.

## Features

- Headless Chrome browser automation
- Command-line interface for easy integration into scripts
- Clean output suitable for piping to other tools
- First version extracts placeholder text from login form

## Installation

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install chromium
```

## Usage

Run the CLI tool with the following syntax:

```bash
node index.js <loginname> <password>
```

### Example

```bash
node index.js myusername mypassword
```

This will:
1. Launch a headless Chrome browser
2. Navigate to https://devdroopbox.unliked.in
3. Extract the placeholder attribute from the email input field
4. Print the placeholder value to stdout

### As a Global Command

You can also install the tool globally to use it as a command:

```bash
npm install -g .
```

Then run it directly:

```bash
playwrightcli <loginname> <password>
```

### Local Installation (Alternative)

Link it locally for development:

```bash
npm link
```

Then use:

```bash
playwrightcli <loginname> <password>
```

## Output

The tool outputs only the extracted information to stdout, making it suitable for piping:

```bash
playwrightcli user pass | grep "email"
```

## Error Handling

- If the required arguments are not provided, the tool will display a usage message
- If the web page cannot be loaded or the element is not found, an error message will be displayed
- The tool exits with status code 1 on errors, 0 on success

## Requirements

- Node.js (version 14 or higher recommended)
- npm
- Internet connection to download Playwright browsers

## Project Structure

```
playwrightcli/
├── index.js       # Main CLI script
├── package.json   # Project configuration and dependencies
└── README.md      # This file
```

## Future Enhancements

- Implement actual login functionality
- Extract additional information from the logged-in page
- Add configuration file support
- Add more command-line options (e.g., custom URLs, selectors)

