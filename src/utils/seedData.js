import { subDays, format } from 'date-fns'

function d(daysAgo) {
  return format(subDays(new Date(), daysAgo), 'yyyy-MM-dd')
}

export const seedStock = [
  { id: 'st-1', name: 'Hạt Cà Phê Arabica', category: 'Cà Phê', unit: 'kg', quantity: 8.5, minQuantity: 3, costPerUnit: 180000, supplier: 'Dalat Roasters', lastUpdated: new Date().toISOString() },
  { id: 'st-2', name: 'Sữa Tươi', category: 'Sữa', unit: 'lít', quantity: 12, minQuantity: 5, costPerUnit: 28000, supplier: 'Vinamilk', lastUpdated: new Date().toISOString() },
  { id: 'st-3', name: 'Sữa Đặc', category: 'Sữa', unit: 'lon', quantity: 24, minQuantity: 10, costPerUnit: 15000, supplier: 'Ngọc Huệ', lastUpdated: new Date().toISOString() },
  { id: 'st-4', name: 'Đường Trắng', category: 'Nguyên Liệu', unit: 'kg', quantity: 5, minQuantity: 2, costPerUnit: 22000, supplier: 'Siêu thị', lastUpdated: new Date().toISOString() },
  { id: 'st-5', name: 'Siro Caramel', category: 'Siro', unit: 'chai', quantity: 2, minQuantity: 2, costPerUnit: 85000, supplier: 'Monin', lastUpdated: new Date().toISOString() },
  { id: 'st-6', name: 'Bột Matcha', category: 'Bột', unit: 'kg', quantity: 0.8, minQuantity: 1, costPerUnit: 450000, supplier: 'Nhật Bản Import', lastUpdated: new Date().toISOString() },
  { id: 'st-7', name: 'Kem Whipping', category: 'Sữa', unit: 'hộp', quantity: 6, minQuantity: 3, costPerUnit: 55000, supplier: 'Anchor', lastUpdated: new Date().toISOString() },
  { id: 'st-8', name: 'Trà Đen Assam', category: 'Trà', unit: 'gói', quantity: 15, minQuantity: 5, costPerUnit: 12000, supplier: 'Ahmad Tea', lastUpdated: new Date().toISOString() },
  { id: 'st-9', name: 'Cốc Giấy 16oz', category: 'Bao Bì', unit: 'cái', quantity: 200, minQuantity: 100, costPerUnit: 1200, supplier: 'Tân Tiến', lastUpdated: new Date().toISOString() },
  { id: 'st-10', name: 'Ống Hút', category: 'Bao Bì', unit: 'cái', quantity: 450, minQuantity: 200, costPerUnit: 300, supplier: 'Tân Tiến', lastUpdated: new Date().toISOString() },
]

export const seedRecipes = [
  {
    id: 'rc-1',
    name: 'Cà Phê Sữa Nóng',
    category: 'Cà Phê Nóng',
    sellingPrice: 35000,
    ingredients: [
      { stockId: 'st-1', name: 'Hạt Cà Phê Arabica', quantity: 0.018, unit: 'kg' },
      { stockId: 'st-3', name: 'Sữa Đặc', quantity: 0.5, unit: 'lon' },
    ],
    instructions: 'Pha espresso double shot. Cho sữa đặc vào ly, rót cà phê lên. Khuấy đều.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rc-2',
    name: 'Caramel Latte',
    category: 'Cà Phê Nóng',
    sellingPrice: 55000,
    ingredients: [
      { stockId: 'st-1', name: 'Hạt Cà Phê Arabica', quantity: 0.018, unit: 'kg' },
      { stockId: 'st-2', name: 'Sữa Tươi', quantity: 0.2, unit: 'lít' },
      { stockId: 'st-5', name: 'Siro Caramel', quantity: 0.02, unit: 'chai' },
    ],
    instructions: 'Pull double espresso. Đánh bọt sữa ở 65°C. Rót caramel, sữa, espresso theo thứ tự. Trang trí caramel drizzle.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rc-3',
    name: 'Matcha Latte',
    category: 'Đặc Biệt',
    sellingPrice: 65000,
    ingredients: [
      { stockId: 'st-6', name: 'Bột Matcha', quantity: 0.008, unit: 'kg' },
      { stockId: 'st-2', name: 'Sữa Tươi', quantity: 0.25, unit: 'lít' },
      { stockId: 'st-4', name: 'Đường Trắng', quantity: 0.01, unit: 'kg' },
    ],
    instructions: 'Hòa bột matcha với 30ml nước nóng. Đánh bọt sữa. Rót matcha vào ly, thêm sữa bọt.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rc-4',
    name: 'Hồng Trà Sữa',
    category: 'Trà Sữa',
    sellingPrice: 45000,
    ingredients: [
      { stockId: 'st-8', name: 'Trà Đen Assam', quantity: 0.5, unit: 'gói' },
      { stockId: 'st-2', name: 'Sữa Tươi', quantity: 0.15, unit: 'lít' },
      { stockId: 'st-4', name: 'Đường Trắng', quantity: 0.01, unit: 'kg' },
    ],
    instructions: 'Pha trà đặc với 100ml nước sôi 3 phút. Thêm đường, sữa tươi. Có thể thêm trân châu.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rc-5',
    name: 'Cà Phê Đen Đá',
    category: 'Cà Phê Đá',
    sellingPrice: 30000,
    ingredients: [
      { stockId: 'st-1', name: 'Hạt Cà Phê Arabica', quantity: 0.018, unit: 'kg' },
    ],
    instructions: 'Pha espresso double shot. Cho đá vào ly. Rót cà phê lên đá.',
    createdAt: new Date().toISOString(),
  },
]

