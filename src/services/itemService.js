let items = [
  {
    id: 1,
    name: 'Black Backpack',
    description: 'Black bag with a blue notebook inside',
    location: 'Main Library',
    type: 'lost',
    status: 'open',
    dateReported: '2026-12-10',
    category: 'bag',
  },
  {
    id: 2,
    name: 'Student ID Holder',
    description: 'Clear plastic holder with a red lanyard',
    location: 'Engineering Building',
    type: 'found',
    status: 'open',
    dateReported: '2026-12-11',
    category: 'id',
  },
  {
    id: 3,
    name: 'USB-C Charger',
    description: 'White 65W laptop charger with a small scratch',
    location: 'Cafeteria',
    type: 'lost',
    status: 'claimed',
    dateReported: '2026-12-12',
    category: 'electronics',
  },
  {
    id: 4,
    name: 'Blue Notebook',
    description: 'A5 spiral notebook with calculus notes',
    location: 'Science Block Room 204',
    type: 'found',
    status: 'open',
    dateReported: '2026-12-13',
    category: 'stationery',
  },
  {
    id: 5,
    name: 'Dorm Key',
    description: 'Single brass key with a green tag',
    location: 'Main Gate',
    type: 'lost',
    status: 'open',
    dateReported: '2026-12-14',
    category: 'key',
  },
  {
    id: 6,
    name: 'Wireless Earbuds',
    description: 'White earbuds in a small charging case',
    location: 'Sports Field',
    type: 'found',
    status: 'open',
    dateReported: '2026-12-15',
    category: 'electronics',
  },
];

let nextId = 7;
export class ServiceError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ServiceError';
    this.status = status;
  }
}
function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ServiceError('Invalid item ID', 400);
  }
  return id;
}

export function getAllItems(filters = {}) {
  const { type, status } = filters;

  if (type !== undefined && type !== 'lost' && type !== 'found') {
    throw new ServiceError('Invalid type filter. Must be "lost" or "found"', 400);
  }

  if (status !== undefined && status !== 'open' && status !== 'claimed') {
    throw new ServiceError('Invalid status filter. Must be "open" or "claimed"', 400);
  }

  return items.filter((item) => {
    if (type && item.type !== type) return false;
    if (status && item.status !== status) return false;
    return true;
  });
}
export function getItemById(rawId) {
  const id = parseId(rawId);
  const item = items.find((i) => i.id === id);
  if (!item) {
    throw new ServiceError('Item not found', 404);
  }
  return item;
}
export function createItem(payload) {
  const { name, description, location, type, category } = payload || {};

  if (typeof name !== 'string' || name.trim() === '') {
    throw new ServiceError('A valid name is required', 400);
  }
  if (typeof description !== 'string' || description.trim() === '') {
    throw new ServiceError('A valid description is required', 400);
  }
  if (typeof location !== 'string' || location.trim() === '') {
    throw new ServiceError('A valid location is required', 400);
  }
  if (type !== 'lost' && type !== 'found') {
    throw new ServiceError('Type must be "lost" or "found"', 400);
  }

  const today = new Date().toISOString().slice(0, 10);

  const newItem = {
    id: nextId++,
    name: name.trim(),
    description: description.trim(),
    location: location.trim(),
    type,
    status: 'open',
    dateReported: today,
  };

  if (typeof category === 'string' && category.trim() !== '') {
    newItem.category = category.trim();
  }

  items.push(newItem);
  return newItem;
}

export function updateItem(rawId, payload) {
  const id = parseId(rawId);
  const item = items.find((i) => i.id === id);
  if (!item) {
    throw new ServiceError('Item not found', 404);
  }

  const updates = payload || {};

  if (Object.prototype.hasOwnProperty.call(updates, 'status')) {
    throw new ServiceError(
      'Status cannot be updated directly. Use PATCH /api/items/:id/claim',
      400
    );
  }

  if (Object.prototype.hasOwnProperty.call(updates, 'id')) {
    throw new ServiceError('Item ID cannot be changed', 400);
  }

  const editableFields = ['name', 'description', 'location', 'type', 'category'];

  for (const field of editableFields) {
    if (!Object.prototype.hasOwnProperty.call(updates, field)) continue;
    const value = updates[field];

    if (field === 'type') {
      if (value !== 'lost' && value !== 'found') {
        throw new ServiceError('Type must be "lost" or "found"', 400);
      }
      item.type = value;
    } else {
      if (typeof value !== 'string' || value.trim() === '') {
        throw new ServiceError(`A valid ${field} is required`, 400);
      }
      item[field] = value.trim();
    }
  }

  return item;
}
export function claimItem(rawId) {
  const id = parseId(rawId);
  const item = items.find((i) => i.id === id);
  if (!item) {
    throw new ServiceError('Item not found', 404);
  }

  if (item.status === 'claimed') {
    throw new ServiceError('Item already claimed', 409);
  }

  item.status = 'claimed';
  return item;
}
export function deleteItem(rawId) {
  const id = parseId(rawId);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) {
    throw new ServiceError('Item not found', 404);
  }
  items.splice(index, 1);
  return true;
}