import { Router } from 'express';
import * as itemController from '../controllers/itemController.js';
import {
  validateCreateItem,
  validateUpdateItem,
} from '../middleware/validateItem.js';
import { demoAdminGuard } from '../middleware/demoGuard.js';

const router = Router();

router.get('/', itemController.getAllItems);

router.post('/', validateCreateItem, itemController.createItem);

router.get('/:id', itemController.getItemById);

router.patch('/:id', validateUpdateItem, itemController.updateItem);

router.patch('/:id/claim', itemController.claimItem);

router.delete('/:id', demoAdminGuard, itemController.deleteItem);

export default router;