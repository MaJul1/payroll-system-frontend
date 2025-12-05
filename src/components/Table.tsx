import { Table as BootstrapTable, Button } from "react-bootstrap";

export type ColumnType = {
  key: string;
  label: string;
};

type Props = {
  columns: ColumnType[];
  data: any[];
  keyField: string;
  onRowClick?: (row: any) => void;
  onRowEdit?: (row: any) => void;
  onRowDelete?: (row: any) => void;
  onRowArchive?: (row: any) => void;
  onRowView?: (row: any) => void;
};

const Table = ({
  columns,
  data,
  keyField,
  onRowClick,
  onRowDelete,
  onRowArchive,
  onRowView,
  onRowEdit,
}: Props) => {
  const style = onRowClick && { cursor: "pointer" };
  const isButtonAvailable = 
    onRowClick !== undefined || 
    onRowDelete !== undefined || 
    onRowArchive !== undefined || 
    onRowView !== undefined;

  return (
    <>
      <BootstrapTable
        size="sm"
        bordered
        hover={onRowClick != undefined}
        style={style}
      >
        <thead>
          <tr>
            {columns.map((item) => (
              <th key={item.key}>{item.label}</th>
            ))}
            {(onRowDelete != undefined ||
              onRowEdit != undefined ||
              onRowArchive != undefined ||
              onRowView != undefined) && <th key="actions">Action</th>}
          </tr>
        </thead>
        <tbody>
          {data == undefined || data.length == 0 && (
            <tr>
              <td colSpan={isButtonAvailable ? columns.length + 1 : columns.length} className="text-center">
                No data found
              </td>
            </tr>
          )}
          {data.map((row) => (
            <tr key={row[keyField]} onClick={() => onRowClick?.(row)}>
              {columns.map((col) => (
                <td key={col.key}>{row[col.key]}</td>
              ))}
              {(onRowDelete != undefined ||
                onRowEdit != undefined ||
                onRowArchive != undefined ||
                onRowView != undefined) && (
                <td>
                  {onRowView != undefined && (
                    <Button
                      variant="primary"
                      onClick={() => onRowView?.(row)}
                      size="sm"
                      className="me-1"
                    >
                      <i className="bi bi-eye"></i>
                    </Button>
                  )}
                  {onRowEdit != undefined && (
                    <Button
                      variant="primary"
                      onClick={() => onRowEdit?.(row)}
                      size="sm"
                      className="me-1"
                    >
                      <i className="bi bi-pencil-square"></i>
                    </Button>
                  )}
                  {onRowDelete != undefined && (
                    <Button
                      variant="danger"
                      onClick={() => onRowDelete?.(row)}
                      size="sm"
                      className="me-1"
                    >
                      <i className="bi bi-trash"></i>
                    </Button>
                  )}
                  {onRowArchive != undefined && (
                    <Button
                      variant="success"
                      onClick={() => onRowArchive?.(row)}
                      size="sm"
                      className="me-1"
                    >
                      <i className="bi bi-archive"></i>
                    </Button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </BootstrapTable>
    </>
  );
};

export default Table;
