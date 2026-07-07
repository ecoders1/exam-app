const stats = [
  { value: "10,000+", label: "Practice Questions" },
  { value: "20+", label: "Departments Covered" },
  { value: "100%", label: "Free Forever" },
  { value: "Offline", label: "PWA Support" },
];

export default function StatsSection() {
  return (
    <section
      className="bg-brand-primary text-white py-12"
      aria-label="Platform statistics"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={label} className="space-y-1">
              <dt className="text-3xl sm:text-4xl font-extrabold text-ethiopia-yellow">
                {value}
              </dt>
              <dd className="text-sm sm:text-base font-medium text-blue-100">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
