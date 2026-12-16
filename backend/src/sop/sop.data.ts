export interface SopScenario {
  id: string;
  category: string;
  scenario: string;
  keywords: string[];
  mandatoryChecks: string[];
  agentGuidance: string[];
  emailSubject: string;
  emailTemplate: string;
}

export const SOP_SCENARIOS: SopScenario[] = [
  {
    id: "delayed-delivery",
    category: "Delivery",
    scenario: "Where is my Order? — Delayed Delivery",
    keywords: [
      "delay",
      "delayed",
      "late",
      "where is my order",
      "wimo",
      "not delivered",
      "delivery date",
      "apd",
      "expected delivery",
    ],
    mandatoryChecks: [
      "Check if there is already a 'Delayed Delivery' or 'Disputing Delivery' Task raised on the Packet ID.",
      "If a Task already exists (open): follow up on the SAME Task and mention the new VOC in Task & Incident Notes. Do NOT raise an additional Task.",
      "If a Task exists and is closed: Re-open the same Task and mention the new VOC in Task & Incident Notes.",
      "For Ekart/ML/FKL: inform customer about WhatsApp two-way OFD confirmation message.",
    ],
    agentGuidance: [
      "Verify current shipment status and Promised Date (APD) in SA.",
      "If ML/FKL & OFD, inform customer they can call the SDA directly from MyOrders on the app.",
      "If customer asks to collect from Hub/DC/WH: politely decline per doorstep delivery policy.",
      "Share proactive follow-up TAT date if a task is raised/re-opened.",
    ],
    emailSubject: "Update on your Myntra Order {{orderId}} — Delivery Status",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This communication is regarding your recent concern raised under "{{incidentId}}" about the delivery of your order {{productName}}.

I sincerely apologize for the delay. We know how important timely delivery is to our customers, and we regret any inconvenience this may have caused.

Please be informed that I have raised/updated a ticket regarding your concern. Rest assured, we are proactively following up and will provide you with an update on or before [Follow-up Date / TAT].

Please note that once your product is out for delivery, you will receive a WhatsApp message to confirm your availability, ensuring a smooth delivery of your product. If you click 'No', your product will be rescheduled for the next delivery attempt.

You can also check the status of your complaint through the Help Center in the Myntra app or website.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "fake-delivery-attempt",
    category: "Delivery",
    scenario: "Fake / Disputing Delivery Attempt",
    keywords: [
      "fake",
      "attempt",
      "delivery attempt",
      "disputing delivery",
      "not attempted",
      "rescheduled",
      "no one came",
      "otp",
    ],
    mandatoryChecks: [
      "Check if any Task is already raised on the Packet ID (Delayed or Disputing). Follow up or Re-open the same Task—no duplicate Task.",
      "MANDATORY LINER: Advise customer NOT to share any cancellation OTP with the SDA even if asked.",
      "Inform customer that another delivery attempt will be made within the next 24 hours (up to 3 delivery attempts total).",
      "If SA shows failed delivery in 3PL without OFD update, follow the Disputing Delivery Attempt SOP.",
    ],
    agentGuidance: [
      "Check last attempt remark in SA (e.g., Customer Rescheduled / Unavailable).",
      "Include parent task ID and new VOC in Task & Incident Notes.",
      "Do not share SDA contact number post-delivery or outside OFD.",
    ],
    emailSubject: "Regarding Delivery Attempt for Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This communication is regarding your recent concern raised under "{{incidentId}}" about the delivery attempt for your order {{productName}}. Please accept my sincere apologies for the inconvenience caused.

As per our policy, our delivery partner makes up to 3 delivery attempts, and we will attempt again in the next 24 hours to deliver your product. Please note that once your product is out for delivery, you will receive a WhatsApp message to confirm your availability.

Important: Please do not share any OTP received for order cancellation with the delivery executive, even if requested.

I kindly request you to coordinate with the delivery agent during the next delivery attempt to ensure the successful delivery of your order.

If you have any further questions or need assistance, please feel free to reach out to us via the Help Center on the Myntra App or by visiting our Contact Us page.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "sda-contact-request",
    category: "Delivery",
    scenario: "Customer Asking for Delivery Agent (SDA) Contact",
    keywords: [
      "sda",
      "delivery boy",
      "delivery agent",
      "agent number",
      "contact number",
      "courier number",
      "call delivery",
    ],
    mandatoryChecks: [
      "FATAL CHECK: Do NOT provide the SDA's contact number from SA under any circumstances.",
      "For ML/FKL while OFD: guide customer to call SDA directly from the MyOrders section on the Myntra App.",
      "Post-delivery: use the system-controlled security script (calls only connect while OFD).",
    ],
    agentGuidance: [
      "Check if order is ML/FKL or 3PL and whether status is OFD or Delivered.",
      "If 3PL OFD: inform customer they receive an SMS/Email with a contact number and PIN to connect.",
      "If post-delivery: register feedback/complaint if needed and decline sharing SDA number.",
    ],
    emailSubject: "Delivery Executive Contact Details — Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

I understand you are looking for the contact details of the delivery agent for your order {{productName}}. Please accept my apologies for the inconvenience caused.

For security reasons, calls are system-controlled and connect to the delivery agent only while the order is out for delivery. Once the delivery is completed (or when assigned to logistics partners), the system does not allow direct sharing of the agent's personal contact number.

If your order is currently Out for Delivery (ML/FKL), you can directly call the delivery executive from the "MyOrders" section on the Myntra app (or via the SMS/Email number and PIN provided for 3PL orders).

If you have any further questions or need assistance, please feel free to reach out to us via the Help Center on the Myntra App or by visiting our Contact Us page.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "pickup-delayed-no-attempt",
    category: "Return / Exchange",
    scenario: "No Pick Up Attempt / Pick Up Delayed",
    keywords: [
      "pickup",
      "pick up",
      "no pickup",
      "pickup delayed",
      "not picked",
      "return pickup",
      "rid",
    ],
    mandatoryChecks: [
      "Check if any Task is already raised on the Return ID (Delayed Pickup or Disputing Pickup). Follow up on the SAME Task—no duplicate Task.",
      "ML / FKL / Ekart pickups are NOT OTP-based/verified.",
      "All 3PL pickups ARE OTP-based—communicating OTP requirement is MANDATORY for 3PL pickups.",
      "Capture Old Return ID, creation date of old RID, and new RID in Task/INC notes if previous RIDs exist.",
      "Do NOT assure 24-hour reattempt; state we will TRY to reattempt within 24 hours and follow up until Task TAT.",
    ],
    agentGuidance: [
      "Verify logistics partner (ML/FKL/Ekart vs 3PL) in SA.",
      "Raise or update the pickup task and share Task TAT with customer.",
    ],
    emailSubject: "Update on Pickup for Return Request — Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This communication is regarding your recent concern raised under "{{incidentId}}" about the pickup of your order {{productName}}. Please accept my sincere apologies for the inconvenience caused.

I have raised/updated a ticket with our logistics team to prioritize your pickup. We will try to reattempt the pickup within the next 24 hours and will proactively follow up with you until [Follow-up Date / Task TAT].

[For 3PL Pickups Only: Please note that this pickup is OTP-based—kindly share the pickup OTP with the executive at the time of handover.]

Your understanding and cooperation are appreciated.

If you have any further questions or need assistance, please feel free to reach out to us via the Help Center on the Myntra App or by visiting our Contact Us page.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "wrong-product-received",
    category: "Return / Exchange",
    scenario: "Wrong Product Received (WPR) / Dispute",
    keywords: [
      "wrong product",
      "wpr",
      "different product",
      "wrong item",
      "received wrong",
      "not what i ordered",
      "roh",
      "seal tag",
    ],
    mandatoryChecks: [
      "Include parent task ID (if declined) in Task notes.",
      "While requesting images, inform customer that resolution will be provided within 48 hours after receiving images.",
      "Required images: Complete product, Brand/Price tag, and Barcode (12-15 digit starting with '100', '101', or 'U' on outer polybag/shoebox for Non-PPMP).",
      "For high-value items (e.g., jewelry/collectibles/coins): unboxing AND repackaging videos are mandatory.",
      "In Task notes, add the exact Incident ID where the customer shared images.",
    ],
    agentGuidance: [
      "Check if product is Returnable or Exchange-only before guiding self-serve.",
      "If customer already has an open WPR complaint, advise them NOT to raise a separate return/exchange.",
      "If images are unclear or >5MB, ask customer to compress <5MB in JPEG format.",
    ],
    emailSubject: "Regarding Wrong Product Received — Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

I understand you are concerned about receiving the wrong product instead of "{{productName}}". Please accept my sincere apologies for the inconvenience caused.

To help us investigate and resolve this quickly (within 48 hours of receiving details), I kindly request you to share the following clear images (JPEG format, under 5 MB) by replying to this email:
> Complete image of the product received
> Image of the price/brand tag
> Image of the Barcode sticker (12–15 digit number starting with "100", "101", or "U" on the outer polythene bag / shoebox)

Kindly retain the original brand packaging and ensure the product is unused and unwashed with all tags intact.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "missing-product",
    category: "Delivery",
    scenario: "Full Item Missing / Missing Component",
    keywords: [
      "missing",
      "empty",
      "missing product",
      "missing item",
      "garbage",
      "paper",
      "partial",
      "not inside",
    ],
    mandatoryChecks: [
      "FATAL CHECK: Advise customer NOT to create a Return/Exchange request while the investigation is in progress.",
      "If already created, advise customer to cancel the return/exchange request immediately.",
      "Reassure customer not to worry about return window expiry—if approved, Myntra will create the return on their behalf.",
      "If customer received garbage (polybags/papers/cotton) instead of product -> treat as Full Missing Product (Missing Component SOP).",
      "If customer received an incorrect usable/damaged cloth -> handle under Wrong Product Received (WPR) SOP.",
    ],
    agentGuidance: [
      "No further probing needed for Email Team if full/partial missing is confirmed—proceed to raise TASK with clear Cx VOC.",
      "Otherwise probe: (1) Package condition (tampered/re-sealed with tape?), (2) Received by whom?, (3) Exact delivery date & approximate time.",
    ],
    emailSubject: "Regarding Missing Item in Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This is in response to your recent concern raised under "{{incidentId}}" regarding the missing product "{{productName}}". It was never our intention to make you go through such a hassle, and I sincerely apologize for the inconvenience caused.

To investigate this issue further, I kindly request you to revert with the following information:
1. What was the condition of the package? Was it tampered with or re-sealed with cello tape/adhesive?
2. Was the package received by you? If not, who received the package?
3. When was the packet delivered? (exact date and approximate time)

As soon as we receive these details, you will receive an acknowledgment within 24–48 hours.

Important Note: Kindly do not initiate a return/exchange request (and please cancel if already created), as the investigation is currently in progress. Please be assured you need not worry about the return window expiring—if approved, we will assist you directly.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "non-registered-account",
    category: "Account / Security",
    scenario: "Non-Registered / Different Account Email",
    keywords: [
      "unregistered",
      "non-registered",
      "different account",
      "another email",
      "not registered",
      "verification",
      "verify account",
    ],
    mandatoryChecks: [
      "Do NOT share any account-related or order details on an unverified/unregistered email.",
      "Ask customer to either write from their registered Myntra account OR complete 2-step verification (confirm any 2 of the 4 probing points).",
      "4 Verification Points: (1) Registered phone first 2 & last 2 digits, (2) Last order address pin code, (3) Last order payment mode, (4) Last ordered brand or product color.",
    ],
    agentGuidance: [
      "Check if email matches registered email on order.",
      "If customer fails verification, decline sharing details and ask them to reach out from registered mobile/email.",
    ],
    emailSubject: "Account Verification Required — Myntra Support",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

Thank you for reaching out to us. I truly understand your concern regarding {{productName}}, and I sincerely apologize for the inconvenience caused.

We noticed that you have contacted us using an unregistered email ID. Due to security reasons, we are unable to share account-related details or take any actions on your account without verification.

To assist you further, please either write to us from your registered Myntra account OR confirm any 2 of the details below:
> Registered phone number (first 2 & last 2 digits)
> Last order address pin code
> Last order payment mode
> Last ordered brand or product color

As soon as we receive these details, you will receive a resolution within 24–48 hours.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "refund-bank-details",
    category: "Refund",
    scenario: "Refund Pending — Asking / Validating Bank Details",
    keywords: [
      "refund",
      "bank details",
      "ifsc",
      "account number",
      "neft",
      "imps",
      "refund pending",
      "bank statement",
    ],
    mandatoryChecks: [
      "NEVER take bank details over the phone.",
      "Validate IFSC code using https://ifsc.bankifsccode.com or https://bank.codes/india-ifsc-code-checker/ before raising task.",
      "Select Incident status as UPDATED while raising the task.",
      "Inform customer refund takes 3–5 days to reflect once bank details are updated.",
      "For bank statement probe: request PDF format only (no passbook statement).",
    ],
    agentGuidance: [
      "If IFSC does not match/is invalid, inform customer via In-App/Email communication and request valid IFSC.",
      "Collect 5 mandatory fields: Account Holder Name, Bank Name, Account Number, Account Type (Savings/Current), IFSC Code.",
    ],
    emailSubject: "Bank Details Required for Refund — Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

I understand your concern regarding the refund of your order "{{productName}}". I apologize you had to deal with this, it's not what we want for our customers.

I regret to inform you that we have not received your bank details, which are necessary to process your refund. I request you to share the below details:
1. Account Holder's Name:
2. Bank Name:
3. Bank Account Number:
4. Type of Account (Savings/Current):
5. IFSC Code (found on your bank cheque leaf):

Once valid bank details are received, the refund will be initiated and will reflect in your bank account within 3–5 business days. As soon as we receive these details, you will receive an acknowledgment within 24–48 hours.

Note: For confidentiality and security concerns, we will not be able to take your bank details over the phone.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "address-phone-modification",
    category: "Order",
    scenario: "Modify Order (Address / Phone Number Change)",
    keywords: [
      "address",
      "phone",
      "modify",
      "change address",
      "change phone",
      "mobile number",
      "address modification",
    ],
    mandatoryChecks: [
      "For PPMP products: address/phone number change CANNOT happen in any status.",
      "Once order is shipped: address/phone cannot be modified.",
      "Return/Exchange pickup: customers can create returns/exchanges ONLY from the product-delivered address—DECLINE any address/contact modification request (no exceptions).",
    ],
    agentGuidance: [
      "Check order status and PPMP/WIP status in SA.",
      "Politely decline modification if shipped, PPMP, or return pickup.",
    ],
    emailSubject: "Regarding Address / Contact Modification — Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This communication is regarding your recent concern raised under "{{incidentId}}" about modifying the delivery address/contact number for your order {{productName}}.

I regret to inform you that the address or contact number cannot be modified or changed once an order has been shipped (or for PPMP / return pickup requests, which are strictly serviceable only at the original delivery address). Please accept my sincere apologies for the inconvenience caused.

If you have any further questions or need assistance, please feel free to reach out to us via the Help Center on the Myntra App or by visiting our Contact Us page.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "duplicate-incident-closure",
    category: "Other",
    scenario: "Duplicate Incident Closure (Same / Non / Different Order)",
    keywords: [
      "duplicate",
      "already addressed",
      "same order",
      "close incident",
      "multiple ticket",
    ],
    mandatoryChecks: [
      "Same Order: Close duplicate incident on the exact same order and reference the parent Incident ID.",
      "Non-Order: Close incident logged without an associated order where order level is not required.",
      "Different Order: Close incident logged under a different order where action is complete/unrequired.",
    ],
    agentGuidance: [
      "Always mention both the resolved ticket ID and the active parent Incident ID in the email.",
    ],
    emailSubject: "Update on your Myntra Support Ticket {{incidentId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

This communication is in regard to your recent concern raised under "{{incidentId}}" for order {{orderId}}. As this is already being addressed under "[Parent Incident ID]", we have resolved the recent ticket to avoid any duplication.

If you need any further assistance, please feel free to reach out to us via the Help Center on the Myntra app or by visiting our Contact Us page.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
  {
    id: "defective-post-usage",
    category: "Return / Exchange",
    scenario: "Defective Post Usage / Warranty Claim",
    keywords: [
      "defective",
      "post usage",
      "used",
      "damaged",
      "adidas",
      "reebok",
      "ray-ban",
      "oakley",
      "vogue",
      "warranty",
    ],
    mandatoryChecks: [
      "If no warranty info is on PDP, consider default warranty as 30 days.",
      "Adidas / Reebok: Images of 'Tongue Label' (footwear) and 'Factory Label' (apparel) are MANDATORY.",
      "Vogue / Ray-Ban / Oakley sunglasses: Request 2–3 images highlighting the defect + 1 image of left side of temple.",
      "Add the INC ID where customer shared images in the Task notes.",
    ],
    agentGuidance: [
      "Verify purchase date against PDP warranty (or default 30 days).",
      "Raise task once mandatory brand-specific images are received.",
    ],
    emailSubject: "Warranty / Defect Verification — Order {{orderId}}",
    emailTemplate: `Dear {{customerName}},

Greetings from Myntra!

I understand you are facing a quality issue with your item "{{productName}}". I can see how frustrating this situation would be, and I apologize you had to deal with this.

To investigate this matter further, I kindly request you to share the following details:
> Reason for return & brief description of the issue
> Clear images highlighting the defect
> [For Adidas/Reebok: Image of the 'Tongue Label' (footwear) or 'Factory Label' (apparel)]
> [For Vogue/Ray-Ban/Oakley Sunglasses: 2–3 defect images + 1 image of the left side of the temple]

As soon as we receive these details, you will receive an acknowledgment within 24–48 hours.

Your understanding and cooperation are appreciated.

Note: Your valuable feedback means a lot to us! Please take a moment to share your experience with us based on our recent interaction. You will receive a quick survey link via SMS, and your response will help us to serve you better.

We value your association with Myntra.

Regards,
{{agentName}} | Myntra
"Everything You Need To Look Good"`,
  },
];
