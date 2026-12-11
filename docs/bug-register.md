# Website bug register

All five issues below were reproduced during the audit and have been addressed. The associated
regression checks and post-change validation are recorded in [fix-verification.md](./fix-verification.md).

| ID | Area | Observed behavior | Change |
| --- | --- | --- | --- |
| A01 | Arabic service search | Searching `تأشيرة` returned no visa service because the visible title uses a plural form. | Added Arabic singular search terms to the visa service and included them in search matching. |
| A02 | WhatsApp contact links | Footer and service-detail links with WhatsApp icons used `tel:` and opened the dialer. | Updated the actions to open the WhatsApp chat and labeled the link accessibly. |
| A03 | Responsive assistant | The panel was about 3px outside the left viewport edge at narrow mobile sizes. | Subtracted both safe-area insets from the available panel width. |
| A04 | Homepage location copy | The detailed location paragraph appeared three times across the home page. | Removed the paragraph from the “Why” note; kept the hero and detailed visit/map contexts. |
| A05 | Service-detail CTA repetition | The same quote CTA and contact-page lede were repeated in each service-detail sidebar. | Removed the duplicate sidebar quote button and lede; kept a contact heading, phone, WhatsApp, address, and hours. |

No broken routes, lost content, or confirmed business-information corrections were part of these
fixes. Owner-dependent content checks remain listed in [full-website-audit.md](./full-website-audit.md).
