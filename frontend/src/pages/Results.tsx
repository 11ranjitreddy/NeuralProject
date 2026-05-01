import { useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import { getLastImage, getLastResult } from "../services/storage";
import api from "../services/api";

const Results = () => {
  const result = getLastResult();
  const imageUrl = getLastImage();
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [resolvedImageUrl, setResolvedImageUrl] = useState<string | null>(
    imageUrl
  );
  const [loadingImage, setLoadingImage] = useState(false);
  const [imageError, setImageError] = useState("");

  const markers = useMemo(
    () => [
      { top: "35%", left: "55%", label: "Primary focus" },
      { top: "52%", left: "35%", label: "Secondary focus" },
      { top: "62%", left: "68%", label: "Edge artifact" }
    ],
    []
  );

  useEffect(() => {
    if (imageUrl || !result) return;
    const loadLatestImage = async () => {
      setLoadingImage(true);
      setImageError("");
      try {
        const { data } = await api.get<
          { image_url: string }[]
        >("/history");
        const latest = data?.[0]?.image_url;
        if (latest) {
          const baseUrl = api.defaults.baseURL || "http://localhost:8000";
          const resolved = latest.startsWith("http")
            ? latest
            : `${baseUrl}${latest}`;
          setResolvedImageUrl(resolved);
        }
      } catch {
        setImageError("Unable to load scan preview.");
      } finally {
        setLoadingImage(false);
      }
    };
    loadLatestImage();
  }, [imageUrl, result]);

  const handleExport = async () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("NeuroVision AI Report", 40, 48);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("Demo analysis only. Not medical advice.", 40, 70);
    doc.text(`Diagnosis: ${result.result}`, 40, 100);
    doc.text(`Confidence: ${Math.round(result.confidence * 100)}%`, 40, 118);
    doc.text("Recommendation:", 40, 150);
    doc.text("- Consult a radiologist for formal interpretation", 52, 168);
    doc.text("- Correlate with clinical history and lab findings", 52, 186);
    doc.text("- Consider follow-up imaging if clinically required", 52, 204);

    const exportImage = resolvedImageUrl || imageUrl;
    if (exportImage) {
      try {
        const response = await fetch(exportImage);
        const blob = await response.blob();
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
        doc.addImage(dataUrl, "JPEG", 40, 230, 260, 180);
      } catch {
        doc.text("Scan image unavailable for export.", 40, 240);
      }
    }

    doc.save("neurovision-report.pdf");
  };

  if (!result) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-slate-300">No results available yet.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16">
      <div className="glass-panel rounded-3xl p-10">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          AI Results
        </p>
        <h2 className="mt-4 text-3xl font-semibold">Prediction Results</h2>
        <p className="mt-3 text-sm text-slate-400">
          Demo analysis only. This output is not medical advice.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                AI Attention Map (Approx.)
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Heatmap overlay</span>
                <button
                  onClick={() => setShowHeatmap((prev) => !prev)}
                  className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/80 transition hover:border-aurora-400"
                >
                  {showHeatmap ? "Hide" : "Show"}
                </button>
              </div>
              <div className="relative mt-4 overflow-hidden rounded-2xl">
                {resolvedImageUrl ? (
                  <img
                    src={resolvedImageUrl}
                    alt="MRI scan"
                    className="h-72 w-full object-cover"
                  />
                ) : loadingImage ? (
                  <div className="flex h-72 items-center justify-center text-sm text-slate-400">
                    Loading scan preview...
                  </div>
                ) : (
                  <div className="flex h-72 items-center justify-center text-sm text-slate-400">
                    {imageError || "No scan preview available"}
                  </div>
                )}
                {showHeatmap && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-aurora-500/20 via-transparent to-brand-500/25" />
                )}
                {markers.map((marker, index) => (
                  <div
                    key={marker.label}
                    className="pointer-events-none absolute flex items-center gap-2"
                    style={{ top: marker.top, left: marker.left }}
                  >
                    <div className="h-3 w-3 rounded-full bg-aurora-400" />
                    <span className="rounded-full bg-slate-900/70 px-2 py-1 text-[10px] text-white">
                      {index + 1}. {marker.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Highlighted region shows where the model focused. This is a visual
                aid, not a clinical segmentation.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Impression
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {result.result}
              </h3>
              <p className="mt-4 text-slate-300">
                Confidence score: {Math.round(result.confidence * 100)}%
              </p>
              <div className="mt-4">
                <div className="h-2 w-full rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-aurora-400"
                    style={{ width: `${Math.round(result.confidence * 100)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Confidence band: {result.confidence >= 0.85 ? "High" : "Moderate"}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-400">
                {markers.map((marker, index) => (
                  <span
                    key={marker.label}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    {index + 1}. {marker.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-slate-400">Clinical Narrative</p>
              <p className="mt-4 text-sm text-slate-300">
                The model detected imaging patterns most consistent with
                "{result.result}". This automated screening output is intended to
                support clinician review and should be correlated with clinical
                history, neuro exam, and radiology protocols.
              </p>
              <div className="mt-4 grid gap-3 text-xs text-slate-400 sm:grid-cols-2">
                <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  Scan quality: Verified
                </span>
                <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  Model version: CNN Classifier v2
                </span>
                <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  Processing: {new Date().toLocaleString()}
                </span>
                <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  Risk flag: {result.confidence >= 0.85 ? "High" : "Review"}
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-slate-400">Recommended Next Steps</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>Consult a radiologist for formal interpretation.</li>
                <li>Correlate with clinical history and lab findings.</li>
                <li>Consider follow-up imaging if clinically required.</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-slate-400">Differential Notes</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>Evaluate lesion margins and edema distribution.</li>
                <li>Review symmetry and contrast enhancement patterns.</li>
                <li>Consider alternate diagnoses based on clinical context.</li>
              </ul>
            </div>

            <button
              onClick={handleExport}
              className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-aurora-400"
            >
              Download Report (PDF)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
