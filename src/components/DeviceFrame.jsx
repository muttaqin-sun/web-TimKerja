import { useEffect, useState } from "react";
import { cn } from "./ui";

function ScreenMedia({ image, imageAlt, children }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image]);

  if (!image || failed) return children;

  return (
    <img
      src={image}
      alt={imageAlt}
      className="h-full w-full object-cover object-top"
      onError={() => setFailed(true)}
    />
  );
}

export function DeviceFrame({ children, className, image, imageAlt }) {
  return (
    <div className={cn("device", className)} aria-hidden="true">
      <div className="device-screen">
        <div className="phone-ui">
          <ScreenMedia image={image} imageAlt={imageAlt}>
            {children}
          </ScreenMedia>
        </div>
        <div className="device-camera" />
        <div className="device-glare" />
      </div>
    </div>
  );
}
