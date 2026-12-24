"use client";

import { useState } from "react";

type MiniCheckProps = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export default function MiniCheck({
  question,
  options,
  correctAnswer,
  explanation,
}: MiniCheckProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = selectedAnswer === correctAnswer;

  function handleCheck() {
    if (selectedAnswer !== null) {
      setChecked(true);
    }
  }

  function handleClose() {
    setIsOpen(false);
  }

  function handleOpen() {
    setIsOpen(true);
  }

  return (
    <>
      {/* Floating Quick Check Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#A98AC7] px-5 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:opacity-95"
          aria-label="Open Quick Check"
        >
          <span>Quick Check</span>
        </button>
      )}

      {/* Quick Check Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/20">
          <div className="absolute bottom-6 right-6 w-[calc(100%-2rem)] max-w-[440px] rounded-[28px] border border-[#E9DDF6] bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EAFB] text-xl">
                  ?
                </div>

                <h2 className="text-xl font-bold text-[#30303A]">
                  Quick Check
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F2F8] text-lg font-semibold text-[#666675] transition hover:bg-[#ECE6F2]"
                aria-label="Close Quick Check"
              >
                ×
              </button>
            </div>

            <p className="mt-5 text-base font-semibold leading-7 text-[#30303A]">
              {question}
            </p>

            <div className="mt-5 space-y-2.5">
              {options.map((option, index) => {
                const selected = selectedAnswer === index;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      setSelectedAnswer(index);
                      setChecked(false);
                    }}
                    className={`w-full rounded-2xl border p-3.5 text-left transition ${
                      selected
                        ? "border-[#A98AC7] bg-[#F3EAFB]"
                        : "border-[#E9DDF6] bg-white hover:bg-[#FAF7FC]"
                    }`}
                  >
                    <span className="font-semibold text-[#8B7BA8]">
                      {String.fromCharCode(65 + index)}.
                    </span>{" "}
                    <span className="text-[#30303A]">
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCheck}
              disabled={selectedAnswer === null}
              className="mt-5 rounded-2xl bg-[#A98AC7] px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Answer
            </button>

            {checked && (
              <div
                className={`mt-5 rounded-2xl p-4 ${
                  isCorrect ? "bg-[#EEF9EE]" : "bg-[#FFF1F1]"
                }`}
              >
                <p className="text-base font-bold text-[#30303A]">
                  {isCorrect ? "Correct!" : "Not quite!"}
                </p>

                <p className="mt-2 text-sm leading-6 text-[#444451]">
                  {explanation}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

