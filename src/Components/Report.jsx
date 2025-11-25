import { useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getSortedRowModel,
  getFilteredRowModel,
  getGroupedRowModel,
  getExpandedRowModel,
} from "@tanstack/react-table";
import { MOCK_DATA } from "../data/MOCK_DATA";
import {
  BsSearch,
  BsChevronDown,
  BsChevronRight,
  BsArrowUp,
  BsArrowDown,
  BsArrowCounterclockwise,
} from "react-icons/bs";

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("id", {
    header: "ID",
    cell: (info) => info.getValue(),
    size: 50,
  }),
  columnHelper.accessor("first_name", {
    header: "First Name",
    cell: (info) => info.getValue(),
    size: 120,
  }),
  columnHelper.accessor("last_name", {
    header: "Last Name",
    cell: (info) => info.getValue(),
    size: 120,
  }),
  columnHelper.accessor("email", {
    header: "Email",
    cell: (info) => info.getValue(),
    size: 250,
    minSize: 200,
  }),
  columnHelper.accessor("department", {
    header: "Department",
    cell: (info) => info.getValue(),
    size: 200,
  }),
  columnHelper.accessor("salary", {
    header: "Salary",
    cell: (info) => `$${info.getValue().toLocaleString()}`,
    // UI Footer (Grand Total)
    footer: (info) => {
      const total = info.table
        .getFilteredRowModel()
        .rows.reduce((sum, row) => sum + row.getValue("salary"), 0);
      return (
        <div className="fw-bold text-success">
          Total: ${total.toLocaleString()}
        </div>
      );
    },
  }),
];

