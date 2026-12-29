import Link from "next/link";
import { PageTop } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

/* Google Play links here twice: as the privacy policy and, at #delete, as the account-deletion page. */
export const metadata = pageMeta({
  title: "LAM360 privacy policy",
  description: "What the LAM360 app stores, what stays on your phones, who can see your camera, and how to delete your account and its data.",
  path: "/products/lam360/privacy",
});

export default function Lam360PrivacyPage() {
  return (
    <main id="main">
      <PageTop title="LAM360 privacy policy" />
      <div className="wrap pb-[clamp(3.75rem,8vw,7.5rem)]">
        <div className="prose text-lg">
          <p>
            This policy covers the LAM360 app, made by DCW. LAM360 lets you use one of your phones as a camera and watch it
            from your other devices. Effective 30 December 2026.
          </p>
          <h2>What we store on our servers</h2>
          <ul className="list-disc space-y-3 pl-6">
            <li>Your account: the account ID, email address and name from the Google or Apple account you sign in with.</li>
            <li>
              Your devices: an ID, the name you give each phone, its platform and app version. If you allow notifications,
              also the token used to send them.
            </li>
            <li>
              Events: the time and type of motion, sound, online and offline events from your cameras, and the ID, length and
              size of clips saved on the camera phone.
            </li>
            <li>Sharing: the email address of each person you invite, the camera, and the permissions you gave them.</li>
            <li>
              Subscription, if you buy one: the plan, its expiry and renewal state, and Google Play&apos;s purchase token. Google
              handles the payment. We do not receive your card or UPI details.
            </li>
          </ul>
          <h2>What we do not store</h2>
          <ul className="list-disc space-y-3 pl-6">
            <li>Live video and sound. They travel encrypted between your devices, through a relay when a direct link fails.</li>
            <li>Recordings, clips and snapshots. They stay on the phone that made them unless you export them.</li>
            <li>Your location, contacts or browsing. The app has no advertising or analytics code.</li>
          </ul>
          <h2>Camera and microphone</h2>
          <p>
            A phone becomes a camera only when you start Camera Mode on it. Android shows a notification for as long as it is
            on. The microphone is used for the camera&apos;s sound, for sound alerts and when you hold the talk button.
          </p>
          <h2>Who can see your camera</h2>
          <p>
            Devices signed in to your account, and people you invite, within the permissions you choose. You can remove a
            device or a person at any time. A clip someone has already saved on their own phone cannot be removed by us.
          </p>
          <h2>Services we rely on</h2>
          <p>
            Google and Apple verify your sign-in and deliver notifications. To connect two phones, the app also asks a Google
            server for your public internet address, and your devices see each other&apos;s addresses. Our hosting provider may
            log IP addresses while running the service. We do not sell your data or use it for advertising.
          </p>
          <h2>How long we keep it</h2>
          <p>
            Account, device and sharing details are kept until you delete them or your account. Event history is limited, and
            older entries are removed as new ones arrive.
          </p>
          <h2 id="delete">Delete your account and data</h2>
          <p>
            In the app, open My Cameras, tap your account picture, choose Delete account, then confirm. This deletes your
            account, devices, events, clip details, notification tokens, subscription record and sharing details from our
            servers, and signs out your devices.
          </p>
          <p>
            If you no longer have the app, use the <Link href="/contact" className="link">contact form</Link> with the subject
            “Delete my LAM360 account” and the email address you signed in with. We will confirm that the account is yours, then
            delete it within 30 days.
          </p>
          <p>
            Recordings on a phone stay there until you delete them or uninstall the app. Deleting your account does not cancel
            a Google Play subscription, so cancel that in Google Play first.
          </p>
          <h2>Children</h2>
          <p>LAM360 is for adults aged 18 and over.</p>
          <h2>Changes and questions</h2>
          <p>
            If our practices change, we will update this page and its date. For any question about your data,{" "}
            <Link href="/contact" className="link">write to us</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
