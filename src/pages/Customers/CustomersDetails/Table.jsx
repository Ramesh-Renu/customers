import { classNames } from "@euroland/libs";
import React, { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";

export default function Table({
  columns,
  columnData,
  className,
  setFilter,
  globalFilter,
}) {
  /** TANSTACK COLUMN DATA'S */
  const table = useReactTable({
    data: columnData,
    columns,
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className={classNames("comman-table ", className)}>
      <div className="table-container">
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup, i) => (
              <tr key={i}>
                {headerGroup?.headers.map((header, ind) => (
                  <th
                    key={ind}
                    colSpan={header?.colSpan}
                    className={
                      header?.column?.columnDef?.header !== null
                        ? (header?.column?.columnDef?.header)
                            .replaceAll(" ", "-")
                            .toLowerCase()
                        : ""
                    }
                  >
                    {header?.isPlaceholder
                      ? null
                      : flexRender(
                          header?.column?.columnDef?.header,
                          header?.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, i) => (
              <tr key={i}>
                {row.getVisibleCells().map((cell, ind) => (
                  <td
                    key={ind}
                    // onClick={() => setData(cell.row.original.regId)}
                    id={cell.row.original.regId}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
