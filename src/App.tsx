import { useRef, useState, useEffect } from "react";
import { initialBoard } from "./data/board";
import type { Board, Order, Priority } from "./types";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Column from "./components/Column";
import OrderModal from "./components/Modal/OrderModal";
import CreateOrderModal from "./components/Modal/CreateOrderModal";
import bgImage from "./assets/kanban-bg.jpg";

const STORAGE_KEY = "kanban-board";

const loadBoard = (): Board => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) as Board;
  } catch {
    return initialBoard;
  }
  return initialBoard;
};

function App() {
  const [board, setBoard] = useState<Board>(loadBoard);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  }, [board]);

  const dragSource = useRef<{ columnId: string; index: number } | null>(null);

  const handleDragStart = (columnId: string, index: number) => {
    dragSource.current = { columnId, index };
  };

  const handleDrop = (destColumnId: string, destIndex: number) => {
    const source = dragSource.current;
    if (!source) return;

    const { columnId: srcColumnId, index: srcIndex } = source;
    if (srcColumnId === destColumnId && srcIndex === destIndex) return;

    setBoard((prev) => {
      const srcOrders = [...prev[srcColumnId].orders];
      const [moved] = srcOrders.splice(srcIndex, 1);

      if (srcColumnId === destColumnId) {
        srcOrders.splice(destIndex, 0, moved);
        return { ...prev, [srcColumnId]: { ...prev[srcColumnId], orders: srcOrders } };
      }

      const destOrders = [...prev[destColumnId].orders];
      destOrders.splice(destIndex, 0, moved);
      return {
        ...prev,
        [srcColumnId]: { ...prev[srcColumnId], orders: srcOrders },
        [destColumnId]: { ...prev[destColumnId], orders: destOrders },
      };
    });

    dragSource.current = null;
  };

  const handleDropToColumn = (destColumnId: string) => {
    const source = dragSource.current;
    if (!source) return;
    handleDrop(destColumnId, board[destColumnId].orders.length);
  };

  const handleAddOrder = (columnId: string, order: Order) => {
    setBoard((prev) => ({
      ...prev,
      [columnId]: { ...prev[columnId], orders: [...prev[columnId].orders, order] },
    }));
  };

  const handleDeleteOrder = (orderId: string) => {
    setBoard((prev) => {
      const updated = { ...prev };
      for (const colId in updated) {
        updated[colId] = {
          ...updated[colId],
          orders: updated[colId].orders.filter((o) => o.id !== orderId),
        };
      }
      return updated;
    });
  };

  const handlePriorityChange = (orderId: string, priority: Priority) => {
    setBoard((prev) => {
      const updated = { ...prev };
      for (const colId in updated) {
        updated[colId] = {
          ...updated[colId],
          orders: updated[colId].orders.map((o) =>
            o.id === orderId ? { ...o, priority } : o
          ),
        };
      }
      return updated;
    });
    setSelectedOrder((prev) => (prev ? { ...prev, priority } : prev));
  };

  const columnIds = Object.values(board).map((col) => ({ id: col.id, name: col.name }));

  return (
    <div className="min-h-screen w-full relative">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})`, filter: "brightness(0.6)" }}
      />
      <div className="relative z-10 min-h-screen flex">
        <Sidebar onCreateClick={() => setCreateModalOpen(true)} />
        <div className="flex-1 flex flex-col pl-20">
          <Navbar />
          <main className="pt-16 px-6 pb-8 overflow-x-auto flex-1">
            <div className="flex gap-4 mt-2 min-w-max">
              {Object.values(board).map((column) => (
                <Column
                  key={column.id}
                  column={column}
                  onCardClick={setSelectedOrder}
                  onAddClick={() => setCreateModalOpen(true)}
                  onDragStart={handleDragStart}
                  onDrop={handleDrop}
                  onDropToColumn={handleDropToColumn}
                />
              ))}
            </div>
          </main>
        </div>
      </div>

      {selectedOrder && (
        <OrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onDelete={handleDeleteOrder}
          onPriorityChange={handlePriorityChange}
        />
      )}
      {createModalOpen && (
        <CreateOrderModal
          columnIds={columnIds}
          onClose={() => setCreateModalOpen(false)}
          onAdd={handleAddOrder}
        />
      )}
    </div>
  );
}

export default App;
