"use client";

import { useState } from "react";
import { departments } from "@/data/departments";
import { questions } from "@/data/questions";
import { Timer, CheckCircle, XCircle } from "lucide-react";

export default function PracticeClient() {
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, number>
  >({});
  const [finished, setFinished] = useState(false);

  const filteredQuestions = selectedDept
    ? questions.filter((q) => q.departmentSlug === selectedDept)
    : [];

  const currentQ = filteredQuestions[currentIndex];
  const progress = ((currentIndex + 1) / filteredQuestions.length) * 100;

  const handleStart = (deptSlug: string) => {
    setSelectedDept(deptSlug);
    setStarted(true);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFinished(false);
  };

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQ.id]: optionIndex });
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const score = finished
    ? filteredQuestions.reduce((acc, q) => {
        return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0)
    : 0;

  const percentage = finished
    ? ((score / filteredQuestions.length) * 100).toFixed(1)
    : 0;

  // Department selection
  if (!started || !selectedDept) {
    return (
      <section className="flex-1 py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Practice Exams
            </h1>
            <p className="text-gray-500">
              Select a department to start timed practice
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept) => {
              const deptQCount = questions.filter(
                (q) => q.departmentSlug === dept.slug
              ).length;
              return (
                <button
                  key={dept.slug}
                  onClick={() => handleStart(dept.slug)}
                  className="card text-left hover:scale-[1.02] transition-transform focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 ${dept.bgColor}`}
                    aria-hidden="true"
                  >
                    {dept.emoji}
                  </div>
                  <h2 className="font-semibold text-gray-900">{dept.name}</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    {deptQCount} questions
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Results screen
  if (finished) {
    return (
      <section className="flex-1 py-16 px-4 bg-gray-50">
        <div className="max-w-2xl mx-auto card text-center space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Practice Complete!
            </h1>
            <p className="text-gray-500">
              You scored {score} out of {filteredQuestions.length}
            </p>
          </div>

          <div className="text-6xl font-extrabold text-brand-primary">
            {percentage}%
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setStarted(false);
                setSelectedDept(null);
              }}
              className="btn-primary"
            >
              Try Another Department
            </button>
            <button
              onClick={() => {
                setStarted(true);
                setCurrentIndex(0);
                setSelectedAnswers({});
                setFinished(false);
              }}
              className="btn-secondary"
            >
              Retry This Exam
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Question screen
  return (
    <section className="flex-1 py-8 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Progress bar */}
        <div>
          <div className="flex items-center justify-between mb-2 text-sm text-gray-600">
            <span>
              Question {currentIndex + 1} / {filteredQuestions.length}
            </span>
            <div className="flex items-center gap-1.5">
              <Timer className="w-4 h-4" aria-hidden="true" />
              <span>Timed</span>
            </div>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="card">
          <div className="mb-2 text-xs text-gray-500 font-medium uppercase tracking-wider">
            {currentQ.subject} • {currentQ.difficulty}
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            {currentQ.text}
          </h2>

          {/* Options */}
          <ul className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedAnswers[currentQ.id] === idx;
              return (
                <li key={idx}>
                  <button
                    onClick={() => handleAnswer(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-brand-primary bg-blue-50 text-brand-primary font-medium"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    <span className="font-semibold mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ← Previous
          </button>
          <button
            onClick={handleNext}
            disabled={selectedAnswers[currentQ.id] === undefined}
            className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {currentIndex === filteredQuestions.length - 1
              ? "Finish"
              : "Next →"}
          </button>
        </div>
      </div>
    </section>
  );
}
