export default function Join() {
  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-3xl font-bold">Join / Sign In</h1>
      <p className="text-white/80">
        For now, use the development sign‑in link below. This sets a cookie so you can access the videos page.
      </p>
      <a
        className="inline-block rounded-xl px-6 py-3 bg-fuchsia-500/80 hover:bg-fuchsia-500 font-medium"
        href="/member/verify?token=dev&next=/videos"
      >
        Dev sign-in →
      </a>
    </div>
  );
}
