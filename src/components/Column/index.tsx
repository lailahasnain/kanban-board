import { useState } from "react";
import type { Column as ColumnType, Order, Priority } from "../../types";
import Card from "../Card";
import { FiChevronDown } from "react-icons/fi";

type Props = {
  column: ColumnType;
  onCardClick: (order: Order) => void;
  onAddClick: () => void;
  onDragStart: (columnId: string, index: number) => void;
  onDrop: (columnId: string, index: number) => void;
  onDropToColumn: (columnId: string) => void;
};

type SortOption = "none" | "priority-asc" | "priority-desc" | "date";
type FilterOption = "all" | Priority;

const priorityOrder: Record<Priority, number> = {
  "Critical Path": 0,
  "High Priority": 1,
  Standard: 2,
};

const Column = ({ column, onCardClick, onDragStart, onDrop, onDropToColumn }: Props) => {
  const [sort, setSort] = useState<SortOption>("none");
  const [filter, setFilter] = useState<FilterOption>("all");
  const [showControls, setShowControls] = useState(false);

  let orders = [...column.orders];

  if (filter !== "all") {
    orders = orders.filter((o) => o.priority === filter);
  }

  if (sort === "priority-asc") {
    orders.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  } else if (sort === "priority-desc") {
    orders.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
  }

  return (
    <div
      className="flex flex-col w-[230px] shrink-0 rounded-2xl overflow-hidden"
      style={{ backgroundColor: "rgba(255,255,255,0.90)", backdropFilter: "blur(12px)" }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDropToColumn(column.id)}
    >
      <div
        className="mx-3 mt-3 mb-0 rounded-t-xl"
        style={{ backgroundColor: "rgba(70,70,85,0.85)" }}
      >
        <button
          className="w-full flex items-center justify-between text-xs font-semibold text-white/90 py-2.5 px-3"
          onClick={() => setShowControls((v) => !v)}
        >
          {column.name}
          <FiChevronDown size={13} className={`transition-transform ${showControls ? "rotate-180" : ""}`} />
        </button>

        {showControls && (
          <div className="px-3 pb-2 flex flex-col gap-1.5">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="w-full text-[10px] px-2 py-1 rounded-lg bg-white/20 text-white border border-white/20 outline-none"
            >
              <option value="none">Sort: Default</option>
              <option value="priority-asc">Sort: Priority ↑</option>
              <option value="priority-desc">Sort: Priority ↓</option>
            </select>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as FilterOption)}
              className="w-full text-[10px] px-2 py-1 rounded-lg bg-white/20 text-white border border-white/20 outline-none"
            >
              <option value="all">Filter: All</option>
              <option value="Critical Path">Critical Path</option>
              <option value="High Priority">High Priority</option>
              <option value="Standard">Standard</option>
            </select>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 px-3 pt-2 pb-3 min-h-[50px]">
        {orders.map((order) => {
          const realIndex = column.orders.findIndex((o) => o.id === order.id);
          return (
            <Card
              key={order.id}
              order={order}
              index={realIndex}
              columnId={column.id}
              onClick={onCardClick}
              onDragStart={onDragStart}
              onDrop={onDrop}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Column;
