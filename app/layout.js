export const metadata = {
  title: 'Hans Mentor',
  description: 'Real Estate Mentor – Hans Ohrstrom',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0b0b10] text-white">
        <header className="container py-6">
          <div className="flex items-center justify-between">
            <a href="/" className="text-xl font-bold">Hans Mentor</a>
            <nav className="flex gap-6 text-sm">
              <a href="/member/join" className="opacity-80 hover:opacity-100">Join</a>
              <a href="/videos" className="opacity-80 hover:opacity-100">Videos</a>
            </nav>
          </div>
        </header>
        <main className="container py-10">
          {children}
        </main>
        <footer className="container py-10 opacity-70 text-sm">
          &copy; {new Date().getFullYear()} Hans Ohrstrom
        </footer>
      </body>
    </html>
  );
}
