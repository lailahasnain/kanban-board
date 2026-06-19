import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type { Order, Priority } from "../../types";
import { FiX } from "react-icons/fi";

type Props = {
  columnIds: { id: string; name: string }[];
  onClose: () => void;
  onAdd: (columnId: string, order: Order) => void;
};

type FormState = {
  orderNumber: string;
  priority: Priority;
  dueDate: string;
  part: string;
  partNumber: string;
  releaseStatus: string;
  drawingNumber: string;
  flightArticle: string;
  estimatedShipping: string;
  material: string;
  materialStockSize: string;
  surfaceTreatment: string;
  machine: string;
};

const defaultForm: FormState = {
  orderNumber: "",
  priority: "Standard",
  dueDate: "",
  part: "",
  partNumber: "",
  releaseStatus: "",
  drawingNumber: "",
  flightArticle: "",
  estimatedShipping: "",
  material: "",
  materialStockSize: "",
  surfaceTreatment: "",
  machine: "",
};

const CreateOrderModal = ({ columnIds, onClose, onAdd }: Props) => {
  const [selectedColumn, setSelectedColumn] = useState(columnIds[0].id);
  const [form, setForm] = useState<FormState>(defaultForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.orderNumber.trim()) newErrors.orderNumber = "Order number is required";
    if (!form.part.trim()) newErrors.part = "Part is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newOrder: Order = {
      id: uuidv4(),
      orderNumber: form.orderNumber,
      priority: form.priority,
      dueDate: form.dueDate || "DD/MM/YYYY",
      tag: "#Tag",
      part: form.part,
      partNumber: form.partNumber || "—",
      releaseStatus: form.releaseStatus || "—",
      drawingNumber: form.drawingNumber || "—",
      flightArticle: form.flightArticle || "—",
      estimatedShipping: form.estimatedShipping || "DD/MM/YYYY",
      material: form.material || "—",
      materialStockSize: form.materialStockSize || "—",
      surfaceTreatment: form.surfaceTreatment || "—",
      machine: form.machine || "—",
      files: {
        processEngineering: [],
        quality: [],
        programming: [],
        surfaceTreatment: [],
      },
    };
    onAdd(selectedColumn, newOrder);
    onClose();
  };

  const inputClass = (field: keyof FormState) =>
    `w-full border rounded-lg px-3 py-2 text-xs outline-none bg-gray-50 ${
      errors[field] ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-blue-400"
    }`;

  const labelClass = "text-[11px] text-gray-400 block mb-1";

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-modal-title"
    >
      <div
        className="bg-white rounded-2xl w-[780px] max-h-[85vh] overflow-y-auto p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <FiX size={18} />
        </button>

        <h2 id="create-modal-title" className="text-sm font-semibold text-gray-800 mb-5">
          Create New Order
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-5">
            <label className={labelClass}>Place in Column</label>
            <div className="flex gap-2" role="group" aria-label="Select column">
              {columnIds.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setSelectedColumn(col.id)}
                  aria-pressed={selectedColumn === col.id}
                  className={`text-[11px] px-3 py-1.5 rounded-lg font-medium border transition-colors ${
                    selectedColumn === col.id
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {col.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">Order Details</h3>
              <div className="space-y-3">
                <div>
                  <label htmlFor="orderNumber" className={labelClass}>
                    Order Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="orderNumber"
                    className={inputClass("orderNumber")}
                    value={form.orderNumber}
                    onChange={(e) => update("orderNumber", e.target.value)}
                    placeholder="MO123456789"
                    aria-required="true"
                    aria-invalid={!!errors.orderNumber}
                    aria-describedby={errors.orderNumber ? "orderNumber-error" : undefined}
                  />
                  {errors.orderNumber && (
                    <p id="orderNumber-error" className="text-[10px] text-red-400 mt-0.5">{errors.orderNumber}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="part" className={labelClass}>
                    Part <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="part"
                    className={inputClass("part")}
                    value={form.part}
                    onChange={(e) => update("part", e.target.value)}
                    placeholder="Part name"
                    aria-required="true"
                    aria-invalid={!!errors.part}
                    aria-describedby={errors.part ? "part-error" : undefined}
                  />
                  {errors.part && (
                    <p id="part-error" className="text-[10px] text-red-400 mt-0.5">{errors.part}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="partNumber" className={labelClass}>Part Number</label>
                  <input id="partNumber" className={inputClass("partNumber")} value={form.partNumber} onChange={(e) => update("partNumber", e.target.value)} placeholder="Part number" />
                </div>
                <div>
                  <label htmlFor="releaseStatus" className={labelClass}>Release Status</label>
                  <input id="releaseStatus" className={inputClass("releaseStatus")} value={form.releaseStatus} onChange={(e) => update("releaseStatus", e.target.value)} placeholder="Release status" />
                </div>
                <div>
                  <label htmlFor="drawingNumber" className={labelClass}>Drawing Number</label>
                  <input id="drawingNumber" className={inputClass("drawingNumber")} value={form.drawingNumber} onChange={(e) => update("drawingNumber", e.target.value)} placeholder="Drawing number" />
                </div>
                <div>
                  <label htmlFor="flightArticle" className={labelClass}>Flight Article</label>
                  <input id="flightArticle" className={inputClass("flightArticle")} value={form.flightArticle} onChange={(e) => update("flightArticle", e.target.value)} placeholder="Flight article" />
                </div>
                <div>
                  <label htmlFor="priority" className={labelClass}>Priority</label>
                  <select id="priority" className={inputClass("priority")} value={form.priority} onChange={(e) => update("priority", e.target.value)}>
                    <option value="Standard">Standard</option>
                    <option value="High Priority">High Priority</option>
                    <option value="Critical Path">Critical Path</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="dueDate" className={labelClass}>Due Date</label>
                  <input id="dueDate" className={inputClass("dueDate")} type="date" value={form.dueDate} onChange={(e) => update("dueDate", e.target.value)} />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">Process Details</h3>
              <div className="space-y-3">
                <div>
                  <label htmlFor="material" className={labelClass}>Material</label>
                  <input id="material" className={inputClass("material")} value={form.material} onChange={(e) => update("material", e.target.value)} placeholder="Material" />
                </div>
                <div>
                  <label htmlFor="materialStockSize" className={labelClass}>Material Stock Size</label>
                  <input id="materialStockSize" className={inputClass("materialStockSize")} value={form.materialStockSize} onChange={(e) => update("materialStockSize", e.target.value)} placeholder="Stock size" />
                </div>
                <div>
                  <label htmlFor="surfaceTreatment" className={labelClass}>Surface Treatment</label>
                  <input id="surfaceTreatment" className={inputClass("surfaceTreatment")} value={form.surfaceTreatment} onChange={(e) => update("surfaceTreatment", e.target.value)} placeholder="Surface treatment" />
                </div>
                <div>
                  <label htmlFor="machine" className={labelClass}>Machine</label>
                  <input id="machine" className={inputClass("machine")} value={form.machine} onChange={(e) => update("machine", e.target.value)} placeholder="Machine" />
                </div>
                <div>
                  <label htmlFor="estimatedShipping" className={labelClass}>Estimated Shipping Date</label>
                  <input id="estimatedShipping" className={inputClass("estimatedShipping")} type="date" value={form.estimatedShipping} onChange={(e) => update("estimatedShipping", e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 text-xs border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Create Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateOrderModal;
