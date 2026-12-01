import type { ScreenShowcasePresentation } from "./types";

// Display the original UI inside reusable device frames. Coordinates omit the
// flattened annotations; complete, unchanged boards remain linked in the article.
export const paymentScreenShowcases: Record<string, ScreenShowcasePresentation> = {
  "qr-code-scan": {
    layout: "walkthrough",
    panels: [
      {
        id: "scan",
        title: "Scan the table QR",
        description: "A table QR code opens the browser-based payment experience. The printed copy should encourage diners to scan at the table.",
        frame: "component",
        crop: { x: 80, y: 250, width: 210, height: 212 },
        transition: "Open the payment page"
      },
      {
        id: "language",
        title: "Choose a language",
        description: "Select Japanese or English before viewing the bill.",
        frame: "phone",
        crop: { x: 604, y: 56, width: 377, height: 802 },
        transition: "Review the bill",
        annotationMasks: [
          { x: 952, y: 329, width: 30, height: 14, color: "#ffffff" }
        ]
      },
      {
        id: "bill",
        title: "Review the table’s bill",
        description: "An itemized summary shows the order and total before the diner chooses how to pay.",
        frame: "phone",
        crop: { x: 1203, y: 56, width: 377, height: 802 },
        transition: "Choose Split Bill",
        annotationMasks: [
          { x: 1551, y: 737, width: 30, height: 17, color: "#ffffff" }
        ]
      },
      {
        id: "split-options",
        title: "Choose how to split",
        description: "Pay by item, divide the bill equally, or enter a custom amount.",
        frame: "phone",
        crop: { x: 1803, y: 57, width: 375, height: 800 }
      }
    ]
  },
  "pay-the-bill-entirely": {
    layout: "walkthrough",
    panels: [
      {
        id: "language",
        title: "Choose a language",
        description: "Start with the language that is most comfortable for the diner.",
        frame: "phone",
        crop: { x: 132, y: 48, width: 377, height: 802 },
        transition: "Choose English",
        annotationMasks: [
          { x: 483, y: 318, width: 27, height: 14, color: "#ffffff" }
        ]
      },
      {
        id: "bill",
        title: "Review the full bill",
        description: "Check the order summary and select Pay Entirely.",
        frame: "phone",
        crop: { x: 734, y: 40, width: 377, height: 802 },
        transition: "Pay Entirely",
        annotationMasks: [
          { x: 1092, y: 790, width: 20, height: 17, color: "#ffffff" }
        ]
      },
      {
        id: "payment-methods",
        title: "Choose a payment method",
        description: "Review the payable amount, available payment methods, and optional tip.",
        frame: "phone",
        crop: { x: 1337, y: 45, width: 375, height: 1096 },
        scrollable: true,
        transition: "Select Apple Pay",
        annotationMasks: [
          { x: 1678, y: 493, width: 18, height: 15, color: "#f8f8fa" },
          { x: 1696, y: 493, width: 17, height: 15 }
        ]
      },
      {
        id: "ready-to-pay",
        title: "Confirm the payment",
        description: "The selected payment method is highlighted and the payment action becomes available.",
        frame: "phone",
        crop: { x: 1898, y: 48, width: 375, height: 1096 },
        scrollable: true,
        transition: "Payment confirmation",
        annotationMasks: [
          { x: 2228, y: 1096, width: 28, height: 16, color: "#7a36aa" },
          { x: 2256, y: 1096, width: 18, height: 16 }
        ]
      },
      {
        id: "receipt",
        title: "Payment complete",
        description: "A confirmation summarizes the payment and offers an email receipt.",
        frame: "phone",
        crop: { x: 2735, y: 41, width: 375, height: 853 }
      }
    ]
  },
  "item-split": {
    layout: "walkthrough",
    panels: [
      {
        id: "split-options",
        title: "Choose an item split",
        description: "Select By Item from the available split options.",
        frame: "phone",
        crop: { x: 724, y: 463, width: 1123, height: 2400 },
        transition: "Choose By Item",
        annotationMasks: [
          { x: 1748, y: 1190, width: 29, height: 38, color: "#f8f8fa" },
          { x: 1777, y: 1190, width: 71, height: 38 }
        ]
      },
      {
        id: "items",
        title: "Review individual items",
        description: "The payable amount starts at zero until an item is selected.",
        frame: "phone",
        crop: { x: 2355, y: 474, width: 1101, height: 2378 },
        transition: "Select an item",
        annotationMasks: [
          { x: 3395, y: 1668, width: 62, height: 46, color: "#ffffff" }
        ]
      },
      {
        id: "item-selected",
        title: "Select your items",
        description: "The selected item is highlighted and the amount to pay updates.",
        frame: "phone",
        crop: { x: 4042, y: 463, width: 1123, height: 2400 },
        transition: "Continue to participants",
        annotationMasks: [
          { x: 5093, y: 2697, width: 73, height: 46, color: "#ffffff" }
        ]
      },
      {
        id: "add-friends",
        title: "Invite other diners",
        description: "Add friends so each person receives a separate payment link to choose their items.",
        frame: "phone",
        crop: { x: 5662, y: 463, width: 1123, height: 2400 },
        transition: "Add a friend",
        annotationMasks: [
          { x: 6710, y: 1850, width: 76, height: 46, color: "#ffffff" }
        ]
      },
      {
        id: "contacts",
        title: "Choose a contact",
        description: "The contact selector opens in a bottom sheet over the current screen.",
        frame: "phone",
        crop: { x: 5662, y: 3298, width: 1123, height: 2400 },
        transition: "Assign contact from phone",
        annotationMasks: [
          { x: 6725, y: 5423, width: 61, height: 46, color: "#f2f2f6" }
        ]
      },
      {
        id: "assigned",
        title: "Review assigned participants",
        description: "Added contacts appear in the list before moving to payment.",
        frame: "phone",
        crop: { x: 8332, y: 466, width: 1123, height: 2622 },
        transition: "Continue to payment",
        annotationMasks: [
          { x: 9407, y: 2937, width: 49, height: 46, color: "#ffffff" }
        ]
      },
      {
        id: "payment-methods",
        title: "Choose a payment method",
        description: "Review the itemized share, choose a payment method, and optionally add a tip.",
        frame: "phone",
        crop: { x: 9981, y: 474, width: 1101, height: 3584 },
        scrollable: true,
        transition: "Select Apple Pay",
        annotationMasks: [
          { x: 10994, y: 1790, width: 37, height: 41, color: "#f8f8fa" },
          { x: 11031, y: 1790, width: 52, height: 41 }
        ]
      },
      {
        id: "ready-to-pay",
        title: "Pay your itemized share",
        description: "The selected payment method enables the payment action.",
        frame: "phone",
        crop: { x: 11718, y: 474, width: 1101, height: 3584 },
        scrollable: true,
        transition: "Payment confirmation",
        annotationMasks: [
          { x: 12782, y: 3911, width: 38, height: 41, color: "#ffffff" }
        ]
      },
      {
        id: "receipt",
        title: "Your share is paid",
        description: "The confirmation shows the paid share, payment method, and receipt action.",
        frame: "phone",
        crop: { x: 14442, y: 456, width: 1101, height: 2537 }
      }
    ]
  },
  "equal-split": {
    layout: "walkthrough",
    panels: [
      {
        id: "split-options",
        title: "Choose an equal split",
        description: "Select Equal Split to divide the bill across the table.",
        frame: "phone",
        crop: { x: 482, y: 308, width: 750, height: 1600 },
        transition: "Choose Equal Split",
        annotationMasks: [
          { x: 1189, y: 965, width: 44, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "people",
        title: "Set the number of diners",
        description: "The conductor specifies how many people will share the bill.",
        frame: "phone",
        crop: { x: 1596, y: 316, width: 734, height: 1585 },
        transition: "Continue",
        annotationMasks: [
          { x: 2303, y: 1811, width: 28, height: 28, color: "#ffffff" }
        ]
      },
      {
        id: "participants",
        title: "Review your equal share",
        description: "The calculated share is shown before assigning another diner.",
        frame: "phone",
        crop: { x: 2724, y: 316, width: 734, height: 1585 },
        transition: "Assign a friend",
        annotationMasks: [
          { x: 3409, y: 1371, width: 20, height: 28, color: "#f8f8fa" },
          { x: 3429, y: 1371, width: 30, height: 28 }
        ]
      },
      {
        id: "contacts",
        title: "Choose a contact",
        description: "A bottom sheet lets the conductor select a friend from phone contacts.",
        frame: "phone",
        crop: { x: 3814, y: 316, width: 734, height: 1585 },
        transition: "Assign contact from phone",
        annotationMasks: [
          { x: 4487, y: 1729, width: 62, height: 28, color: "#f2f2f6" }
        ]
      },
      {
        id: "assigned",
        title: "Confirm the participants",
        description: "The assigned contact appears alongside the amount to be paid.",
        frame: "phone",
        crop: { x: 5444, y: 304, width: 734, height: 1585 },
        transition: "Continue to payment",
        annotationMasks: [
          { x: 6147, y: 1799, width: 32, height: 28, color: "#ffffff" }
        ]
      },
      {
        id: "payment-methods",
        title: "Choose a payment method",
        description: "The payment screen shows the equal share and an optional tip.",
        frame: "phone",
        crop: { x: 6656, y: 304, width: 734, height: 2397 },
        scrollable: true,
        transition: "Select Apple Pay",
        annotationMasks: [
          { x: 7331, y: 1181, width: 25, height: 28, color: "#f8f8fa" },
          { x: 7356, y: 1181, width: 35, height: 28 }
        ]
      },
      {
        id: "ready-to-pay",
        title: "Confirm your payment",
        description: "Apple Pay is selected and the payment action is enabled.",
        frame: "phone",
        crop: { x: 7814, y: 304, width: 734, height: 2397 },
        scrollable: true,
        transition: "Payment confirmation",
        annotationMasks: [
          { x: 8515, y: 2607, width: 34, height: 28, color: "#ffffff" }
        ]
      },
      {
        id: "receipt",
        title: "Your share is paid",
        description: "The confirmation provides a payment summary and an option to send a receipt.",
        frame: "phone",
        crop: { x: 9628, y: 304, width: 734, height: 1691 }
      }
    ]
  },
  "custom-split": {
    layout: "walkthrough",
    panels: [
      {
        id: "split-options",
        title: "Choose a custom split",
        description: "Select Custom to pay an amount of your choice.",
        frame: "phone",
        crop: { x: 482, y: 308, width: 750, height: 1600 },
        transition: "Choose Custom",
        annotationMasks: [
          { x: 1163, y: 1139, width: 23, height: 26, color: "#f8f8fa" },
          { x: 1186, y: 1139, width: 47, height: 26 }
        ]
      },
      {
        id: "amount-entry",
        title: "Enter your amount",
        description: "An amount field opens with the keyboard ready for entry.",
        frame: "phone",
        crop: { x: 1674, y: 308, width: 750, height: 1692 },
        transition: "Enter an amount",
        annotationMasks: [
          { x: 2405, y: 1704, width: 20, height: 27, color: "#cbced5" }
        ]
      },
      {
        id: "amount-entered",
        title: "Confirm your contribution",
        description: "The entered amount is shown before allocating the remaining balance.",
        frame: "phone",
        crop: { x: 2810, y: 308, width: 750, height: 1692 },
        transition: "Continue",
        annotationMasks: [
          { x: 3525, y: 1895, width: 36, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "assign",
        title: "Allocate the remaining balance",
        description: "The conductor’s amount and the remaining balance stay visible while adding friends.",
        frame: "phone",
        crop: { x: 3942, y: 308, width: 750, height: 1692 },
        transition: "Assign contact from phone",
        annotationMasks: [
          { x: 4653, y: 1309, width: 40, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "friend",
        title: "Add a friend’s amount",
        description: "A contact is added with a field for their contribution.",
        frame: "phone",
        crop: { x: 1518, y: 2662, width: 750, height: 1692 },
        transition: "Add amount",
        annotationMasks: [
          { x: 2219, y: 3963, width: 50, height: 28, color: "#ffffff" }
        ]
      },
      {
        id: "remaining",
        title: "Track the remaining balance",
        description: "The remaining balance updates after the friend’s amount is entered.",
        frame: "phone",
        crop: { x: 3088, y: 2662, width: 750, height: 1692 },
        transition: "Assign another contact",
        annotationMasks: [
          { x: 3791, y: 3673, width: 48, height: 28, color: "#ffffff" }
        ]
      },
      {
        id: "allocated",
        title: "Complete the allocation",
        description: "The remaining amount reaches zero after the other contributions are assigned.",
        frame: "phone",
        crop: { x: 4872, y: 2656, width: 750, height: 2062 },
        scrollable: true,
        transition: "Continue to payment",
        annotationMasks: [
          { x: 5583, y: 4621, width: 40, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "payment-methods",
        title: "Choose a payment method",
        description: "Review the custom share, available payment methods, and optional tip.",
        frame: "phone",
        crop: { x: 6198, y: 288, width: 734, height: 2397 },
        scrollable: true,
        transition: "Select Apple Pay",
        annotationMasks: [
          { x: 6891, y: 1177, width: 42, height: 28, color: "#ffffff" }
        ]
      },
      {
        id: "ready-to-pay",
        title: "Confirm the custom payment",
        description: "The selected method enables payment for the conductor’s share.",
        frame: "phone",
        crop: { x: 7370, y: 288, width: 734, height: 2397 },
        scrollable: true,
        transition: "Payment confirmation",
        annotationMasks: [
          { x: 8073, y: 2595, width: 32, height: 28, color: "#ffffff" }
        ]
      },
      {
        id: "receipt",
        title: "Your share is paid",
        description: "A confirmation summarizes the custom payment and offers a receipt.",
        frame: "phone",
        crop: { x: 9190, y: 284, width: 734, height: 1691 }
      }
    ]
  },
  "shared-link-equal-split": {
    layout: "walkthrough",
    panels: [
      {
        id: "shared-bill",
        title: "Review a shared equal split",
        description: "The shared link shows the split type, number of diners, total bill, and the participant’s share.",
        frame: "phone",
        crop: { x: 942, y: 228, width: 750, height: 1606 },
        transition: "Proceed to Payment",
        annotationMasks: [
          { x: 1657, y: 1731, width: 36, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "payment",
        title: "Pay your equal share",
        description: "The payment screen separates the settled amount from the amount this participant needs to pay.",
        frame: "phone",
        crop: { x: 2090, y: 228, width: 750, height: 2352 },
        scrollable: true
      }
    ]
  },
  "shared-link-item-split": {
    layout: "walkthrough",
    panels: [
      {
        id: "shared-bill",
        title: "Review the shared items",
        description: "The participant sees the available item and a zero payable amount before making a selection.",
        frame: "phone",
        crop: { x: 942, y: 170, width: 750, height: 1624 },
        transition: "Select an item",
        annotationMasks: [
          { x: 1647, y: 947, width: 46, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "item-selected",
        title: "Choose your item",
        description: "Selecting an item updates the payable amount and enables Proceed to Payment.",
        frame: "phone",
        crop: { x: 2140, y: 160, width: 750, height: 1624 },
        transition: "Proceed to Payment",
        annotationMasks: [
          { x: 2857, y: 1681, width: 34, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "payment",
        title: "Pay your itemized share",
        description: "The payment screen shows the selected share with payment methods and optional tipping.",
        frame: "phone",
        crop: { x: 3262, y: 160, width: 750, height: 2352 },
        scrollable: true
      }
    ]
  },
  "shared-link-custom-split": {
    layout: "walkthrough",
    panels: [
      {
        id: "shared-bill",
        title: "Review a shared custom split",
        description: "The shared link shows the total, amount already settled, and the participant’s assigned share.",
        frame: "phone",
        crop: { x: 1090, y: 194, width: 750, height: 1624 },
        transition: "Proceed to Payment",
        annotationMasks: [
          { x: 1801, y: 1709, width: 40, height: 26, color: "#ffffff" }
        ]
      },
      {
        id: "payment",
        title: "Pay your custom share",
        description: "The assigned amount carries through to payment-method selection and optional tipping.",
        frame: "phone",
        crop: { x: 2206, y: 194, width: 750, height: 2352 },
        scrollable: true
      }
    ]
  },
  "adding-tips": {
    layout: "gallery",
    panels: [
      {
        id: "tip-options",
        title: "Optional tip amounts",
        description: "Diners can choose No Tip, a percentage, or a custom amount.",
        frame: "phone",
        crop: { x: 550, y: 172, width: 750, height: 1656 },
        annotationMasks: [
          { x: 978, y: 1318, width: 27, height: 30 },
          { x: 1003, y: 1330, width: 235, height: 7 },
          { x: 1231, y: 1134, width: 8, height: 203 },
          { x: 1230, y: 1130, width: 70, height: 26 }
        ]
      },
      {
        id: "tip-selected",
        title: "A clear selected state",
        description: "The chosen percentage is highlighted within the tip selector.",
        frame: "phone",
        crop: { x: 1664, y: 172, width: 750, height: 1656 }
      },
      {
        id: "usa",
        title: "Tipping where it is customary",
        description: "The USA example uses a direct Add a Tip prompt and a Popular indicator.",
        frame: "phone",
        crop: { x: 550, y: 2450, width: 750, height: 1656 }
      },
      {
        id: "japan",
        title: "Tipping with cultural sensitivity",
        description: "The Japan example frames tipping as optional appreciation for the staff.",
        frame: "phone",
        crop: { x: 2352, y: 2450, width: 750, height: 1656 }
      }
    ]
  },
  "failure-states": {
    layout: "gallery",
    panels: [
      {
        id: "declined",
        title: "Payment declined",
        description: "A visible error explains that the bank declined the charge, no amount was taken, and another method can be selected.",
        frame: "phone",
        crop: { x: 94, y: 174, width: 367, height: 1198 },
        scrollable: true
      },
      {
        id: "declined-scrolled",
        title: "Declined payment · Scrolled view",
        description: "The same error state is shown further down the page with an option to add a payment method.",
        frame: "phone",
        crop: { x: 579, y: 174, width: 367, height: 820 }
      },
      {
        id: "expired",
        title: "Payment link expired",
        description: "The session-limited link explains why it expired and offers Request New Link.",
        frame: "phone",
        crop: { x: 1251, y: 174, width: 367, height: 820 }
      },
      {
        id: "organizing",
        title: "Another diner is organizing",
        description: "A waiting state explains that the participant will receive a link after the split is set up.",
        frame: "phone",
        crop: { x: 1829, y: 174, width: 367, height: 820 }
      }
    ]
  },
  "merchant-table-status": {
    layout: "walkthrough",
    panels: [
      {
        id: "partially-collected",
        title: "Collection in progress",
        description: "Staff can see each diner’s status and the amount collected. Close table remains disabled while collection is incomplete.",
        frame: "phone",
        crop: { x: 238, y: 120, width: 367, height: 803 },
        transition: "Bill fully collected"
      },
      {
        id: "fully-collected",
        title: "Ready to close the table",
        description: "Once the full bill is collected, Close table activates automatically.",
        frame: "phone",
        crop: { x: 794, y: 122, width: 367, height: 803 }
      }
    ]
  }
};
