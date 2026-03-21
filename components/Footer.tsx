export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">SMVE Academy</h3>
          <p className="text-blue-200 text-sm">
            Professional ServSafe® Manager Certification training. Empowering food service workers
            across the Dallas-Fort Worth area.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Contact</h3>
          <ul className="text-blue-200 text-sm space-y-1">
            <li>
              Email:{" "}
              <a href="mailto:info@smveacademy.com" className="underline hover:text-white">
                info@smveacademy.com
              </a>
            </li>
            <li>Dallas-Fort Worth, TX</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Quick Links</h3>
          <ul className="text-blue-200 text-sm space-y-1">
            <li>
              <a href="/#schedule" className="underline hover:text-white">
                Class Schedule
              </a>
            </li>
            <li>
              <a href="/classes" className="underline hover:text-white">
                Register for a Class
              </a>
            </li>
            <li>
              <a href="/#faq" className="underline hover:text-white">
                FAQ
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-blue-800 text-center py-4 text-blue-300 text-xs">
        © {new Date().getFullYear()} SMVE Academy. ServSafe® is a registered trademark of the
        National Restaurant Association Educational Foundation.
      </div>
    </footer>
  );
}
