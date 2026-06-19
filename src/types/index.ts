export type Priority = "Critical Path" | "Standard" | "High Priority";

export type FileItem = {
  id: string;
  name: string;
  date: string;
  description: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  priority: Priority;
  dueDate: string;
  tag: string;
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
  files: {
    processEngineering: FileItem[];
    quality: FileItem[];
    programming: FileItem[];
    surfaceTreatment: FileItem[];
  };
};

export type Column = {
  id: string;
  name: string;
  orders: Order[];
};

export type Board = {
  [key: string]: Column;
};
