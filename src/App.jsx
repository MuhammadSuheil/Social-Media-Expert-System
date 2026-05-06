// App.jsx
import { useState, useEffect } from 'react';
import './styles/globals.css';
import { QUESTIONS, DEFAULT_FACT_CFS } from './data/questions';
import { runExpertSystem } from './engine/expertSystem';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import ResultCard from './components/ResultCard';

const TOTAL = QUESTIONS.length;

const INITIAL_ANSWERS = {
  tujuanBrand:    null,
  faseBisnis:     null,
  intensitasPromo: null,
  niche:          null,
  reach:          null,
  engagementRate: null,
  retentionRate:  null,
  conversion:     null,
};

// 0=welcome, 1-8=questions, 9=loading, 10=result
export default function App() {
  const [step,      setStep]      = useState(0);
  const [answers,   setAnswers]   = useState(INITIAL_ANSWERS);
  const [result,    setResult]    = useState(null);
  const [error,     setError]     = useState('');
  const [direction, setDirection] = useState('right');

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [step]);

  const question     = step >= 1 && step <= TOTAL ? QUESTIONS[step - 1] : null;
  const currentValue = question ? answers[question.key] : null;

  function handleAnswer(val) {
    setError('');
    setAnswers(prev => ({ ...prev, [question.key]: val }));
  }

  function validate() {
    if (!question) return true;
    if (!answers[question.key]) {
      setError('Pilih salah satu opsi untuk melanjutkan.');
      return false;
    }
    return true;
  }

  function handleNext() {
    if (!validate()) return;
    setError('');
    setDirection('right');
    if (step === TOTAL) {
      setStep(9);
      setTimeout(() => {
        const r = runExpertSystem(answers, DEFAULT_FACT_CFS);
        setResult(r);
        setStep(10);
      }, 1600);
    } else {
      setStep(s => s + 1);
    }
  }

  function handleBack() {
    setError('');
    setDirection('left');
    setStep(s => s - 1);
  }

  function handleReset() {
    setAnswers(INITIAL_ANSWERS);
    setResult(null);
    setError('');
    setStep(0);
  }

  // ── Welcome ─────────────────────────────────────
  if (step === 0) {
    return (
      <div className="app">
        <div className="view welcome-view">
          <p className="welcome-eyebrow">Sistem Pakar · UNSRI 2026</p>
          <h1 className="welcome-title">
            Strategi Konten<br />Media Sosial
          </h1>
          <p className="welcome-desc">
            Temukan rekomendasi konten yang tepat untuk brand kamu
            berdasarkan data nyata dan metode Backward Reasoning dengan
            Certainty Factor.
          </p>

          <div className="welcome-stats">
            <div className="w-stat">
              <span className="w-stat-val">8</span>
              <span className="w-stat-lbl">Pertanyaan</span>
            </div>
            <div className="w-stat">
              <span className="w-stat-val">27</span>
              <span className="w-stat-lbl">Aturan Pakar</span>
            </div>
            <div className="w-stat">
              <span className="w-stat-val">CF</span>
              <span className="w-stat-lbl">Certainty Factor</span>
            </div>
          </div>

          <button
            id="btn-mulai"
            className="btn-start"
            onClick={() => { setDirection('right'); setStep(1); }}
          >
            Mulai Konsultasi
          </button>

          <p className="welcome-footer">
            Dikembangkan oleh Tim Teknik Informatika UNSRI
          </p>
        </div>
      </div>
    );
  }

  // ── Loading ─────────────────────────────────────
  if (step === 9) {
    return (
      <div className="app">
        <div className="view loading-view">
          <div className="loading-ring" />
          <p className="loading-text">Menganalisis strategi kamu</p>
          <p className="loading-sub">Sistem menjalankan backward reasoning...</p>
        </div>
      </div>
    );
  }

  // ── Result ──────────────────────────────────────
  if (step === 10) {
    return (
      <div className="app">
        <div className="view">
          {result && !result.error ? (
            <ResultCard result={result} onReset={handleReset} />
          ) : (
            <div className="error-view">
              <p className="error-title">Kombinasi Tidak Dikenali</p>
              <p className="error-msg">
                {result?.error || 'Terjadi kesalahan saat memproses jawaban kamu.'}
              </p>
              <button className="btn btn-ghost" onClick={handleReset}>
                Coba Lagi
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Question ─────────────────────────────────────
  return (
    <div className="app">
      <div className="view">
        <ProgressBar current={step} total={TOTAL} />

        <div
          key={step}
          className={direction === 'right' ? 'slide-right' : 'slide-left'}
          style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
        >
          <QuestionCard
            question={question}
            value={currentValue}
            onChange={handleAnswer}
            error={error}
          />
        </div>

        <div className="nav-bar">
          {step > 1 ? (
            <button
              id="btn-kembali"
              className="btn btn-ghost"
              onClick={handleBack}
            >
              Kembali
            </button>
          ) : (
            <button className="btn btn-ghost" onClick={handleReset}>
              Mulai
            </button>
          )}

          <button
            id={step === TOTAL ? 'btn-lihat-rekomendasi' : 'btn-lanjut'}
            className="btn btn-primary"
            onClick={handleNext}
          >
            {step === TOTAL ? 'Lihat Rekomendasi' : 'Lanjut'}
          </button>
        </div>
      </div>
    </div>
  );
}
