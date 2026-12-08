/**
 * DRAFT legal content. Written from the website's actual behaviour and the
 * app's documented features; it has NOT been reviewed or approved by the
 * project owner or a lawyer. `approved` stays false until it is — the pages
 * then stop showing the draft banner. No retention periods, encryption
 * claims, company names or jurisdictions are invented.
 */
export type LegalDoc = { title: string; approved: boolean; effectiveDate: string | null; intro: string; sections: { id: string; heading: string; body: string[] }[] }

export const privacyPolicy: LegalDoc = {
  title: 'Privacy Policy',
  approved: false,
  effectiveDate: null,
  intro:
    'This draft explains how the MLAYA website and the MLAYA mobile application handle information. The two are separate systems and do not necessarily collect the same information.',
  sections: [
    { id: 'scope', heading: 'Scope', body: ['This policy covers (1) this public website, (2) the MLAYA Android application, and (3) any third-party services they rely on. Research data collection, if any, is governed by the separate research protocol and is not covered by website forms.'] },
    {
      id: 'website',
      heading: 'Information this website collects',
      body: [
        'The website has no accounts, analytics, advertising or tracking scripts, and no form on it currently sends information anywhere: contact, feedback and issue reports are prepared in your browser for you to copy or download.',
        'The website stores a small amount of information in your browser’s session storage (the installation-guide step you reached). It is not sent to anyone and is cleared when you close the tab.',
        'Images you choose in website demonstrations (for example, the Add Spot preview) stay in your browser and are never uploaded.',
        'The hosting provider may keep standard technical logs (such as IP address and request time). Which provider and what it keeps will be stated here once hosting is confirmed.',
      ],
    },
    {
      id: 'app',
      heading: 'Information the MLAYA app may process',
      body: [
        'Account information needed to sign in, which may include Google sign-in where your build supports it.',
        'Location, when you allow it, for location-based weather and nearby spots.',
        'Saved destinations you choose to keep.',
        'Destination submissions you make through Add Spot, including any photo you attach from Gallery or Camera.',
        'Notification preferences and display settings.',
        'What exactly the app stores, where, and for how long has not yet been documented for publication. This section will be completed with verified details before approval.',
      ],
    },
    { id: 'permissions', heading: 'App permissions', body: ['Location, camera, photos and notifications are requested only for the features that need them, and can be managed in Android Settings → Apps → MLAYA → Permissions.'] },
    { id: 'purpose', heading: 'Why information is used', body: ['To provide weather information for a location, show and save destinations, accept destination submissions, provide arrival estimates to authorised owners, and respond to support requests you choose to send.'] },
    { id: 'third-parties', heading: 'Third-party services', body: ['The app relies on external services for weather data, maps and authentication. Their identities will be listed here once verified. Each has its own privacy policy.'] },
    { id: 'sharing', heading: 'Sharing', body: ['Sharing practices for app data have not yet been verified for publication and will be described here before approval.'] },
    { id: 'retention', heading: 'Retention and security', body: ['Retention periods and security measures will be stated here once confirmed. No retention period or encryption guarantee is claimed in this draft.'] },
    {
      id: 'rights',
      heading: 'Your rights',
      body: [
        'Under the Philippine Data Privacy Act of 2012 (Republic Act No. 10173), data subjects have rights including to be informed, to access, to object, to correct, and to erasure or blocking, subject to the law. How to exercise them for MLAYA will be stated once a privacy contact is designated.',
        'Referencing the Act does not by itself mean the project has been assessed as compliant.',
      ],
    },
    { id: 'changes', heading: 'Changes to this policy', body: ['Approved changes will be published on this page with a new effective date.'] },
    { id: 'contact', heading: 'Contact', body: ['A privacy contact has not yet been designated. Until then, see the Contact page for the current support status.'] },
  ],
}

export const termsOfUse: LegalDoc = {
  title: 'Terms of Use',
  approved: false,
  effectiveDate: null,
  intro: 'These draft terms describe how MLAYA is intended to be used. They have not been legally reviewed and do not yet name the responsible party.',
  sections: [
    { id: 'acceptance', heading: 'Acceptance', body: ['By using the MLAYA app or website you agree to these terms once they are approved and published.'] },
    { id: 'purpose', heading: 'Purpose of MLAYA', body: ['MLAYA provides weather information, destination discovery and tourism planning tools for Tandag City, Surigao del Sur. It is an informational planning aid.'] },
    { id: 'accounts', heading: 'Accounts and access', body: ['Some features require signing in. Resort Owner features are available only to authorised accounts. Keep your login details private.'] },
    { id: 'use', heading: 'Appropriate use', body: ['Do not misuse the service, attempt unauthorised access, submit unlawful or misleading content, or interfere with its operation.'] },
    { id: 'availability', heading: 'Availability', body: ['Features may change, be unavailable, or depend on your app version, connectivity, permissions and account. No uptime is guaranteed.'] },
    { id: 'weather', heading: 'Weather information', body: ['Weather information is for informational and planning purposes. Always consult official weather and safety advisories before outdoor or marine activities. MLAYA does not authorise any activity.'] },
    { id: 'forecasts', heading: 'Tourist arrival estimates', body: ['Arrival estimates are estimates. They do not guarantee future visitor counts, are not reservations, and do not necessarily represent demand at an individual resort.'] },
    { id: 'offline', heading: 'Offline information', body: ['Retained information may be outdated and must not be treated as live weather information.'] },
    { id: 'content', heading: 'Content you submit', body: ['When you submit a destination or photo, you confirm you have the right to share it. How submissions are reviewed and licensed will be stated here before approval.'] },
    { id: 'ip', heading: 'Intellectual property', body: ['The MLAYA name, logo and software are the property of their rights holder, who will be named here once confirmed.'] },
    { id: 'third-party', heading: 'Third-party services', body: ['Maps, weather data and sign-in may be provided by third parties under their own terms.'] },
    { id: 'updates', heading: 'Updates and support', body: ['Updates are published through the official Download Center. Support is provided on a best-effort basis; no response time is promised.'] },
    { id: 'privacy', heading: 'Privacy', body: ['See the Privacy Policy for how information is handled.'] },
    { id: 'changes', heading: 'Changes', body: ['Approved changes will be published here with a new effective date.'] },
  ],
}
