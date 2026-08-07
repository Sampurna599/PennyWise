import { motion } from "framer-motion";

function DashboardCard({
  title,
  value,
  change,
  icon,
  color = "#6D5DFC",
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
      className="
        bg-white
        rounded-3xl
        p-6
        shadow-lg
        border
        border-gray-100
        transition-all
      "
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2
            className="text-3xl font-bold mt-3"
            style={{ color }}
          >
            {value}
          </h2>

          <p className="text-green-500 mt-2 font-medium">
            {change}
          </p>

        </div>

        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{
            background: `${color}20`,
          }}
        >
          {icon}
        </div>

      </div>
    </motion.div>
  );
}

export default DashboardCard;