import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { DataGrid, type DataGridColumn, Badge } from '@structa/ui-react';

// ── Sample data ────────────────────────────────────────────────────────────────

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'draft' | 'archived';
  lastUpdated: string;
}

const CATEGORIES = ['Electronics', 'Clothing', 'Food & Beverage', 'Office Supplies', 'Furniture'];
const STATUSES = ['active', 'draft', 'archived'] as const;

const PRODUCTS: Product[] = Array.from({ length: 40 }, (_, i) => ({
  id: String(i + 1),
  sku: `SKU-${String(i + 1001).padStart(4, '0')}`,
  name: [
    'Wireless Keyboard', 'Ergonomic Chair', 'Standing Desk', 'USB-C Hub', 'Monitor Arm',
    'Noise Cancelling Headphones', 'Mechanical Keyboard', 'Laptop Stand', 'Cable Organiser', 'Desk Lamp',
  ][i % 10],
  category: CATEGORIES[i % 5],
  price: parseFloat((19.99 + i * 12.5).toFixed(2)),
  stock: (i * 7) % 200,
  status: STATUSES[i % 3],
  lastUpdated: new Date(2024, i % 12, (i % 28) + 1).toLocaleDateString(),
}));

// ── Column definitions ─────────────────────────────────────────────────────────

const COLUMNS: DataGridColumn<Product>[] = [
  {
    key: 'sku',
    header: 'SKU',
    width: 120,
    editable: false,
    format: (v) => String(v),
  },
  {
    key: 'name',
    header: 'Product Name',
    width: 220,
    editable: true,
    type: 'text',
    sortable: true,
    validate: (v) => (!v || String(v).trim() === '' ? 'Name is required' : null),
  },
  {
    key: 'category',
    header: 'Category',
    width: 160,
    editable: true,
    type: 'select',
    sortable: true,
    options: CATEGORIES.map((c) => ({ label: c, value: c })),
  },
  {
    key: 'price',
    header: 'Price',
    width: 100,
    align: 'right',
    editable: true,
    type: 'number',
    sortable: true,
    format: (v) => `$${Number(v).toFixed(2)}`,
    validate: (v) => (Number(v) < 0 ? 'Price must be ≥ 0' : null),
  },
  {
    key: 'stock',
    header: 'Stock',
    width: 90,
    align: 'right',
    editable: true,
    type: 'number',
    sortable: true,
    validate: (v) => (Number(v) < 0 ? 'Stock must be ≥ 0' : null),
  },
  {
    key: 'status',
    header: 'Status',
    width: 120,
    editable: true,
    type: 'select',
    sortable: true,
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Draft', value: 'draft' },
      { label: 'Archived', value: 'archived' },
    ],
    render: (v) => (
      <Badge
        pill
        variant={v === 'active' ? 'success' : v === 'draft' ? 'warning' : 'secondary'}
        style={{ margin: '0 12px' }}
      >
        {String(v)}
      </Badge>
    ),
  },
  {
    key: 'lastUpdated',
    header: 'Last Updated',
    width: 130,
    editable: false,
    sortable: true,
  },
];

// ── Meta ───────────────────────────────────────────────────────────────────────

