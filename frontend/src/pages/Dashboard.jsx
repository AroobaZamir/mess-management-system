const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Hello, Student! 👋</h1>
        <p className="text-slate-400 mt-2">
          Welcome to NexusMess. Here is your status for today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Monthly Bill"
          value="Rs. 4,500"
          icon="💰"
          color="blue"
        />
        <StatCard title="Meals Taken" value="42" icon="🍲" color="green" />
        <StatCard
          title="Current Status"
          value="Active"
          icon="✅"
          color="purple"
        />
      </div>

      {/* Today's Menu Preview */}
      <div className="bg-brand-surface border border-slate-800 p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>📅</span> Today's Special
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
            <span className="text-brand-blue text-sm font-bold uppercase">
              Breakfast
            </span>
            <p className="text-lg text-slate-200 font-medium">
              Paratha + Omelette + Tea
            </p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
            <span className="text-brand-blue text-sm font-bold uppercase">
              Dinner
            </span>
            <p className="text-lg text-slate-200 font-medium">
              Chicken Biryani + Raita
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Small Reusable Component inside the same file for now
const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-brand-surface p-6 rounded-2xl border border-slate-800 hover:border-brand-blue transition-colors group">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
      </div>
      <span className="text-2xl group-hover:scale-110 transition-transform">
        {icon}
      </span>
    </div>
  </div>
);

export default Dashboard;
