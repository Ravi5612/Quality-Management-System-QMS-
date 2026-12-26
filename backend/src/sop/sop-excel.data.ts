import type { SopScenario } from './sop.data';

export const SOP_EXCEL_SCENARIOS: SopScenario[] = [
  {
    id: 'voice-chat-delayed-delivery',
    category: 'Delivery',
    scenario: 'Delayed Delivery',
    subScenarios: [
      'Without OFD (APD breached)',
      'Order not OFD on APD day (Before/After 8 PM)',
      'With OFD (APD breached)',
    ],
    subScenarioDetails: {
      'Without OFD (APD breached)': {
        agentGuidance: [
          '1. Task available? YES -> Follow Task Followup SOP.',
          '2. Task available? NO -> Apologize for the delay, raise a relevant task, update Note(s), and share the task TAT.',
          '3. [IMPORTANT GUIDELINE: use Agent Assist screen to Create Incident]',
          '4. Tagging: Delivery###Where is my Order?###Delayed Delivery | SA Level: Packet ID.',
          '5. Task (Logic Selector): ML###Delayed delivery###Promise date crossed Not Reached DC | ML###Delayed delivery###Promise date crossed Reached DC | 3PL###Delayed delivery###Promise Date crossed.',
          '6. Article: AA_Delayed Delivery - [L1, L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Without OFD (APD Breached)]

"I sincerely apologize for the delay in delivering {{productName}} ({{orderId}}), {{customerName}}. I have raised/updated a priority Delayed Delivery ticket ({{incidentId}}) on your Packet ID, and our team will provide an update within [Task TAT]."`,
      },
      'Order not OFD on APD day (Before/After 8 PM)': {
        agentGuidance: [
          '1. Before 8:00 PM (on APD day): Inform the customer to wait till EOD. If Cx asks what EOD means -> clarify that delivery will happen by 9:00 PM.',
          '2. After 8:00 PM (on APD day): If order status = OFD -> inform Cx to wait for 24 hours. If order status != OFD (Non-OFD) -> inform Cx to wait for 72 hours.',
          '3. Post-APD Breach (after APD has passed): Follow BAU SOP of raising a Delayed Delivery task by referring to the AA article.',
          '4. Tagging (SMART Assist): Delivery###Where is my Order?###Customer Awareness | Anxiety | Level: Packet | Queue: Outbound | Status: <DO NOT CHANGE>.',
          '5. Article: AA_Delayed Delivery - [L1, L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Order Not OFD on APD Day]

[Before 8:00 PM on APD Day]:
"Your order {{productName}} ({{orderId}}) is scheduled for delivery today, {{customerName}}. Please wait until End of Day (by 9:00 PM) for the delivery."

[After 8:00 PM on APD Day]:
- If OFD: "Your shipment is Out for Delivery; kindly allow up to 24 hours for the delivery to be completed."
- If Non-OFD: "Kindly allow up to 72 hours for your order delivery update."`,
      },
      'With OFD (APD breached)': {
        agentGuidance: [
          '1. Task available? YES -> Follow Task Followup SOP.',
          '2. Task available? NO -> Apologize for the delay, raise a task, update Note(s), share the task TAT, AND inform Cx to wait until EOD as the shipment is OFD.',
          '3. [IMPORTANT GUIDELINE: use Agent Assist screen to Create Incident]',
          '4. Tagging: Delivery###Where is my Order?###Delayed Delivery | SA Level: Packet ID.',
          '5. Task (Logic Selector): ML###Delayed delivery###Promise date crossed Not Reached DC | ML###Delayed delivery###Promise date crossed Reached DC | 3PL###Delayed delivery###Promise Date crossed.',
          '6. Article: AA_Delayed Delivery - [L1, L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — With OFD (APD Breached)]

"I sincerely apologize for the delay in delivering {{productName}} ({{orderId}}), {{customerName}}. Since your shipment is Out for Delivery today, please wait until End of Day. Meanwhile, I have also raised/updated a priority Delayed Delivery ticket ({{incidentId}}) and you will get an update within [Task TAT]."`,
      },
    },
    keywords: [
      'delayed delivery',
      'delay delivery',
      'apd',
      'not ofd',
      'with ofd',
      'without ofd',
      'eod',
      '9 pm',
      '24 hours',
      '72 hours',
      'elixir',
      'not reached dc',
      'reached dc',
      'packet id',
    ],
    mandatoryChecks: [
      'Elixir Flow: If an Elixir ticket is created for selected pincodes, follow the Elixir SOP.',
      'Exchange Order: If Exchange is on hold (correctly or incorrectly), follow On-Hold SOP — do NOT raise Delayed Delivery task. Raise Delayed Delivery task only if Exchange is approved and promised date is crossed.',
      'Existing Task Check (Packet ID): If a Delayed/Disputing Delivery task already exists, follow up on the SAME task (or Re-open if closed) and add new VOC in Task & Incident Notes — NO duplicate task.',
      'Ekart WhatsApp 2-way OFD: If Cx clicks NO (not available), Cx can reschedule delivery/pickup.',
      'ChatBOT/IVR Unmapped Incident (no Task): (a) Force Close incorrect Incident in UNRESOLVED, (b) Change status to RESOLVED, (c) Manually create a new mapped Incident with Task.',
    ],
    agentGuidance: [
      'Scenario 1 — Without OFD (APD breached): Check Task -> YES: Task Followup SOP; NO: Apologize, raise Task, update notes, share Task TAT. Issue Type: Delivery > Where is my Order? > Delayed Delivery | Task: ML (Promise date crossed Not Reached DC / Reached DC) or 3PL (Promise Date crossed) | SA Level: Packet ID.',
      'Scenario 2 — Order not OFD on APD day: Before 8 PM -> wait till EOD (9 PM); After 8 PM -> OFD wait 24h, Non-OFD wait 72h; Post-APD breach -> BAU Delayed Delivery task. Tag (SMART Assist): Delivery > Where is my Order? > Customer Awareness | Anxiety (Level: Packet, Queue: Outbound, Status: Do Not Change).',
      'Scenario 3 — With OFD (APD breached): Check Task -> YES: Task Followup SOP; NO: Apologize, raise Task, update notes, share Task TAT + inform Cx to wait till EOD as shipment is OFD. Issue Type: Delivery > Where is my Order? > Delayed Delivery (SA Level: Packet ID).',
    ],
    emailSubject: 'Delayed Delivery — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Delayed Delivery]

[Order Not OFD on APD Day — Before 8:00 PM]:
"I understand your concern regarding {{productName}} ({{orderId}}), {{customerName}}. Your order is scheduled for delivery today—please wait until End of Day (by 9:00 PM) for the delivery."

[On APD Day — After 8:00 PM]:
- If OFD: "Your shipment is Out for Delivery; kindly allow up to 24 hours for the delivery to be completed."
- If Non-OFD: "Kindly allow up to 72 hours for your order delivery update."

[Post-APD Breach — Without OFD / With OFD]:
"I sincerely apologize for the delay in delivering {{productName}}. I have raised/updated a priority Delayed Delivery ticket ({{incidentId}}) on your Packet ID, and you will receive an update within [Task TAT]. [If OFD: Since the shipment is Out for Delivery, please also wait until End of Day.]"`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-customer-awareness-anxiety',
    category: 'Delivery',
    scenario: 'Customer Awareness | Anxiety',
    subScenarios: [
      'Order not OFD on APD day',
      'Customer wants to collect order from DC/WH',
      'Order in RTS (Ready To Ship) status',
      'Order in Processing / RFR status',
      'Order in Shipped Status (OFD & Failed Delivery - Customer Attribute)',
    ],
    subScenarioDetails: {
      'Order not OFD on APD day': {
        agentGuidance: [
          '1. Before 8:00 PM (on APD day): Inform Cx to wait till EOD (clarify delivery by 9:00 PM if asked).',
          '2. After 8:00 PM (on APD day): If status = OFD -> inform Cx to wait 24 hours; If status != OFD (Non-OFD) -> inform Cx to wait 72 hours.',
          '3. Post-APD Breach (after promised date passed): Follow BAU SOP of raising a Delayed Delivery task (refer AA article).',
          '4. Tagging: Delivery###Where is my Order?###Customer Awareness | Anxiety.',
          '5. Article: AA_Customer Awareness & Anxiety - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Order Not OFD on APD Day]

[Before 8:00 PM]:
"Your order {{productName}} ({{orderId}}) is scheduled for delivery today, {{customerName}}. Kindly wait until End of Day (by 9:00 PM) for the delivery."

[After 8:00 PM]:
- If OFD: "Your shipment is Out for Delivery; please allow up to 24 hours for delivery."
- If Non-OFD: "Kindly allow up to 72 hours for your order delivery update."`,
      },
      'Customer wants to collect order from DC/WH': {
        agentGuidance: [
          'Inform Cx that as per Myntra policy, we deliver products to the doorstep only.',
          'Politely decline the DC/WH pickup request and assure Cx we try to deliver on or before the delivery date.',
          'Tagging: Delivery###Where is my Order?###Customer Awareness | Anxiety.',
          'Article: AA_Customer Awareness & Anxiety - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Collect from DC / WH]

"As per our policy, {{customerName}}, we only deliver products to your doorstep and do not offer direct collection from the Delivery Center or Warehouse. Please be assured we are working to deliver {{productName}} ({{orderId}}) on or before the promised delivery date."`,
      },
      'Order in RTS (Ready To Ship) status': {
        agentGuidance: [
          'Process: If Item ID / Order ID is in RTS status, it takes a maximum of 48 hours to get processed or cancelled.',
          'Communication: Request customer to wait for 48 hours.',
          'Post 48 hours (if still in RTS): L1 must fill the form; L2 will raise the Genie OMSoncall ticket through MyApps.',
          'Tagging (Agent Assist): Delivery###Where is my Order?###Customer Awareness | Anxiety.',
          'Article: AA_Customer Awareness & Anxiety - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Order in RTS Status]

"Your order {{productName}} ({{orderId}}) is currently in Ready To Ship (RTS) status, {{customerName}}. This takes a maximum of 48 hours to be processed or cancelled—kindly wait for 48 hours for the status update."`,
      },
      'Order in Processing / RFR status': {
        agentGuidance: [
          'Process: If order is queued and in Processing / RFR status, it takes a maximum of 5 days to get processed or cancelled.',
          'Scenario 1 (Cx ready to wait): Request Cx to wait for 5 days. If still in Processing/RFR after 5 days: L1 fills the form (check response sheet first to avoid duplicates) -> Inhouse L2 raises Genie ticket via MyApps and shares 48 hours TAT.',
          'Scenario 2 (Cx does NOT want to wait & wants to cancel): Follow the Order Cancellation SOP.',
          'Tagging: Delivery###Where is my Order?###Customer Awareness | Anxiety.',
          'Article: AA_Customer Awareness & Anxiety - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Order in Processing / RFR Status]

"Your order {{productName}} ({{orderId}}) is currently in Processing/RFR status, {{customerName}}. It takes up to 5 days to get processed or cancelled—kindly allow 5 days. [If Cx does not wish to wait, proceed with Order Cancellation SOP.]"`,
      },
      'Order in Shipped Status (OFD & Failed Delivery - Customer Attribute)': {
        agentGuidance: [
          'Scenario: Order is OFD + Failed Delivery updated due to customer attribute (e.g., rescheduled for XYZ reason).',
          'Action: Request the customer to wait for the next delivery attempt to happen.',
          'Tagging: Delivery###Where is my Order?###Customer Awareness | Anxiety | SA Level: Packet.',
          'Article: AA_Customer Awareness & Anxiety - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OFD Failed Delivery (Customer Rescheduled)]

"Your order {{productName}} ({{orderId}}) was Out for Delivery and marked for a reschedule, {{customerName}}. Please wait for the next delivery attempt."`,
      },
    },
    keywords: [
      'customer awareness',
      'anxiety',
      'dc',
      'wh',
      'collect from dc',
      'rts',
      'ready to ship',
      'processing',
      'rfr',
      '5 days',
      '48 hours',
      'failed delivery',
      'customer attribute',
    ],
    mandatoryChecks: [
      'Escalation Policy (if Cx is NOT happy with timelines & escalates):',
      'For L1: Do a WARM_TRANSFER of the call to L1.5.',
      'For L1.5: Arrange an ED-Callback.',
      'For Social Media: Arrange an ED-Callback.',
      'Check response sheet before filling RTS/Processing form to avoid duplicate entries.',
    ],
    agentGuidance: [
      'Order not OFD on APD day: Before 8 PM -> EOD (9 PM); After 8 PM -> OFD 24h / Non-OFD 72h; Post-APD -> Delayed Delivery task.',
      'Collect from DC/WH: Politely decline (doorstep delivery only).',
      'RTS status: Wait max 48 hours; post 48h L1 fills form -> L2 raises Genie OMSoncall ticket.',
      'Processing / RFR status: Wait max 5 days; post 5d L1 fills form -> L2 raises Genie ticket (48h TAT), or follow Order Cancellation SOP if Cx wants to cancel.',
      'Shipped (OFD + Failed Delivery due to Cx attribute): Wait for next delivery attempt (Level: Packet).',
    ],
    emailSubject: 'Order Status Update — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Customer Awareness | Anxiety]

"Please select the exact sub-scenario above (Not OFD on APD day / Collect from DC-WH / RTS 48h / Processing-RFR 5 days / OFD Failed Delivery) for the exact customer script."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-otp-authentication',
    category: 'Account / Security',
    scenario: 'OTP Authentication',
    subScenarios: [
      '1. Non-registered number seeking Myntra account details',
      '2. Registered number (Account A) seeking details of Account B',
      '3. Chat from Account A seeking details of Account B',
      '4. Registered number/account where SA auto-session failed (glitch)',
    ],
    subScenarioDetails: {
      '1. Non-registered number seeking Myntra account details': {
        agentGuidance: [
          'A. Cx shares OTP: Verify SA session and assist per VOC (Tagging based on VOC & Issue).',
          'B. Cx refuses OTP / C. Phone not handy / E. Incoming inactive / F. Dual-Sim 2nd Sim: Explain OTP is mandatory for account security; cannot access account without OTP. Tagging: Account###OTP SA Authentication Failure###Unable to verify (Agent Assist, SA Level: Non-Registered / Non-Order, add clear notes).',
          'D. Regd. number not in-service: Create Task & share Task TAT (team will handle phone number change). Tagging: Account###Unable to login###Login issues | Task: Account###Login issues###Account does not exist/authentication failed (SA Level: Non-Registered).',
          'G. In network zone, OTP not received: Resend after 30s (up to 3 instances). If still not received on 3rd instance -> educate to recharge/call from regd. number + Create Task Account###Unable to login###Login issues & share TAT.',
          'Article: OTP Authentication at L1-Inbound/Call, HighCare inbound.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OTP Authentication (Non-Registered Number)]

"To protect your account security, an OTP has been triggered to your registered mobile number ending in [Last 4 Digits]. This OTP is used solely to verify account ownership. Could you please share the OTP so I can assist you?"

[If OTP Not Shared / Unavailable]:
"Since OTP authentication is mandatory to access your account details, I won't be able to view the account without it. Please reach out from your registered mobile number or once you have the phone handy."`,
      },
      '2. Registered number (Account A) seeking details of Account B': {
        agentGuidance: [
          'SA auto-opens Account A; search Account B via Order/Packet/Return ID or regd. number -> OTP triggers to Account B.',
          'A. Cx shares OTP: Verify SA session and assist per VOC.',
          'B/C/E/F. OTP refused / not handy / incoming inactive / Dual-Sim: Swap session on SA back to primary Account A; Tag Account###OTP SA Authentication Failure###Unable to verify (SA Level: Non-Order of Account A).',
          'D. Regd. number not in-service / G. 3rd instance OTP failed: Create Task Account###Unable to login###Login issues (Task: Account does not exist/authentication failed) & share TAT.',
          'Article: OTP Authentication at L1-Inbound/Call, HighCare inbound.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OTP Authentication (Account A -> Account B)]

"Since you are inquiring about a different Myntra account, an OTP has been sent to the registered mobile number ending in [Last 4 Digits] for that account. Please share the OTP so I can verify ownership and assist you."`,
      },
      '3. Chat from Account A seeking details of Account B': {
        agentGuidance: [
          'SA does NOT auto-open Account B session; trigger OTP to Account B registered number.',
          'B/C/E. OTP refused / not handy / incoming inactive: Swap session back to Account A; Tag Account###OTP SA Authentication Failure###Unable to verify (SA Level: Non-Order of Account A).',
          'D. Regd. number not in-service / F. 3rd instance OTP failed: Create Task Account###Unable to login###Login issues & share Task TAT.',
          'Article: OTP Authentication at L1-Inbound/Call, HighCare inbound.',
        ],
        emailTemplate: `[CHAT / VOICE SCRIPT — Chat Account A -> Account B]

"As you are asking about another Myntra account, please share the OTP sent to that account's registered number ending in [Last 4 Digits], or chat with us directly from that registered account."`,
      },
      '4. Registered number/account where SA auto-session failed (glitch)': {
        agentGuidance: [
          'A. Cx shares OTP: Verify SA session and assist per VOC.',
          'B. Cx refuses OTP: Tag Account###OTP SA Authentication Failure###Unable to verify (SA Level: Non-Registered).',
          'C. Number not in-service: Create Task Account###Unable to login###Login issues & share TAT.',
          'D. Network zone, 3rd instance OTP failed: If NOT irate/urgent -> ask Cx to retry after 30 mins–1 hour AND create Task. If IRATE/URGENT/Escalated -> do NOT ask to retry later; directly create Task & share TAT.',
          'Article: OTP Authentication at L1-Inbound/Call, HighCare inbound.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — SA Session Glitch OTP]

"Due to a brief system glitch, I need to verify your session with an OTP sent to your registered number ending in [Last 4 Digits]. Could you please share it?"`,
      },
    },
    keywords: [
      'otp authentication',
      'unable to verify',
      'otp',
      'non-registered',
      'account a',
      'account b',
      'dual sim',
      'incoming inactive',
      'not in service',
      'login issues',
      'sa session',
    ],
    mandatoryChecks: [
      'Scope: OTP feature on SA is enabled only for L1-Inbound/Call & HighCare IB (L1-Chat, Email, L1.5 refer to AA_Email/Chat initiated from an unregistered ID || Calls from Unregistered/Different numbers).',
      'Steps: Probe Order/Packet/Return ID or regd. number -> Search profile -> Inform Cx of last 4 digits of regd. number -> Assure OTP is only to verify account ownership.',
      'Network Zone Resend: Wait 30 seconds between resends (up to 3 instances). Do NOT ask Cx to move to better network if already confirmed.',
      'Mandatory Validation: Without OTP validation, do NOT access or share account details.',
    ],
    agentGuidance: [
      '1. Non-registered number / 2. Account A->B / 3. Chat A->B / 4. SA glitch: Select the exact sub-scenario above for A–G handling.',
      'Tagging: Account###OTP SA Authentication Failure###Unable to verify (or Account###Unable to login###Login issues with Task if number not in-service / 3rd resend failed).',
      'Article: OTP Authentication at L1-Inbound/Call, HighCare inbound.',
    ],
    emailSubject: 'Account Verification (OTP) — Myntra Support',
    emailTemplate: `[VOICE / CHAT SCRIPT — OTP Authentication]

"To verify your account ownership, an OTP has been sent to your registered mobile number ending in [Last 4 Digits]. Kindly share the OTP so I can assist you."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-fake-delivery-attempt',
    category: 'Delivery',
    scenario: 'Fake Delivery Attempt',
    subScenarios: [
      'Scenarios 1-4: Delivery attempt disputed / SDA rescheduled / collect elsewhere / false refusal',
      'Scenario 5: APD today/not crossed + OFD + 24h crossed + no update',
      'Scenario 6: APD today/not crossed + OFD + SDA attempted + Cx NOT disputing',
      'Scenario 7: APD today/not crossed + OFD + no status update post OFD',
      'Scenario 8: Cx initially disputing now wants to cancel (refuses at doorstep)',
    ],
    subScenarioDetails: {
      'Scenarios 1-4: Delivery attempt disputed / SDA rescheduled / collect elsewhere / false refusal': {
        agentGuidance: [
          '1. Mandatory Info: Advise Cx NOT to share cancellation OTP (FKL) with SDA, and inform we will attempt again in the next 24 hours.',
          '2. Apologize and raise/follow up Disputing Delivery task; share Task TAT.',
          '3. Tagging (Agent Assist): Delivery###I do not agree with the Delivery Attempt###Fake Delivery Attempt | Queue: Outbound | Status: Pending | SA Level: Packet.',
          '4. Task Category: ML###Disputed delivery###Disputing delivery attempt OR 3PL###Disputed delivery###Disputing delivery attempt.',
          '5. Article: AA_Disputing Delivery Attempt - [L1 (C,E,IB), L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Fake Delivery Attempt (Scenarios 1-4)]

"I apologize for the inconvenience with the delivery attempt for {{productName}} ({{orderId}}), {{customerName}}. I have raised/updated a priority ticket ({{incidentId}}), and we will attempt delivery again within the next 24 hours (Task TAT: [Task TAT]).

Important: Please do NOT share any order cancellation OTP with the delivery executive if you still want the product delivered."`,
      },
      'Scenario 5: APD today/not crossed + OFD + 24h crossed + no update': {
        agentGuidance: [
          '1. Mandatory Info: Advise Cx NOT to share cancellation OTP (FKL) if SDA asks.',
          '2. Apologize, raise Disputing Delivery task, and share Task TAT.',
          '3. Tagging (Agent Assist): Delivery###I do not agree with the Delivery Attempt###Fake Delivery Attempt | Task: ML/3PL###Disputed delivery###Disputing delivery attempt | Queue: Outbound | Status: Pending | SA Level: Packet.',
          '4. Article: AA_Disputing Delivery Attempt - [L1 (C,E,IB), L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OFD 24h Crossed, No Update]

"I apologize for the delay in updating your Out for Delivery shipment {{productName}} ({{orderId}}), {{customerName}}. I have raised a priority ticket ({{incidentId}}) with our delivery team and you will receive an update within [Task TAT]. Please do NOT share any cancellation OTP with the delivery executive."`,
      },
      'Scenario 6: APD today/not crossed + OFD + SDA attempted + Cx NOT disputing': {
        agentGuidance: [
          '1. Acknowledge and inform the customer to wait for the next delivery attempt.',
          '2. Tagging (SMART Assist): Delivery###Where is my Order?###Customer Awareness | Anxiety | Queue: Outbound | Status: Resolved | SA Level: Packet.',
          '3. Article: AA_Disputing Delivery Attempt - [L1 (C,E,IB), L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OFD Attempted, Not Disputing]

"Thank you for confirming, {{customerName}}. Our delivery partner will make the next delivery attempt for {{productName}} ({{orderId}}) shortly—kindly wait for the next attempt."`,
      },
      'Scenario 7: APD today/not crossed + OFD + no status update post OFD': {
        agentGuidance: [
          '1. Check if OFD entry has crossed 1 day (> 1 day)?',
          '2. NO (<= 1 day): Before 8 PM -> wait till EOD (9 PM); After 8 PM -> wait 24 hours. Tagging (SMART Assist): Delivery###Where is my Order?###Customer Awareness | Anxiety | Queue: Outbound | Status: Resolved | SA Level: Packet.',
          '3. YES (> 1 day + Cx came post 24h + still no update): Follow Scenario 5 (FKL OTP warning + apologize + share Task TAT). Tagging (Agent Assist): Delivery###I do not agree with the Delivery Attempt###Fake Delivery Attempt | Task: ML/3PL###Disputed delivery###Disputing delivery attempt.',
          '4. Article: AA_Disputing Delivery Attempt - [L1 (C,E,IB), L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OFD No Status Update]

[OFD <= 1 Day]:
- Before 8 PM: "Your order {{productName}} is Out for Delivery today—please wait until End of Day (by 9:00 PM)."
- After 8 PM: "Please allow up to 24 hours for delivery, and reach out if it is still unsuccessful."

[OFD > 1 Day]:
"I apologize for the delay. I have raised a priority ticket ({{incidentId}}) with our team and you will get an update within [Task TAT]. Please do NOT share any cancellation OTP."`,
      },
      'Scenario 8: Cx initially disputing now wants to cancel (refuses at doorstep)': {
        agentGuidance: [
          '1. SDA marks customer refused/rejected. FKL Cancellation OTP (FKL only) is shared with Delivery Agent to cancel.',
          '2. IVR Call/SMS/Email triggers within 24 hours -> Cx must give consent to cancel.',
          '3. Order will be cancelled & RTOed within next 24 hours (after consent) -> Refund initiated -> Share Refund TAT per Payment Mode.',
          '4. Article: AA_Customer Initiated/Requested Order Cancellation - [L1 (C,E,IB),HC,SM,L1.5] / AA_Disputing Delivery Attempt - [L1 (C,E,IB), L1.5, SM].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Doorstep Cancellation]

"Since you no longer wish to accept {{productName}} ({{orderId}}), please refuse it at the doorstep [FKL: share the cancellation OTP with the delivery executive]. You will receive an IVR/SMS/Email within 24 hours to confirm cancellation, after which the order will be cancelled/RTOed within 24 hours and your refund will be initiated."`,
      },
    },
    keywords: [
      'fake delivery attempt',
      'disputing delivery',
      'fkl otp',
      'cancellation otp',
      'heavy load',
      'whatsapp reschedule',
      'ndr',
      'refused',
      'oda',
      'rto',
    ],
    mandatoryChecks: [
      'FKL Mandatory Info: Inform Cx NOT to share any cancellation OTP if they do not want to cancel the order.',
      'Existing Task Check (Packet ID): If Delayed or Disputing Delivery task already exists, follow up on SAME task (or Re-open if closed) and add new VOC in Task & Incident Notes — NO duplicate task.',
      'Exchange on Hold: Follow respective On-Hold SOP — do NOT raise disputing delivery attempt task.',
      'Heavy Load / 3P Failed Delivery without OFD: Still raise Disputing Delivery Attempt task.',
      'WhatsApp Reschedule & NDR: If Cx declines reschedule on WhatsApp -> auto task created. NDR triggers within 24h for Refused / Not Reachable / ODA / Incorrect Number (Refuse -> RTO 24h; Re-attempt -> next batch).',
    ],
    agentGuidance: [
      'Select exact sub-scenario (Scenarios 1-4 / Scenario 5 / Scenario 6 / Scenario 7 / Scenario 8) above for exact steps & tagging.',
      'Tagging: Delivery###I do not agree with the Delivery Attempt###Fake Delivery Attempt (or Customer Awareness | Anxiety for non-disputing / OFD <= 1d).',
      'Article: AA_Disputing Delivery Attempt - [L1 (C,E,IB), L1.5, SM].',
    ],
    emailSubject: 'Fake Delivery Attempt — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Fake Delivery Attempt]

"I apologize for the inconvenience with the delivery attempt for {{productName}} ({{orderId}}), {{customerName}}. I have raised/updated a priority ticket ({{incidentId}}), and we will attempt delivery again within the next 24 hours. Please do NOT share any cancellation OTP with the delivery executive."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-no-pickup-attempt',
    category: 'Pickup / Return',
    scenario: 'No Pick Up Attempt( Active RID)',
    subScenarios: [
      'Scenarios 1-5: Pickup attempt disputed / SDA rescheduled / collect elsewhere / false refusal / OFP 24h+ no update',
      'Scenario 6: OTP-verified 3PL pickup (except FKL/Ekart) with NDR remarks',
      'Scenario 7a: OFP <= 1 day (no status update post OFP)',
      'Scenario 7b: OFP > 1 day + Cx comes post 24h + still no update',
    ],
    subScenarioDetails: {
      'Scenarios 1-5: Pickup attempt disputed / SDA rescheduled / collect elsewhere / false refusal / OFP 24h+ no update': {
        agentGuidance: [
          '1. Raise task & share Task TAT (do NOT assure 24h reattempt — say we will TRY to reattempt within 24h and follow up until Task TAT). Capture Old RID, Old RID creation date, and New RID in task/INC notes.',
          '2. If Pickup Details show Customer refused / not reachable / ODA / Incorrect number: educate NDR Script (within 24h Cx receives call/SMS/email to confirm reattempt).',
          '3. L1(IB/Chat): Do warm transfer/chat transfer to L1.5/TL ONLY if Cx disagrees with TAT and insists on transfer.',
          '4. Tagging: Return/Exchange###I do not agree with your Pick up attempt###No Pick Up Attempt | Task: Pick-Up###Disputed pickup###Disputing pick up attempt | Queue: Outbound | Status: Pending | SA Level: Return.',
          '5. Article: AA_Active RID | Customer disputing on the Pickup Attempt - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — No Pick Up Attempt (Scenarios 1-5)]

"I apologize for the missed pickup attempt for {{productName}} ({{orderId}}), {{customerName}}. A ticket ({{incidentId}}) has been raised and we will try to reattempt the pickup within the next 24 hours and follow up until [Task TAT]. You can track it in the Help Center on the Myntra App/Website.

[3PL Pickups Only]: Please do NOT share any OTP until the pickup executive arrives at your doorstep."`,
      },
      'Scenario 6: OTP-verified 3PL pickup (except FKL/Ekart) with NDR remarks': {
        agentGuidance: [
          '1. Check Pickup Details for Customer refused / not reachable / ODA / Incorrect contact number.',
          '2. Educate NDR process (within 24h Cx receives call/SMS/email to confirm reattempt) + MANDATORY info: do NOT share OTP until SDA reaches doorstep.',
          '3. Capture Old RID, creation date, and New RID in task/INC notes + add clear notes in INC.',
          '4. Tagging (SMART Assist): Return/Exchange###Pickup/Exchange serviceability/policy###Return/Exchange serviceability/policy | SA Level: Return.',
          '5. Article: AA_Active RID | Customer disputing on the Pickup Attempt - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — 3PL OTP-Verified Pickup NDR]

"Within 24 hours of the pickup remarks being updated, you will receive a call, SMS, or email to confirm a reattempt for {{productName}}. Please do NOT share any OTP until the pickup executive reaches your doorstep."`,
      },
      'Scenario 7a: OFP <= 1 day (no status update post OFP)': {
        agentGuidance: [
          '1. Before 8 PM: Inform Cx to wait until 8 PM.',
          '2. After 8 PM: Request Cx to wait for 24 hours and reach out if pickup is still unsuccessful.',
          '3. Tagging (SMART Assist): Return/Exchange - Where is my pickup? - Time taken for Pickup | SA Level: Return.',
          '4. Article: AA_Active RID | Customer disputing on the Pickup Attempt - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OFP <= 1 Day, No Update]

[Before 8 PM]: "Your return for {{productName}} is Out for Pickup today—kindly wait until 8:00 PM."
[After 8 PM]: "Please wait for 24 hours and reach out to us if the pickup is still unsuccessful."`,
      },
      'Scenario 7b: OFP > 1 day + Cx comes post 24h + still no update': {
        agentGuidance: [
          '1. Raise task & share Task TAT; capture Old RID, creation date of old RID, and New RID in task/INC notes.',
          '2. Tagging: Return/Exchange###I do not agree with your Pick up attempt###No Pick Up Attempt | Task: Pick-Up###Disputed pickup###Disputing pick up attempt | Queue: Outbound | Status: Pending | SA Level: Return.',
          '3. Article: AA_Active RID | Customer disputing on the Pickup Attempt - Global (All LOBs).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — OFP > 1 Day, No Update]

"I apologize for the delay in picking up {{productName}}, {{customerName}}. I have raised a priority pickup ticket ({{incidentId}}) and we will follow up until [Task TAT]. [3PL: Please do not share OTP until the executive arrives at your doorstep.]"`,
      },
    },
    keywords: [
      'no pick up attempt',
      'no pickup attempt',
      'active rid',
      'disputing pickup',
      'ofp',
      'pickup otp',
      '3pl pickup',
      'ndr pickup',
      'pickup tracking id',
    ],
    mandatoryChecks: [
      'Return on Hold (Pickup tracking ID not generated): Do NOT create disputing pickup task — follow up on the auto-task.',
      'Pickup ID not generated but Cx claims picked up: Probe which product was picked (wrong/extra -> close ROH task & follow wrong/extra SOP; single product -> picked up status not updated SOP).',
      'Mandatory 3PL OTP Warning (all except ML/FKL/Ekart): Inform Cx NOT to share any OTP until SDA arrives at doorstep.',
      'Do NOT assure 24h reattempt — inform Cx we will TRY to reattempt within 24h and follow up until Task TAT. If not OFP on promise day -> wait till EOD (9 PM).',
      'Existing Task Check (Return ID): If Delayed/Disputing Pickup task already exists, follow up on SAME task with new VOC in Task & Incident Notes — NO duplicate task.',
    ],
    agentGuidance: [
      'Select exact sub-scenario (Scenarios 1-5 / Scenario 6 / Scenario 7a / Scenario 7b) above for exact steps & tagging.',
      'Tagging: Return/Exchange###I do not agree with your Pick up attempt###No Pick Up Attempt (SA Level: Return).',
      'Article: AA_Active RID | Customer disputing on the Pickup Attempt - Global (All LOBs).',
    ],
    emailSubject: 'No Pick Up Attempt — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — No Pick Up Attempt]

"I apologize for the missed pickup attempt for {{productName}} ({{orderId}}), {{customerName}}. A ticket ({{incidentId}}) has been raised and we will try to reattempt within 24 hours and follow up until [Task TAT]. [3PL: Do not share OTP until the executive is at your doorstep.]"`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-wrong-product-return',
    category: 'Return / Exchange',
    scenario: 'Wrong Product return',
    subScenarios: [
      '1a. R/E window breached — Within 15-day exception window',
      '1a. R/E window breached — Outside 15-day exception window',
      '1b. R/E window NOT breached / Non-Returnable / App tech issue',
    ],
    subScenarioDetails: {
      '1a. R/E window breached — Within 15-day exception window': {
        agentGuidance: [
          '1. Check if product images are handy: Request Cx to share clear images via Help Text (PPMP: complete product + collar tag; Non-PPMP: complete product + barcode). Inform Cx resolution within 48 hours after receiving images.',
          '2. Tagging (if images not shared yet): Return/Exchange###Pickup/Exchange serviceability/policy###ROH Cases - Probed for more information (Agent Assist).',
          '3. After receiving images (do NOT click Create Incident in Agent Assist): Create return with Reason "A different product was delivered, DPWD, 9" & Sub-reason "Different: product was delivered, DPD, 7" -> auto task generated.',
          '4. Add image INC ID in task notes & communicate exact TAT (date & time) for WPR auto task.',
          '5. Article: WPR_Customer Guided to Create Return.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — WPR Within 15-Day Exception]

[Before Images]:
"To process your wrong product concern for {{productName}} ({{orderId}}), {{customerName}}, please share clear images of the complete product along with the [collar tag (PPMP) / barcode (Non-PPMP)] via the Help Text link. We will provide a resolution within 48 hours after receiving the images."

[After Images & Return Created]:
"I have created the return request for you—our team will review it and share an update by [Exact Task TAT Date & Time]."`,
      },
      '1a. R/E window breached — Outside 15-day exception window': {
        agentGuidance: [
          '1. Politely decline the claim as it is outside the 15-day exception window.',
          '2. Tagging (SMART Assist): Return/Exchange###Pickup/Exchange Serviceability/Policy###Return/Exchange Serviceability/Policy.',
          '3. Article: WPR_Customer Guided to Create Return.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Outside 15-Day Exception Window]

"I understand your concern regarding {{productName}} ({{orderId}}), {{customerName}}, however the 15-day complaint window has expired, so we are unable to accept this claim as per policy."`,
      },
      '1b. R/E window NOT breached / Non-Returnable / App tech issue': {
        agentGuidance: [
          '1. Redirect Cx to My-Order section (stay on call to assist if needed): Profile > Orders > Item > Return > Different product delivered > "Received a completely different product" > Upload Images > Select refund method > Done.',
          '2. Once RID is created, auto task is generated (48h resolution, handled by IMVT team). Communicate exact Task TAT (date & time).',
          '3. Tagging (Agent Assist): Return/Exchange###How do I return/exchange this item?###Incorrect Reason selected while Return creation.',
          '4. Article: WPR_Customer Guided to Create Return.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Guided Return on App]

"You can create the return directly in the Myntra App: Profile -> Orders -> Select {{productName}} -> Return -> Different product delivered -> Received a completely different product -> Upload Images -> Done. Once created, you will get an update by [Exact Task TAT Date & Time]."`,
      },
    },
    keywords: [
      'wrong product return',
      '15 day',
      'exception window',
      'dpwd',
      'dpd',
      'collar tag',
      'imvt',
      'cctv_footage_image_verification',
      'garbage item',
    ],
    mandatoryChecks: [
      '15-Day ROH/EOH Exception Window: Returnable = Return period + 15 days (17/22/29 days from delivery); Non-Returnable = 15 days from delivery. Initiated within window = eligible.',
      'Garbage Item (polybags, papers, cotton, waste) = Full Missing Product (Missing Component SOP) with clear Cx VOC. Incorrect usable/garbage product (e.g., torn towel) = WPR SOP.',
      'Invoice Interchange Post-Approval: L1 re-opens primary case with clear comments, changes Incident Queue to Helpline & Status to Updated.',
      'IMVT Queue: CCTV_Footage_Image_Verification (share Task TAT if Cx follows up).',
    ],
    agentGuidance: [
      'Select exact sub-scenario above (Within 15-day exception / Outside exception / Within R/E window).',
      'Article: WPR_Customer Guided to Create Return.',
    ],
    emailSubject: 'Wrong Product Return — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Wrong Product Return]

"Please select the exact sub-scenario above (Within 15-day exception / Outside exception / Within R/E window) for the exact steps and script."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-invoice-interchange',
    category: 'Return / Exchange',
    scenario: 'Invoice interchange',
    subScenarios: [
      'Before Receiving Product Images from Customer',
      'After Receiving Product Images from Customer',
    ],
    subScenarioDetails: {
      'Before Receiving Product Images from Customer': {
        agentGuidance: [
          '1. Request Cx to share images via Help Text: PPMP = Complete product images + collar tag image; Non-PPMP = Complete product images + barcode image.',
          '2. Tagging: Return/Exchange###Pickup/Exchange serviceability/policy###ROH Cases - Probed for more information.',
          '3. Article: WPR_Invoice interchange-Customer has got wrong product and there is a mismatch in the quantity.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Invoice Interchange (Probe Images)]

"I apologize for the mismatch in your order {{orderId}}, {{customerName}}. To investigate this invoice interchange issue, please share clear images of the complete product along with the [collar tag (PPMP) / barcode (Non-PPMP)] via the Help Text link."`,
      },
      'After Receiving Product Images from Customer': {
        agentGuidance: [
          '1. Create a return on one product -> an auto task (Wrong product received) is generated.',
          '2. Update clear notes in both Task and Incident, and communicate the EXACT Task TAT (date & time) to Cx.',
          '3. Tagging: Return/Exchange###How do I return/exchange this item?###Wrong Product Received.',
          '4. Article: WPR_Invoice interchange-Customer has got wrong product and there is a mismatch in the quantity.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Invoice Interchange (Post Images)]

"Thank you for sharing the images, {{customerName}}. I have created the return and raised a Wrong Product Received ticket for your order {{orderId}}. Our team will share an update by [Exact Task TAT Date & Time]."`,
      },
    },
    keywords: [
      'invoice interchange',
      'mismatch in quantity',
      'ordered 3',
      'color or pattern',
      'collar tag',
      'helpline',
    ],
    mandatoryChecks: [
      'Definition: Cx ordered multiple items (e.g., 3 products) and received 1 wrong product (quantity mismatch).',
      'Color/Pattern Mismatch: If Cx proactively confirms color/pattern is different on call, follow Non-Returnable SOP (probe images & raise return).',
      '15-Day Window & Post-Approval: Same 15-day ROH/EOH window applies. If approved claim has invoice interchange, re-open primary case -> Queue: Helpline, Status: Updated.',
    ],
    agentGuidance: [
      'Before images: Probe PPMP/Non-PPMP images (ROH Cases - Probed for more information).',
      'After images: Create return on 1 product -> auto WPR task -> share exact TAT (date & time).',
    ],
    emailSubject: 'Invoice Interchange — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Invoice Interchange]

"Please select Before or After Receiving Product Images above."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-roh-wpr-sda-failed-images',
    category: 'Return / Exchange',
    scenario: 'return on hold wrong product but SDA failed uploade the images',
    subScenarios: [
      'Scenario 1 (2.A): SDA failed to upload images + WPR + Within window',
      'Scenario 1 (2.B): SDA failed to upload images + WPR + Outside window (Images available)',
      'Scenario 1 (3): SDA failed to upload images + NOT Wrong Product',
      'Scenario 2 (2.1): SDA image shows wrong product handed over + Cx claims WPR',
      'Scenario 2 (2.2): SDA image shows wrong product + Cx claims CORRECT product',
      'Scenario 3: SDA uploaded image matches with PDP',
    ],
    subScenarioDetails: {
      'Scenario 1 (2.A): SDA failed to upload images + WPR + Within window': {
        agentGuidance: [
          '1. Confirm SDA failed to upload images and Cx received a Wrong Product.',
          '2. Decline the on-hold return and ask Cx to create a new return with reason "Different product was delivered".',
          '3. Tagging (SMART Assist): Return/Exchange###How do I return/exchange this item?###Incorrect Reason selected while Return creation.',
          '4. Article: SDA failed to upload the images - ROH WPR.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — SDA Failed Images + WPR Within Window]

"I have declined the on-hold return for {{productName}} ({{orderId}}), {{customerName}}. Please create a fresh return in the Myntra App selecting 'Different product was delivered' as the return reason."`,
      },
      'Scenario 1 (2.B): SDA failed to upload images + WPR + Outside window (Images available)': {
        agentGuidance: [
          '1. Do NOT click Create Incident in Agent Assist. Create return with Reason "Different product was delivered, DPWD, 9" & Sub-reason "Different product was delivered, DPD, 7".',
          '2. Auto task is generated -> add image INC ID in task notes -> share EXACT Task TAT (date & time).',
          '3. Tagging: Tag under auto task.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — SDA Failed Images + WPR Outside Window]

"Using your shared images, I have created the return for {{productName}} ({{orderId}}), {{customerName}}. Our team will review it and update you by [Exact Task TAT Date & Time]."`,
      },
      'Scenario 1 (3): SDA failed to upload images + NOT Wrong Product': {
        agentGuidance: [
          '1. Confirm SDA failed to upload images and Cx confirms it is NOT a Wrong Product.',
          '2. Raise the task and share EXACT Task TAT (date & time).',
          '3. Tagging (Agent Assist): Return/Exchange###Why is my return rejected/put on hold?###Wrong Product.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — SDA Failed Images + Not WPR]

"Since the pickup executive could not upload the verification images for {{productName}} ({{orderId}}), {{customerName}}, I have raised a priority review ticket and you will get an update by [Exact Task TAT Date & Time]."`,
      },
      'Scenario 2 (2.1): SDA image shows wrong product handed over + Cx claims WPR': {
        agentGuidance: [
          'A > Within return window: Decline on-hold RID -> ask Cx to create return with "Different product was delivered". Tag (SMART Assist): Return/Exchange###How do I return/exchange this item?###Incorrect Reason selected while Return creation.',
          'B > Outside return window (Images NOT available): Probe images via Help Text. Tag: Return/Exchange###Pickup/Exchange serviceability/policy###ROH Cases - Probed for more information.',
          'B > Outside return window (Images Available): Create return DPWD,9 / DPD,7 (do NOT click Create Incident) -> add image INC ID in notes -> share EXACT Task TAT (date & time).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — SDA Image Wrong Product + Cx Claims WPR]

"To resolve this for {{productName}} ({{orderId}}), {{customerName}}, [Within window: please recreate the return with 'Different product was delivered' / Outside window: please share clear product images so we can raise the review and share an update by Exact Task TAT]."`,
      },
      'Scenario 2 (2.2): SDA image shows wrong product + Cx claims CORRECT product': {
        agentGuidance: [
          'Scenario A (1st time, Within window): Decline on-hold RID & create return with Reason "I changed my mind, ICMM, 7" / Sub-reason "I do not need it anymore, IDNA, 19". Tag (SMART Assist): Return/Exchange###How do I return/exchange this item?###Incorrect Reason selected while Return creation (SA Level: Item) -> share Pickup & QC TAT.',
          'Scenario A (1st time, Outside window): Probe images (48h TAT, ROH Cases - Probed for more information) -> once clear images received, create return DPWD,9 / DPD,7, add INC ID, share exact Task TAT.',
          'Scenario B (2nd time same issue): Raise task -> Tag (Agent Assist): Return/Exchange###Why is my return rejected/put on hold?###Wrong Product | SA Level: Return | Queue: Outbound | Status: Pending -> share EXACT Task TAT.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — SDA Image Wrong, Cx Claims Correct Product]

"I have updated your return for {{productName}} ({{orderId}}), {{customerName}}. [1st time within window: A fresh return has been created; pickup & QC will follow standard timelines / 2nd time: A priority ticket has been raised with update by Exact Task TAT]."`,
      },
      'Scenario 3: SDA uploaded image matches with PDP': {
        agentGuidance: [
          '1. Raise the Task & share EXACT Task TAT (date & time).',
          '2. Tagging (Agent Assist): Return/Exchange###Why is my return rejected/put on hold?###Wrong Product.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — SDA Image Matches PDP]

"I have raised a priority review ticket for {{productName}} ({{orderId}}), {{customerName}}, as the uploaded image matches the product page. You will receive an update by [Exact Task TAT Date & Time]."`,
      },
    },
    keywords: [
      'sda failed to upload',
      'return on hold wrong product',
      'icmm',
      'idna',
      'matches with pdp',
      'wrong product handed over',
    ],
    mandatoryChecks: [
      'Non-PPMP Barcode: Barcode image is NOT mandatory for L1 while creating WPR task (L2 will follow up if needed).',
      'Auto Task Open: If auto task is already raised and open, ask Cx to wait until Task TAT.',
      '15-Day ROH/EOH Window & Post-Approval Invoice Interchange rules apply.',
    ],
    agentGuidance: [
      'Select exact Scenario (1 / 2.1 / 2.2 / 3) above for exact steps, tagging, and script.',
    ],
    emailSubject: 'Return on Hold (WPR / SDA Images) — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Return on Hold (WPR / SDA Images)]

"Please select the exact Scenario (1 / 2.1 / 2.2 / 3) above."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-free-item-wrong-delivered',
    category: 'Return / Exchange',
    scenario: 'Free Item Wrong Delivered',
    keywords: [
      'free item',
      'free_item_wrong',
      'free gift',
      'wrong free item',
    ],
    mandatoryChecks: [
      'Do NOT ask the customer to create a return for the Free Item.',
      'Mandatory Code in Notes: Add "FREE_ITEM_WRONG" in the task/incident notes.',
    ],
    agentGuidance: [
      '1. Apologize to the customer for the hassle caused.',
      '2. Inform Cx that a complaint has been registered and share the Task TAT.',
      '3. Raise Wrong Product Task: Task Category: RETURN###Non-returnable products###Wrong product received | Logic Selector: Issue type = WRONG_PRODUCT, Probing valid = NA, Non returnable = NA.',
      '4. Tagging: Return/Exchange###How do I return/exchange this item?###Wrong Product Received | SA Level: Item.',
      '5. Article: AA_Free Item Delivered Wrong - [L1 (C,E,IB),HC,SM,L1.5].',
    ],
    emailSubject: 'Free Item Wrong Delivered — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Free Item Wrong Delivered]

"I sincerely apologize for the hassle with the free item in your order {{orderId}}, {{customerName}}. You do not need to create a return for it—I have registered a priority complaint on your behalf, and our team will share an update within [Task TAT]."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-wrong-product-received-exchange',
    category: 'Return / Exchange',
    scenario: 'Wrong product received Exchange',
    subScenarios: [
      'Scenario 1: Exchange created (not on hold), wrong reason selected',
      'Scenario 2: Wrong reason selected & Exchange on hold for WPR (or doorstep hold)',
      'Scenario 3: Exchange NOT created (cancelled/RTO or no-return coupon)',
      'Scenario 4: Issue creating exchange / Non-Ret / Breached / Invoice interchange',
    ],
    subScenarioDetails: {
      'Scenario 1: Exchange created (not on hold), wrong reason selected': {
        agentGuidance: [
          '1. Precheck: Product in-stock & pincode serviceable? If NO -> ask Cx to contact back if exchange goes on hold at delivery. If YES & eligible:',
          '2. Cancel current exchange (or ask Cx to cancel; if both unable, follow Order Cancellation SOP).',
          '3. Guide Cx on App to create WPR Exchange: Profile > Orders > Item > Exchange > Primary: "Different product (Not what I ordered)" > Secondary: "Received a completely different product" > Upload Images > Confirm > Done.',
          '4. Tagging (Agent Assist): Return/Exchange###How do I return/exchange this item?###Incorrect Reason selected while return creation.',
          '5. Article: Guided Exchange WPR.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — WPR Exchange (Wrong Reason Selected)]

"Let's cancel the current exchange and place a fresh exchange selecting 'Different product (Not what I ordered)' -> 'Received a completely different product' with product images in the Myntra App."`,
      },
      'Scenario 2: Wrong reason selected & Exchange on hold for WPR (or doorstep hold)': {
        agentGuidance: [
          '1. Raise the task and share EXACT Task TAT and Task due time (e.g., 21st Aug 6:15 PM).',
          '2. Tagging (SMART Assist): Return/Exchange###Why is my Exchange rejected/put on hold?###Wrong Product Received | Task: Exchange###Non-returnable products###Wrong product received | SA Level: Item (Parent Order).',
          '3. Article: Guided Exchange WPR.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Exchange On Hold for WPR]

"I have raised a priority ticket for your on-hold exchange on {{productName}} ({{orderId}}), {{customerName}}. You will receive an update by [Exact Task TAT Date & Time]."`,
      },
      'Scenario 3: Exchange NOT created (cancelled/RTO or no-return coupon)': {
        agentGuidance: [
          '1. Check eligibility (exchangeable, within window, no tech issues).',
          '2. If Eligible: Guide Cx on App to place WPR exchange (Different product -> Received a completely different product -> Upload Images). Tag (Agent Assist): Return/Exchange###How do I return/exchange this item?###Incorrect Reason selected while Return creation.',
          '3. If Ineligible (non-exchangeable / tech issue / window breached): Follow Scenario 4.',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Exchange Not Created (WPR)]

"Please create an exchange in the Myntra App under Orders -> Exchange -> 'Different product (Not what I ordered)' -> 'Received a completely different product' and upload clear product images."`,
      },
      'Scenario 4: Issue creating exchange / Non-Ret / Breached / Invoice interchange': {
        agentGuidance: [
          'A) If product IS returnable: Request Cx to place a return (Guided Return WPR SOP); if exchange period breached follow breached SOP.',
          'B) If breached & Non-Ret/Non-Ex/Only-Exchangeable/Invoice Interchange: Request JPG images via Help Text (PPMP: product + brand; Non-PPMP: product + barcode) -> inform 48h resolution post images. Tag (SMART Assist): Return/Exchange > Pickup/Exchange serviceability/policy > ROH Cases - Probed for more information.',
          'Once images received: Create return DPWD,9 / DPD,7 -> add image INC ID in notes (note invoice interchange if applicable) -> share EXACT 24h Task TAT (date & time).',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Exchange Issue / Breached / Non-Returnable]

"Please share clear JPG images of the complete {{productName}} along with the [brand tag (PPMP) / barcode (Non-PPMP)] via the Help Text link. We will provide a resolution within 48 hours of receiving the images."`,
      },
    },
    keywords: [
      'wrong product received exchange',
      'guided exchange wpr',
      'exchange on hold',
      'parent item level',
      'smart checks',
      'no return coupon',
    ],
    mandatoryChecks: [
      'If Exchange is correctly put on hold & not approved yet: Do NOT create Disputing-Delivery attempt task.',
      'Mandatory SMART Checks for Ekart / Ekart E2E / FKL.',
      'Raise all exchange-related issues at Parent Item level.',
      'Exchange approved before APD -> share APD; on/after APD -> follow AA_Delayed Delivery SOP.',
      'Gold coin / Fine Jewellery / Ray-Ban Meta Glasses / OBD: follow respective articles.',
    ],
    agentGuidance: [
      'Step 1: Check exchange creation status -> Step 2: Check exchange reason correctness -> Select Scenario 1–4 above.',
      'Article: Guided Exchange WPR - Exchange not created || Exchange on hold || Incorrect reason selected.',
    ],
    emailSubject: 'Wrong Product Exchange — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — Wrong Product Exchange]

"Please select Scenario 1, 2, 3, or 4 above."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-roh-approved',
    category: 'Return / Exchange',
    scenario: 'ROH Approved',
    keywords: [
      'roh approved',
      'roh - approved',
      'claim approved',
      'parent task follow-up',
      'auto task awaiting backend',
    ],
    mandatoryChecks: [
      'Applies after creating a parent task for investigating the concern.',
      'For WPR / Price-tag / Seal-tag: Refer to article "WPR/Price-Tag/Seal-tag Missing _Auto task is created Awaiting Backend Resolution".',
    ],
    agentGuidance: [
      'Applies to: (1) Claim Approved + Active Return/Exchange + On-Hold, (2) Claim Approved + Active Return/Exchange + Not On-Hold + Not Approved, (3) Claim Approved + Active RID/Exchange Not Available.',
      'Action: Raise an ROH-approved task and share the Task TAT.',
      'Tagging: Return/Exchange - Where is my pickup? - ROH - Approved.',
      'Article: AA_Parent Task [ROH] Follow-UP SOP - [L1 (C,E,IB),HC,SM,L1.5].',
    ],
    emailSubject: 'ROH Claim Approved — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — ROH Approved]

"Good news, {{customerName}}—your claim for {{productName}} ({{orderId}}) has been approved. I have raised a priority ROH-Approved pickup/approval task so your return/exchange proceeds smoothly. You will receive an update within [Task TAT]."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-rid-not-picked-up-1st-instance',
    category: 'Pickup / Return',
    scenario: 'RID not getting picked up 1st instance',
    subScenarios: [
      'Return NOT approved within 10 minutes of creation',
      '1st Instance: Approved RID Declined OR Post-Months Cx Unavailability Exception',
    ],
    subScenarioDetails: {
      'Return NOT approved within 10 minutes of creation': {
        agentGuidance: [
          '1. Approval did not flow to SDA within 10 mins, so pickup will not happen.',
          '2. Raise Cancel task & share Task TAT.',
          '3. Tagging: Return/Exchange###Cancel my Return/Exchange###Unable To Cancel Return | Task: Pick-Up###Return###Cancellation | SA Level: Return | Queue: Outbound | Status: Pending.',
          '4. Article: AA_Approved RID Not getting picked up 1st Instance - [L1 (C,E,IB),HC,SM,L1.5].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — RID Not Approved Within 10 Mins]

"Since the return approval could not sync with the pickup partner for {{productName}} ({{orderId}}), {{customerName}}, I have raised a priority cancellation/re-initiation task. Please do NOT create a new return from your end—we will update you within [Task TAT]."`,
      },
      '1st Instance: Approved RID Declined OR Post-Months Cx Unavailability Exception': {
        agentGuidance: [
          '1. Verify if approved RID is declined for the 1st instance OR Cx reached out post several months due to Cx attribute (check Issue logs for previous exceptions; accommodate as ONE-time exception and inform Cx clearly).',
          '2. Take ROH-Approved task & add clear notes in INC/Task; apologize and share Task TAT.',
          '3. Tagging: Return/Exchange###Where is my pickup?###ROH - Approved | Task: Return/Exchange###Approve###ROH-Approved | SA Level: Item | Queue: Outbound | Status: Pending.',
          '4. Article: AA_Approved RID Not getting picked up 1st Instance - [L1 (C,E,IB),HC,SM,L1.5].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Approved RID Not Picked Up (1st Instance)]

"I apologize for the inconvenience with your pickup for {{productName}} ({{orderId}}), {{customerName}}. I have raised a priority ROH-Approved pickup task for you [if post-months: as a one-time exception]. Please do not create a new return from your app—you will receive an update within [Task TAT]."`,
      },
    },
    keywords: [
      'rid not getting picked up',
      '1st instance',
      '10 minutes',
      'approved rid declined',
      'one time exception',
      'ek shipment tracker',
    ],
    mandatoryChecks: [
      '10-Minute Rule: Return approval must be within 10 mins of creation to flow to SDA (check Pickup Details comments; no approval time/agent = auto-approved return, mostly 3PL).',
      'Guide Cx NOT to create a return from their end (causes pickup hassle).',
      'Post-Months Cx Unavailability (medical/travel): Check Issue logs for prior exceptions; accommodate as ONE-time exception & inform Cx clearly.',
      'Refer to EK Shipment Tracker for FKL/EK_E2E returns.',
    ],
    agentGuidance: [
      'Select sub-scenario above: Not approved within 10 mins vs 1st Instance Declined / One-time Exception.',
      'Article: AA_Approved RID Not getting picked up 1st Instance - [L1 (C,E,IB),HC,SM,L1.5].',
    ],
    emailSubject: 'Approved Return Pickup (1st Instance) — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — RID Not Picked Up (1st Instance)]

"Please select the exact sub-scenario above."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-rid-not-picked-up-2nd-instance',
    category: 'Pickup / Return',
    scenario: 'RID not getting picked up 2nd instance',
    subScenarios: [
      'Return NOT approved within 10 minutes of creation',
      '2nd Instance or more: Approved RID is Declined',
    ],
    subScenarioDetails: {
      'Return NOT approved within 10 minutes of creation': {
        agentGuidance: [
          '1. Raise Cancel task & share Task TAT.',
          '2. Tagging: Return/Exchange###Cancel my Return/Exchange###Unable To Cancel Return | Task: Pick-Up###Return###Cancellation | SA Level: Return | Queue: Outbound | Status: Pending.',
          '3. Article: AA_Approved RID Not getting picked up 2nd Instance - [L1 (C,E,IB),HC,SM,L1.5].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — RID Not Approved Within 10 Mins]

"Since the return approval did not flow to the pickup partner for {{productName}} ({{orderId}}), {{customerName}}, I have raised a priority task. Please do not create a new return yourself—you will get an update within [Task TAT]."`,
      },
      '2nd Instance or more: Approved RID is Declined': {
        agentGuidance: [
          '1. Take "Approved RID not getting Picked" task (flows to L2 Team; L2 creates a newly approved return & sends communication).',
          '2. Add clear notes in INC/Task, apologize, and share Task TAT.',
          '3. Tagging: Return/Exchange###Where is my pickup?###Approved RID not getting Picked | Task: Return/Exchange###Approve###Approved RID not getting Picked | SA Level: Item | Queue: Outbound | Status: Pending.',
          '4. Article: AA_Approved RID Not getting picked up 2nd Instance - [L1 (C,E,IB),HC,SM,L1.5].',
        ],
        emailTemplate: `[VOICE / CHAT SCRIPT — Approved RID Not Picked Up (2nd Instance)]

"I sincerely apologize that your approved return for {{productName}} ({{orderId}}) was declined again, {{customerName}}. I have escalated this to our L2 team to create a newly approved return—please do not create one on your end. You will receive an update within [Task TAT]."`,
      },
    },
    keywords: [
      'rid not getting picked up',
      '2nd instance',
      'approved rid not getting picked',
      'l2 team',
      '10 minutes',
    ],
    mandatoryChecks: [
      '10-Minute Rule & Auto-Approved (3PL) check apply.',
      'Guide Cx NOT to create a return from their end.',
      'Task flows to L2 Team who creates a newly approved return and sends communication.',
    ],
    agentGuidance: [
      'Select sub-scenario above: Not approved within 10 mins vs 2nd+ Instance Declined.',
      'Article: AA_Approved RID Not getting picked up 2nd Instance - [L1 (C,E,IB),HC,SM,L1.5].',
    ],
    emailSubject: 'Approved Return Pickup (2nd Instance) — Order {{orderId}}',
    emailTemplate: `[VOICE / CHAT SCRIPT — RID Not Picked Up (2nd Instance)]

"Please select the exact sub-scenario above."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
  {
    id: 'voice-chat-incomplete-call',
    category: 'Voice / Redial',
    scenario: 'Incomplete Call',
    subScenarios: [
      'Scenario 1/4/5: Unable to hear / Agent not audible / Voice disturbance',
      'Scenario 2/6/8: Call drop / Disconnection on hold / Blank call',
      'Scenario 3/7: System issue (Ameyo / Agent system restart or froze)',
    ],
    subScenarioDetails: {
      'Scenario 1/4/5: Unable to hear / Agent not audible / Voice disturbance': {
        agentGuidance: [
          '1. Issue THREE warnings (modified per scenario: Cx unresponsive, Cx cannot hear agent, or voice disturbance).',
          '2. If issue persists, request RTM to disconnect the call.',
          '3. Tagging: Other###Incomplete Call/Email###Unable to hear/Manual disconnect.',
          '4. Article: 7002: LOB and Tool Specific SOPs > L1 > Inbound/calls > Incomplete Call.',
        ],
        emailTemplate: `[VOICE SCRIPT — 3 Warnings Before RTM Disconnect]

Warning 1: "Hello, am I audible? I'm unable to hear you clearly—could you please confirm if you can hear me?"
Warning 2: "Hello, I still cannot hear you clearly due to voice/network disturbance. Please check your connection."
Warning 3: "As I am unable to hear any response after multiple checks, I will have to disconnect this call. Please feel free to reach out again."`,
      },
      'Scenario 2/6/8: Call drop / Disconnection on hold / Blank call': {
        agentGuidance: [
          '1. Applies to: Call Disconnection on Hold (Cx disconnects or unable to unhold), Blank/Prank call (no response / no VOC), or Call Drop in between conversation.',
          '2. Capture VOC in Notes if aware of VOC (points 2, 3, 4) and send In-App communication if call dropped in between.',
          '3. Tagging: Other###Incomplete Call/Email###Call Drop.',
          '4. Article: 7002: LOB and Tool Specific SOPs > L1 > Inbound/calls > Incomplete Call.',
        ],
        emailTemplate: `[IN-APP COMMUNICATION — Call Drop]

"We noticed our call got disconnected midway. If you still need assistance with your concern, please reach out to us via the Help Center on the Myntra App or Website."`,
      },
      'Scenario 3/7: System issue (Ameyo / Agent system restart or froze)': {
        agentGuidance: [
          '1. Applies when call disconnects due to Ameyo issue on floor or Agent system issue (system restart, screen froze, Ameyo crash).',
          '2. Capture VOC in Notes if aware of VOC and send In-App communication if dropped mid-conversation.',
          '3. Tagging: Other###Incomplete Call/Email###System Issue.',
          '4. Article: 7002: LOB and Tool Specific SOPs > L1 > Inbound/calls > Incomplete Call.',
        ],
        emailTemplate: `[IN-APP COMMUNICATION — System Issue Disconnect]

"Apologies—our call got disconnected due to a technical system issue. Please feel free to connect with us again via the Help Center if your query is still unresolved."`,
      },
    },
    keywords: [
      'incomplete call',
      'call drop',
      'unable to hear',
      'manual disconnect',
      'blank call',
      'system issue',
      'ameyo',
      'rtm',
      '3 warnings',
      'voice disturbance',
    ],
    mandatoryChecks: [
      'VOC Capture: Capture VOC in Notes for Incomplete Call scenarios 2, 3 & 4 even when disposed as Call Drop for the next agent.',
      'Dispose as Call Drop ONLY when: (1) Not aware of VOC, (2) Aware of VOC — not acknowledged & no action, (3) Aware of VOC — acknowledged, no action, (4) Aware of VOC — acknowledged & action informed, possible outcome not shared.',
      'Dispose as per VOC when: Aware of VOC + acknowledged + action taken (with/without TAT shared).',
      'Mandatory In-App Communication: Whenever a call drops in between, send In-App communication to the customer.',
    ],
    agentGuidance: [
      'Select exact Scenario above: Unable to hear/Voice disturbance (3 warnings + RTM) | Call Drop/Hold/Blank | System Issue.',
      'Article: 7002: LOB and Tool Specific SOPs > L1 > Inbound/calls > Incomplete Call.',
    ],
    emailSubject: 'Incomplete Call / Call Drop — Myntra Support',
    emailTemplate: `[VOICE / IN-APP SCRIPT — Incomplete Call]

"Please select the exact Incomplete Call scenario above."`,
    source: 'sop-excel',
    lobs: ['voice', 'chat'],
  },
];
