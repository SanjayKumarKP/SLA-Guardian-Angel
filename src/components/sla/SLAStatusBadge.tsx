interface SLAStatusBadgeProps {
  status: string;
}

export function SLAStatusBadge({ status }: SLAStatusBadgeProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-[#dfe1e6] text-[#42526e]";
      case "in progress":
        return "bg-[#0052cc] text-white";
      case "waiting":
        return "bg-[#ffab00] text-[#172b4d]";
      case "resolved":
        return "bg-[#36b37e] text-white";
      case "closed":
        return "bg-[#6b778c] text-white";
      case "escalated":
        return "bg-[#de350b] text-white";
      default:
        return "bg-[#dfe1e6] text-[#42526e]";
    }
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusColor(status)}`}>
      {status.toUpperCase()}
    </span>
  );
}