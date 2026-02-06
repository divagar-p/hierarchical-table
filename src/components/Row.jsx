export default function Row({
  row,
  depth,
  inputs,
  onInput,
  onPercent,
  onValue
}) {
  const variance =
    row.originalValue === 0
      ? 0
      : (((row.value - row.originalValue) / row.originalValue) * 100).toFixed(2);

  return (
    <>
      <tr>
        <td style={{ paddingLeft: depth * 20 }}>
          {row.children ? row.label : `-- ${row.label}`}
        </td>

        <td>{row.value}</td>

        <td>
          <input
            type="number"
            value={inputs[row.id] ?? ""}
            onChange={(e) => onInput(row.id, e.target.value)}
          />
        </td>

        <td>
          <button onClick={() => onPercent(row.id)}>button 1</button>
        </td>

        <td>
          <button onClick={() => onValue(row.id)}>button 2</button>
        </td>

        <td>{variance}%</td>
      </tr>

      {row.children?.map((child) => (
        <Row
          key={child.id}
          row={child}
          depth={depth + 1}
          inputs={inputs}
          onInput={onInput}
          onPercent={onPercent}
          onValue={onValue}
        />
      ))}
    </>
  );
}
