
import {
ArrowUpRight,
ArrowDownRight,
Wallet,
TrendingUp,
CreditCard,
PiggyBank,
} from "lucide-react";

function DashboardCard({
title,
amount,
type = "balance",
trend,
trendType = "up",
}) {
const TrendIcon =
trendType === "up"
? ArrowUpRight
: ArrowDownRight;

const CardIcon =
type === "income"
? TrendingUp
: type === "expense"
? CreditCard
: type === "savings"
? PiggyBank
: Wallet;

return (
<div
className="
bg-white
dark:bg-[#182152]


    rounded-2xl
    p-6

    shadow-sm
    dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]

    border
    border-gray-100
    dark:border-[#283267]

    transition-all
    duration-300

    hover:shadow-md
    dark:hover:bg-[#11183F]
    dark:hover:border-[#3B4785]
  "
>

  {/* ================= TOP SECTION ================= */}

  <div className="flex items-center justify-between">

    <p
      className="
        text-sm
        font-medium

        text-gray-500
        dark:text-[#A78BFA]

        transition-colors
        duration-300
      "
    >
      {title}
    </p>


    {/* ================= CARD ICON ================= */}

    <div
      className="
        w-11
        h-11
        rounded-xl

        bg-purple-100
        dark:bg-[#11183F]

        flex
        items-center
        justify-center

        text-[#5B4CF0]
        dark:text-[#A78BFA]

        transition-colors
        duration-300
      "
    >
      <CardIcon size={21} />
    </div>

  </div>


  {/* ================= AMOUNT ================= */}

  <h2
    className="
      text-2xl
      font-bold

      text-gray-800
      dark:text-[#A78BFA]

      mt-4

      transition-colors
      duration-300
    "
  >
    {amount}
  </h2>


  {/* ================= TREND ================= */}

  {trend && (
    <div className="flex items-center gap-1 mt-3">

      <TrendIcon
        size={16}
        className="
          text-[#A78BFA]
          dark:text-[#A78BFA]
        "
      />

      <span
        className="
          text-sm
          font-medium

          text-[#A78BFA]
          dark:text-[#A78BFA]
        "
      >
        {trend}
      </span>

      <span
        className="
          text-sm

          text-gray-400
          dark:text-[#C4B5FD]
        "
      >
        from last month
      </span>

    </div>
  )}

</div>


);
}

export default DashboardCard;
