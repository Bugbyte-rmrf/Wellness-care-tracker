
function WellnessDisclaimer() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-slate-100 px-6 py-6">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="mb-2 text-sm font-semibold text-slate-700">
          Wellness Care Tracker Disclaimer
        </h2>

        <p className="text-sm leading-relaxed text-slate-600">
          This platform provides educational wellness information and
          tools for personal well-being management. It is not intended
          to diagnose, treat, or prevent medical conditions, and does
          not replace professional medical advice, diagnosis, or
          treatment. Always consult a qualified healthcare professional
          regarding health concerns.
        </p>

        <p className="mt-3 text-xs text-slate-500">
          Supporting UN Sustainable Development Goal 3:
          Good Health and Well-being.
        </p>

        <p className="mt-2 text-xs text-slate-500">
          © {new Date().getFullYear()} Wellness Care Tracker
        </p>
      </div>
    </footer>
  );
}

export default WellnessDisclaimer;
