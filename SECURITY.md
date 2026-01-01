# Security Policy

## Reporting a Vulnerability

The project team and community take all security vulnerabilities seriously. Thank you for improving the security of our project. We appreciate your efforts and responsible disclosure and will make every effort to acknowledge your contributions.

To report a security vulnerability, please use the [GitHub Security Advisory "Report a Vulnerability" feature](https://github.com/jules-dot-dev/C-4511/security/advisories/new).

**Please do not report security vulnerabilities through public GitHub issues.**

## Vulnerability Response Process

1.  **Private Acknowledgment**: We will privately acknowledge receipt of your vulnerability report within 48 hours.
2.  **Confirmation**: Our security team will investigate the report to confirm the vulnerability and its potential impact.
3.  **Triage**: We will determine the severity of the issue and prioritize it based on the risk it poses.
4.  **Remediation**: We will work on a fix for the vulnerability.
5.  **Disclosure**: Once the vulnerability is patched, we will create a security advisory, crediting the reporter (unless they wish to remain anonymous).

## Security Best Practices

### Command Injection Prevention

All user-supplied input must be considered untrusted. When interacting with the operating system or executing shell commands, never concatenate or format user input directly into command strings.

-   **Do Not Use Shell=True**: Avoid using `shell=True` (or similar constructs in other languages) with untrusted input.
-   **Use Parameterized Commands**: Always use command argument arrays or parameterized execution functions that separate the command from its arguments.

**Insecure Example (Do NOT do this):**
```javascript
import { exec } from 'child_process';
// User input is directly included in the command string, creating a shell injection risk.
exec(`config --edit ${userAgentName}`);
```

**Secure Example:**
```javascript
import { execFile } from 'child_process';
// User input is passed as a separate argument, preventing shell interpretation.
execFile('config', ['--edit', userAgentName], (error, stdout, stderr) => {
  if (error) {
    throw error;
  }
  console.log(stdout);
});
```

By adhering to these practices, we can prevent attackers from injecting malicious commands into the system. Any deviation from this policy will be treated as a high-severity security vulnerability.
