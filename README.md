# PlaywrightCLI

A command-line tool that uses Playwright to remotely control a web application in headless mode and extract information.

## Features

- Headless Chrome browser automation
- Command-line interface for easy integration into scripts
- Clean output suitable for piping to other tools
- Automated login with credential validation
- Extracts information from logged-in pages
- Error handling for failed login attempts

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
3. Fill in the login form with the provided credentials
4. Attempt to log in
5. If login succeeds: extract and print the text of the first h2 element on the page
6. If login fails: print "login failed" to stdout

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

### Successful Login
If the login is successful, the tool will output the text content of the first h2 element found on the page after logging in.

```bash
node index.js valid@email.com validpassword
# Output: [Content of first h2 element]
```

### Failed Login
If the login fails (invalid credentials or timeout), the tool will output:

```bash
node index.js invalid@email.com wrongpassword
# Output: login failed
```

### Piping Output
The clean output makes it suitable for piping to other tools:

```bash
playwrightcli user@example.com password | grep "pattern"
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

## How It Works

1. **Browser Launch**: Starts a headless Chromium browser
2. **Navigation**: Opens https://devdroopbox.unliked.in
3. **Form Filling**: Fills in the email and password fields with provided credentials
4. **Login Attempt**: Clicks the login button
5. **Result Detection**: Waits up to 2 seconds for either:
   - A "Logout" button (indicates successful login)
   - An error message "invalid email or password" (indicates failed login)
6. **Data Extraction**: If login succeeds, extracts the text from the first h2 element
7. **Output**: Prints either the extracted data or "login failed" to stdout

## Future Enhancements

- Extract additional information from the logged-in page
- Add configuration file support
- Add more command-line options (e.g., custom URLs, selectors)
- Support for different output formats (JSON, CSV)
- Multi-page navigation and data extraction

