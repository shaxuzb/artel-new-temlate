import { memo, useEffect, useRef } from "react";

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  debounceTime?: number;
  repeatDelay?: number;
}

const BarcodeScannerOptimized: React.FC<BarcodeScannerProps> = ({
  onScan,
  debounceTime = 50,
  repeatDelay = 2000,
}) => {
  const inputRef = useRef<string>("");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScannedRef = useRef<{ code: string; time: number }>({
    code: "",
    time: 0,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (e.key.length === 1 || e.key === "Enter") {
        if (e.key === "Enter") {
          tryScan(inputRef.current.trim());
        } else {
          inputRef.current += e.key;
        }
      }
    };

    const tryScan = (code: string) => {
      const now = Date.now();

      if (code.length > 7) {
        if (
          code &&
          !(
            code === lastScannedRef.current.code &&
            now - lastScannedRef.current.time < repeatDelay
          )
        ) {
          lastScannedRef.current = { code, time: now };
          onScan(code);
        }
      }

      inputRef.current = "";
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timeoutRef.current!);
    };
  }, [onScan, debounceTime, repeatDelay]);

  return null;
};

export default memo(BarcodeScannerOptimized);
