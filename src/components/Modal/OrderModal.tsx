import { useState } from "react";
import type { Order, Priority } from "../../types";
import { FiX, FiTrash2 } from "react-icons/fi";

type Props = {
  order: Order;
  onClose: () => void;
  onDelete: (orderId: string) => void;
  onPriorityChange: (orderId: string, priority: Priority) => void;
};

const departments = ["Process Engineering", "Quality", "Programming", "Surface Treatment"] as const;
type Department = typeof departments[number];

const departmentKey: Record<Department, keyof Order["files"]> = {
  "Process Engineering": "processEngineering",
  Quality: "quality",
  Programming: "programming",
  "Surface Treatment": "surfaceTreatment",
};

import { priorityStyles } from "../../utils/priority";

const priorities: Priority[] = ["Standard", "High Priority", "Critical Path"];

const OrderModal = ({ order, onClose, onDelete, onPriorityChange }: Props) => {
  const [activeTab, setActiveTab] = useState<Department>("Process Engineering");
  const [currentPriority, setCurrentPriority] = useState<Priority>(order.priority);
  const files = order.files[departmentKey[activeTab]];

  const handlePriorityChange = (p: Priority) => {
    setCurrentPriority(p);
    onPriorityChange(order.id, p);
  };

  const handleDelete = () => {
    onDelete(order.id);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={onClose} onKeyDown={handleKeyDown} role="dialog" aria-modal="true" aria-labelledby="order-modal-title">
      <div
        className="bg-white rounded-2xl w-[820px] max-h-[85vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >

        <div
          className="flex items-center justify-between px-6 py-4 rounded-t-2xl"
          style={{ backgroundColor: "rgba(210,212,218,0.5)" }}
        >
          <h2 id="order-modal-title" className="text-sm font-semibold text-gray-800">{order.orderNumber}</h2>
          <button
            onClick={onClose}
            className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-400 transition-colors"
          >
            <FiX size={12} />
          </button>
        </div>

        
        <div className="px-6 pb-6 pt-5">
          <div className="grid grid-cols-2 gap-6 mb-6">
            
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Order Details</h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                <div>
                  <p className="text-[10px] text-gray-400 mb-0.5">Part</p>
                  <p className="text-xs text-gray-700">{order.part}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 mb-0.5">Part number</p>
                  <p className="text-xs text-gray-700">{order.partNumber}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 mb-0.5">Release status</p>
                  <p className="text-xs text-gray-700">{order.releaseStatus}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 mb-0.5">Drawing number</p>
                  <p className="text-xs text-gray-700">{order.drawingNumber}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 mb-0.5">Flight article</p>
                  <p className="text-xs text-gray-700">{order.flightArticle}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 mb-0.5">Estimated shipping date</p>
                  <p className="text-xs text-gray-700">{order.estimatedShipping}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] text-gray-400 mb-2">Priority</p>
                  <div className="flex gap-2">
                    {priorities.map((p) => (
                      <button
                        key={p}
                        onClick={() => handlePriorityChange(p)}
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-all ${
                          currentPriority === p
                            ? priorityStyles[p] + " border-transparent"
                            : "bg-white text-gray-400 border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Process Details</h3>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <span className="text-xs text-gray-400 w-40">Material:</span>
                  <span className="text-xs text-gray-700">{order.material}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs text-gray-400 w-40">Material Stock Size:</span>
                  <span className="text-xs text-gray-700">{order.materialStockSize}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs text-gray-400 w-40">Surface Treatment:</span>
                  <span className="text-xs text-gray-700">{order.surfaceTreatment}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs text-gray-400 w-40">Machine:</span>
                  <span className="text-xs text-gray-700">{order.machine}</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-gray-100 mb-5" />

          
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Files</h3>
          <div className="flex gap-4">
            <div className="flex flex-col gap-2 w-44 shrink-0">
              <p className="text-[10px] text-gray-400 mb-1">Select a Department:</p>
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setActiveTab(dept)}
                  className={`text-xs px-3 py-2 rounded-lg text-left font-medium transition-colors ${
                    activeTab === dept
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            <div className="flex-1 space-y-4">
              {files.length === 0 ? (
                <p className="text-xs text-gray-400">No files for this department.</p>
              ) : (
                files.map((file) => (
                  <div key={file.id} className="flex gap-3 items-start border-b border-gray-100 pb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg shrink-0" />
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <div>
                          <p className="text-[10px] text-gray-400">Name</p>
                          <p className="text-xs font-medium text-gray-700">{file.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-gray-400">Date</p>
                          <p className="text-xs text-gray-700">{file.date}</p>
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-400 mb-0.5">File Description</p>
                      <p className="text-[11px] text-gray-500 leading-relaxed">{file.description}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          
          <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-600 border border-red-200 hover:border-red-400 px-4 py-2 rounded-lg transition-colors"
            >
              <FiTrash2 size={13} />
              Delete Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
