import React from 'react'

const PolicyTidora = () => {
    return (
        <div className="policy">
            <strong>Privacy Policy — Tidora</strong>
            <p>
                This policy explains how James Thang (Duong Dinh Bao Thang) handles information when you use Tidora on macOS and its optional ChatGPT connection. Tidora offers free basic features and paid Pro features. Local scanning and cleaning take place on your Mac; connecting ChatGPT is optional and involves the sharing described below.
            </p>

            <p><strong>Subscriptions and Premium Features</strong></p>
            <p>
                Tidora offers premium features through auto-renewable subscriptions and a one-time lifetime purchase:
            </p>
            <ul>
                <li><strong>Monthly Pro Plan</strong>: $1.99 per month (auto-renewable subscription, renews every 1 month)</li>
                <li><strong>Annual Pro Plan</strong>: $19.99 per year (auto-renewable subscription, renews every 12 months, equivalent to approximately $1.67 per month)</li>
                <li><strong>Lifetime Plan</strong>: $59.99 one-time purchase (no recurring charge, permanent access)</li>
            </ul>
            <p>
                Subscription payments are processed through Apple's App Store and are subject to Apple's standard payment terms. You can manage and cancel your subscriptions through your App Store account settings. For more details about subscription terms, renewal, and cancellation, please review our <a href="/policy/tidora-eula/" target="_blank" rel="noopener noreferrer">Terms of Use (EULA)</a>.
            </p>
            
            <p>
                This page is used to inform visitors regarding my
                policies with the collection, use, and disclosure of Personal
                Information if anyone decided to use my Service.
            </p> <p>
                If you choose to use my Service, then you agree to
                the collection and use of information in relation to this
                policy. The Personal Information that I collect is
                used for providing and improving the Service. I will not use or share your information with
                anyone except as described in this Privacy Policy.
            </p> <p>
                The terms used in this Privacy Policy have the same meanings
                as in our Terms and Conditions (EULA), which is accessible at
                <a href="/policy/tidora-eula/" target="_blank" rel="noopener noreferrer">/policy/tidora-eula</a> unless otherwise defined in this Privacy Policy.
            </p>

            <p><strong>Local Scans and File Access</strong></p>
            <p>
                Tidora uses the file and folder access you grant in macOS to scan and manage files on your Mac. Completed scan reports used by the ChatGPT connection are held in the running app’s memory. Reports can be replaced by a later scan, become outdated after cleaning, or become unavailable when the app quits. The connection does not upload a background copy of your disk or read file contents for ChatGPT.
            </p>

            <p><strong>Optional ChatGPT Connection</strong></p>
            <p>
                Connecting requires browser authorization and approval in Tidora on your Mac. After you approve, ChatGPT can request completed scan summaries and pages of scan findings through Tidora’s internet-hosted relay, which runs on Cloudflare. These requests are used to answer your questions about storage and cleanup decisions. Authorized access can cover every finding in a completed scan through successive requests; it is not limited to a small preview of the results.
            </p>
            <p>Information shared in response to authorized requests can include:</p>
            <ul>
                <li>Scan mode, report identifiers, scan time, item counts, category totals, and disk capacity or free-space information.</li>
                <li>Filenames, full file and folder paths, sizes, creation and modification dates, permissions, package indicators, and existing scan classifications.</li>
                <li>Coverage limitations and skipped or unreadable locations, including their paths.</li>
            </ul>
            <p>
                Filenames and paths may reveal your Mac username, personal names, project names, or other sensitive context. File contents are not included in these tool responses. Review the sharing request before connecting and avoid sharing scans whose metadata you do not want processed by Cloudflare and OpenAI.
            </p>
            <p>
                OpenAI receives the results returned to ChatGPT and processes them under its <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and your applicable account or workspace settings. These settings and policies govern OpenAI’s retention and any use of data to improve its services. Tidora’s relay receives tool requests and arguments needed to respond; the integration does not require a copy of your complete ChatGPT conversation or Memory.
            </p>

            <p><strong>Connection Security and Pro Verification</strong></p>
            <p>
                To pair your Mac, authorize requests, prevent abuse, and enforce access, the service processes generated device and connection identifiers, credential hashes, pairing and authorization records, permitted scopes, connection timestamps, and entitlement status. The Mac stores its connection credential in macOS Keychain. Network infrastructure also processes technical information such as IP addresses; the relay uses a protected representation of the connecting IP address to limit abuse.
            </p>
            <p>
                To verify existing Tidora Pro access, the app sends Apple-signed purchase information to our Cloudflare service. The service validates it and checks the transaction with Apple’s App Store Server API. The signed information can contain product and transaction identifiers, purchase or expiry dates, and revocation information. Our entitlement database stores the device identifier and the time through which access is valid, rather than a copy of the signed purchase proof. This verification does not send payment-card details to Tidora or initiate a purchase.
            </p>

            <p><strong>Retention and Your Choices</strong></p>
            <ul>
                <li>Scan summaries and item details are relayed transiently for authorized requests. The relay does not maintain a persistent database or history of those scan payloads. Pending relay requests expire after at most 15 seconds.</li>
                <li>Pairing codes expire after 10 minutes. OAuth access tokens have a 15-minute lifetime; refresh tokens have a 30-day lifetime and may be replaced during renewal. Access can be revoked earlier.</li>
                <li>Device, pairing, authorization, entitlement, and abuse-prevention records are stored separately from scan payloads. Expiry or disconnection does not automatically erase all of those records; they currently have no automatic deletion schedule. Contact us to request deletion, which we assess subject to applicable legal and security requirements.</li>
                <li>You can stop future scan sharing using Disconnect in Tidora → Settings → ChatGPT and manage or revoke the connection in ChatGPT. If remote revocation cannot finish, Tidora disables local sharing and may ask you to retry disconnection.</li>
                <li>Disconnecting Tidora does not delete results already received by ChatGPT or another recipient. Use the recipient’s own data controls for that information. Information kept by service providers, including technical logs and backups, is also subject to their policies and applicable retention arrangements.</li>
                <li>If you contact support, we receive the email address and information you provide. Avoid sending private scan paths or file contents unless needed to resolve your request. You can contact us about access or deletion of support correspondence.</li>
            </ul>

            <p><strong>Diagnostics and Usage Information</strong></p>
            <p>
                Tidora uses Sentry for error reporting and Mixpanel for usage analytics to diagnose problems and understand feature use. This can include IP or device information, operating-system and app versions, feature events, scan counts and sizes, durations, and error messages. An error message may contain a filename or path. These services are separate from the optional ChatGPT connection. Their processing is described in the <a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer">Sentry Privacy Policy</a> and <a href="https://mixpanel.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Mixpanel Privacy Policy</a>.
            </p>

            <p><strong>Cookies and Service Providers</strong></p>
            <p>
                Browser authorization pages may use security or session cookies to bind approval to your browser and prevent unauthorized requests. Blocking these cookies can prevent pairing. Cloudflare provides hosting, relay, authorization, and connection storage for the integration; see its <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. Apple processes purchases and purchase-verification requests under its <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. These providers, OpenAI, and the diagnostic providers above process information for the functions described in this policy. Processing may take place outside your country under the providers’ applicable arrangements.
            </p>

            <p><strong>Security</strong></p> <p>
                I value your trust in providing us your
                Personal Information, thus we are striving to use commercially
                acceptable means of protecting it. But remember that no method
                of transmission over the internet, or method of electronic
                storage is 100% secure and reliable, and I cannot
                guarantee its absolute security.
            </p> <p><strong>Links to Other Sites</strong></p> <p>
                This Service may contain links to other sites. If you click on
                a third-party link, you will be directed to that site. Note
                that these external sites are not operated by me.
                Therefore, I strongly advise you to review the
                Privacy Policy of these websites. I have
                no control over and assume no responsibility for the content,
                privacy policies, or practices of any third-party sites or
                services.
            </p> <p><strong>Children's Privacy</strong></p> <p>
                These Services do not address anyone under the age of 13.
                I do not knowingly collect personally
                identifiable information from children under 13 years of age. In the case
                I discover that a child under 13 has provided
                me with personal information, I immediately
                delete this from our servers. If you are a parent or guardian
                and you are aware that your child has provided us with
                personal information, please contact me so that
                I will be able to do necessary actions.
            </p> <p><strong>Changes to This Privacy Policy</strong></p> <p>
                I may update our Privacy Policy from
                time to time. Thus, you are advised to review this page
                periodically for any changes. I will
                notify you of any changes by posting the new Privacy Policy on
                this page.
            </p>
            <p>Last updated: <time dateTime="2026-11-28">28 November 2026</time>.</p>
            
            <p><strong>Terms of Use (EULA)</strong></p>
            <p>
                For information about subscriptions, terms of service, and end-user license agreement, please review our <a href="/policy/tidora-eula/" target="_blank" rel="noopener noreferrer">Terms of Use (EULA)</a>.
            </p>
            
            <p><strong>Contact Us</strong></p> <p>
                If you have any questions or suggestions about this
                Privacy Policy or your data, contact me at <a href="mailto:jamesthang1996@gmail.com">jamesthang1996@gmail.com</a>.
            </p> <p>This privacy policy page was created at <a href="https://privacypolicytemplate.net" target="_blank" rel="noopener noreferrer">privacypolicytemplate.net </a>and modified/generated by <a href="https://app-privacy-policy-generator.nisrulz.com/" target="_blank" rel="noopener noreferrer">App Privacy Policy Generator</a></p>
        </div>
    )
}

export default PolicyTidora;
