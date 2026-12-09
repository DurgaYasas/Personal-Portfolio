"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, BatteryFull, CircleCheck, Clock, HandHeart, Lock, Mail, Plus, QrCode, RotateCcw, ShieldCheck, Signal, Wifi } from "lucide-react";
import { allocationValid, assignments, billTotal, demoContacts, demoItems, demoMethods, initialPrototype, money, paymentShare, prototypeScenarios, tipAmount, toCents, type PrototypeSeed, type PrototypeState, type PrototypeStep, type ScenarioId, type SplitMode } from "@/data/case-studies/payment-prototype";
import styles from "./payment-prototype.module.css";

const titles: Record<PrototypeStep, string> = {
  qr: "Scan the table QR", language: "Select your language", bill: "Bill Summary", split: "Choose your option",
  items: "Split by Item", equal: "Equal Split", custom: "Pay custom amount", participants: "Assign your friends",
  shared: "Split Bill", payment: "Payment", "new-method": "Add a payment method", receipt: "Payment successful",
  email: "Send receipt", expired: "Payment link expired", "link-ready": "Replacement link", organizing: "Setting up the split",
  merchant: "Table 4", override: "Close table anyway", closed: "Table closed",
};
const splitLabels: Record<SplitMode, string> = { entire: "Entire bill", item: "Item Split", equal: "Equal Split", custom: "Custom" };

function Primary({ children, onClick, disabled = false, secondary = false }: { children: ReactNode; onClick: () => void; disabled?: boolean; secondary?: boolean }) {
  return <button type="button" className={secondary ? styles.secondary : styles.primary} onClick={onClick} disabled={disabled}>{children}<ArrowRight size={16} aria-hidden="true" /></button>;
}
function Row({ label, children, strong = false }: { label: string; children: ReactNode; strong?: boolean }) {
  return <div className={`${styles.row} ${strong ? styles.strongRow : ""}`}><span>{label}</span><span>{children}</span></div>;
}
function ContactSelect({ value, label, onChange, excluded = [] }: { value: string; label: string; onChange: (value: string) => void; excluded?: string[] }) {
  const id = useId();
  return <div className={styles.field}><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={(event) => onChange(event.target.value)}><option value="">Choose a contact</option>{demoContacts.map((name) => <option key={name} value={name} disabled={excluded.includes(name)}>{name}</option>)}</select></div>;
}
function AmountInput({ label, value, onChange, help }: { label: string; value: string; onChange: (value: string) => void; help?: string }) {
  const id = useId();
  return <div className={styles.field}><label htmlFor={id}>{label}</label><input id={id} inputMode="decimal" value={value} onChange={(event) => onChange(event.target.value)} placeholder="0.00" aria-describedby={help ? `${id}-help` : undefined} />{help && <small id={`${id}-help`}>{help}</small>}</div>;
}
function ItemChoices({ selected, available = demoItems.map((item) => item.id), onChange }: { selected: string[]; available?: string[]; onChange: (ids: string[]) => void }) {
  return <fieldset className={styles.choiceList}><legend>Select the items you want to pay for</legend>{demoItems.map((item, i) => available.includes(item.id) && <label key={item.id} className={styles.itemChoice}><span>{item.name}<span className={styles.itemQuantity}>1</span></span><span>{money(item.cents)}</span><span className="sr-only">Item {i + 1}</span><input type="checkbox" checked={selected.includes(item.id)} onChange={() => onChange(selected.includes(item.id) ? selected.filter((id) => id !== item.id) : [...selected, item.id])} /></label>)}</fieldset>;
}
function TipSelector({ state, patch }: { state: PrototypeState; patch: (value: Partial<PrototypeState>) => void }) {
  const share = paymentShare(state);
  return <section className={styles.tipCard} aria-label="Optional tip">
    {state.language === "ja" && <span className={styles.appreciationIcon}><HandHeart size={24} aria-hidden="true" /></span>}
    <p className={styles.tipTitle}>{state.language === "ja" ? "Would you like to show extra appreciation for our staff?" : "Add a Tip"}</p>
    <p className={styles.muted}>All contributions go directly to our staff. Tips are calculated on your share.</p>
    <div className={styles.tipOptions}>{[0, 10, 15, 20].map((percent) => <button key={percent} type="button" aria-pressed={state.tip === percent} onClick={() => patch({ tip: percent })}>{percent ? <>{percent}%<small>({money(Math.round(share * percent / 100))})</small></> : "No Tip"}</button>)}</div>
    <button type="button" className={styles.smallOutline} aria-pressed={state.tip === "custom"} onClick={() => patch({ tip: "custom" })}>Add custom amount</button>
    {state.tip === "custom" && <AmountInput label="Custom tip (USD)" value={state.customTip} onChange={(customTip) => patch({ customTip })} help={toCents(state.customTip) === null ? "Enter 0 or more, with up to two decimal places." : undefined} />}
  </section>;
}

