const steps = [
  {
    step: "01",
    title: "Choose Your Department",
    description:
      "Select from Natural Science, Social Science, Engineering, Business, Health Sciences, and more.",
  },
  {
    step: "02",
    title: "Study or Practice",
    description:
      "Review topic-by-topic materials or jump straight into timed practice questions.",
  },
  {
    step: "03",
    title: "Take a Mock Exam",
    description:
      "Simulate the real EEE with full-length, department-specific mock exams.",
  },
  {
    step: "04",
    title: "Review & Improve",
    description:
      "Get instant feedback on wrong answers with explanations, then focus on your weak areas.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      className="py-20 bg-white"
      id="how-it-works"
      aria-labelledby="how-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-brand-secondary font-semibold text-sm uppercase tracking-widest">
            How It Works
          </span>
          <h2
            id="how-heading"
            className="text-3xl sm:text-4xl font-bold text-gray-900"
          >
            Simple steps to exam success
          </h2>
        </div>

        {/* Steps */}
        <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map(({ step, title, description }, index) => (
            <li key={step} className="relative flex flex-col items-center text-center">
              {/* Connector line (desktop) */}
              {index < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200"
                  aria-hidden="true"
                />
              )}

              {/* Step circle */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-lg shadow-lg mb-5">
                {step}
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
