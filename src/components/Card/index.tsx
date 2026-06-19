import type { Order } from "../../types";

type Props = {
  order: Order;
  index: number;
  columnId: string;
  onClick: (order: Order) => void;
  onDragStart: (columnId: string, index: number) => void;
  onDrop: (columnId: string, index: number) => void;
};

import { priorityStyles } from "../../utils/priority";

const Card = ({ order, index, columnId, onClick, onDragStart, onDrop }: Props) => {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(columnId, index)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.stopPropagation(); onDrop(columnId, index); }}
      onClick={() => onClick(order)}
      className="rounded-2xl p-4 cursor-grab active:cursor-grabbing hover:brightness-105 transition-all w-full"
      style={{ backgroundColor: "rgba(210,212,218,0.95)" }}
    >
      <p className="text-sm font-bold text-gray-900 mb-0.5">{order.orderNumber}</p>
      <p className="text-[11px] text-gray-400 mb-3">Order Description</p>
      <hr className="border-gray-200 mb-3" />
      <div className="flex items-center gap-1 mb-1.5">
        <span className="text-[11px] text-gray-500">Priority:</span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${priorityStyles[order.priority]}`}>
          {order.priority}
        </span>
      </div>
      <p className="text-[11px] text-gray-500">Due Date: {order.dueDate}</p>
      <p className="text-[11px] text-gray-400 mt-0.5">+Tag</p>
    </div>
  );
};

export default Card;
