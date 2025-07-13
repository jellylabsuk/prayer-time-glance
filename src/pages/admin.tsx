import { useEffect, useState } from "react";
import axios from "axios";

// Example default times (can be replaced by fetching from your API)
const DEFAULT_PRAYER_TIMES = [
  { name: "Fajr", adhan: "", iqamah: "" },
  { name: "Dhuhr", adhan: "", iqamah: "" },
  { name: "Asr", adhan: "", iqamah: "" },
  { name: "Maghrib", adhan: "", iqamah: "" },
  { name: "Isha", adhan: "", iqamah: "" },
];

export default function AdminPrayerTimes() {
  const [prayers, setPrayers] = useState(DEFAULT_PRAYER_TIMES);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch prayer times from API
  useEffect(() => {
    setLoading(true);
    axios.get("https://prayer-time-backend.onrender.com/data")
      .then(({ data }) => {
        setPrayers([
          { name: "Fajr", adhan: data.fajr || "", iqamah: data.fajr_Iqamah || "" },
          { name: "Dhuhr", adhan: data.dhuhr || "", iqamah: data.dhuhr_Iqamah || "" },
          { name: "Asr", adhan: data.asr || "", iqamah: data.asr_Iqamah || "" },
          { name: "Maghrib", adhan: data.maghrib || data.maghrid || "", iqamah: data.maghrib_Iqamah || "" },
          { name: "Isha", adhan: data.isha || "", iqamah: data.isha_Iqamah || "" },
        ]);
      })
      .catch(() => setError("Failed to load prayer times."))
      .finally(() => setLoading(false));
  }, []);

  // Handle input change
  function handleChange(idx: number, field: string, value: string) {
    const updated = prayers.map((p, i) =>
      i === idx ? { ...p, [field]: value } : p
    );
    setPrayers(updated);
  }

  // Save handler (POST or PUT to backend)
  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    // Example: send to API (needs backend support!)
    try {
      // This API endpoint must be implemented on your backend!
      await axios.post("https://your-backend.com/api/update-prayer-times", { prayers });
      setSuccess("Prayer times updated!");
    } catch (err) {
      setError("Could not save prayer times (check backend).");
    }
    setSaving(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-4 text-center">Admin: Edit Prayer Times</h2>
        {loading ? (
          <div className="text-center py-8">Loading…</div>
        ) : (
          <form className="space-y-6" onSubmit={handleSave}>
            {prayers.map((prayer, idx) => (
              <div key={prayer.name} className="flex gap-3 items-center">
                <span className="w-20 font-semibold">{prayer.name}</span>
                <input
                  type="text"
                  placeholder="Adhan (e.g. 04:55)"
                  value={prayer.adhan}
                  onChange={e => handleChange(idx, "adhan", e.target.value)}
                  className="border rounded p-1 flex-1"
                />
                <input
                  type="text"
                  placeholder="Iqamah (e.g. 05:10)"
                  value={prayer.iqamah}
                  onChange={e => handleChange(idx, "iqamah", e.target.value)}
                  className="border rounded p-1 flex-1"
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-4 py-2 rounded font-semibold w-full mt-4 hover:bg-blue-700 transition"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
            {error && <div className="text-red-600 text-center">{error}</div>}
            {success && <div className="text-green-600 text-center">{success}</div>}
          </form>
        )}
      </div>
    </div>
  );
}
