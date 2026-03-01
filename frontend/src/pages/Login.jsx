export default function Login() {
  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4">
      <div className="bg-brand-surface w-full max-w-md p-8 rounded-2xl border border-slate-800 shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400">
            Login to access your hostel mess portal
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Student ID
            </label>
            <input
              type="text"
              className="w-full bg-brand-dark border border-slate-700 rounded-xl p-3 text-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none"
              placeholder="e.g. 21024567"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Password
            </label>
            <input
              type="password"
              className="w-full bg-brand-dark border border-slate-700 rounded-xl p-3 text-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none"
              placeholder="••••••••"
            />
          </div>

          <button className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all transform active:scale-[0.98]">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
