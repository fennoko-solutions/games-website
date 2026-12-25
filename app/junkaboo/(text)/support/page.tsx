import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JUNKABOO support",
  description: "Help and contact for JUNKABOO.",
};

export default function Support() {
  return (
    <>
      <h1>JUNKABOO support</h1>
      <p>Found a bug or have a question? Write to <a href="mailto:support@fennoko.com">support@fennoko.com</a>. Tell us your device model and iOS version, and add a screenshot if you can.</p>

      <h2>Where is my progress saved?</h2>
      <p>On your device. There is no account, so progress does not move between devices through the game.</p>

      <h2>What happens if I delete the app?</h2>
      <p>Your progress is deleted with it, and we have no copy to restore. If you have a backup of your device, your progress may be in it.</p>

      <h2>How do I change the sound or vibration?</h2>
      <p>Tap the gear at the top right of the game screen.</p>
    </>
  );
}
