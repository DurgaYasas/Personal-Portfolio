export type SplitMode = "entire" | "item" | "equal" | "custom";
export type PrototypeStep = "qr" | "language" | "bill" | "split" | "items" | "equal" | "custom" | "participants" | "shared" | "payment" | "new-method" | "receipt" | "email" | "expired" | "link-ready" | "organizing" | "merchant" | "override" | "closed";
export const prototypeScenarios = [
  { id: "qr", group: "Conductor", name: "QR scan & bill review", description: "Open the table QR, choose a language, and review the bill before deciding how to pay.", step: "qr", mode: "entire" },
  { id: "entire", group: "Conductor", name: "Pay the entire bill", description: "Review the bill, choose a payment method, optionally tip, and prepare a receipt.", step: "language", mode: "entire" },
  { id: "item", group: "Conductor", name: "Split by item", description: "Choose your items and assign the remaining items to friends before paying your share.", step: "split", mode: "item" },
  { id: "equal", group: "Conductor", name: "Split equally", description: "Set the number of diners, assign contacts, and pay your equal share.", step: "split", mode: "equal" },
  { id: "custom", group: "Conductor", name: "Split by custom amount", description: "Enter your contribution and allocate the exact remaining balance to friends.", step: "split", mode: "custom" },
  { id: "shared-equal", group: "Shared link", name: "Shared link · Equal split", description: "Open a participant’s link, review the assigned share, and complete payment.", step: "shared", mode: "equal" },
  { id: "shared-item", group: "Shared link", name: "Shared link · Item split", description: "Choose an item from the shared bill and pay for the selected items.", step: "shared", mode: "item" },
  { id: "shared-custom", group: "Shared link", name: "Shared link · Custom split", description: "Review the assigned custom share and proceed to payment.", step: "shared", mode: "custom" },
  { id: "tips", group: "Additional states", name: "Tipping & localization", description: "Try percentage and custom tips. Switch the language to compare the tipping prompts.", step: "payment", mode: "equal" },
  { id: "declined", group: "Additional states", name: "Declined payment & retry", description: "Apple Pay will decline in this demo. Choose another method to recover and complete payment.", step: "payment", mode: "custom" },
  { id: "expired", group: "Additional states", name: "Expired payment link", description: "Request a replacement demo link, then open it to continue payment.", step: "expired", mode: "equal" },
  { id: "organizing", group: "Additional states", name: "Split being organized", description: "See the waiting state, then simulate the organizer finishing the split.", step: "organizing", mode: "equal" },
  { id: "merchant", group: "Merchant", name: "Merchant table status", description: "Review partial collection, simulate the remaining payments, and close the table. You can also try the staff override.", step: "merchant", mode: "entire" },
] as const;
export type ScenarioId = typeof prototypeScenarios[number]["id"];
export type PrototypeSeed = { scenario: ScenarioId; share?: number; settled?: number; items?: string[]; person?: string };
export const demoItems = [
  { id: "noodles-1", name: "Chinese Noodles", cents: 10000 },
  { id: "noodles-2", name: "Chinese Noodles", cents: 10000 },
  { id: "noodles-3", name: "Chinese Noodles", cents: 10000 },
];
export const billTotal = demoItems.reduce((sum, item) => sum + item.cents, 0);
export const demoContacts = ["Kenji", "Amara", "Sam"];
export const demoMethods = ["Apple Pay", "Mastercard •••• 1234", "Visa •••• 4887"];
export const money = (cents: number) => `USD ${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
export function toCents(value: string): number | null {
  if (!/^\d+(?:\.\d{1,2})?$/.test(value.trim())) return null;
  const [whole, fraction = ""] = value.trim().split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}
export function equalShares(total: number, count: number): number[] {
  if (!Number.isInteger(count) || count < 1 || !Number.isSafeInteger(total) || total < 0) return [];
  return Array.from({ length: count }, (_, i) => Math.floor(total / count) + (i < total % count ? 1 : 0));
}
export type Assignment = { person: string; cents: number; items?: string[] };
export type PrototypeState = {
  scenario: ScenarioId; step: PrototypeStep; history: PrototypeStep[]; mode: SplitMode; shared: boolean;
  language: "en" | "ja"; selectedItems: string[]; availableItems: string[]; people: number; ownAmount: string;
  itemFriends: Record<string, string>; equalFriends: string[]; customFriends: { person: string; amount: string }[];
  share: number; settled: number; person: string; method: string; extraMethod: boolean; failedMethod: string;
  tip: number | "custom"; customTip: string; error: string; email: string; receiptReady: boolean;
  paid: boolean; merchantComplete: boolean; override: boolean;
};
export function initialPrototype(seed: PrototypeSeed): PrototypeState {
  const scenario = prototypeScenarios.find((item) => item.id === seed.scenario)!;
  const shared = scenario.group === "Shared link" || ["expired", "organizing"].includes(seed.scenario);
  return {
    scenario: seed.scenario, step: scenario.step, history: [], mode: scenario.mode, shared, language: "en",
    selectedItems: [], availableItems: seed.items ?? ["noodles-2"], people: 2, ownAmount: "100",
    itemFriends: {}, equalFriends: [""], customFriends: [{ person: "", amount: "" }],
    share: seed.share ?? (scenario.mode === "custom" ? 7750 : 15000), settled: seed.settled ?? (shared ? 15000 : 0), person: seed.person ?? "You",
    method: seed.scenario === "declined" ? "Apple Pay" : "", extraMethod: false, failedMethod: "",
    tip: 0, customTip: "", error: "", email: "", receiptReady: false, paid: false, merchantComplete: false, override: false,
  };
}
export function selectedTotal(ids: string[]): number {
  return demoItems.filter((item) => ids.includes(item.id)).reduce((sum, item) => sum + item.cents, 0);
}
export function paymentShare(state: PrototypeState): number {
  if (state.mode === "item") return selectedTotal(state.selectedItems);
  if (state.shared || ["tips", "declined"].includes(state.scenario)) return state.scenario === "declined" ? 10000 : state.share;
  if (state.mode === "entire") return billTotal;
  if (state.mode === "equal") return equalShares(billTotal, state.people)[0] ?? 0;
  return toCents(state.ownAmount) ?? 0;
}
export function tipAmount(state: PrototypeState): number | null {
  return state.tip === "custom" ? toCents(state.customTip) : Math.round(paymentShare(state) * state.tip / 100);
}
export function assignments(state: PrototypeState): Assignment[] {
  if (state.shared || state.mode === "entire" || ["tips", "declined"].includes(state.scenario)) return [];
  if (state.mode === "equal") return state.equalFriends.map((person, i) => ({ person, cents: equalShares(billTotal, state.people)[i + 1] ?? 0 }));
  if (state.mode === "custom") return state.customFriends.map((friend) => ({ person: friend.person, cents: toCents(friend.amount) ?? 0 }));
  const groups = new Map<string, Assignment>();
  for (const item of demoItems.filter((item) => !state.selectedItems.includes(item.id))) {
    const person = state.itemFriends[item.id] ?? "";
    const group = groups.get(person) ?? { person, cents: 0, items: [] };
    group.cents += item.cents;
    group.items!.push(item.id);
    groups.set(person, group);
  }
  return [...groups.values()];
}
export function allocationValid(state: PrototypeState): boolean {
  const share = paymentShare(state), friends = assignments(state);
  if (share <= 0 || share > billTotal || friends.some((friend) => !demoContacts.includes(friend.person) || friend.cents <= 0)) return false;
  if (new Set(friends.map((friend) => friend.person)).size !== friends.length) return false;
  return share + friends.reduce((sum, friend) => sum + friend.cents, 0) === billTotal;
}
