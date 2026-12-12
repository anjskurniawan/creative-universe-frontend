import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./InformationTable.module.css";

const tableStyle = style({ font: "body-sm", color: "neutral" });
const bodyStyle = style({ backgroundColor: "base" });

export interface InformationTableColumn {
  id: string;
  label: string;
  align?: "start" | "center";
  isAction?: boolean;
}

export interface InformationTableGroup {
  label: string;
  columns: InformationTableColumn[];
}

export interface InformationTableRow {
  id: string;
  cells: Record<string, ReactNode>;
}

type InformationTableProps = { rows: InformationTableRow[]; label: string; showGroupLabels?: boolean; hideHeader?: boolean; showMobileLabels?: boolean } & (
  | { columns: InformationTableColumn[]; groups?: never }
  | { groups: InformationTableGroup[]; columns?: never }
);

export function InformationTable({ columns, groups, rows, label, showGroupLabels = true, hideHeader = false, showMobileLabels = false }: InformationTableProps) {
  const leafColumns = groups ? groups.flatMap(group => group.columns) : columns;
  function renderColumn(column: InformationTableColumn) {
    const className = column.id === leafColumns[0]?.id ? css.itemColumn : column.id === leafColumns[leafColumns.length - 1]?.id ? css.actionColumn : undefined;
    return <col key={column.id} className={className} />;
  }
  return (
    <div className={css.container}>
    <table className={`${css.table} ${groups && showGroupLabels ? css.grouped : ""} ${tableStyle}`} aria-label={label}>
      {groups ? groups.map(group => <colgroup key={group.label}>{group.columns.map(renderColumn)}</colgroup>) : <colgroup>{leafColumns.map(renderColumn)}</colgroup>}
      <thead className={hideHeader ? css.hiddenHeader : undefined}>{groups && showGroupLabels ? <>
        <tr>{groups.map(group => <th key={group.label} data-align={group.columns.length === 1 ? group.columns[0].align : undefined} scope={group.columns.length > 1 ? "colgroup" : "col"} colSpan={group.columns.length} rowSpan={group.columns.length === 1 ? 2 : undefined}>{group.label}</th>)}</tr>
        <tr>{groups.flatMap(group => group.columns.length > 1 ? group.columns.map(column => <th key={column.id} data-align={column.align} scope="col">{column.label}</th>) : [])}</tr>
      </> : <tr>{leafColumns.map(column => <th key={column.id} data-align={column.align} scope="col">{column.label}</th>)}</tr>}</thead>
      <tbody className={bodyStyle}>
        {rows.map(row => <tr key={row.id}>{leafColumns.map(column => <td key={column.id} data-align={column.align} data-action={column.isAction ? "" : undefined} data-label={showMobileLabels ? column.label : undefined}>{row.cells[column.id]}</td>)}</tr>)}
      </tbody>
    </table>
    </div>
  );
}