const meta: Meta<typeof DataGrid> = {
  title: 'Data Display/DataGrid',
  component: DataGrid,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**DataGrid** is a spreadsheet-like editing component for enterprise use cases.

### Features
- **Inline cell editing** — double-click or press Enter/F2 to edit any editable cell
- **Cell types** — text, number, date, select dropdown, boolean checkbox
- **Keyboard navigation** — Arrow keys, Tab, Enter, Escape, Home/End
- **Multi-cell selection** — Shift+Arrow to select ranges, Ctrl/Cmd+A to select all
- **Copy/Paste** — Ctrl+C copies selection as TSV; paste TSV data from Excel or Google Sheets
- **Column resize** — drag column header edges to resize
- **Row reorder** — drag rows via the handle (when \`reorderableRows\` is enabled)
- **Sorting** — click column headers
- **Validation** — per-column validate function; error cells show red indicator
- **CSV export** — exports current data as a downloadable CSV
- **Row selection** — checkbox-based multi-select
- **Sticky header** — scrollable body with fixed header
- **Pinned columns** — freeze left/right columns while scrolling

### Spreadsheet paste
Select a cell, then paste TSV content copied from Excel or Google Sheets.
The data populates from the active cell position downward and rightward.
        `,
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof DataGrid>;

// ── Stories ────────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Basic (read-only display)',
  render: () => (
    <DataGrid<Product>
      columns={COLUMNS}
      data={PRODUCTS.slice(0, 8)}
      rowKey="id"
      sortable
      maxHeight="400px"
    />
  ),
};

export const InlineEditing: Story = {
  name: 'Inline Editing',
  render: () => {
    const [data, setData] = useState(PRODUCTS.slice(0, 12));
    return (
      <div>
        <p style={{ marginBottom: 12, fontSize: 13, color: '#64748b' }}>
          Double-click a cell to edit. Tab / Shift+Tab to move between cells. Paste TSV from Excel or Google Sheets.
        </p>
        <DataGrid<Product>
          columns={COLUMNS}
          data={data}
          rowKey="id"
          sortable
          resizableColumns
          onChange={setData}
          exportable
          exportFilename="products"
          pasteable
          maxHeight="480px"
        />
        <details style={{ marginTop: 12 }}>
          <summary style={{ fontSize: 13, cursor: 'pointer', color: '#64748b' }}>View current data (JSON)</summary>
          <pre style={{ fontSize: 11, marginTop: 8, padding: 12, background: '#f8fafc', borderRadius: 6, overflow: 'auto' }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </details>
      </div>
    );
  },
};

export const WithSelection: Story = {
  name: 'Row Selection + Bulk Actions',
  render: () => {
    const [data, setData] = useState(PRODUCTS.slice(0, 15));
    const [selected, setSelected] = useState<string[]>([]);

    function deleteSelected() {
      setData((d) => d.filter((r) => !selected.includes(r.id)));
      setSelected([]);
    }

    return (
      <div>
        <DataGrid<Product>
          columns={COLUMNS}
          data={data}
          rowKey="id"
          sortable
          selectable
          selectedKeys={selected}
          onSelectionChange={setSelected}
          exportable
          exportFilename="products"
          onChange={setData}
          maxHeight="480px"
          toolbar={
            selected.length > 0 ? (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 13, color: '#64748b' }}>{selected.length} row(s) selected</span>
                <button
                  className="av-btn av-btn-danger av-btn-sm"
                  onClick={deleteSelected}
                >
                  Delete selected
                </button>
                <button
                  className="av-btn av-btn-ghost av-btn-sm"
                  onClick={() => setSelected([])}
                >
                  Clear
                </button>
              </div>
            ) : undefined
          }
        />
      </div>
    );
  },
};

export const RowReorder: Story = {
  name: 'Drag to Reorder Rows',
  render: () => {
    const [data, setData] = useState(PRODUCTS.slice(0, 8));
    return (
      <DataGrid<Product>
        columns={COLUMNS}
        data={data}
        rowKey="id"
        reorderableRows
        onChange={setData}
        maxHeight="400px"
      />
    );
  },
};

export const LargeDataset: Story = {
  name: 'Large Dataset (40 rows, paginated)',
  render: () => {
    const [data, setData] = useState(PRODUCTS);
    return (
      <DataGrid<Product>
        columns={COLUMNS}
        data={data}
        rowKey="id"
        sortable
        selectable
        resizableColumns
        onChange={setData}
        exportable
        exportFilename="products-full"
        pasteable
        pageSize={10}
        maxHeight="500px"
      />
    );
  },
};

export const CompactDensity: Story = {
  name: 'Compact Density',
  render: () => (
    <DataGrid<Product>
      columns={COLUMNS}
      data={PRODUCTS.slice(0, 12)}
      rowKey="id"
      sortable
      compact
      maxHeight="380px"
    />
  ),
};

export const Loading: Story = {
  render: () => (
    <DataGrid columns={COLUMNS} data={[]} loading maxHeight="300px" />
  ),
};

export const Empty: Story = {
  render: () => (
    <DataGrid
      columns={COLUMNS}
      data={[]}
      emptyText="No products found. Import or add products to get started."
      maxHeight="300px"
    />
  ),
};
