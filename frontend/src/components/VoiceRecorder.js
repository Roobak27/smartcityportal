import React, { useState, useRef, useEffect } from 'react';

export default function VoiceRecorder({ onRecorded }) {
  const [state, setState] = useState('idle'); // idle | recording | done
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => () => clearInterval(timerRef.current), []);

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    mediaRef.current = recorder;
    chunksRef.current = [];
    recorder.ondataavailable = e => chunksRef.current.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      const file = new File([blob], 'voice-complaint.webm', { type: 'audio/webm' });
      onRecorded(file);
      stream.getTracks().forEach(t => t.stop());
    };
    recorder.start();
    setState('recording');
    setSeconds(0);
    timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
  }

  function stopRecording() {
    mediaRef.current?.stop();
    clearInterval(timerRef.current);
    setState('done');
  }

  function reset() {
    setAudioUrl(null);
    setState('idle');
    setSeconds(0);
    onRecorded(null);
  }

  return (
    <div className="recorder-box">
      <p style={{ fontWeight: 600, marginBottom: 8 }}>🎙️ Voice Complaint</p>
      {state === 'idle' && (
        <button className="rec-btn idle" onClick={startRecording} title="Start recording">⏺</button>
      )}
      {state === 'recording' && (
        <>
          <button className="rec-btn recording" onClick={stopRecording} title="Stop recording">⏹</button>
          <p className="rec-status">Recording... {seconds}s</p>
        </>
      )}
      {state === 'done' && audioUrl && (
        <>
          <audio src={audioUrl} controls style={{ width: '100%', marginTop: 8 }} />
          <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }} onClick={reset}>
            🔄 Re-record
          </button>
        </>
      )}
      {state === 'idle' && <p className="rec-status">Click to start recording</p>}
    </div>
  );
}
