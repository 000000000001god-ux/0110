# Security Policy

The security of our users and their data is our top priority. We appreciate the efforts of security researchers and our community in helping us maintain a safe and secure application.

## Reporting a Vulnerability

If you discover a security vulnerability, please report it to us privately to protect our users. We are committed to working with you to understand and resolve the issue in a timely manner.

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please use one of the following methods:

1.  **GitHub Private Vulnerability Reporting:** We strongly encourage you to use GitHub's [private vulnerability reporting feature](https://github.com/000000000001god-ux/0110/security/advisories/new). This is the most secure and efficient way to report a vulnerability.
2.  **Email:** If you are unable to use GitHub's private reporting, you can send a report to our private security email address. *(Note: As an AI, I cannot provide an email address, but this is where the project owner would insert one.)*

Please include the following in your report:

*   A description of the vulnerability and its potential impact.
*   Steps to reproduce the vulnerability, including any proof-of-concept code.
*   Any additional information that could help us, such as screenshots or logs.

## Security Best Practices for Contributors

As this project evolves into a mobile application, we expect all contributors to adhere to the following security best practices:

*   **Validate and Sanitize Input:** Never trust user input. All data from external sources, including user input and API responses, must be validated and sanitized to prevent injection attacks (XSS, SQLi, etc.).
*   **Secure Storage:** Do not store sensitive user data, such as passwords or API keys, in plaintext. Use strong hashing algorithms for passwords and secure storage mechanisms for other sensitive information.
*   **Secure Communication:** Use HTTPS and other secure protocols for all network communication to protect data in transit.
*   **Least Privilege:** Only request the permissions that are absolutely necessary for the application to function.

Thank you for helping us keep our application secure.
