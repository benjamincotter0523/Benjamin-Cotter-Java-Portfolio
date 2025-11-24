import React from "react";
import useEmblaCarousel from "embla-carousel-react";

/**
 * Props:
 *  - value: number (current slide index)
 *  - onChangeIndex: (i:number) => void
 *  - axis: 'x' | 'y'    (default 'x')
 *  - rtl: boolean       (default false)
 *  - children: slides
 */
// eslint-disable-next-line react/prop-types
export default function SwipeContainer({ value = 0, onChangeIndex, axis = "x", rtl = false, children }) {
  const options = React.useMemo(
    () => ({
      axis,
      direction: rtl ? "rtl" : "ltr",
      loop: false,
      dragFree: false,
    }),
    [axis, rtl]
  );
  const [viewportRef, embla] = useEmblaCarousel(options);

  // Keep carousel in sync when "value" changes externally
  React.useEffect(() => {
    if (embla) embla.scrollTo(value, true);
  }, [value, embla]);

  React.useEffect(() => {
    if (embla) embla.reInit(options);
  }, [embla, options])

  // Notify parent when slide changes (user swipes)
  React.useEffect(() => {
    if (!embla || !onChangeIndex) return;
    const onSelect = () => onChangeIndex(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    onSelect(); // initialize
    return () => embla.off("select", onSelect);
  }, [embla, onChangeIndex]);

  const slides = React.Children.toArray(children);

  return (
    <div ref={viewportRef} className="overflow-hidden" dir={rtl ? "rtl" : "ltr"}>
      <div className={axis === "x" ? "flex" : ""}>
        {slides.map((child, i) => (
          <div
            key={i}
            className={axis === "x" ? "flex-[0_0_100%] min-w-0" : "w-full"}
            style={axis === "y" ? { height: "100%", minHeight: "100%" } : undefined}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
