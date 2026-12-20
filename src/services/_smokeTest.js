import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  claimItem,
  deleteItem,
  ServiceError,
} from './itemService.js';

console.log('All open items:', getAllItems({ status: 'open' }).map((i) => i.id));
console.log('Item 1:', getItemById('1').name);

const created = createItem({
  name: 'Test Umbrella',
  description: 'Blue folding umbrella',
  location: 'Library',
  type: 'found',
});
console.log('Created:', created);

const claimed = claimItem(created.id);
console.log('Claimed status:', claimed.status);

try {
  claimItem(created.id);
} catch (e) {
  console.log('Second claim error:', e.status, e.message);
}

const updated = updateItem(created.id, { location: 'Engineering' });
console.log('Updated location:', updated.location);

try {
  updateItem(created.id, { status: 'open' });
} catch (e) {
  console.log('Status bypass blocked:', e.status, e.message);
}

deleteItem(created.id);
console.log('After delete, count:', getAllItems().length);