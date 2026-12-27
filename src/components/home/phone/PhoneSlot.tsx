import { PhoneMockup } from "./PhoneMockup";
import { PhoneScreen } from "./screens";

export function PhoneSlot({
  step,
  className = "",
  priority = false,
}: {
  step: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div data-phone-slot={step} className={className}>
      <div className="phone-slot-static">
        <PhoneMockup>
          <PhoneScreen index={step} priority={priority} />
        </PhoneMockup>
      </div>
    </div>
  );
}
