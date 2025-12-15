import { useRef, useState } from "react";

export function useDeepgramRecorder(apiKey: string | undefined) {
  const [transcript, setTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);

  const startRecording = async () => {
    if (!apiKey) {
      setError(" Missing Deepgram API key. Check your .env file.");
      return;
    }

    try {
      setTranscript("");
      setIsRecording(true);

      const ws = new WebSocket("wss://api.deepgram.com/v1/listen", [
        "token",
        apiKey,
      ]);
      wsRef.current = ws;

      ws.onopen = async () => {
        console.log("✅ Connected to Deepgram");

        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { channelCount: 1, sampleRate: 44100 },
        });

        const recorder = new MediaRecorder(stream, {
          mimeType: "audio/webm;codecs=opus",
          audioBitsPerSecond: 128000,
        });
        recorderRef.current = recorder;

        recorder.ondataavailable = (e) => {
          if (e.data.size > 0 && ws.readyState === WebSocket.OPEN) {
            ws.send(e.data);
          }
        };

        recorder.start(250);
      };

      ws.onmessage = (message) => {
        const data = JSON.parse(message.data);
        const text = data?.channel?.alternatives?.[0]?.transcript;
        if (text) setTranscript((prev) => prev + " " + text);
      };

      ws.onerror = (err) => {
        console.error("WebSocket error:", err);
        setError("Network or API error. Please check your connection.");
        stopRecording();
      };

      ws.onclose = () => console.log(" WebSocket closed");
    } catch (err) {
      console.error("Error starting recording:", err);
      setError("🎤 Microphone access denied or unsupported browser.");
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    wsRef.current?.close();
    setIsRecording(false);
    setTranscript("")
  };

  return { transcript, isRecording, error, startRecording, stopRecording };
}
