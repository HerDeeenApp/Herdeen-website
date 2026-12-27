import { PhoneMockup } from "./PhoneMockup";
import { StepScreens } from "./screens";

export function PhoneSlot({
  step,
  variant = 0,
  className = "",
  priority = false,
}: {
  step: number;
  /** Which of the step's screens to show, for steps with several. */
  variant?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div data-phone-slot={step} className={className}>
      <div className="phone-slot-static">
        <PhoneMockup>
          <StepScreens step={step} variant={variant} priority={priority} />
        </PhoneMockup>
      </div>
    </div>
  );
}
