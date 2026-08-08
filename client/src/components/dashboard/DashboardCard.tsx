interface DashboardCardProps {
  title: string;
  value: number;
  color: string;
}

const DashboardCard = ({
  title,
  value,
  color,
}: DashboardCardProps) => {
  return (
    <div
      className={`rounded-xl p-6 shadow text-white ${color}`}
    >
      <h3 className="text-lg font-medium">{title}</h3>

      <p className="text-4xl font-bold mt-3">
        {value}
      </p>
    </div>
  );
};

export default DashboardCard;