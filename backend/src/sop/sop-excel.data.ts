import type { SopScenario } from './sop.data';

export const SOP_EXCEL_SCENARIOS: SopScenario[] = [
  {
    id: 'excel-delayed-delivery-ofd-8pm',
    category: 'Delivery',
    scenario: 'Delayed Delivery — Before/After 8 PM & Elixir / BFF Gift Rules',
    keywords: [
      'delayed delivery',
      '8 pm',
      'eod',
      '9 pm',
      'apd',
      'elixir',
      'bff',
      'gift order',
      'without ofd',
      'with ofd',
      '72 hours',
    ],
    mandatoryChecks: [
      'Check if an Elixir ticket is created for selected pincodes; if yes, follow Elixir SOP.',
      'If Exchange is on hold, do NOT raise a Delayed Delivery task — follow respective On-Hold SOP.',
      'If Task already exists on Packet ID (Delayed or Disputing): follow up on the SAME Task (or Re-open if closed) and add new VOC. Do NOT create duplicate Task.',
      'Order not OFD on APD day: Before 8:00 PM -> ask Cx to wait till EOD (9:00 PM). After 8:00 PM -> if OFD wait 24 hours; if Non-OFD wait 72 hours.',
      'BFF Gift Orders: Do NOT promise priority/expedited delivery; follow BAU SOP and fill mandatory Gift Order - Delayed Delivery Form.',
    ],
    agentGuidance: [
      'Issue Type (Post-APD): Delivery > Where is my Order? > Delayed Delivery (SA Level: Packet ID).',
      'Issue Type (Pre-APD Anxiety): Delivery > Where is my Order? > Customer Awareness | Anxiety (Queue: Outbound).',
      'Task Selector: ML > Delayed delivery > Promise date crossed Not Reached DC / Reached DC, or 3PL > Delayed delivery > Promise Date crossed.',
      'If ChatBOT/IVR created an incomplete UNRESOLVED Incident without Task: Force Close as UNRESOLVED -> mark RESOLVED -> manually create correct Incident with Task.',
    ],
    emailSubject: 'Update on Your Myntra Order {{orderId}} — Delivery Timeline',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for reaching out regarding the delivery of your order {{productName}} ({{orderId}}). I sincerely apologize for the delay and understand how important timely delivery is to you.

As per the current status, please allow until [9:00 PM today (EOD) / 24 hours if OFD / 72 hours if Non-OFD / Task TAT Date] for the delivery update. Once your product is out for delivery, you will receive a WhatsApp message to confirm your availability.

Rest assured, we have logged/updated your concern under {{incidentId}} and are actively following up with our logistics team.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-coupon-awareness-qr-bag-of-joy',
    category: 'Coupon / Offers',
    scenario: 'Customer Awareness — Coupon Policy, QR Code (MYNTBOJ) & Birthday Coupon',
    keywords: [
      'coupon',
      'bag of joy',
      'qr code',
      'myntboj',
      'signup coupon',
      'alliance coupon',
      'birthday coupon',
      'emp20',
      'coupon aggregation',
      'surprise code',
    ],
    mandatoryChecks: [
      'Sign-up coupon is valid ONLY on the first order of that account (generic, not account-specific).',
      'QR Code / Bag of Joy (MYNTBOJ) Surprise Code is given ONLY ONCE per account/UIDX. If already claimed in past, educate on account restriction.',
      'Corporate coupons (e.g., EMP20) work ONLY if user logs in with their corporate ID (@myntra.com).',
      'Birthday Coupon is sent 1 week in advance and expires in 1 week.',
    ],
    agentGuidance: [
      'Issue Type: Coupon > How do I use my Coupon? > Customer Awareness (SA Level: Order/Non-Order).',
      'For Coupon Aggregation: explain Cx can uncheck auto-applied best coupon and select their desired coupon.',
      'If QR scan fails & never claimed before: ask Cx to scan on a flat unwrinkled surface with latest App, or share link https://www.myntra.com/growth/qrclaim/bagofjoy.',
    ],
    emailSubject: 'Regarding Your Myntra Coupon Query — {{incidentId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for reaching out to us regarding your coupon query.

Please note the following details as per our coupon policy:
• Coupon Aggregation: You can uncheck the auto-applied coupon at checkout to manually apply another eligible coupon.
• Bag of Joy / QR Code Surprise Coupon (MYNTBOJ): This offer is valid once per account/UIDX. If you have not claimed it earlier, please scan the QR code on a flat surface using the latest Myntra App or visit: https://www.myntra.com/growth/qrclaim/bagofjoy
• Sign-Up Coupons are valid only on the first order of a new account.

If you need any further assistance, please feel free to reach out via the Help Center on the Myntra App.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-otp-authentication-unable-to-verify',
    category: 'Account / Security',
    scenario: 'OTP Authentication — Unregistered / Different Number (Unable to Verify)',
    keywords: [
      'otp authentication',
      'unable to verify',
      'dual sim',
      'incoming not active',
      'not receiving otp',
      'resend otp',
      'non-registered',
      'different number',
      'sa auth',
    ],
    mandatoryChecks: [
      'Share the last 4 digits of the registered mobile number visible on SA to ease the conversation.',
      'Without OTP validation (for Scenario 1–3), do NOT access or share account details.',
      'If Cx is in network zone & still not receiving OTP: wait 30 seconds before resending (up to 3 instances).',
      'If registered phone number is NOT in-service anymore: Create Task under Account > Unable to login > Login issues (Task: Account does not exist/authentication failed) and share Task TAT.',
    ],
    agentGuidance: [
      'Cx refuses OTP or phone not handy / no incoming / 2nd SIM issue: Tag Account > OTP SA Authentication Failure > Unable to verify (SA Level: Non-Registered / Non-Order).',
      'Educate Cx that OTP is strictly for verifying account ownership and protecting confidential data.',
      'If incoming is inactive or dual-SIM issue: request Cx to recharge the registered number and call from the registered mobile number.',
    ],
    emailSubject: 'Account Verification Required (OTP) — Myntra Support',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

For the security of your account and confidential order details, OTP verification is mandatory when reaching out from an unregistered or different contact number.

As the OTP verification could not be completed, we are unable to access or share your account details at this time. We kindly request you to contact us directly from your registered mobile number (or keep the registered phone handy to complete OTP verification).

If your registered number is no longer in service, please let us know so we can log a request with our support team to assist you end-to-end.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['voice', 'chat', 'email'],
  },
  {
    id: 'excel-call-transfer-unhappy-resolution',
    category: 'Escalation / Voice',
    scenario: 'Call Transfer SOP — Unhappy with Resolution / Supervisor / Legal Threat',
    keywords: [
      'call transfer',
      'supervisor',
      'senior',
      'manager',
      'unhappy with resolution',
      'de-escalate',
      'social media',
      'consumer forum',
      'legal',
      'fir',
      'police',
      'ceo',
      'l1.5',
      'escalation desk',
    ],
    mandatoryChecks: [
      'ED Escalations & Callback Policy (13th Oct’26): Do NOT promise callbacks when transferring to Escalation Desk — inform Cx they will receive an update.',
      'Proactive Callback Requests: Only if Cx explicitly requests a callback during interaction, acknowledge and assure a callback.',
      'L1 De-escalation Protocol: Attempt maximum 2 de-escalations (1 if irate). Never say "supervisor/L1.5 will give the same info".',
      'When L1 transfers call to L1.5: Tag under Other > I need to talk to a supervisor > Unhappy with resolution and MANDATORILY change queue status from Pending to Resolved.',
    ],
    agentGuidance: [
      'Mandatory Escalation Scenarios: (1) Threatens Social Media/Consumer Forum/CEO/Legal/Police/FIR, (2) Alleges CS agent contacted unofficially or abused (VOICE only), (3) Insists on speaking to Supervisor/L1.5.',
      '3 De-escalation Mandatory Scenarios: Pending issue within TAT, Pending issue TAT breached, or ROH claim declined post re-investigation.',
    ],
    emailSubject: 'Escalation Update — Myntra Customer Support ({{incidentId}})',
    emailTemplate: `[VOICE CALL / TRANSFER SCRIPT]

De-escalation Script:
"I completely understand your frustration, {{customerName}}, and I sincerely apologize for the inconvenience you have faced. Let me review your concern ({{incidentId}}) right away and see how we can resolve this for you at the earliest."

Transfer / Escalation Script (No Callback Promise for ED):
"I understand you would like this reviewed by a senior specialist. I am transferring your concern to our specialist team right now—please be assured you will receive an update on this."

[If Cx explicitly requested a callback]:
"I have noted your callback request, and our team will connect with you shortly regarding this."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'excel-call-drop-redial-feature',
    category: 'Voice / Redial',
    scenario: 'Call Drop — Redial Feature (L1-Inbound, HighCare, Luxe, L1.5)',
    keywords: [
      'call drop',
      'redial',
      'disconnected',
      'cdwt',
      'ubona',
      'call disconnected while talking',
      'call back',
      'profanity',
      'rtm',
    ],
    mandatoryChecks: [
      'NEVER dispose a dropped call on SA without attempting 1 Redial (select "Call Disconnected while Talking" in Ubona), UNLESS Cx is irate & refused callback OR RTM disconnected due to profanity.',
      'Redial attempt is strictly limited to ONE (1) attempt only.',
      'If major actions/Task were already completed before drop, you MUST still redial to share the TAT/Resolution and update REDIAL Attempt Notes in the same Incident.',
      'If call drops during closing statement or iSAT message after all VOC actions are done, redial is NOT required.',
      'L1 Inbound has 15 seconds to take action as per SOP.',
    ],
    agentGuidance: [
      'Scenario 1 (Drops before understanding issue) / Scenario 2 (Drops after understanding): Select CDWT in Ubona.',
      'If Cx answers: address VOC and tag SA per VOC. Update REDIAL Attempt Notes.',
      'If unanswered/disconnected again: dispose as Other > Incomplete Call/Email > Call Drop (only use call-drop if something is pending from Cx side).',
    ],
    emailSubject: 'Call Drop Redial Script (English & Hindi)',
    emailTemplate: `[ENGLISH RESUMPTION SCRIPT]
"Hello, this is {{agentName}} calling back from Myntra Customer Support. It seems we were disconnected just now due to a technical/network issue. I've called you back to resume our conversation regarding {{productName}}. Thank you for picking up!"

[HINDI RESUMPTION SCRIPT]
"Hello, main {{agentName}} baat kar raha/rahi hoon Myntra Customer Support se. Maafi chahta/chahti hoon, shayad network issue ki wajah se hamari call kat gayi thi. Maine aapko waapis call kiya hai taaki hum {{productName}} par apni baat poori kar sakein."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-return-exchange-created-policy',
    category: 'Return / Exchange',
    scenario: 'Return/Exchange Created & Policy (Non-Ret/Ex, Alteration, One8)',
    keywords: [
      'return exchange created',
      'alteration',
      'cloudtailor',
      'one8',
      'non-returnable',
      'non-exchangeable',
      'open ended exchange',
      '14 days',
      '11:59 pm',
    ],
    mandatoryChecks: [
      'One8 Brand Exception: Items can ONLY be returned; exchange cannot be accommodated under any circumstances.',
      'Alteration (CloudTailor): Check Issue Log for Order > Alteration > Query. If blocked by alteration team, inform Cx and route to WhatsApp Alteration channel.',
      'For ROH/EOH on Non-Returnable/Non-Exchangeable items: complaint accepted ONLY within 14 days from delivery.',
      'CC CANNOT create an Open-Ended Exchange; Cx can create return/exchange until 11:59 PM on the last day of window.',
      'If Exchange-Only item has required size out of stock (non-ROH): accommodate Return request as exception.',
    ],
    agentGuidance: [
      'Non-Ret & Non-Ex: Tag Return/Exchange > Pickup/Exchange serviceability/policy > Return/Exchange serviceability/policy (Status: Resolved, Level: Item).',
      'If Cx agrees to self-serve: Tag Return/Exchange > How do I return/exchange this item? > Return/Exchange Created (Inbound, Resolved).',
      'If CC creates Return/Exchange on Cx behalf: Tag Queue Outbound, Status Pending, share Pickup/Refund or Delivery TAT.',
    ],
    emailSubject: 'Regarding Return/Exchange for Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for reaching out regarding the return/exchange for "{{productName}}" under order {{orderId}}.

[If Eligible — Self-Serve]: You can easily create the return/exchange via Myntra App -> Profile -> Orders -> Select Item -> Return/Exchange before 11:59 PM on the last day of your return window.

[If Non-Returnable / Non-Exchangeable]: As per the Product Display Page (PDP), this item falls under the non-returnable/non-exchangeable category, so we are unable to accommodate the request.

[If Exchange-Only & Size Out of Stock]: Since your preferred size is currently out of stock, we can accommodate a return request for this item.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-incorrect-reason-wpr-15day-rule',
    category: 'Return / Exchange',
    scenario: 'Incorrect Reason Selected While Return Creation (WPR 15-Day Exception)',
    keywords: [
      'incorrect reason',
      '15 days',
      'exception window',
      'dpwd',
      'dpd',
      'imvt',
      'cctv_footage_image_verification',
      'invoice interchange',
      'leaked box',
    ],
    mandatoryChecks: [
      '15-Day Exception Window: Returnable items = Return Period + 15 days (e.g., 2/7/14 + 15 = 17/22/29 days from delivery). Non-returnable items = 15 days from delivery.',
      'Temporary Glitch: While creating WPR return, Cx sees an extra option for "leaked box images" — ask Cx to upload the product image in that field.',
      'Exact TAT Communication: Communicate exact date & time (24 hours from complaint raised, e.g. "21st Aug 6:15 PM").',
      'If Claim approved & Cx reports Invoice Interchange: Re-open primary case with clear comments, change Queue to Helpline, Status to Updated.',
    ],
    agentGuidance: [
      'Within R/E window: Guide Cx to cancel wrong-reason RID and create new Return (Different product delivered -> Received a completely different product). Tag Return/Exchange > How do I return/exchange this item? > Incorrect Reason selected while Return creation.',
      'Outside R/E window (within 15-day exception): Probe images (PPMP: Product + Collar tag; Non-PPMP: Product + Barcode) -> Tag ROH Cases - Probed for more information -> Create Return with DPWD,9 / DPD,7.',
    ],
    emailSubject: 'Steps to Update Your Return Request — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

I see that the return request for "{{productName}}" ({{orderId}}) was created with an incorrect reason. Kindly cancel the existing return request and raise a new one using the steps below:

1. Open Myntra App -> Profile -> Orders -> Select "{{productName}}"
2. Tap "Return" -> Select "A different product was delivered"
3. Choose sub-reason: "Received a completely different product"
4. Upload clear images of the complete product, price/brand tag, and barcode sticker (for Non-PPMP)
5. Select refund method and tap "Done"

Once created, an automatic task will be generated and we will provide a resolution within 48 hours.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-incorrectly-marked-delivered-5day',
    category: 'Delivery',
    scenario: 'Incorrectly Marked Delivered — 5-Day Policy, Drop-off Status & OTP Check',
    keywords: [
      'incorrectly marked delivered',
      'marked delivered',
      '5 days',
      'drop-off status',
      'shipment drop-off',
      'code verified delivery',
      'upi',
      'complete cod',
      'imd',
      'pod shared',
    ],
    mandatoryChecks: [
      'Check 1: Confirm no parcel was received (if received wrong/empty -> Missing Component SOP).',
      'Check 2 (Complete COD): Inform Cx to place a fresh order & log SDA feedback (Other > I have feedback for you > Courier partner). Coupon used is one-time and cannot be re-issued. If paid via UPI at doorstep -> go to Check 3.',
      'Check 3 (5-Day Policy): Delivered Date = Day 0. If contacted AFTER 5 days -> Politely decline per 5-day disclaimer policy, share "Shipment drop-off status" (for FKL/EK), and tag Delivery > Where is my Order? > POD shared.',
      'Check 4 (FKL/EK only): Check Shipment drop-off status (Neighbour/Security/Family/Reception) and ask Cx to check with them.',
      'Check 5 (OTP/Code Verified Delivery): If OTP verified & Cx proactively shared OTP -> Decline (POD shared). If SDA asked for OTP -> probe reason, update notes, raise IMD Task.',
    ],
    agentGuidance: [
      'Online / Partial COD (within 5 days & no OTP shared): Raise IMD Task (Issue: Delivery > Where is my Order? > Incorrectly Marked Delivered, Task: Delivery > Order Status > Incorrectly Marked Delivered, Queue: DC, Status: Open).',
      'Complete COD paid via UPI: Validate UPI transaction screenshot (amount + txn) before raising IMD Task.',
      'Educate Cx NOT to create Return/Exchange until issue is resolved (cancel if already created).',
    ],
    emailSubject: 'Regarding Delivery Status of Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This communication is regarding your concern raised under "{{incidentId}}" for order "{{productName}}" ({{orderId}}) being marked as delivered while you have not received it. Please accept my sincere apologies for the inconvenience caused.

I have registered a priority investigation ticket with our logistics team to verify the delivery details. We will proactively follow up and provide you with an update within [Task TAT].

Important Note: Kindly do not create a return/exchange request while this investigation is in progress (and please cancel if already created).

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-dispute-incorrectly-marked-delivered',
    category: 'Delivery',
    scenario: 'Dispute — Incorrectly Marked Delivered (Re-investigation 5-Day Rule)',
    keywords: [
      'dispute incorrectly marked delivered',
      'reinvestigation delivered',
      'parent task declined',
      '5 days delivered',
      're-open task',
    ],
    mandatoryChecks: [
      'Reinvestigation requests are ONLY accepted within 5 days of the parent task’s decline (beyond 5 days -> Hard Decline).',
      'Mandatory Notes: Must include the declined Parent Task ID in the Incident/Task notes.',
      'If Reinvestigation Task is already Closed + Delivered & Cx still disputes: Check if Task was previously re-opened on customer dispute — if YES, claim stands declined; if NO, Re-open the Task and share follow-up TAT.',
      'If it is an exchange order, take task/action on the exchange order packet level.',
    ],
    agentGuidance: [
      'Issue Type: Delivery > Customer dispute > Incorrectly Marked Delivered (Queue: Outbound, Status: Pending).',
      'Advise Cx not to create any return or exchange request until the dispute is resolved.',
    ],
    emailSubject: 'Re-investigation Update — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This is regarding your follow-up under "{{incidentId}}" for order {{orderId}} marked as delivered.

We have initiated/re-opened a reinvestigation with our logistics team to verify the delivery proof. Please be assured that we will share an update with you within [Follow-up TAT].

Kindly refrain from raising a return or exchange request until this investigation is completed.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-order-cancellation-request',
    category: 'Order',
    scenario: 'Customer Initiated Order Cancellation (WIP / Packed / Shipped / Luxe / Gold)',
    keywords: [
      'cancel order',
      'order cancellation',
      'wip',
      'packed',
      'shipped',
      'darveys',
      'luxe india',
      'gold coin',
      'silver coin',
      'fine jewellery',
      'rto',
    ],
    mandatoryChecks: [
      'Multi-item Packet: Cancelling one item cancels the ENTIRE packet (individual items in a packet cannot be cancelled).',
      'If delayed task is already raised & Cx wants cancellation: Cancel order and CLOSE the delayed task.',
      'Luxe India: Cancellable only within 24 hours of order placement; post 24 hours -> Non-cancellable (raise delay task instead).',
      'Gold/Silver Coin/Bar & Fine Jewellery: Only cancellable if WIP + promise date crossed (fill form, 24h TAT). Any other status -> DO NOT cancel, ask Cx to refuse at doorstep.',
      'Check Response Sheet V5 before filling cancellation form to avoid duplicate entries (24h TAT; post-24h -> 48h extended TAT).',
    ],
    agentGuidance: [
      'WIP/Packed: Fill cancellation form & share 24h TAT. Tag Cancel > I want to cancel my order > Order cancellation Request.',
      'Shipped (Not OFD) & both Cx/CC unable to cancel: Raise task (FKL: ML > Order Status > Shipped To RTO - Reached DC; 3PL: 3PL > Order Status > Shipped To RTO) under Cancel > Customer Refused - Order not cancelled.',
      'OFD within 24h: Cannot cancel from backend — advise Cx to refuse at doorstep.',
    ],
    emailSubject: 'Regarding Cancellation Request — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This communication is regarding your cancellation request under "{{incidentId}}" for order "{{productName}}" ({{orderId}}).

• If in WIP / Packed status: We have submitted your cancellation request. Please allow up to 24 hours for the cancellation status to update, after which your refund will be initiated as per your payment mode.
• If Out for Delivery: As the order is already out for delivery, it cannot be cancelled from our end. Kindly refuse the delivery at your doorstep, and the order will be returned and refunded automatically.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-delivery-status-not-updated',
    category: 'Return / Exchange',
    scenario: 'Delivery Status Not Updated (Delivered on App Remains Shipped)',
    keywords: [
      'delivery status not updated',
      'time taken to mark order delivered',
      'remains shipped',
      'not marked delivered',
      '24 hours ml',
      '48 hours 3pl',
      'shipped to delivered',
    ],
    mandatoryChecks: [
      'Status update SLA: 24 hours for ML/FKL and 48 hours for 3PL from the time of delivery.',
      'Probe approximate delivery time from the customer and record it in Incident/Task notes.',
      'If 24h (ML/FKL) or 48h (3PL) has NOT crossed: Ask Cx to wait; tag Return/Exchange > How do I return/exchange this item? > Time taken to mark order delivered.',
      'If 24h / 48h HAS crossed: Request Product images (PPMP & Non-PPMP) + Barcode image (Non-PPMP), raise Task (ML/3PL - Order Status - Shipped To Delivered), and share Task TAT.',
    ],
    agentGuidance: [
      'Issue Type (Post SLA): Return/Exchange > How do I return/exchange this item? > Delivery status not updated (Selector: Mark Order as - Delivered, SA Level: Packet).',
    ],
    emailSubject: 'Update on Delivery Status — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for letting us know that your order "{{productName}}" ({{orderId}}) has been delivered while the app status still reflects as Shipped.

[If within 24h ML/FKL or 48h 3PL]: Please allow up to 24 hours (for ML/FKL) / 48 hours (for 3PL) from delivery for the status to update automatically.

[If SLA crossed]: To help us update your order status on priority, please reply with clear images of the product received and the barcode sticker (for Non-PPMP). We have logged your request and will share an update within [Task TAT].

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-change-mode-of-refund',
    category: 'Refund',
    scenario: 'Cancel Return/Exchange — Change Mode of Refund',
    keywords: [
      'change mode of refund',
      'refund mode',
      'neft',
      'imps',
      'rbi guidelines',
      'pps',
      'cancel return',
    ],
    mandatoryChecks: [
      'Refund mode CANNOT be changed from our end once the return is created by the customer.',
      'LEGAL COMPLIANCE: NEVER use the phrase "as per RBI guidelines" in any refund TAT communication.',
      'Guide Cx to cancel the existing return and create a new return with their preferred refund mode within the return window.',
    ],
    agentGuidance: [
      'Issue Type: Return/Exchange > Cancel my Return/Exchange > Change mode of Refund (SA Level: Return).',
      'Check PPS/IMPs log once return is marked picked up / accepted to share accurate refund status & TAT (refer Article 0002).',
    ],
    emailSubject: 'Regarding Refund Mode Change — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for reaching out regarding changing the refund mode for your return request on "{{productName}}" ({{orderId}}).

Please note that the refund mode cannot be modified from our end once a return has been created. You can easily cancel the current return request from the Myntra App (Profile -> Orders -> Select Return -> Cancel Return) and create a new return with your preferred refund mode within the return window.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-tag-loop-wrong-unreadable',
    category: 'Return / Exchange',
    scenario: 'Tag Loop Wrong / Unreadable (Maturity, Cohort & Pincode Action A/B)',
    keywords: [
      'tag loop wrong',
      'tag loop unreadable',
      'unreadable',
      'seal tag mismatch',
      'maturity',
      'cohort',
      'flagged pincode',
      'detached tag loop',
    ],
    mandatoryChecks: [
      'Confirm whether the Tag Loop is attached to the product or NOT attached (detached/broken -> follow Detached Tag Loop SOP).',
      'Check 1 (Maturity): Early/New -> Action A (Raise Task & share TAT). Mature -> Check 2.',
      'Check 2 (Cohort): A1 -> Check 3. A2 or A3 -> Action A.',
      'Check 3 (Flagged Pincode): Yes -> Action A. No -> Action B (L1 creates & closes Task, approves claim + return/exchange, shares Pickup & Refund/Delivery TAT).',
    ],
    agentGuidance: [
      'Return Tag: Return/Exchange > Why is my return rejected/put on hold? > Tag Loop Wrong/Unreadable (SA Level: Return, Task: RETURN - Return/Exchange Request - Tag Loop Wrong/Unreadable).',
      'Exchange Tag: Return/Exchange > Why is my Exchange rejected/put on hold? > Tag Loop Wrong/Unreadable (SA Level: Item of parent item).',
      'Note: If unable to approve exchange in Action B, keep Task open and share Task TAT.',
    ],
    emailSubject: 'Update on Tag Loop Verification — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This is regarding your return/exchange request for "{{productName}}" ({{orderId}}) that was placed on hold due to an unreadable/mismatched seal tag.

[Action A]: I have raised a priority verification ticket ({{incidentId}}) with our quality team. We will review and update you within [Task TAT].

[Action B — Approved]: Your claim has been approved and your return/exchange has been processed. Your pickup/delivery will be completed within [TAT], followed by your refund/replacement as per standard timelines.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-tag-loop-damaged-detached-missing',
    category: 'Return / Exchange',
    scenario: 'Tag Loop Damaged / Detached / Missing (90-Day Exception Log <= 3)',
    keywords: [
      'tag loop damaged',
      'tag loop detached',
      'tag loop missing',
      'broken tag',
      'exception log',
      'nike',
      'birkenstock',
      'adidas',
      'mli',
      'roh complaints approved',
    ],
    mandatoryChecks: [
      'Brand Restriction (Action B): For Nike, Birkenstock, Adidas, Adidas Originals & MLI brands, DO NOT approve return — raise respective task & share Task TAT.',
      'Check Maturity -> Cohort (A1) -> Flagged Pincode (No) -> Exception Log (Profile > Exception logs > ROH Complaints Approved in last 90 days).',
      'If total ROH approvals <= 3: Approve claim, close/document task, approve/create Return or Exchange, share TAT.',
      'If total ROH approvals > 3 (or Early/New, A2/A3, Flagged Pincode): Follow Action A — raise Task & share Task TAT (if task already exists, follow Parent Task Follow-UP SOP).',
    ],
    agentGuidance: [
      'Return Issue Type: Return/Exchange > Why is my return rejected/put on hold? > Tag Loop Damaged / Detached / Missing (SA Level: Return).',
      'Exchange Issue Type: Return/Exchange > Why is my Exchange rejected/put on hold? > Tag Loop Damaged / Detached / Missing (SA Level: Item of parent order).',
    ],
    emailSubject: 'Regarding Seal Tag Issue — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for reaching out regarding the damaged/detached/missing tag loop on "{{productName}}" ({{orderId}}).

[Action A / Restricted Brand]: We have logged your concern under "{{incidentId}}" with our verification team. Rest assured, we are reviewing this on priority and will update you within [Task TAT].

[Action B — Approved]: Your claim has been approved and your return/exchange is confirmed. Pickup/delivery will be arranged within [Pickup/Delivery TAT].

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-scheduled-quicker-delivery-mnow',
    category: 'Delivery',
    scenario: 'Scheduled / Quicker Delivery Not Available (M-Express, M-Express+, MNOW)',
    keywords: [
      'scheduled delivery',
      'quicker delivery',
      'faster delivery',
      'express delivery',
      'm-express',
      'mnow',
      'cpd changed',
      'epd changed',
      'specific time',
    ],
    mandatoryChecks: [
      'Educate customer that scheduled or faster/expedited delivery is NOT available once an order is placed.',
      'M-Express: Metro = 2 days, Non-Metro = 3 days (select style IDs & pincodes). M-Express+ = Same day or next day.',
      'MNOW: Ultra-fast same-day delivery within 30 mins – 2 hrs (or overnight delivered before 2 PM next day), based on style & pincode.',
      'If CPD/EPD changed: Apologize and reassure delivery on or before the revised promised date shown in the App.',
    ],
    agentGuidance: [
      'Issue Type: Delivery > I want Delivery at specific time > Scheduled/Quicker Delivery Not Available.',
      'SA Level: Non-Order (if order not placed) or Order/Packet Level (if order placed).',
    ],
    emailSubject: 'Regarding Faster / Scheduled Delivery — Order {{orderId}}',
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for reaching out regarding faster/scheduled delivery for "{{productName}}" ({{orderId}}).

Currently, we do not have an option to schedule a specific delivery slot or expedite an already placed order. However, rest assured that our logistics team is working to deliver your order on or before the Promised Date shown in your Myntra App.

For future orders, you can check for M-Express or MNOW (30 mins – 2 hrs ultra-fast delivery) availability on the Product Display Page and Checkout based on your PIN code.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
];