function PrototypeSession({ seed, onPreview }: { seed: PrototypeSeed; onPreview: (seed: PrototypeSeed) => void }) {
  const [state, setState] = useState(() => initialPrototype(seed));
  const screen = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(state.step);
  useEffect(() => {
    if (previousStep.current === state.step) return;
    previousStep.current = state.step;
    screen.current?.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [state.step]);
  const scenario = prototypeScenarios.find((item) => item.id === state.scenario)!;
  const patch = (value: Partial<PrototypeState>) => setState((current) => ({ ...current, ...value, error: "" }));
  const go = (step: PrototypeStep, value: Partial<PrototypeState> = {}) => setState((current) => ({ ...current, ...value, history: [...current.history, current.step], step, error: "" }));
  const back = () => setState((current) => ({ ...current, step: current.history.at(-1) ?? current.step, history: current.history.slice(0, -1), error: "" }));
  const share = paymentShare(state), tip = tipAmount(state), friends = assignments(state);
  const unallocated = billTotal - share - friends.reduce((sum, friend) => sum + friend.cents, 0);
  const setMode = (mode: SplitMode) => go(mode === "entire" ? "payment" : mode === "item" ? "items" : mode, { mode, selectedItems: [], itemFriends: {}, customFriends: [{ person: "", amount: "" }], equalFriends: Array(state.people - 1).fill("") });
  const pay = () => setState((current) => {
    if (current.paid || current.step !== "payment" || !current.method || tipAmount(current) === null) return current;
    if (current.scenario === "declined" && current.method === "Apple Pay") return { ...current, failedMethod: "Apple Pay", error: "Payment declined! Your bank declined this charge. No amount was taken. Please choose another payment method." };
    return { ...current, paid: true, settled: Math.min(billTotal, current.settled + paymentShare(current)), step: "receipt", history: [], error: "" };
  });
  const updateFriend = (index: number, value: Partial<PrototypeState["customFriends"][number]>) => patch({ customFriends: state.customFriends.map((friend, i) => i === index ? { ...friend, ...value } : friend) });
  const content = () => {
    switch (state.step) {
      case "qr": return <><div className={styles.center}><QrCode size={124} strokeWidth={1.3} aria-hidden="true" /><p className={styles.lead}>Ready to settle the table?</p><p>Scan the table QR to open the bill in your browser.</p></div><div className={styles.bottomActions}><Primary onClick={() => go("language")}>Open table QR</Primary></div></>;
      case "language": return <><p className={styles.lead}>Select your language</p>{([['en', '🇺🇸', 'English (USA)'], ['ja', '🇯🇵', 'Japanese (日本語)']] as const).map(([language, flag, label]) => <button key={language} type="button" className={styles.option} onClick={() => go("bill", { language })}><span>{flag} {label}</span><ArrowRight size={17} aria-hidden="true" /></button>)}</>;
      case "bill": return <><div className={styles.restaurant}><span className={styles.restaurantMark}>FD</span><div><strong>Fine Dining Restaurant</strong><small>Table 4 · Demo bill</small></div></div><p className={styles.lead}>Order Summary</p>{demoItems.map((item) => <Row key={item.id} label={`${item.name} × 1`}>{money(item.cents)}</Row>)}<div className={styles.divider} /><Row label="Total" strong>{money(billTotal)}</Row><div className={styles.bottomActions}><Primary secondary onClick={() => go("split")}>Split Bill</Primary><Primary onClick={() => setMode("entire")}>Pay Entirely</Primary></div></>;
      case "split": return <><p className={styles.lead}>Choose your split option</p>{([['item', 'By Item', 'Choose your items separately and pay'], ['equal', 'Equal Split', 'Split the amount equally among everyone'], ['custom', 'Custom', 'Pay a custom amount of your choice']] as const).map(([mode, title, description]) => <button key={mode} type="button" className={styles.option} onClick={() => setMode(mode)}><span><strong>{title}</strong><small>{description}</small></span><ArrowRight size={18} aria-hidden="true" /></button>)}</>;
      case "items": return <><div className={styles.amountHero}><span>Total Bill Amount</span><strong>{money(billTotal)}</strong></div><ItemChoices selected={state.selectedItems} onChange={(selectedItems) => patch({ selectedItems })} /><div className={styles.bottomActions}><Row label="Amount you will pay" strong>{money(share)}</Row><Primary disabled={share <= 0} onClick={() => go("participants")}>Next</Primary></div></>;
      case "equal": return <><div className={styles.amountHero}><span>Total Bill Amount</span><strong>{money(billTotal)}</strong></div><label className={styles.field}>Total number of people at the table<input type="number" min={2} max={4} value={state.people} onChange={(event) => { const people = Math.min(4, Math.max(2, Number(event.target.value) || 2)); patch({ people, equalFriends: Array.from({ length: people - 1 }, (_, i) => state.equalFriends[i] ?? "") }); }} /></label><Row label="Your equal share" strong>{money(share)}</Row><div className={styles.bottomActions}><Primary onClick={() => go("participants")}>Next</Primary></div></>;
      case "custom": return <><div className={styles.amountHero}><span>Total Bill Amount</span><strong>{money(billTotal)}</strong></div><AmountInput label="Your amount (USD)" value={state.ownAmount} onChange={(ownAmount) => patch({ ownAmount })} help="Enter between USD 0.01 and USD 300, with up to two decimal places." /><div className={styles.bottomActions}><Primary disabled={toCents(state.ownAmount) === null || share <= 0 || share > billTotal} onClick={() => go("participants")}>Next</Primary></div></>;
      case "participants": return <><Row label="Your amount" strong>{money(share)}</Row><p className={styles.muted}>Add friends to share the remaining bill. Each friend gets their own payment link.</p>
        {state.mode === "item" && demoItems.filter((item) => !state.selectedItems.includes(item.id)).map((item, i) => <div key={item.id} className={styles.card}><Row label={`${item.name} × 1`}>{money(item.cents)}</Row><ContactSelect label={`Friend for item ${i + 1}`} value={state.itemFriends[item.id] ?? ""} onChange={(person) => patch({ itemFriends: { ...state.itemFriends, [item.id]: person } })} /></div>)}
        {state.mode === "item" && share === billTotal && <p>You selected every item. There are no remaining shares to assign.</p>}
        {state.mode === "equal" && state.equalFriends.map((person, i) => <div key={i} className={styles.card}><ContactSelect label={`Person ${i + 2}`} value={person} excluded={state.equalFriends.filter((_, index) => index !== i)} onChange={(value) => patch({ equalFriends: state.equalFriends.map((name, index) => index === i ? value : name) })} /><Row label="Equal share">{money(share)}</Row></div>)}
        {state.mode === "custom" && <>{state.customFriends.map((friend, i) => <div key={i} className={styles.card}><ContactSelect label={`Friend ${i + 1}`} value={friend.person} excluded={state.customFriends.filter((_, index) => index !== i).map((entry) => entry.person)} onChange={(person) => updateFriend(i, { person })} /><label className={styles.field}>{`Friend ${i + 1} amount (USD)`}<input inputMode="decimal" placeholder="Enter amount" value={friend.amount} onChange={(event) => updateFriend(i, { amount: event.target.value })} /></label><button type="button" className={styles.textButton} onClick={() => patch({ customFriends: state.customFriends.filter((_, index) => index !== i) })}>Remove friend {i + 1}</button></div>)}<button type="button" className={styles.addButton} disabled={state.customFriends.length >= demoContacts.length} onClick={() => patch({ customFriends: [...state.customFriends, { person: "", amount: "" }] })}><Plus size={16} aria-hidden="true" />Add a friend</button></>}
        <div className={styles.bottomActions}><p className={unallocated < 0 ? styles.errorText : styles.muted} role="status">{unallocated < 0 ? `Over allocated by ${money(-unallocated)}` : `Remaining to assign: ${money(unallocated)}`}</p><Primary disabled={!allocationValid(state)} onClick={() => go("payment")}>Continue to Payment</Primary></div></>;
      case "shared": return <><p className={styles.lead}>A bill has been shared with you</p><Row label="Split Type"><span className={styles.splitBadge}>{splitLabels[state.mode]}</span></Row><Row label="Total bill amount">{money(billTotal)}</Row><Row label="Amount settled so far">{money(state.settled)}</Row>{state.mode === "item" && <ItemChoices selected={state.selectedItems} available={state.availableItems} onChange={(selectedItems) => patch({ selectedItems })} />}<div className={styles.bottomActions}><Row label="Your share" strong>{money(share)}</Row><Primary disabled={share <= 0} onClick={() => go("payment")}>Proceed to Payment</Primary></div></>;
      case "payment": return <><Row label="Total bill amount">{money(billTotal)}</Row>{state.shared && <Row label="Settled amount">{money(state.settled)}</Row>}<div className={styles.amountHero}><span>Paying Amount <span className={styles.splitBadge}>{splitLabels[state.mode]}</span></span><strong>{money(share)}</strong></div>{state.error && <p className={styles.error} role="alert">{state.error}</p>}
        <fieldset className={styles.choiceList}><legend>Choose payment method <span aria-hidden="true">*</span></legend><p className={styles.muted}>All transactions are private and encrypted</p>{[...demoMethods, ...(state.extraMethod ? ["Demo Visa •••• 4242"] : [])].map((method) => <label key={method} className={styles.method} data-selected={state.method === method}><span className={styles.cardBrand} aria-hidden="true">{method.startsWith("Apple") ? "Pay" : method.startsWith("Master") ? "●●" : "VISA"}</span><span>{method}{state.failedMethod === method && <small className={styles.errorText}>Declined</small>}</span><input type="radio" name="demo-payment-method" value={method} checked={state.method === method} onChange={() => patch({ method })} /></label>)}</fieldset>
        <button type="button" className={styles.addButton} onClick={() => go("new-method")}><Plus size={16} aria-hidden="true" />Add a payment method</button><TipSelector state={state} patch={patch} /><div className={styles.bottomActions}><p className={styles.secure}><ShieldCheck size={16} aria-hidden="true" />100% Secure Payments · Demo</p><Primary disabled={!state.method || tip === null} onClick={pay}>Pay {money(share + (tip ?? 0))}</Primary></div></>;
      case "new-method": return <><p className={styles.lead}>Add a demo payment method</p><p>This prototype uses a sample Visa card ending in 4242.</p><div className={styles.demoCard}><strong>VISA</strong><span>•••• •••• •••• 4242</span><small>Demo card</small></div><div className={styles.bottomActions}><Primary onClick={() => setState((current) => ({ ...current, extraMethod: true, method: "Demo Visa •••• 4242", step: "payment", history: current.history.slice(0, -1), error: "" }))}>Use demo card</Primary></div></>;
      case "receipt": return <><div className={styles.center}><CircleCheck size={45} className={styles.successIcon} aria-hidden="true" /><p className={styles.lead}>Payment Successful!</p><p>You have paid {state.shared ? "your share" : state.mode === "entire" ? "the bill" : "your share"}.</p></div><div className={styles.card}><Row label="Total Bill">{money(billTotal)}</Row><Row label="Your Share">{money(share)}</Row><Row label="Tip">{money(tip ?? 0)}</Row><Row label="Total paid" strong>{money(share + (tip ?? 0))}</Row><Row label="Paid by">{state.method}</Row></div>{friends.length > 0 && <div className={styles.card}><p className={styles.lead}>Payment links ready</p>{friends.map((friend) => <button key={friend.person} type="button" className={styles.option} onClick={() => onPreview({ scenario: `shared-${state.mode}` as ScenarioId, share: friend.cents, settled: state.settled, items: friend.items, person: friend.person })}><span>Preview {friend.person}’s link<small>{money(friend.cents)}</small></span><ArrowRight size={15} aria-hidden="true" /></button>)}</div>}<div className={styles.bottomActions}><Primary secondary onClick={() => go("email")}><Mail size={16} aria-hidden="true" />Send receipt</Primary></div></>;
      case "email": return <>{state.receiptReady ? <><div className={styles.center}><CircleCheck className={styles.successIcon} size={44} aria-hidden="true" /><p className={styles.lead}>Demo receipt prepared</p><p>{state.email}</p><p className={styles.muted}>This is a preview. No email has been sent.</p></div><div className={styles.bottomActions}><Primary onClick={() => go("receipt")}>Done</Primary></div></> : <form className={styles.emailForm} onSubmit={(event) => { event.preventDefault(); patch({ receiptReady: true }); }}><p>Enter an address to preview the receipt confirmation.</p><label className={styles.field}>Email address<input type="email" required autoComplete="off" value={state.email} onChange={(event) => patch({ email: event.target.value })} /></label><button className={styles.primary} type="submit">Prepare demo receipt<ArrowRight size={16} aria-hidden="true" /></button></form>}</>;
      case "expired": return <><div className={styles.center}><Clock size={40} className={styles.purpleIcon} aria-hidden="true" /><p className={styles.lead}>This payment link has expired</p><p>Links stay active for the dining session to keep your payment details secure.</p></div><div className={styles.card}><Row label="Restaurant">Fine Dining Restaurant</Row><Row label="Shared by">Conductor</Row><Row label="Your Share">{money(state.share)}</Row></div><div className={styles.bottomActions}><Primary secondary onClick={() => go("link-ready")}>Request New Link</Primary></div></>;
      case "link-ready": return <><div className={styles.center}><CircleCheck size={40} className={styles.successIcon} aria-hidden="true" /><p className={styles.lead}>Replacement demo link ready</p><p>Continue with a fresh link to the same bill and assigned share.</p></div><div className={styles.bottomActions}><Primary onClick={() => go("shared")}>Open new demo link</Primary></div></>;
      case "organizing": return <><div className={styles.center}><Clock size={40} className={styles.purpleIcon} aria-hidden="true" /><p className={styles.lead}>Someone’s already organising this bill</p><p>You’ll get a payment link as soon as they finish setting up the split.</p></div><div className={styles.card}><Row label="Restaurant">Fine Dining Restaurant</Row><Row label="Shared by">Conductor</Row><Row label="Your Share">{money(state.share)}</Row></div></>;
      case "merchant": return <><p className={styles.tableTitle}>Table 4</p><Row label={state.merchantComplete ? "Collected ✓" : "Collected"} strong>{money(state.merchantComplete ? billTotal : 21000)} of {money(billTotal)}</Row><progress className={styles.collectionProgress} data-complete={state.merchantComplete} max={billTotal} value={state.merchantComplete ? billTotal : 21000} aria-label="Table bill collected" /><div className={styles.card}>{["Conductor", ...demoContacts].map((person, i) => <Row key={person} label={person}><span className={state.merchantComplete || i < 2 ? styles.paidBadge : styles.pendingBadge}>{state.merchantComplete || i < 2 ? "Paid" : "Pending"}</span></Row>)}</div><div className={styles.bottomActions}><Primary disabled={!state.merchantComplete} onClick={() => go("closed")}>Close table</Primary>{!state.merchantComplete && <button className={styles.textButton} type="button" onClick={() => go("override")}>Close table anyway</button>}</div></>;
      case "override": return <><p className={styles.lead}>Close with an outstanding balance?</p><p>{money(9000)} remains uncollected. Closing this demo table does not record a payment.</p><div className={styles.bottomActions}><Primary secondary onClick={back}>Keep table open</Primary><Primary onClick={() => go("closed", { override: true })}>Confirm close anyway</Primary></div></>;
      case "closed": return <><div className={styles.center}><CircleCheck size={45} className={styles.successIcon} aria-hidden="true" /><p className={styles.lead}>Table 4 closed</p><p>{state.override ? `Closed by staff override with ${money(9000)} outstanding.` : "The full bill has been collected."}</p></div></>;
    }
  };
  return <div className={styles.layout}>
    <aside className={styles.guide}><h3>{scenario.name}</h3><p>{scenario.description}</p><div className={styles.currentStep}><span>Current screen</span><strong>{titles[state.step]}</strong></div><p className={styles.guideHint}>Use the buttons, amount fields, item selectors, and payment options inside the phone. Scroll inside the phone for longer screens.</p>
      {state.scenario === "organizing" && state.step === "organizing" && <button type="button" className={styles.demoAction} onClick={() => go("shared")}>Simulate organizer finishing</button>}
      {state.scenario === "merchant" && state.step === "merchant" && <button type="button" className={styles.demoAction} disabled={state.merchantComplete} onClick={() => patch({ merchantComplete: true })}>{state.merchantComplete ? "All payments collected" : "Simulate remaining payments"}</button>}
      {state.shared && state.person !== "You" && <p className={styles.linkContext}>Previewing {state.person}’s payment link.</p>}
    </aside>
    <div className={styles.phone} data-prototype-phone>
      <div className={styles.statusBar} aria-hidden="true"><strong>9:41</strong><span><Signal size={14} /><Wifi size={14} /><BatteryFull size={17} /></span></div>
      <div className={styles.browserBar}><Lock size={11} aria-hidden="true" /><span>qlub.payment.com{state.scenario === "merchant" ? "/staff" : ""}</span></div>
      <div ref={screen} className={styles.phoneViewport} role="region" aria-label="Interactive payment screen" tabIndex={0} data-prototype-step={state.step}>
        <div className={styles.appHeader}>{state.history.length > 0 && !["receipt", "closed"].includes(state.step) ? <button type="button" onClick={back} aria-label="Back"><ArrowLeft size={18} aria-hidden="true" /></button> : <span />}<h4 ref={heading} tabIndex={-1}>{titles[state.step]}</h4><button type="button" className={styles.language} aria-label={`Switch language to ${state.language === "en" ? "Japanese" : "English"}`} onClick={() => patch({ language: state.language === "en" ? "ja" : "en" })}>{state.language === "en" ? "🇺🇸 Eng" : "🇯🇵 Jpn"}</button></div>
        {["items", "equal", "custom", "participants", "payment"].includes(state.step) && <div className={styles.progressSteps} aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} data-active={i <= (state.step === "payment" ? 2 : state.step === "participants" ? 1 : 0)} />)}</div>}
        <div className={styles.screenBody}>{content()}</div>
      </div>
      <div className={styles.homeBar} aria-hidden="true" />
    </div>
  </div>;
}

export function PaymentPrototype({ id }: { id: string }) {
  const [seed, setSeed] = useState<PrototypeSeed>({ scenario: "entire" });
  const [revision, setRevision] = useState(0);
  const change = (next: PrototypeSeed) => { setSeed(next); setRevision((value) => value + 1); };
  return <div id={id} className={styles.prototype} data-payment-prototype>
    <div className={styles.demoHeader}><span><span className={styles.liveDot} />Interactive prototype</span><p>Sample data · Simulated payments · No emails sent</p></div>
    <div className={styles.controls}><div className={styles.flowPicker}><label htmlFor={`${id}-flow`}>Choose a flow</label><select id={`${id}-flow`} value={seed.scenario} onChange={(event) => change({ scenario: event.target.value as ScenarioId })}>{["Conductor", "Shared link", "Additional states", "Merchant"].map((group) => <optgroup key={group} label={group}>{prototypeScenarios.filter((item) => item.group === group).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</optgroup>)}</select></div><button type="button" onClick={() => setRevision((value) => value + 1)}><RotateCcw size={16} aria-hidden="true" />Restart flow</button></div>
    <PrototypeSession key={`${seed.scenario}-${revision}`} seed={seed} onPreview={change} />
  </div>;
}
