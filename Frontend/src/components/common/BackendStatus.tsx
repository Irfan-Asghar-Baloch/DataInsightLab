import { useEffect, useState } from "react";
import { checkBackend } from "../../services/api";

function BackendStatus() {
  const [message, setMessage] = useState(
    "Connecting to backend..."
  );

  const [connected, setConnected] = useState(false);

  useEffect(() => {
    checkBackend()
      .then((data) => {
        setMessage(data.message);
        setConnected(true);
      })
      .catch(() => {
        setMessage("Backend connection failed");
        setConnected(false);
      });
  }, []);

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">

      <span
        className={`h-3 w-3 rounded-full ${
          connected ? "bg-green-500" : "bg-slate-400"
        }`}
      />

      <p className="text-sm text-slate-700">
        {message}
      </p>

    </div>
  );
}

export default BackendStatus;