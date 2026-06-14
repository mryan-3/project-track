interface PriorityBadgeProps {
  priority: "low" | "medium" | "high";
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = {
    low: { bg: "bg-[#E6F3E6]", text: "text-[#2B602B]", dot: "bg-[#4D994D]" },
    medium: { bg: "bg-[#FFF4E5]", text: "text-[#805515]", dot: "bg-[#CC8822]" },
    high: { bg: "bg-[#FDECE9]", text: "text-[#992211]", dot: "bg-[#E24A2A]" }
  };

  const { bg, text, dot } = config[priority];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${bg} ${text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      <span className="capitalize">{priority}</span>
    </span>
  );
}
