import { useState, useEffect } from "react";
import { XSquareIcon } from "@phosphor-icons/react";
export default function AnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);
  const messages = [
    "Free delivery in Addis Ababa on 4-week plans",
    "Black Friday 50% off sale",
    "Buy one Get One month get one week For Free",
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % messages.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  if (!visible) {
    return null;
  }
  return (
    <div className="w-full  bg-[#CCFF00] mb-1.5 relative pb-0.5">
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2"
        onClick={() => setVisible(false)}
      >
        <XSquareIcon size={16} weight="fill" />
      </button>
      <p className="text-center text-sm font-medium">{messages[index]}</p>
    </div>
  );
}
