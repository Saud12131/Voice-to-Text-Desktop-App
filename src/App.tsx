import { useDeepgramRecorder } from "./hooks/usedeepgram";

export default function App() {
  const apiKey = import.meta.env.VITE_DEEPGRAM_API_KEY;
  const {
    transcript,
    isRecording,
    error,
    startRecording,
    stopRecording,
  } = useDeepgramRecorder(apiKey);

  return (
    <div style={{ padding: 30, textAlign: "center" }}>
      <h1>🎙 Voice Transcriber</h1>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={startRecording}
          disabled={isRecording}
          style={{
            background: isRecording ? "gray" : "#0078ff",
            color: "white",
            padding: "12px 24px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          Start Recording
        </button>

        <button
          onClick={stopRecording}
          disabled={!isRecording}
          style={{
            background: isRecording ? "red" : "gray",
            color: "white",
            padding: "12px 24px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Stop Recording
        </button>
      </div>

      <div
        style={{
          marginTop: "30px",
          color: "#333",
          background: "#f9f9f9",
          borderRadius: "10px",
          padding: "15px",
          whiteSpace: "pre-wrap",
          textAlign: "left",
          minHeight: "100px",
        }}
      >
        {transcript || "Your transcription will appear here..."}
      </div>

      {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}
    </div>
  );
}