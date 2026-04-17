"use client";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment } from "react";

function Edit({ selectedSentence, isVisible, onClose, onSaved }) {
  const [form, setForm] = useState({ sentenceEU: "", sentenceBG: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (!isVisible) return;
    setError("");
    setForm({
      sentenceEU: selectedSentence?.sentenceEU ?? "",
      sentenceBG: selectedSentence?.sentenceBG ?? "",
    });
  }, [isVisible, selectedSentence]);

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    setError("");

    const id = selectedSentence?.id;
    if (!id) {
      setError("Липсва ID на записа.");
      return;
    }

    if (!form.sentenceEU?.trim() || !form.sentenceBG?.trim()) {
      setError("Моля попълни и двете полета.");
      return;
    }

    try {
      setSubmitting(true);
      const resp = await fetch(`/api/sentence/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sentenceEU: form.sentenceEU,
          sentenceBG: form.sentenceBG,
        }),
      });

      if (!resp.ok) {
        const data = await resp.json().catch(() => null);
        setError(data?.message || "Грешка при запис.");
        return;
      }

      const updated = await resp.json();
      onSaved?.(updated);
      onClose?.();
    } catch (err) {
      console.error(err);
      setError("Мрежова/сървърна грешка при запис.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Transition appear show={isVisible} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-10 overflow-y-auto"
        onClose={onClose}
      >
        <div className="flex min-h-screen items-center justify-center p-4">
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <DialogPanel className="w-full max-w-lg rounded-lg bg-white p-8 shadow-2xl space-y-6">
              <DialogTitle className="text-xl font-semibold text-gray-800">
                Промени
              </DialogTitle>

              <form onSubmit={handleSubmit} className="space-y-4 text-black">
                <label className="form-label">EU</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange"
                  // placeholder={t("placeholders.name")}
                  value={form.sentenceEU || ""}
                  onChange={(e) => handleChange("sentenceEU", e.target.value)}
                  required
                />
                <label className="form-label">BG</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange"
                  // placeholder={""""}
                  value={form.sentenceBG || ""}
                  onChange={(e) => handleChange("sentenceBG", e.target.value)}
                  required
                />
                {error ? <p className="text-red-600 text-sm">{error}</p> : null}

              {/*{error && <p className="text-red-500 text-sm">{error}</p>}*/}

              <div className="flex justify-end gap-4">
                <button
                  onClick={onClose}
                  className="px-5 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                  type="button"
                >
                  Пропусни
                </button>
                <button
                  disabled={submitting}
                  className="px-5 py-2 text-sm font-medium text-white bg-yellow-600 rounded-lg hover:bg-yellow-700 disabled:opacity-50"
                  type="submit"
                >
                  {submitting ? "Запис..." : "Запиши"}
                </button>
              </div>
              </form>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}

export default Edit;
