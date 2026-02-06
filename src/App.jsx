import { useState } from "react";
import { initialData } from "./data/initialData";
import Table from "./components/Table";
import { recalcTotals, attachOriginals, round } from "./utils/treeUtils";

export default function App() {
  const [rows, setRows] = useState(() => {
    const clone = structuredClone(initialData.rows);
    clone.forEach(recalcTotals);
    clone.forEach(attachOriginals);
    return clone;
  });

  const [inputs, setInputs] = useState({});

  const updateTree = (id, type) => {
    const clone = structuredClone(rows);

    const walk = (node) => {
      if (node.id === id) {
        const input = Number(inputs[id]);

        if (!Number.isFinite(input)) return true;

        if (type === "percent") {
          node.value = round(node.value + (node.value * input) / 100);
          return true;
        }

        if (node.children?.length) {
          const total = node.children.reduce((s, c) => s + c.value, 0);

          node.children.forEach((child) => {
            const ratio = child.value / total;
            child.value = round(input * ratio);
          });

          node.value = input;
          return true;
        }

        node.value = round(input);
        return true;
      }

      return node.children?.some(walk);
    };

    clone.forEach(walk);
    clone.forEach(recalcTotals);
    setRows(clone);
  };

  return (
    <div className="container">
      <h2>Hierarchical Allocation Table</h2>

      <Table
        rows={rows}
        inputs={inputs}
        onInput={(id, v) =>
          setInputs((prev) => ({ ...prev, [id]: v }))
        }
        onPercent={(id) => updateTree(id, "percent")}
        onValue={(id) => updateTree(id, "value")}
      />
    </div>
  );
}
