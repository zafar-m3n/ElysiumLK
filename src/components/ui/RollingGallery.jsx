import { useEffect, useState } from "react";
import { motion, useMotionValue, useAnimation, useTransform } from "framer-motion";

// Optional: import directly if you want to compare with imports
import cosrx from "@/assets/cosrx.png";
import doseandco from "@/assets/doseandco.png";

const RollingGallery = ({ autoplay = false, pauseOnHover = false, images = [] }) => {
  const [isScreenSizeSm, setIsScreenSizeSm] = useState(window.innerWidth <= 640);

  useEffect(() => {
    const handleResize = () => setIsScreenSizeSm(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 📏 Dimensions
  const logoCardWidth = isScreenSizeSm ? 110 : 160;
  const logoCardHeight = isScreenSizeSm ? 90 : 120;
  const logoCardSpacingFactor = 1.25;

  const faceCount = images.length;
  const cylinderWidth = logoCardWidth * faceCount * logoCardSpacingFactor;
  const radius = cylinderWidth / (2 * Math.PI);
  const anglePerFace = 360 / faceCount;
  const dragFactor = 0.05;

  const rotation = useMotionValue(0);
  const controls = useAnimation();
  const transform = useTransform(rotation, (val) => `rotate3d(0,1,0,${val}deg)`);

  const startInfiniteSpin = (startAngle) => {
    controls.start({
      rotateY: [startAngle, startAngle - 360],
      transition: {
        duration: 25,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  useEffect(() => {
    if (autoplay) startInfiniteSpin(rotation.get());
    else controls.stop();
  }, [autoplay]);

  const handleDrag = (_, info) => {
    controls.stop();
    rotation.set(rotation.get() + info.offset.x * dragFactor);
  };

  const handleDragEnd = (_, info) => {
    const finalAngle = rotation.get() + info.velocity.x * dragFactor;
    rotation.set(finalAngle);
    if (autoplay) startInfiniteSpin(finalAngle);
  };

  const handleMouseEnter = () => {
    if (autoplay && pauseOnHover) controls.stop();
  };

  const handleMouseLeave = () => {
    if (autoplay && pauseOnHover) startInfiniteSpin(rotation.get());
  };

  return (
    <div className="relative h-37.5 md:h-56.25 w-full overflow-hidden">
      <div className="flex h-full items-center justify-center perspective-[1000px] transform-3d">
        <motion.div
          drag="x"
          dragElastic={0}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          animate={controls}
          onUpdate={(latest) => {
            if (typeof latest.rotateY === "number") rotation.set(latest.rotateY);
          }}
          style={{
            transform: transform,
            rotateY: rotation,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
          }}
          className="flex cursor-grab items-center justify-center transform-3d"
        >
          {images.map((url, i) => {
            const isExclusive = url === cosrx || url === doseandco;

            return (
              <div
                key={i}
                className="group absolute rounded-xl border border-gray-200 bg-white shadow-sm backface-hidden"
                style={{
                  width: `${logoCardWidth}px`,
                  height: `${logoCardHeight}px`,
                  transform: `rotateY(${anglePerFace * i}deg) translateZ(${radius}px)`,
                  boxShadow: "0 0 12px rgba(255, 102, 0, 0.5)",
                }}
              >
                {/* 🏷️ Exclusive Badge */}
                {isExclusive && (
                  <div className="absolute top-0 right-0 rounded-bl-xl rounded-tr-xl bg-orange-500 text-white text-[10px] px-2 py-0.5 font-semibold shadow">
                    Exclusive
                  </div>
                )}

                <img src={url} alt={`partner-${i}`} className="h-full w-full object-contain p-3" />
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default RollingGallery;