const Report = () => {
  // State Management
  const [globalFilter, setGlobalFilter] = useState("");
  const [grouping, setGrouping] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: MOCK_DATA,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    state: {
      globalFilter,
      grouping,
      columnVisibility,
    },
    onGlobalFilterChange: setGlobalFilter,
    onGroupingChange: setGrouping,
    onColumnVisibilityChange: setColumnVisibility,
    groupedColumnMode: false,
    columnResizeMode: "onChange",
    initialState: {
      expanded: true, // Default all groups to open
    },
  });

  const resetTable = () => {
    setGlobalFilter("");
    setGrouping([]);
    setColumnVisibility({});
    table.resetSorting();
    table.resetExpanded();
    table.resetColumnSizing();
  };

  return (
    <div
      className="d-flex flex-column flex-grow-1 py-2 px-3"
      style={{ minHeight: 0 }}
    >
      {/* --- Controls --- */}
      <div className="d-flex align-items-end mb-3">
        {/* Search */}
        <div className="mb-0">
          <div className="input-group input-group-sm me-2">
            <span className="input-group-text bg-light text-secondary">
              <BsSearch />
            </span>
            <input
              type="text"
              className="form-control"
              id="search-input"
              placeholder="Search records..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
            />
          </div>
        </div>

        {/* Filter Options */}
        <div className="dropdown ms-2">
          <button
            className="btn btn-sm btn-outline-secondary dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            data-bs-auto-close="outside"
            aria-expanded="false"
          >
            Filter Options
          </button>
          <ul className="dropdown-menu">
            {table.getAllLeafColumns().map((column) => (
              <li key={column.id}>
                <div className="dropdown-item-text">
                  <div className="form-check">
                    <input
                      className="form-check-input cursor-pointer"
                      type="checkbox"
                      checked={column.getIsVisible()}
                      id={column.id}
                      onChange={column.getToggleVisibilityHandler()}
                    />
                    <label
                      className="form-check-label cursor-pointer"
                      htmlFor={column.id}
                    >
                      {column.columnDef.header}
                    </label>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Group By */}
        <div className="dropdown ms-2">
          <button
            className="btn btn-sm btn-outline-secondary dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            data-bs-auto-close="outside"
            aria-expanded="false"
          >
            Group By
          </button>
          <ul className="dropdown-menu">
            {table.getAllLeafColumns().map((column) => (
              <li key={column.id}>
                <div className="dropdown-item-text">
                  <div className="form-check">
                    <input
                      className="form-check-input cursor-pointer"
                      type="checkbox"
                      checked={column.getIsGrouped()}
                      onChange={column.getToggleGroupingHandler()}
                      id={`group-${column.id}`}
                    />
                    <label
                      className="form-check-label cursor-pointer"
                      htmlFor={`group-${column.id}`}
                    >
                      {column.columnDef.header}
                    </label>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Reset Button */}
        <button
          className="btn btn-sm btn-outline-secondary ms-2"
          onClick={resetTable}
          title="Reset View"
        >
          <BsArrowCounterclockwise />
        </button>
      </div>

      {/* --- TABLE --- */}
      <div className="overflow-auto flex-grow-1" style={{ minHeight: 0 }}>
        <table
          className="table table-bordered table-striped table-hover table-sm"
          style={{
            tableLayout: "fixed",
            width: table.getTotalSize(),
          }}
        >
          <thead className="table-head-primary-app">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    scope="col"
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer user-select-none"
                    style={{
                      width: header.getSize(),
                      position: "relative",
                    }}
                  >
                    <div className="d-flex align-items-center gap-2">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getIsSorted() === "asc" && (
                        <BsArrowUp className="text-info" />
                      )}
                      {header.column.getIsSorted() === "desc" && (
                        <BsArrowDown className="text-info" />
                      )}
                    </div>

                    {/* RESIZER */}
                    <div
                      {...{
                        onMouseDown: header.getResizeHandler(),
                        onTouchStart: header.getResizeHandler(),
                        className: `resizer ${
                          header.column.getIsResizing() ? "isResizing" : ""
                        }`,
                        onClick: (e) => e.stopPropagation(),
                      }}
                    />
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody className="table-group-divider">
            {table.getRowModel().rows.map((row) => {
              // --- RENDER GROUP ROW ---
              if (row.getIsGrouped()) {
                const groupingId = row.groupingColumnId;
                if (!groupingId) return null;

                const groupSalary = row.leafRows.reduce(
                  (sum, item) => sum + (item.original.salary || 0),
                  0
                );

                let groupValue = "Unknown";
                if (row.leafRows && row.leafRows.length > 0) {
                  groupValue = row.leafRows[0].original[groupingId];
                }
                const groupColumn = table.getColumn(groupingId);
                const groupHeader = groupColumn?.columnDef.header ?? groupingId;

                return (
                  <tr key={row.id} className="table-light fw-bold">
                    {row.getVisibleCells().map((cell, index) => {
                      // CASE A: Subtotal
                      if (cell.column.id === "salary") {
                        return (
                          <td key={cell.id} className="text-success">
                            ${groupSalary.toLocaleString()}
                          </td>
                        );
                      }
                      // CASE B: Label & Expander
                      if (index === 0) {
                        return (
                          <td
                            key={cell.id}
                            style={{
                              paddingLeft: `${row.depth * 20}px`,
                            }}
                          >
                            <div className="d-flex align-items-center">
                              <button
                                className="btn btn-sm btn-link text-decoration-none p-0 me-2 text-dark"
                                onClick={row.getToggleExpandedHandler()}
                                style={{ cursor: "pointer" }}
                              >
                                {row.getIsExpanded() ? (
                                  <BsChevronDown size={18} />
                                ) : (
                                  <BsChevronRight size={18} />
                                )}
                              </button>
                              <span>
                                <span className="text-muted fw-normal">
                                  {groupHeader}:
                                </span>{" "}
                                {`${groupValue}`}
                                <span className="badge bg-secondary ms-2 rounded-pill">
                                  {row.subRows.length}
                                </span>
                              </span>
                            </div>
                          </td>
                        );
                      }
                      // CASE C: Empty
                      return <td key={cell.id}></td>;
                    })}
                  </tr>
                );
              }

              // --- RENDER STANDARD ROW ---
              return (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell, index) => {
                    const indentStyle =
                      index === 0 ? { paddingLeft: `${row.depth * 20}px` } : {};
                    return (
                      <td key={cell.id} style={indentStyle}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>

          <tfoot className="table-secondary">
            {table.getFooterGroups().map((footerGroup) => (
              <tr key={footerGroup.id}>
                {footerGroup.headers.map((header) => (
                  <td key={header.id} className="fw-bold">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.footer,
                          header.getContext()
                        )}
                  </td>
                ))}
              </tr>
            ))}
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default Report;
