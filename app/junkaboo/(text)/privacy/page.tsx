import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JUNKABOO privacy policy",
  description: "What JUNKABOO stores on your device, what its ads collect and what it does not collect.",
};

export default function PrivacyPolicy() {
  return (
    <>
      <h1>JUNKABOO privacy policy</h1>
      <p className="text-muted-foreground">Last updated: 26 December 2026</p>

      <h2>In short</h2>
      <p>JUNKABOO is a single-player game with no accounts. It is free and paid for by ads that only play when you choose to watch one. Google supplies these ads and collects some data to do so. The ads are not personalized, and the game does not track you across other companies&apos; apps and websites. We only receive personal data ourselves if you write to us.</p>

      <h2>Who is responsible</h2>
      <p>JUNKABOO is published by Oulcan Yusuf Bozkurt, who is the data controller for this policy. Privacy contact: <a href="mailto:support@fennoko.com">support@fennoko.com</a></p>

      <h2>What this covers</h2>
      <p>This policy covers the JUNKABOO game for iPhone and iPad and its pages on games.fennoko.com. The game has no server of its own.</p>

      <h2>What stays on your device</h2>
      <p>The game saves your progress and your sound and vibration settings on your device so you can carry on where you stopped. This data is not sent to us. It may be included in the backups you make with iCloud or a computer. We cannot see those backups.</p>

      <h2>Ads and Google AdMob</h2>
      <p>The game uses Google AdMob to load and show ads. An ad is loaded ahead of time so it can start at once, so Google may receive data even if you never watch one. Google may collect:</p>
      <ul>
        <li>Your IP address, which can show your approximate location.</li>
        <li>Identifiers for your device or for the app on it. The game does not ask for permission to use your advertising ID, so Apple does not make it available.</li>
        <li>Which ads you have seen and how you interacted with them, and events such as opening the app.</li>
        <li>Crash logs and performance data, such as how long the app takes to start.</li>
      </ul>
      <p>Google uses this data to show and measure ads, for analytics and to improve its services. We only ask Google for non-personalized ads. These are chosen from things like your approximate location and the game you are playing, not from your past activity.</p>
      <p>Where the law requires it, the game asks for your consent before it requests the first ad (GDPR Art. 6(1)(a)). You can change your choice at any time in the game&apos;s settings. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from apps that use its services</a> and <a href="https://policies.google.com/privacy">Google&apos;s privacy policy</a>.</p>

      <h2>What we receive</h2>
      <p>If you email us, we receive your email address and your message. We use them only to answer you, based on our legitimate interest in helping players (GDPR Art. 6(1)(f)). We delete them within one year after the matter is closed.</p>

      <h2>What the game does not ask for</h2>
      <ul>
        <li>Your name, phone number or an in-game account.</li>
        <li>Your precise location, contacts, photos, camera or microphone.</li>
        <li>Your advertising ID.</li>
      </ul>

      <h2>Other companies involved</h2>
      <ul>
        <li>Google supplies the ads, as described above.</li>
        <li>Apple runs Game Center. If you are signed in to it, the game sends your achievements there.</li>
        <li>Apple distributes the game through the App Store. If you chose to share analytics with app developers in your device settings, Apple may show us crash and usage reports that do not identify you. See <a href="https://www.apple.com/legal/privacy/">Apple&apos;s privacy policy</a>.</li>
        <li>GitHub hosts this website and may log technical data such as your IP address when you open a page. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub&apos;s privacy statement</a>.</li>
        <li>Our email provider stores the messages you send us.</li>
      </ul>
      <p>These companies may process data outside your country. We do not sell your data.</p>

      <h2>Deleting your data</h2>
      <p>Delete the app to remove your saved progress and settings from your device. Copies in your own backups stay until you delete those backups. To have your emails to us deleted, write to the address above. We cannot see or delete the data Google holds. Use the links in the ads section to reach Google about it.</p>

      <h2>Children</h2>
      <p>The game does not ask for your age or for any personal data. If you believe a child has sent us personal data by email, tell us and we will delete it.</p>

      <h2>Your rights</h2>
      <p>You can ask us for a copy of your data, or ask us to correct it, delete it or limit how we use it. You can also object to our use of it. Write to the address above. It is free and we answer within 30 days. You can also complain to the data protection authority in your country.</p>

      <h2>Changes</h2>
      <p>If this policy changes, we update this page and the date at the top.</p>
    </>
  );
}
