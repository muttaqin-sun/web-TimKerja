import { cn } from "./ui";

export function DeviceFrame({ children, className }) {
  return (
    <div className={cn("device", className)} aria-hidden="true">
      <div className="device-screen">
        <div className="phone-ui">{children}</div>
        <div className="device-camera" />
        <div className="device-glare" />
      </div>
    </div>
  );
}
