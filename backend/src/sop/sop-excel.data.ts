import type { SopScenario } from './sop.data';

export const SOP_EXCEL_SCENARIOS: SopScenario[] = [
  {
    id: 'excel-roh-probed-more-info',
    category: 'Return / Exchange',
    scenario: 'ROH Cases - Probed for more information',
    subScenarios: [
      'Customer dispute that place the order and received the wrong product',
      'Customer dispute that received the product but after use product was defective',
      'Customer dispute that place the order on open box delivery but delivery agent share the images which is incorrect so confirm the images with the customer',
    ],
    keywords: [
      'roh',
      'probed for more information',
      'open box delivery',
      'obd',
      'defective after use',
      'dpwd',
      'dpd',
      'ppmp',
      'non-ppmp',
    ],
    mandatoryChecks: [
      'PPMP product: Request Complete product image + Image displaying brand name.',
      'Non-PPMP product: Request Complete product images + Barcode image.',
      'While requesting images, inform Cx resolution will be provided within 48 hours after receiving images.',
      'Once images are received: Create return with Reason "Different product was delivered, DPWD,9" & Sub-reason "Different product was delivered, DPD,7" -> auto task generated -> share 24 hours TAT.',
      'In Task notes, MANDATORILY add the Incident ID where Cx shared images.',
    ],
    agentGuidance: [
      'Issue Type: Return/Exchange > Pickup/Exchange serviceability/policy > ROH Cases - Probed for more information.',
      'Send communication requesting clear images via Help Text.',
    ],
    emailSubject: 'Image Verification Required — Order {{orderId}}',
    emailTemplate: `[VOICE CALL / IN-APP SCRIPT]

"I understand your concern regarding {{productName}}, {{customerName}}. To process this on priority, please share clear images of the complete product along with the [brand name tag (for PPMP) / barcode sticker (for Non-PPMP)] via the link/communication sent to your Myntra App. Once we receive the images, we will provide a resolution within 48 hours."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-wrong-product-received-voice',
    category: 'Return / Exchange',
    scenario: 'Wrong Product Received',
    subScenarios: [
      'Customer dispute that place the order and received the wrong product',
      'Customer dispute that place the order and return on hold',
      'Customer dispute that place the order and parent task was declined but customer reached after 7 days / within 7 days',
    ],
    keywords: [
      'wrong product',
      'wpr',
      'return on hold',
      'outside return window',
      'within return window',
      'address not eligible',
    ],
    mandatoryChecks: [
      'ROH complaint accommodated ONLY if Cx contacts within R/E window or initiated R/E within window.',
      'Communicate EXACT 24-hour TAT from moment complaint is raised (e.g., "20 Sep 3:16 PM").',
      'Garbage item (polybags/papers/cotton/waste) = Full Missing Product SOP. Incorrect usable/torn item = WPR SOP.',
      'Ongoing Tech Issue ("Address not eligible for pickup"): Check Response Sheet first to avoid duplicate entries before filling Form.',
    ],
    agentGuidance: [
      'Within return window: Decline on-hold return (or ask Cx to cancel) -> guide Cx to create return selecting "Different product was delivered". Tag Return/Exchange > How do I return/exchange this item? > Incorrect Reason selected while Return creation (SA Level: Item).',
      'Outside return window (Images NOT available): Probe images (barcode not mandatory for L1 while creating task). Tag ROH Cases - Probed for more information.',
      'Outside return window (Images available): Tag Return/Exchange > Why is my return rejected/put on hold? > Wrong Product (SA Level: Return).',
    ],
    emailSubject: 'Wrong Product Received — Order {{orderId}}',
    emailTemplate: `[VOICE CALL SCRIPT]

"I sincerely apologize that you received the wrong product instead of {{productName}}, {{customerName}}.
• [If within return window]: Let me guide you to cancel the incorrect return and raise a fresh return under 'Different product was delivered' on the Myntra App.
• [If auto-task raised]: I have raised your complaint ({{incidentId}}), and our team will share an update within exactly 24 hours by [Exact Date & Time]."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-guided-exchange-wpr-voice',
    category: 'Return / Exchange',
    scenario: 'Wrong Product',
    subScenarios: [
      'Customer dispute that place the order and received the wrong product',
      'Customer dispute that place the order and return/exchange on hold',
    ],
    keywords: [
      'guided exchange',
      'exchange on hold',
      'exchange wpr',
      'no return coupon',
      'exchange only',
      'doorstep on hold',
    ],
    mandatoryChecks: [
      'Mandatory "SMART Checks" for Ekart Logistics (Ekart, Ekart E2E, Flipkart logistics).',
      'If Exchange is correctly on Hold & no approval yet: Do NOT create Disputing Delivery Attempt task.',
      'Raise all exchange-related issues at the PARENT ITEM LEVEL.',
      'If Exchange approved & before APD -> share APD; on/after APD -> follow Delayed Delivery SOP.',
      'For Ray-Ban/Oakley Smart Glasses or Meta Glasses: refer AA_Ray-Ban Smart Glasses/Meta Glasses_Returns.',
    ],
    agentGuidance: [
      'Scenario 1 (Exchange created, wrong reason, not on hold): Cancel current exchange -> guide Cx to create exchange selecting "Different product (Not what I ordered)" -> "Received a completely different product".',
      'Scenario 2 (Doorstep on hold for WPR): Raise task & share exact TAT + due time. Tag Return/Exchange > Why is my Exchange rejected/put on hold? > Wrong Product Received (Task: Exchange > Non-returnable products > Wrong product received, SA Level: Item Parent Order).',
      'Scenario 3/4 (Not created / Exchange period breached): Follow Guided Return WPR or probe JPG images (PPMP: Product+Brand; Non-PPMP: Product+Barcode) and create return DPWD,9 / DPD,7.',
    ],
    emailSubject: 'Exchange Wrong Product — Order {{orderId}}',
    emailTemplate: `[VOICE CALL SCRIPT]

"I understand your exchange for {{productName}} is facing an issue, {{customerName}}.
• [If Exchange not created / wrong reason]: Let's stay on the call and I will guide you step-by-step on the Myntra App: Profile -> Orders -> Exchange -> Different product (Not what I ordered) -> Received a completely different product.
• [If On Hold at Doorstep]: I have raised a priority task ({{incidentId}}) and you will receive an update by [Exact Date & Time]."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-no-pickup-attempt-voice',
    category: 'Pickup / Return',
    scenario: 'No Pick Up Attempt',
    subScenarios: [
      'Customer dispute that place the order and delivery agent done the fake pickup attempt',
      'Customer dispute that place the order and guided delivery agent to wait 2 to 3 min but marked fake attempt',
      'Customer dispute that place the order and return the same but delivery agent done one ring call and disconnected',
    ],
    keywords: [
      'no pickup',
      'no pick up attempt',
      'disputing pickup',
      'fake pickup',
      'one ring call',
      'ndr',
      'ofp',
      '3pl otp',
    ],
    mandatoryChecks: [
      'If Return is on hold (Pickup tracking ID not generated): Do NOT create disputing pickup task — follow auto-task/On-Hold SOP.',
      'ML / FKL / Ekart pickups are NOT OTP-based. All 3PL pickups ARE OTP-based (inform Cx NOT to share OTP until SDA reaches doorstep).',
      'Check if Task already exists on Return ID (Delayed or Disputing): Follow up on SAME Task, no duplicate Task.',
      'Capture Old Return ID, creation date of old RID, and new RID in Task/INC notes.',
      'Do NOT assure 24-hour reattempt — inform Cx we will TRY to reattempt within 24 hours and follow up until Task TAT.',
    ],
    agentGuidance: [
      'Issue Type: Return/Exchange > I do not agree with your Pick up attempt > No Pick Up Attempt (Task: Pick-Up > Disputed pickup > Disputing pick up attempt, Queue: Outbound, SA Level: Return).',
      'If Pickup Details show Refused / Not Reachable / Out of Delivery Area / Incorrect Number: educate Cx on NDR (call/SMS/email within 24 hours to confirm reattempt).',
      'OFP <= 1 day: Before 8 PM wait till 8 PM; After 8 PM wait 24 hours.',
    ],
    emailSubject: 'Pickup Attempt Dispute — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Fake Pickup Attempt]

"As per our records, the pickup partner was out for pickup on [Date]. However, the attempt was marked as failed due to a reschedule request. May I kindly confirm whether the pickup attempt was successfully completed?

Thank you for bringing this to our attention. A ticket ({{incidentId}}) has been raised for your concern, and we will proactively follow up and provide an update on or before [Task TAT]. Be assured that the next pickup attempt will be completed within the next 24 hours.

You can track the status of your ticket via the Help Center on the Myntra App or Website.

[For 3PL Pickups Only]: Please do not share any OTP with the pickup executive until they arrive at your doorstep."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-fake-delivery-attempt-voice',
    category: 'Delivery',
    scenario: 'Fake Delivery Attempt',
    subScenarios: [
      'Customer dispute that place the order and delivery agent done the fake attempt',
      'Customer dispute that place the order and guided delivery agent to wait 2 to 3 min but marked fake attempt',
      'Customer dispute that place the order and delivery agent done one ring call and disconnected',
      'Delivery agent asked customer to pick up product from another location and denied doorstep delivery',
    ],
    keywords: [
      'fake delivery',
      'fake attempt',
      'disputing delivery',
      'one ring',
      'fkl otp',
      'cancellation otp',
      'ndr',
      'heavy load',
      'doorstep refusal',
    ],
    mandatoryChecks: [
      'For FKL orders: MANDATORILY inform Cx NOT to share any cancellation OTP with SDA if they do not want to cancel the order.',
      'Check if Task already exists on Packet ID (Delayed or Disputing): Follow up or Re-open SAME Task — no duplicate Task.',
      'If marked failed delivery due to heavy load: Still raise Disputing Delivery Attempt task.',
      'If Exchange is on hold: Follow On-Hold SOP, do NOT raise disputing delivery task.',
      'Inform Cx we will attempt again in the next 24 hours (NDR triggers within 24h for Refused/Not Reachable/Incorrect Number).',
    ],
    agentGuidance: [
      'Issue Type: Delivery > I do not agree with the Delivery Attempt > Fake Delivery Attempt (Task: ML/3PL > Disputed delivery > Disputing delivery attempt, SA Level: Packet).',
      'OFD <= 1 day (no update): Before 8 PM -> wait till EOD (9 PM); After 8 PM -> wait 24 hours.',
      'If Cx wants to cancel at doorstep: FKL Cancellation OTP -> IVR/SMS/Email consent within 24h -> RTO within 24h -> Refund.',
    ],
    emailSubject: 'Delivery Attempt Dispute — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Fake Delivery Attempt]

"As per our records, the delivery partner was out for delivery on [Date]. However, the attempt was marked as failed due to a reschedule request. May I kindly confirm whether the delivery attempt was successfully completed?

Thank you for bringing this to our attention. A ticket ({{incidentId}}) has been raised for your concern, and we will proactively follow up and provide an update on or before [Task TAT]. Rest assured, the next delivery attempt will be completed within 24 hours.

You can track the status of your ticket through the Help Center on both the Myntra App and Website.

[For Flipkart Logistics (FKL) Only]: Please do NOT share any cancellation OTP with the delivery executive unless they are at your doorstep and you want to cancel the order."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-time-taken-pickup-voice',
    category: 'Pickup / Return',
    scenario: 'Time taken for Pickup',
    subScenarios: [
      'Customer wants to confirm the pickup date',
      'Customer wants to confirm pickup status (approved or not)',
      'Customer says it is taking too much time for the pickup',
    ],
    keywords: [
      'time taken for pickup',
      'pickup date',
      'when will pickup',
      'pickup status',
      '3 attempts',
      'qc',
    ],
    mandatoryChecks: [
      'ML/FKL/Ekart pickups are NOT OTP-based; all 3PL pickups ARE OTP-based (inform Cx not to share OTP until SDA reaches doorstep).',
      'Overall 3 attempts are made to pick up the item.',
      'QC + Refund TAT: Ekart/FKL Open Box = Instant (max 24h) | Ekart/FKL Closed Box = 8 Business Days | 3PL Open Box (Delhivery/ECom) = 48 Hours | 3PL Closed Box = 7 days pickup + 8 Business Days (ECom 7 BD) | Self-Ship = 3 Business Days.',
    ],
    agentGuidance: [
      'Issue Type: Return/Exchange > Where is my pickup? > Time taken for Pickup (SA Level: Return).',
      'If Pickup Done status not updated: Tag Refund > refund pending > Time taken for refund (24h for EK/FKL Open Box; 48h for 3PL/Closed Box).',
    ],
    emailSubject: 'Pickup Schedule — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Pickup Status & QC/Refund TAT]

[Out for Pickup]:
"We are pleased to inform you that the pickup partner is currently en route to collect {{productName}}. Please be assured that the pickup will be completed by the end of the day today. Our logistics partner makes up to 3 attempts."

[Pickup Done Status Not Updated — Ekart/FKL Open Box]:
"As per our records, the pickup partner is still showing out for pickup today. Please wait 24 hours for the quality check status to update—your refund will be initiated promptly once updated."

[Pickup Done Status Not Updated — 3PL & Closed Box]:
"Please wait 48 hours for the quality check status to be updated. Once updated, the refund will be initiated (Closed Box QC + WH TAT: up to 8 Business Days; 3PL Open Box: within 48 hours)."

[For 3PL Pickups]: "Please do not share any OTP until the pickup executive reaches your doorstep."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-pickup-delayed-voice',
    category: 'Pickup / Return',
    scenario: 'Pick Up Delayed',
    subScenarios: [
      'Customer placed return but delivery agent still did not come for pickup',
      'Customer raised complaint for return pickup, did not get resolution, and called within timeline',
    ],
    keywords: [
      'pickup delayed',
      'pick up delayed',
      'delayed more than 3 business days',
      'pickup tat breached',
      'elixir pickup',
    ],
    mandatoryChecks: [
      'If Delayed Pickup Elixir flow is live for selected pincodes, follow Elixir SOP.',
      'If Return is on hold, follow On-Hold SOP — do NOT create delayed-pickup task.',
      'Check if Task already exists on Return ID (Delayed or Disputing): Follow up on SAME Task, no duplicate Task.',
      'Mandatory OTP info for 3PL: Do not share OTP until SDA reaches doorstep.',
    ],
    agentGuidance: [
      'Issue Type: Return/Exchange > Where is my pickup? > Pick Up Delayed (SA Level: Return).',
      'Task Category: Pick-Up > Delayed > Delayed more than 3 Business days. Share Task TAT & tracking via Help Center/SMS link.',
    ],
    emailSubject: 'Delayed Pickup Update — Order {{orderId}}',
    emailTemplate: `[VOICE CALL SCRIPT]

"I apologize for the delay in picking up {{productName}}, {{customerName}}. I have raised a priority delayed-pickup ticket ({{incidentId}}) for your return, and you will receive an update within [Task TAT]. You can also track it in the Help Center on the Myntra App."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-missing-component-voice',
    category: 'Delivery',
    scenario: 'Missing component',
    subScenarios: [
      'Customer placed the order but item is missing in the order',
      'Customer placed the order and delivery agent delivered an empty box',
    ],
    keywords: [
      'missing component',
      'empty box',
      'item missing',
      'missing product',
      'garbage',
      'only shoelace',
      'only charger',
      'only belt',
    ],
    mandatoryChecks: [
      'Garbage item (polybags, papers, cotton, waste) instead of product = Full Missing Product (Missing Component SOP) with clear Cx VOC.',
      'Incorrect usable/damaged item (e.g., torn towel) = Wrong Product Received SOP.',
      'Primary product missing & only accessory received (e.g., belt without dress, shoelace without shoes, charger without headphones) = Full Missing Product.',
      'If Cx asks for SDA contact post-delivery: use system-controlled security script (never share SDA number).',
    ],
    agentGuidance: [
      'Verify whether full/partial item is missing and raise Missing Component task with clear Cx VOC.',
      'Advise Cx NOT to create a Return/Exchange request while investigation is in progress.',
    ],
    emailSubject: 'Missing Item Investigation — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Missing Component (Partial / Full)]

[Step 1 — Probing]:
"I understand it is disappointing to receive an incomplete/empty package for {{productName}}, {{customerName}}, and I apologize for the unpleasant experience. [For Partial: Kindly confirm if the product is unused, unwashed with all price tags and stickers intact.] To investigate further, what was the condition of the package—was it tampered with (delivered in open condition or re-sealed with cello tape/adhesive)?"

[Step 2 — Post Ticket Raised]:
"Thank you for sharing the details. A priority ticket ({{incidentId}}) has been raised for the missing item, and we will investigate and provide an update by [Task TAT].

Mandatory Note: Please do NOT create a return/exchange from your side while the ticket is under investigation (if already created, please cancel it). Need not worry about the return window expiring—if approved, we will create the return on your behalf."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-dispute-wpr-reinvestigation-voice',
    category: 'Return / Exchange',
    scenario: 'Dispute - Wrong Product received',
    subScenarios: [
      'Customer received wrong product, claim has been declined, and still disputing',
      'Parent task was declined and customer reached within 7 days / after 7 days',
    ],
    keywords: [
      'dispute wrong product',
      'wpr reinvestigation',
      're-investigation',
      'parent task declined',
      '7 days',
      'hard decline',
    ],
    mandatoryChecks: [
      'Reinvestigation requests are ONLY considered within 7 days of the parent task’s decline (after 7 days -> Hard Decline, update notes in primary task).',
      'Mandatory Notes: Include the declined Parent Task ID in the notes or mandatory task field.',
      'If return is active -> raise task on Return level. If return is declined -> create a new return with WPR reason and create dispute task by closing primary task.',
    ],
    agentGuidance: [
      'Issue Type: Return/Exchange > Reinvestigation Request > Dispute - Wrong Product received (SA Level: Return).',
      'Task: Dispute > Reinvestigation Request > Wrong Product received. Share Task TAT.',
    ],
    emailSubject: 'Re-investigation Request — Order {{orderId}}',
    emailTemplate: `[VOICE CALL SCRIPT]

"I understand you are disputing the declined claim for {{productName}}, {{customerName}}. Since you reached out within 7 days, I have raised a reinvestigation task ({{incidentId}}) referencing your previous ticket, and our team will review and update you within [Task TAT]."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-change-address-phone-size-voice',
    category: 'Order',
    scenario: 'Change of address/mobile number/order size of the order post-placing the order',
    keywords: [
      'change address',
      'change phone',
      'mobile number',
      'order size',
      'modify order',
      'ppmp',
      'wip',
      'packed',
      'shipped',
    ],
    mandatoryChecks: [
      'DO NOT change address from SA. Exchange order address change is NOT allowed.',
      'For PPMP products: address/phone change CANNOT happen in any status (Tag Order > I want to modify my order > Order Not In WIP).',
      'In WIP: guide Cx to use "Change Address" under Order Details on App; if unavailable, cancel & place fresh order.',
      'In Packed/Shipped or Size/Color change: NOT possible — inform Cx to cancel and place a fresh order.',
    ],
    agentGuidance: [
      'WIP / Size change: Issue Type Order > I want to modify my order (ph/addr etc) > Change requested (SA Level: Order, Status: Resolved).',
      'Packed/Shipped / PPMP: Issue Type Order > I want to modify my order (ph/addr etc) > Order Not In WIP (SA Level: Order, Status: Resolved).',
    ],
    emailSubject: 'Order Modification Query — Order {{orderId}}',
    emailTemplate: `[VOICE CALL SCRIPT]

"• [If WIP]: You can update the address/phone number directly under 'Order Details -> Change Address' on the Myntra App. If the option is unavailable, you may cancel and place a fresh order.
• [If Packed/Shipped/PPMP/Size Change]: Once an order is packed/shipped (or for size/color changes), it cannot be modified. You can cancel the current order (or refuse at doorstep) and place a fresh order."`,
    source: 'sop-excel',
    lobs: ['voice'],
  },
  {
    id: 'excel-delayed-delivery-ofd-8pm',
    category: 'Delivery',
    scenario: 'Delayed Delivery',
    subScenarios: [
      'Customer Dispute that place the order which is delayed',
      'Customer dispute that place the order which is delayed and complaint already raised but customer not ready to wait till timeline',
      'Customer dispute that multiple times share the delayed TAT over the call',
      'Customer dispute that want the order on time due to going out of station',
    ],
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
    emailSubject: 'Delayed Delivery — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"I sincerely apologize for the delay in delivering your {{productName}} ({{orderId}}), {{customerName}}. I completely understand how important timely delivery is for you.

As per the current order status, I request you to please wait until [9:00 PM today (EOD) / 24 hours if OFD / 72 hours if Non-OFD / Task TAT Date] for the delivery update. Once your order is out for delivery, you will also receive a WhatsApp message to confirm your availability.

I have logged/updated your concern under {{incidentId}} so our logistics team prioritizes this."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-coupon-awareness-qr-bag-of-joy',
    category: 'Coupon / Offers',
    scenario: 'Customer Awareness | Anxiety',
    subScenarios: [
      'Customer wants to confirm the APD date',
      'Customer wants to confirm when the order will show Out for Delivery in the App',
      'Customer wants to confirm the current location of the product',
      'Customer says APD is today but order is still not Out for Delivery',
    ],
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
    emailSubject: 'Coupon / Awareness — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"Sure {{customerName}}, I'll clarify the coupon policy for you:
• Coupon Aggregation: At checkout, you can uncheck the auto-applied coupon and manually select another eligible coupon.
• Bag of Joy / QR Code (MYNTBOJ): This surprise coupon can be claimed only once per account. If you haven't claimed it before, please scan the QR code on a flat surface using the latest Myntra App or open myntra.com/growth/qrclaim/bagofjoy.
• Sign-up coupons apply only on the first order of a new account, and corporate coupons like EMP20 require logging in with your corporate email ID."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-otp-authentication-unable-to-verify',
    category: 'Account / Security',
    scenario: 'Unable to verify',
    subScenarios: [
      'Cx does not have the phone number handy & unable to share OTP',
      'Cx states registered mobile number does NOT have incoming service active',
      'Cx is calling from a Dual-Sim phone and OTP is being sent to the 2nd SIM',
      'Cx still disagrees to share OTP',
    ],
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
    emailSubject: 'OTP Authentication — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, for the security of your account and confidential order details, OTP verification is mandatory when calling from a different or unregistered mobile number. Your registered number ends with [last 4 digits].

[If phone not handy / Dual-SIM / incoming inactive]: Since we cannot complete OTP verification right now, I won't be able to access or share account details on this call. Please recharge/keep your registered number handy and call us back from your registered mobile number.

[If registered number is permanently out of service]: I am raising a support ticket for you so our team can verify and assist you end-to-end within [Task TAT]."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat', 'email'],
  },
  {
    id: 'excel-call-transfer-unhappy-resolution',
    category: 'Escalation / Voice',
    scenario: 'Unhappy with resolution',
    subScenarios: [
      'Customer threatens to go on Social Media / consumer forum / CEO / legal (FIR/Court/Police)',
      'Customer states CS agent contacted unofficially OR abused customer (VOICE)',
      'Customer demands/wants to talk to a senior / supervisor (L1 - L1.5)',
    ],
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
    scenario: 'Call Drop',
    subScenarios: [
      'Customer disconnected the call between conversation',
      'Customer did not respond over the call',
      'Customer called customer care and accidentally disconnected the call',
    ],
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
    id: 'excel-return-exchange-created',
    category: 'Return / Exchange',
    scenario: 'Return/Exchange Created',
    keywords: [
      'return exchange created',
      'self serve',
      'open ended exchange',
      '11:59 pm',
      'outbound',
    ],
    mandatoryChecks: [
      'CC CANNOT create an Open-Ended Exchange; Cx can create return/exchange until 11:59 PM on the last day of window.',
      'If Cx agrees to self-serve: guide Cx to create return/exchange from Myntra App -> Profile -> Orders.',
      'If CC creates Return/Exchange on Cx behalf: Tag Queue Outbound, Status Pending, and share Pickup/Refund or Delivery TAT.',
    ],
    agentGuidance: [
      'If Cx agrees to self-serve: Tag Return/Exchange > How do I return/exchange this item? > Return/Exchange Created (Inbound, Resolved).',
      'If CC creates Return/Exchange on Cx behalf: Tag Queue Outbound, Status Pending, share Pickup/Refund or Delivery TAT.',
    ],
    emailSubject: 'Return/Exchange Created — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, regarding your {{productName}} ({{orderId}}):

[If Eligible — Self-Serve]: You can create the return or exchange directly from the Myntra App -> Profile -> Orders -> Select Item -> Return/Exchange before 11:59 PM on the last day of your return window."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-return-exchange-serviceability-policy',
    category: 'Return / Exchange',
    scenario: 'Return/Exchange serviceability/policy',
    keywords: [
      'serviceability',
      'alteration',
      'cloudtailor',
      'one8',
      'non-returnable',
      'non-exchangeable',
      '14 days',
    ],
    mandatoryChecks: [
      'One8 Brand Exception: Items can ONLY be returned; exchange cannot be accommodated under any circumstances.',
      'Alteration (CloudTailor): Check Issue Log for Order > Alteration > Query. If blocked by alteration team, inform Cx and route to WhatsApp Alteration channel.',
      'For ROH/EOH on Non-Returnable/Non-Exchangeable items: complaint accepted ONLY within 14 days from delivery.',
      'If Exchange-Only item has required size out of stock (non-ROH): accommodate Return request as exception.',
    ],
    agentGuidance: [
      'Non-Ret & Non-Ex: Tag Return/Exchange > Pickup/Exchange serviceability/policy > Return/Exchange serviceability/policy (Status: Resolved, Level: Item).',
    ],
    emailSubject: 'Return/Exchange Serviceability & Policy — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, regarding your {{productName}} ({{orderId}}):

[If Non-Returnable / Non-Exchangeable]: As mentioned on the Product Display Page, this item falls under the non-returnable/non-exchangeable category, so we won't be able to process a return or exchange.

[If Exchange-Only & Size Out of Stock]: Since your required size is currently out of stock, I can accommodate a return request for you as an exception."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-incorrect-reason-wpr-15day-rule',
    category: 'Return / Exchange',
    scenario: 'Incorrect Reason selected while Return creation',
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
    emailSubject: 'Incorrect Return Reason — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, I can see the return request for {{productName}} ({{orderId}}) was raised with an incorrect reason. Please cancel the existing return request on your Myntra App and create a fresh one:
1. Go to Profile -> Orders -> Select {{productName}}
2. Tap Return -> Select 'A different product was delivered' -> 'Received a completely different product'
3. Upload clear photos of the complete product, brand/price tag, and barcode sticker (if Non-PPMP)
4. Select your refund mode and tap Done.

Once created, an automatic verification task will be generated and we will share a resolution within 24–48 hours."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-incorrectly-marked-delivered-5day',
    category: 'Delivery',
    scenario: 'Incorrectly marked delivered',
    subScenarios: [
      'Customer says order has been marked delivered over the call but did not receive product',
      'Customer reached out within 5 days vs post 5 days since order marked delivered',
    ],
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
    emailSubject: 'Incorrectly Marked Delivered — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"I sincerely apologize for the inconvenience, {{customerName}}. Let me first check the drop-off details for {{productName}} ({{orderId}}) — could you please confirm if any family member, neighbour, or security guard collected the parcel?

[If within 5 days & not received]: I have raised a priority investigation ticket ({{incidentId}}) with our logistics team to verify the delivery proof. You will receive an update within [Task TAT]. Please do NOT create any return or exchange request while this investigation is open."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-dispute-incorrectly-marked-delivered',
    category: 'Delivery',
    scenario: 'Dispute - Incorrectly Marked Delivered',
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
    emailSubject: 'Dispute Incorrectly Marked Delivered — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, regarding your dispute for order {{orderId}} under {{incidentId}}:

[If within 5 days of parent decline & not previously reopened]: I have initiated/re-opened a reinvestigation with our logistics team to re-verify the delivery proof. We will share an update with you within [Follow-up TAT]. Please do not raise a return/exchange request until this is resolved.

[If beyond 5 days / already reopened earlier]: As per our 5-day reinvestigation policy, we won't be able to reopen this claim further."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-order-cancellation-request',
    category: 'Order',
    scenario: 'Customer Initiated/Requested Order Cancellation',
    subScenarios: [
      'Customer wants to cancel product as order got delayed in delivery/shipping',
      'Order status is WIP / Packed or cancellation already raised but not cancelled',
      'Order status is Shipped or cancellation already raised but not cancelled',
    ],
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
    emailSubject: 'Order Cancellation — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"Sure {{customerName}}, regarding your cancellation request for {{productName}} ({{orderId}}):

• [If WIP / Packed]: I have submitted your cancellation request under {{incidentId}}. Please allow up to 24 hours for the cancellation to reflect, after which your refund will be initiated to your original payment mode. (Note: If there are multiple items in the same packet, the entire packet gets cancelled.)
• [If Out for Delivery]: Since the order is already out for delivery, it cannot be cancelled from our backend. Please refuse the delivery at your doorstep, and your refund will be processed automatically once it returns."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-delivery-status-not-updated',
    category: 'Return / Exchange',
    scenario: 'Delivery status not updated',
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
    emailSubject: 'Delivery Status Not Updated — Voice Call Script',
    emailTemplate: `[VOICE / CHAT SCRIPT — Order Status Not Updated as Delivered]

[Within 24h FKL/ML or 48h 3PL]:
"As far as I have checked, {{productName}} ({{orderId}}) was delivered today. It takes up to 24 hours (ML/FKL) or 48 hours (3PL) for the delivery status to update in the app. Please wait for this timeline—if it remains unchanged after 24/48 hours, reach out to us and we will help resolve it."

[Post 24h FKL/ML or 48h 3PL]:
"We are sorry that your order is not marked as delivered yet. To prioritize this:
- [PPMP]: Please share clear images of the product along with brand details.
- [Non-PPMP]: Please share clear images of the product along with the barcode.
Let me forward this right away—we will share further updates on or before [Task TAT]. You can track your ticket in the Help Center on the Myntra App or Website."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-change-mode-of-refund',
    category: 'Refund',
    scenario: 'Change mode of Refund',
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
    emailSubject: 'Change Mode of Refund — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, once a return request is created, the refund mode cannot be changed from our end. However, you can easily cancel the current return from your Myntra App (Profile -> Orders -> Select Return -> Cancel Return) and create a new return with your preferred refund mode, as long as it's within the return window."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-tag-loop-wrong-unreadable',
    category: 'Return / Exchange',
    scenario: 'Tag Loop Wrong/Unreadable',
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
    emailSubject: 'Tag Loop Wrong / Unreadable — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, could you please confirm whether the tag loop is still attached to {{productName}} ({{orderId}}) or detached?

[Action A]: Your return/exchange is on hold due to an unreadable/mismatched seal tag. I have raised a priority verification ticket ({{incidentId}}) with our quality team, and we will update you within [Task TAT].

[Action B — Approved]: Your claim has been approved and your return/exchange is processed. Pickup/delivery will be completed within [TAT], followed by your refund/replacement."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-tag-loop-damaged-detached-missing',
    category: 'Return / Exchange',
    scenario: 'Tag Loop Damaged/Detached/Missing',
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
    emailSubject: 'Tag Loop Damaged / Missing — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, regarding the damaged/detached/missing tag loop on {{productName}} ({{orderId}}):

[Action A / Restricted Brand (Nike/Birkenstock/Adidas/MLI)]: I have logged your concern under {{incidentId}} with our verification team. They will review it on priority and share an update within [Task TAT].

[Action B — Approved]: Your claim has been approved and your return/exchange is confirmed. Pickup/delivery will be arranged within [Pickup/Delivery TAT]."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'excel-scheduled-quicker-delivery-mnow',
    category: 'Delivery',
    scenario: 'Scheduled/Quicker Delivery Not Available',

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
    emailSubject: 'Scheduled / Quicker Delivery — Voice Call Script',
    emailTemplate: `[VOICE CALL SCRIPT]

"{{customerName}}, currently we don't have an option to schedule a specific delivery time slot or expedite {{productName}} ({{orderId}}) once the order is placed. However, our logistics team is working to deliver it on or before the Promised Date shown in your Myntra App.

For future orders, you can check M-Express (2–3 days) or MNOW (30 mins – 2 hrs) availability directly on the product page and checkout for your pincode."`,
    source: 'sop-excel',
    lobs: ['email', 'voice', 'chat'],
  },
  {
    id: 'word-refund-rrn-arn-tat',
    category: 'Refund',
    scenario: 'Refund Pending / RRN & ARN Status / Payment Mode TAT',
    keywords: [
      'refund pending',
      'rrn',
      'arn',
      '104 hours',
      'pps blank',
      'bank_account_updated',
      'neft',
      'upi',
      'net banking',
      'credit card',
      'myntra credit',
      'myncash',
      'paylater',
      'lazypay',
    ],
    mandatoryChecks: [
      'Refund TAT by Payment Mode (Day 1 = Refund Initiated Date): UPI = 1 day | NEFT = 1 day | Wallets = 1 day (max 2d) | Debit/Credit Card = 5 days | Paylater/Lazypay = 5 days | Net Banking = 7 days | EMI = 7 days | Myntra Credit/SuperCoins/Gift Card = 2 hrs (max 2d).',
      'Pending UPI/Card/Net Banking Refund: Ask Cx to wait 104 hours for refund processing.',
      'PPS Blank (Cancellation/Return): Inform Cx refund is not initiated yet and will be processed within 24 hours.',
      'RRN Pending Customer Action: Ask Cx to edit bank details under My Myntra Account (PPS retries in 3–4 hours; if unable, log out & log back in).',
    ],
    agentGuidance: [
      'Issue Type: Refund > Return-refund pending > Time taken for refund / Refunded TAT shared / Refunded-Shared Bank ref (when RRN/ARN shared) / ARN Number Required (when ARN missing post TAT).',
      'For Cancellation: Refund > Order Cancelled/RTO/LOST > Refunded TAT shared / Refunded-Shared Bank ref.',
    ],
    emailSubject: 'Refund Status & RRN/ARN — Voice / Chat Script',
    emailTemplate: `[VOICE / CHAT SCRIPT — Refund Status]

[Pending (104 Hours)]:
"A refund of Rs. [Amount] was initiated on [Date] and is currently pending. Please wait up to 104 hours for the refund to be processed (this is the maximum timeframe)."

[PPS Blank (24 Hours)]:
"Your order has been cancelled, and the refund of Rs. [Amount] for {{productName}} is expected to be initiated within the next 24 hours."

[RRN Success — Share Bank Reference]:
"Your refund of Rs. [Amount] was initiated on [Date] and will be credited to your [UPI (1 day) / NEFT (1 day) / Card (5 days) / Net Banking (7 days)] within [TAT]. Your refund reference number (RRN/ARN) is [RRN/ARN]—please share this with your bank support team if needed."

[Myntra Credit / MynCash]:
"Your refund of Rs. [Amount] has been credited to your Myntra Credit / MynCash. Note that original credit validity does not extend on returns/cancellations."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'word-invoice-gt-charges',
    category: 'Order',
    scenario: 'Invoice Request & GT Charges',
    keywords: [
      'invoice',
      'get invoice',
      'gt charges',
      'goods and transport',
      'adidas invoice',
      'h&m invoice',
      'before august 2019',
      'corrupted invoice',
    ],
    mandatoryChecks: [
      'Cancelled Order: Invoice CANNOT be shared on a cancelled order.',
      'Shipped Order (not delivered): Educate Cx to download invoice from App once delivered.',
      'Unable to download / Corrupted / Pre-Aug 2019: Check if downloadable and send via InApp; if failing, highlight to TL/TC via Internal Highlight Form (Pending, 48h TAT).',
      'Adidas or H&M Invoice: Fill form and share 48 hours TAT (Status: Pending).',
      'GT Charges: Accounted separately for logistics/handling; dedicated invoice shared within 24 to 72 hours from delivery.',
    ],
    agentGuidance: [
      'Issue Type: Order > Invoice Related > Invoice Shared (or GT charges Enquiry for GT charges, SA Level: Order/Packet/Item).',
    ],
    emailSubject: 'Invoice & GT Charges — Voice / Chat Script',
    emailTemplate: `[VOICE / CHAT SCRIPT — Invoice & GT Charges]

[Self-Serve Steps]:
"You can download the invoice from the Myntra App: Go to 'My Orders' -> select the delivered item -> tap 'Get Invoice' below the item (the complete packet invoice will download)."

[Pre-Aug 2019 / Corrupted / Adidas / H&M]:
"I have escalated your invoice request to our team—please allow up to 48 hours for the invoice to be shared."

[GT Charges]:
"Rs. [Amount] has been levied as Goods & Transport (GT) charges for logistical and handling expenses. A dedicated invoice for GT charges will be shared within 24 to 72 hours from delivery."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'word-warranty-nexxbase',
    category: 'Return / Exchange',
    scenario: 'Warranty Related (Non-Returnable Manufacturing Defect)',
    keywords: [
      'warranty',
      'nexxbase',
      'manufacturing defect',
      '8882132132',
      'denial letter',
    ],
    mandatoryChecks: [
      'Confirm item is non-returnable/non-exchangeable as per policy, but covered under 1-year brand warranty for manufacturing defects.',
      'Share brand support details (Nexxbase: 8882132132 / support@nexxbase.com).',
      'If brand is unable to resolve, ask Cx to share the denial letter for further assistance.',
    ],
    agentGuidance: [
      'Issue Type: Return/Exchange > Pickup return/exchange serviceability policy > Return exchange serviceability policy.',
    ],
    emailSubject: 'Warranty Claim — Voice / Chat Script',
    emailTemplate: `[VOICE / CHAT SCRIPT — Warranty Claim]

"This product is not eligible for return or exchange under our return policy, {{customerName}}. However, it is covered under a 1-year warranty for manufacturing defects. You can contact the brand directly at 8882132132 or support@nexxbase.com. If the brand is unable to resolve the issue, please share the denial letter with us so we can assist you further."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'word-task-followup-scripts',
    category: 'Escalation / Voice',
    scenario: 'Task Raised / Delayed Response / Already Raised',
    keywords: [
      'task raised',
      'already raised',
      'delayed response',
      'ticket status',
      'follow up',
      'help center',
    ],
    mandatoryChecks: [
      'Check if a task is already raised before creating a new one.',
      'If delayed past expected timeline, assure Cx of an update within the next 24 hours.',
      'Remind Cx they can track ticket status anytime via Help Center on the Myntra App or Website.',
    ],
    agentGuidance: [
      'Use the matching Task Raised / Delayed / Already Raised script and update clear notes in the Incident.',
    ],
    emailSubject: 'Ticket Status Update — Voice / Chat Script',
    emailTemplate: `[VOICE / CHAT SCRIPT — Task Follow-up]

[Task Raised]:
"Your concern has been escalated and a ticket ({{incidentId}}) has been raised. We will proactively follow up and provide an update on or before [Task TAT]. You can also track it in the Help Center on the Myntra App/Website."

[Task Delayed]:
"Thank you for your patience. The resolution is taking slightly longer than anticipated, but we are actively working on it—you can expect an update within the next 24 hours."

[Task Already Raised]:
"A ticket is already raised for your concern, and we are actively following up. Kindly allow until [Task TAT] for a detailed update."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'word-email-support-callback',
    category: 'Escalation / Voice',
    scenario: 'Email Support & Call Back (Chat)',
    keywords: [
      'email support',
      'support@myntra.com',
      'callback',
      'call back',
      'call now',
      'chat support',
    ],
    mandatoryChecks: [
      'For Email Support: Ask Cx to email support@myntra.com with issue description, Order ID, and product/price tag images (24h response TAT).',
      'For Call Back on Chat: Inform Cx that chat support cannot initiate outbound calls; guide them to Profile -> Help Center -> Contact Us -> Call Now.',
    ],
    agentGuidance: [
      'Issue Type (Email Support): Other > Follow up > Callback - Email.',
    ],
    emailSubject: 'Email Support / Callback — Voice / Chat Script',
    emailTemplate: `[CHAT / VOICE SCRIPT — Email Support & Callback]

[Email Support]:
"Please send an email to support@myntra.com with a detailed description of the issue, your Order ID ({{orderId}}), and relevant product/price tag images. Our team will respond within 24 hours."

[Call Back Request in Chat]:
"We apologize for the inconvenience, but we are currently connected via chat support and cannot initiate an outbound phone call. To connect with voice support, please go to Profile -> Help Center -> select your issue -> Contact Us -> Call Now."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
];
