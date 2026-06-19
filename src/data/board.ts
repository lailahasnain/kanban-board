import { v4 as uuidv4 } from "uuid";
import type { Board } from "../types";

const makeFiles = () => ({
  processEngineering: [
    { id: uuidv4(), name: "Name Text", date: "DD/MM/YYYY", description: "This is just an awesome file and this area is actually the file description. Since there is no file here right now, I am just making this up text." },
    { id: uuidv4(), name: "Name Text", date: "DD/MM/YYYY", description: "This is just an awesome file and this area is actually the file description. Since there is no file here right now, I am just making this up text." },
  ],
  quality: [
    { id: uuidv4(), name: "QA Report", date: "DD/MM/YYYY", description: "Quality assurance report for this order. Inspection passed with no critical findings noted during review." },
  ],
  programming: [
    { id: uuidv4(), name: "CNC Program", date: "DD/MM/YYYY", description: "CNC machining program file for this part. Verified against drawing revision C." },
  ],
  surfaceTreatment: [
    { id: uuidv4(), name: "Treatment Spec", date: "DD/MM/YYYY", description: "Surface treatment specification sheet. Anodizing type II per MIL-A-8625." },
  ],
});

const makeOrder = (priority: "Critical Path" | "Standard" | "High Priority") => ({
  id: uuidv4(),
  orderNumber: `MO${Math.floor(10000000000 + Math.random() * 90000000000)}`,
  priority,
  dueDate: "DD/MM/YYYY",
  tag: "#Tag",
  part: "Lorem Ipsum",
  partNumber: "Lorem Ipsum",
  releaseStatus: "Lorem Ipsum",
  drawingNumber: "Lorem Ipsum",
  flightArticle: "Lorem Ipsum",
  estimatedShipping: "DD/MM/YYYY",
  material: "Lorem Ipsum",
  materialStockSize: "Lorem Ipsum",
  surfaceTreatment: "Lorem Ipsum",
  machine: "Lorem Ipsum",
  files: makeFiles(),
});

export const initialBoard: Board = {
  lastViewed: {
    id: "lastViewed",
    name: "Last viewed",
    orders: [
      makeOrder("Critical Path"),
      makeOrder("Standard"),
      makeOrder("Critical Path"),
      makeOrder("Standard"),
    ],
  },
  toDo: {
    id: "toDo",
    name: "To Do",
    orders: [
      makeOrder("Critical Path"),
      makeOrder("Standard"),
      makeOrder("High Priority"),
      makeOrder("Standard"),
    ],
  },
  inProgress: {
    id: "inProgress",
    name: "In Progress",
    orders: [
      makeOrder("Critical Path"),
      makeOrder("High Priority"),
      makeOrder("Critical Path"),
      makeOrder("Standard"),
    ],
  },
  inReview: {
    id: "inReview",
    name: "In Review",
    orders: [
      makeOrder("Standard"),
      makeOrder("Standard"),
      makeOrder("Critical Path"),
      makeOrder("Standard"),
    ],
  },
  done: {
    id: "done",
    name: "Done",
    orders: [
      makeOrder("Critical Path"),
      makeOrder("Standard"),
      makeOrder("Standard"),
      makeOrder("Standard"),
    ],
  },
};
