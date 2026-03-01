const Dashboard = () => {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black text-white tracking-tight">
          Hungry, <span className="text-brand-primary">Student?</span> 🍽️
        </h1>
        <p className="text-stone-400 mt-2">
          Here’s what’s cooking in the mess today.
        </p>
      </header>

      {/* Modern Stats with Warm Borders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Mess Balance"
          value="Rs. 4,500"
          icon="💰"
          trend="Paid"
        />
        <StatCard
          title="Meals Today"
          value="02 / 03"
          icon="🍲"
          trend="Breakfast, Dinner"
        />
        <StatCard
          title="Mess Status"
          value="Active"
          icon="🌟"
          trend="Valid till 31 Mar"
        />
      </div>

      {/* Featured Menu Card - This should look the most attractive */}
      <div className="relative overflow-hidden bg-brand-surface border border-stone-800 p-8 rounded-3xl shadow-2xl">
        {/* Abstract Background Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="bg-brand-primary/20 p-2 rounded-lg text-brand-primary text-xl">
              🥘
            </span>
            Today's Menu
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group cursor-pointer">
              <div className="p-5 bg-stone-800/40 rounded-2xl border border-stone-700 group-hover:border-brand-primary transition-all">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-brand-secondary text-xs font-bold uppercase tracking-widest">
                    Morning Breakfast
                  </span>
                  <span className="text-xs text-stone-500 font-mono">
                    08:00 AM
                  </span>
                </div>
                <p className="text-xl text-stone-100 font-bold italic">
                  "Alu Paratha & Thick Yogurt"
                </p>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="p-5 bg-stone-800/40 rounded-2xl border border-stone-700 group-hover:border-brand-primary transition-all">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-brand-primary text-xs font-bold uppercase tracking-widest">
                    Royal Dinner
                  </span>
                  <span className="text-xs text-stone-500 font-mono">
                    08:30 PM
                  </span>
                </div>
                <p className="text-xl text-stone-100 font-bold italic">
                  "Chicken Biryani + Raita"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend }) => (
  <div className="bg-brand-surface p-6 rounded-2xl border border-stone-800 hover:scale-[1.02] transition-transform cursor-default">
    <div className="flex justify-between items-center mb-4">
      <span className="bg-stone-800 p-3 rounded-xl text-2xl">{icon}</span>
      <span className="text-xs font-bold px-2 py-1 rounded bg-green-500/10 text-green-500 uppercase">
        {trend}
      </span>
    </div>
    <p className="text-stone-400 text-sm font-medium uppercase tracking-tighter">
      {title}
    </p>
    <h3 className="text-3xl font-black text-white mt-1 italic">{value}</h3>
  </div>
);

export default Dashboard;
