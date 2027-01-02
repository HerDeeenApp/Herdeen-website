import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/testimonials";
import { TestimonialCarousel } from "./TestimonialCarousel";

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-primary overflow-x-clip px-5 py-10 lg:px-8 lg:py-25"
    >
      <Reveal>
        <h2
          id="testimonials-heading"
          className="mx-auto max-w-200 text-center text-[1.75rem] leading-[2.1875rem] font-semibold tracking-tight text-balance text-white lg:text-5xl lg:leading-[3.6rem] lg:text-wrap"
        >
          Hear from <br className="hidden lg:block" />
          Muslimahs finding 
          their flow.
        </h2>
      </Reveal>

      <div className="mx-auto mt-8 lg:mt-16 max-w-285">
        <TestimonialCarousel items={testimonials} />
      </div>
    </section>
  );
}
