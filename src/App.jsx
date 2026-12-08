import { useState } from "react";
import { useBundle } from "./hooks/useBundle.js";
import StepAccordion from "./components/StepAccordion.jsx";
import ReviewPanel from "./components/ReviewPanel.jsx";

export default function App() {
  const bundle = useBundle();
  const [openId, setOpenId] = useState(() =>
    window.matchMedia("(max-width: 599px)").matches ? null : bundle.steps[0].id // phone design starts collapsed
  );
  const n = bundle.steps.length;
  return (
    <main className="layout">
      <h1 className="mobile-title">Let's get started!</h1>
      <div className="builder">
        {bundle.steps.map((step, i) => (
          <StepAccordion key={step.id} step={step} index={i} total={n} bundle={bundle}
            open={openId === step.id}
            onToggle={() => setOpenId(openId === step.id ? null : step.id)}
            onNext={() => setOpenId(bundle.steps[i + 1].id)} />
        ))}
      </div>
      <ReviewPanel bundle={bundle} />
    </main>
  );
}
