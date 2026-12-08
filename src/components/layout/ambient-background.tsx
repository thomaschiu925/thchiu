export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]" />

      {/* Gemini / Siri ambient aurora blobs */}
      <div className="aurora-blob absolute -top-44 left-1/2 h-[34rem] w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/20 to-fuchsia-500/20 blur-[120px] dark:from-sky-500/18 dark:via-violet-600/20 dark:to-pink-500/16" />
      <div
        className="aurora-blob absolute top-[42%] -left-40 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-cyan-400/15 to-blue-600/15 blur-[110px] dark:from-cyan-500/12 dark:to-blue-600/14"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="aurora-blob absolute right-[-10rem] bottom-24 h-[26rem] w-[26rem] rounded-full bg-gradient-to-tl from-purple-500/15 to-pink-500/15 blur-[110px] dark:from-violet-600/14 dark:to-fuchsia-500/12"
        style={{ animationDelay: "-10s" }}
      />
    </div>
  );
}
