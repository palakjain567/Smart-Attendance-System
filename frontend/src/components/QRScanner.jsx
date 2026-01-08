import { Scanner } from "@yudiel/react-qr-scanner";
import { forwardRef } from "react";

const QRScanner = forwardRef(({ onScanResult }, ref) => {
    return (
        <div className="w-full h-full relative rounded-2xl overflow-hidden bg-black">
            <Scanner
                ref={ref}
                onScan={(result) => {
                    if (result && result[0]) {
                        onScanResult(result[0].rawValue);
                    }
                }}
                onError={(error) => console.error(error)}
                components={{ audio: false, finder: false }}
                styles={{
                    container: { width: "100%", height: "100%" },
                    video: { width: "100%", height: "100%", objectFit: "cover" },
                }}
            />
        </div>
    );
});

export default QRScanner;
