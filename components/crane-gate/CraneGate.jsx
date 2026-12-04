"use client";

import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import styles from "./CraneGate.module.css";

/*
 * CraneGate: a crane lowers a sign on a chain sling, and the code slots sit inside the
 * sign. A wrong code knocks the sign; the right one lifts it away and calls onUnlock.
 *
 *   <CraneGate codes={["080502"]} onUnlock={(code) => setUnlocked(true)} />
 *
 * The slots are plain HTML (a real input, so phones show the number pad and password
 * managers and screen readers work); the 3D only moves them onto the sign. Until the 3D
 * has loaded, or if WebGL is unavailable, the slots simply sit in the middle of the box.
 */

// the 3D is a separate download, so the slots appear before it arrives
const CraneScene = lazy(() => import("./CraneScene"));

/** No WebGL, or the model failed to load: keep the plain slots, without an error. */
class Quiet extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn("CraneGate: showing the code slots without the 3D crane.", error);
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (onChange) => {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );

// false while rendering on a server (Next.js), true in the browser: the 3D only runs there
const noSubscribe = () => () => {};
const useInBrowser = () =>
  useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

const LIFT_DELAY = 1300; // ms: the sign is lifted out of view before onUnlock is called
const LOAD_TIMEOUT = 15000; // ms: if the 3D still isn't ready, show the plain slots instead

export default function CraneGate({
  codes = [],
  check, // optional (code) => boolean | Promise<boolean>; used instead of `codes`
  onUnlock,
  length = 6,
  mask = true, // show dots instead of the digits
  label = "Access code",
  modelUrl = "/models/braca-catena-cartello.glb",
  minGateWidth = 200, // px: the slots never get narrower than this (the crane crops instead); 0 = always the whole crane
  keepSignText = false, // also show the model's WORK IN PROGRESS lettering behind the slots
  studio = 80, // brightness of the reflected studio lights
  engraving, // optional text engraved on the sign above the slots, e.g. "Work in progress"
  hint, // optional text engraved under the slots, e.g. "Enter the code"
  className,
  style,
}) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const overlayRef = useRef(null);
  const inputRef = useRef(null);
  const events = useRef({ errorAt: -Infinity, unlockAt: Infinity });
  const timers = useRef([]);
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("idle"); // idle | checking | error | success
  const [focused, setFocused] = useState(false);
  const mounted = useInBrowser();
  // loading: a spinner while the 3D downloads; ready: the crane with the slots on its sign;
  // plain: no 3D (no WebGL, the model failed, or it took too long), the slots on their own
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    const id = setTimeout(() => setPhase((p) => (p === "loading" ? "plain" : p)), LOAD_TIMEOUT);
    return () => clearTimeout(id);
  }, []);

  // the input can't take focus while hidden, so it's focused once the gate appears
  useEffect(() => {
    if (phase !== "loading") inputRef.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  async function submit(value) {
    setStatus("checking");
    let ok;
    try {
      ok = Boolean(check ? await check(value) : codes.includes(value));
    } catch {
      ok = false; // a failing check counts as a wrong code
    }
    if (ok) {
      setStatus("success");
      inputRef.current?.blur();
      events.current.unlockAt = performance.now() / 1000;
      later(() => onUnlock?.(value), reduceMotion ? 0 : LIFT_DELAY);
    } else {
      setStatus("error");
      events.current.errorAt = performance.now() / 1000;
      later(() => {
        setCode("");
        setStatus("idle");
        inputRef.current?.focus();
      }, 650);
    }
  }

  function handleChange(e) {
    if (status === "checking" || status === "success") return;
    const value = e.target.value.replace(/\D/g, "").slice(0, length);
    setCode(value);
    if (status === "error") setStatus("idle");
    if (value.length === length) submit(value);
  }

  const active = Math.min(code.length, length - 1);
  const locked = status === "checking" || status === "success";

  return (
    <div
      className={[styles.root, className].filter(Boolean).join(" ")}
      style={style}
      data-phase={phase}
    >
      {phase === "loading" && <div className={styles.spinner} aria-hidden="true" />}

      {mounted && phase !== "plain" && (
        <div className={styles.scene}>
          <Quiet onError={() => setPhase("plain")}>
            <Suspense fallback={null}>
              <CraneScene
                modelUrl={modelUrl}
                overlayRef={overlayRef}
                events={events}
                reduceMotion={reduceMotion}
                minGateWidth={minGateWidth}
                keepSignText={keepSignText}
                studio={studio}
                onReady={() => setPhase("ready")}
              />
            </Suspense>
          </Quiet>
        </div>
      )}

      <div ref={overlayRef} className={styles.overlay} data-status={status}>
        <label htmlFor={id} className={styles.hidden}>
          {label}
        </label>
        {engraving && (
          <p className={styles.engraving} aria-hidden="true">
            {engraving}
          </p>
        )}
        <div className={styles.slots} aria-hidden="true">
          {Array.from({ length }, (_, i) => {
            const digit = code[i];
            return (
              <span
                key={i}
                className={styles.slot}
                data-filled={digit !== undefined}
                data-active={focused && !locked && i === active}
              >
                {digit === undefined ? null : mask ? <span className={styles.dot} /> : digit}
              </span>
            );
          })}
        </div>
        {hint && (
          <p className={styles.hint} aria-hidden="true">
            {hint}
          </p>
        )}
        {/* the real input covers the slots: a tap anywhere on them brings up the keyboard */}
        <input
          ref={inputRef}
          id={id}
          className={styles.input}
          type={mask ? "password" : "text"}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="one-time-code"
          maxLength={length}
          value={code}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={locked}
          aria-invalid={status === "error"}
          autoFocus
        />
      </div>

      <p className={styles.hidden} role="status" aria-live="polite">
        {status === "error" ? "Wrong code, try again." : status === "success" ? "Unlocked." : ""}
      </p>
    </div>
  );
}
