import Row from "./Row";

export default function Table({ rows, inputs, onInput, onPercent, onValue }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Label</th>
          <th>Value</th>
          <th>Input</th>
          <th>Allocation %</th>
          <th>Allocation Val</th>
          <th>Variance %</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <Row
            key={row.id}
            row={row}
            depth={0}
            inputs={inputs}
            onInput={onInput}
            onPercent={onPercent}
            onValue={onValue}
          />
        ))}
      </tbody>
    </table>
  );
}
