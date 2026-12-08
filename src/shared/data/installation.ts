import { screenshots, type Screenshot } from './screenshots'

/**
 * Android installation steps. Android prompts differ by version and
 * manufacturer, so no device screenshots are shown — only real MLAYA screens
 * where the step reaches the app.
 */
export type InstallStep = { id: string; title: string; body: string; more?: string; notice?: string; screenshot?: Screenshot; link?: { label: string; to: string } }

export const installSteps: InstallStep[] = [
  {
    id: 'compatibility',
    title: 'Check device compatibility',
    body: 'Confirm your Android device meets the requirements of the published release.',
    more: 'The exact minimum Android version depends on the published release and will be listed in the Download Center.',
    link: { label: 'System requirements', to: '/download/requirements' },
  },
  {
    id: 'download',
    title: 'Download the official APK',
    body: 'Open the official MLAYA Download Center and obtain the approved APK. Check that the file name matches the published one.',
    notice: 'Only download MLAYA from the official Download Center or the MLAYA development team.',
    link: { label: 'Download Center', to: '/download' },
  },
  {
    id: 'open',
    title: 'Open the downloaded file',
    body: 'Open the APK from your browser’s download notification, the Downloads app or a file manager.',
    more: 'Where downloads appear differs between Android versions and manufacturers.',
  },
  {
    id: 'permission',
    title: 'Review the installation permission',
    body: 'Android may ask you to allow the browser or file manager you used to install apps. Grant it only to that trusted source.',
    more: 'You can revoke this afterwards in Settings → Apps → Special app access → Install unknown apps. Never turn off Google Play Protect or other security features.',
    notice: 'Do not disable your device’s security protections to install MLAYA.',
  },
  {
    id: 'install',
    title: 'Install the application',
    body: 'Read the installation prompt. If the file and its source are the official ones, tap Install.',
  },
  {
    id: 'launch',
    title: 'Launch MLAYA',
    body: 'Open MLAYA from the app list or the Open button on the install screen.',
  },
  {
    id: 'account',
    title: 'Access your account',
    body: 'Sign in or follow the registration instructions. Use Google authentication only if your installed build offers it.',
    link: { label: 'Account access guide', to: '/docs/account-access' },
  },
  {
    id: 'permissions',
    title: 'Review app permissions',
    body: 'Allow location, camera, photos or notifications only when a feature you use needs them.',
    link: { label: 'Permissions guide', to: '/docs/permissions' },
  },
  {
    id: 'begin',
    title: 'Begin using MLAYA',
    body: 'Open the dashboard. The features available depend on your installed version and account authorisation.',
    screenshot: screenshots.dashboard,
    link: { label: 'Getting Started', to: '/docs/getting-started' },
  },
]