export const seedEmployees = [
  {
    id: 'em-1',
    name: 'Nguyễn Thị Lan',
    role: 'Trưởng Ca',
    phone: '0901 234 567',
    email: 'lan.nguyen@cafe.vn',
    startDate: '2024-01-10',
    active: true,
    shifts: [
      { id: 'sh-1', date: d(0), startTime: '07:00', endTime: '15:00', note: 'Ca sáng' },
      { id: 'sh-2', date: d(1), startTime: '07:00', endTime: '15:00', note: '' },
    ],
    tasks: [
      { id: 'tk-1', title: 'Kiểm tra máy espresso buổi sáng', dueDate: d(0), status: 'completed', priority: 'high' },
      { id: 'tk-2', title: 'Đặt hàng nguyên liệu tuần tới', dueDate: d(2), status: 'pending', priority: 'medium' },
    ],
  },
  {
    id: 'em-2',
    name: 'Trần Minh Khoa',
    role: 'Barista',
    phone: '0912 345 678',
    email: 'khoa.tran@cafe.vn',
    startDate: '2024-03-15',
    active: true,
    shifts: [
      { id: 'sh-3', date: d(0), startTime: '15:00', endTime: '22:00', note: 'Ca chiều' },
      { id: 'sh-4', date: d(1), startTime: '15:00', endTime: '22:00', note: '' },
    ],
    tasks: [
      { id: 'tk-3', title: 'Vệ sinh máy xay cà phê', dueDate: d(0), status: 'pending', priority: 'high' },
    ],
  },
  {
    id: 'em-3',
    name: 'Lê Thị Hoa',
    role: 'Thu Ngân',
    phone: '0923 456 789',
    email: 'hoa.le@cafe.vn',
    startDate: '2024-06-01',
    active: true,
    shifts: [
      { id: 'sh-5', date: d(0), startTime: '09:00', endTime: '17:00', note: '' },
    ],
    tasks: [
      { id: 'tk-4', title: 'Cập nhật báo cáo doanh thu tuần', dueDate: d(3), status: 'pending', priority: 'low' },
    ],
  },
]

function makeOrder(id, daysAgo, items) {
  const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0)
  return {
    id,
    date: d(daysAgo),
    items,
    totalAmount: total,
    paymentMethod: ['cash', 'transfer', 'card'][Math.floor(Math.random() * 3)],
    notes: '',
    createdAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
  }
}

export const seedOrders = [
  makeOrder('or-01', 0, [{ name: 'Cà Phê Sữa Nóng', quantity: 2, unitPrice: 35000, recipeId: 'rc-1' }, { name: 'Caramel Latte', quantity: 1, unitPrice: 55000, recipeId: 'rc-2' }]),
  makeOrder('or-02', 0, [{ name: 'Matcha Latte', quantity: 1, unitPrice: 65000, recipeId: 'rc-3' }, { name: 'Hồng Trà Sữa', quantity: 2, unitPrice: 45000, recipeId: 'rc-4' }]),
  makeOrder('or-03', 0, [{ name: 'Cà Phê Đen Đá', quantity: 3, unitPrice: 30000, recipeId: 'rc-5' }]),
  makeOrder('or-04', 1, [{ name: 'Caramel Latte', quantity: 2, unitPrice: 55000, recipeId: 'rc-2' }, { name: 'Matcha Latte', quantity: 1, unitPrice: 65000, recipeId: 'rc-3' }]),
  makeOrder('or-05', 1, [{ name: 'Cà Phê Sữa Nóng', quantity: 4, unitPrice: 35000, recipeId: 'rc-1' }]),
  makeOrder('or-06', 1, [{ name: 'Hồng Trà Sữa', quantity: 2, unitPrice: 45000, recipeId: 'rc-4' }, { name: 'Cà Phê Đen Đá', quantity: 1, unitPrice: 30000, recipeId: 'rc-5' }]),
  makeOrder('or-07', 2, [{ name: 'Cà Phê Sữa Nóng', quantity: 3, unitPrice: 35000 }, { name: 'Caramel Latte', quantity: 2, unitPrice: 55000 }]),
  makeOrder('or-08', 2, [{ name: 'Matcha Latte', quantity: 2, unitPrice: 65000 }]),
  makeOrder('or-09', 3, [{ name: 'Cà Phê Đen Đá', quantity: 5, unitPrice: 30000 }, { name: 'Hồng Trà Sữa', quantity: 3, unitPrice: 45000 }]),
  makeOrder('or-10', 3, [{ name: 'Caramel Latte', quantity: 1, unitPrice: 55000 }, { name: 'Matcha Latte', quantity: 2, unitPrice: 65000 }]),
  makeOrder('or-11', 4, [{ name: 'Cà Phê Sữa Nóng', quantity: 6, unitPrice: 35000 }]),
  makeOrder('or-12', 4, [{ name: 'Hồng Trà Sữa', quantity: 4, unitPrice: 45000 }, { name: 'Caramel Latte', quantity: 1, unitPrice: 55000 }]),
  makeOrder('or-13', 5, [{ name: 'Cà Phê Đen Đá', quantity: 4, unitPrice: 30000 }, { name: 'Matcha Latte', quantity: 1, unitPrice: 65000 }]),
  makeOrder('or-14', 5, [{ name: 'Cà Phê Sữa Nóng', quantity: 2, unitPrice: 35000 }, { name: 'Hồng Trà Sữa', quantity: 3, unitPrice: 45000 }]),
  makeOrder('or-15', 6, [{ name: 'Caramel Latte', quantity: 3, unitPrice: 55000 }, { name: 'Cà Phê Đen Đá', quantity: 2, unitPrice: 30000 }]),
]
