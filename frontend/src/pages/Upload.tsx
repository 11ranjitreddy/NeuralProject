import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import { setLastImage, setLastResult } from "../services/storage";

const Upload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSubmit = async () => {
    if (!file) {
      setError("Please upload an MRI image.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const uploadResponse = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const baseUrl = api.defaults.baseURL || "http://localhost:8000";
      setLastImage(`${baseUrl}/uploads/${uploadResponse.data.file_name}`);
      const predictResponse = await api.post("/predict", {
        file_name: uploadResponse.data.file_name
      });
      setLastResult(predictResponse.data);
      navigate("/results");
    } catch (err: any) {
      const detail = err?.response?.data?.detail;
      if (detail === "Invalid authentication") {
        setError("Session expired. Please login again.");
      } else {
        setError(detail || "Prediction failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16">
      <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Scan Intake
          </p>
          <h2 className="mt-4 text-3xl font-semibold">Upload MRI Scan</h2>
          <p className="mt-3 text-slate-300">
            Upload a high-resolution brain MRI. The AI model returns tumor type
            and confidence in seconds.
          </p>
          <div className="mt-6 rounded-3xl border border-dashed border-white/20 p-6 text-sm text-slate-400">
            Supported formats: JPG, PNG. Max size 10MB.
          </div>
        </div>
        <div className="glass-panel mx-auto w-full max-w-md rounded-3xl p-8">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-aurora-500/30"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-6 h-56 w-full rounded-2xl object-cover"
            />
          )}
          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
          {loading ? (
            <Loader label="Analyzing scan" />
          ) : (
            <button
              onClick={handleSubmit}
              className="mt-6 w-full rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-aurora-500"
            >
              Run AI Prediction
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Upload;
