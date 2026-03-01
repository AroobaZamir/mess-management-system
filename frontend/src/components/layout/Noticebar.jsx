const NoticeBar = () => {
  return (
    <div className="bg-brand-blue text-white py-2 px-4 overflow-hidden whitespace-nowrap relative">
      <div className="inline-block animate-marquee uppercase tracking-wider text-sm font-bold">
        📢 NOTICE: Dinner timings changed to 8:00 PM today. | Monthly mess bill
        is generated. Please pay before the 5th.
      </div>
    </div>
  );
};

export default NoticeBar;
