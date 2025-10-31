interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, color }) => {
  return (
    <div className="flex flex-col items-start  space-y-2 p-4 border rounded-lg hover:shadow-md transition cursor-pointer">
      <div className={color}>{icon}</div> {/* ✅ icon color wrapper */}
      <div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
};
