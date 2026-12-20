import * as itemService from '../services/itemService.js';

export function getAllItems(req, res, next) {
  try {
    const { type, status } = req.query;
    const filters = {};
    if (type !== undefined) filters.type = type;
    if (status !== undefined) filters.status = status;

    const items = itemService.getAllItems(filters);
    res.status(200).json(items);
  } catch (err) {
    next(err);
  }
}

export function getItemById(req, res, next) {
  try {
    const item = itemService.getItemById(req.params.id);
    res.status(200).json(item);
  } catch (err) {
    next(err);
  }
}

export function createItem(req, res, next) {
  try {
    const created = itemService.createItem(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export function updateItem(req, res, next) {
  try {
    const updated = itemService.updateItem(req.params.id, req.body);
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

export function claimItem(req, res, next) {
  try {
    const claimed = itemService.claimItem(req.params.id);
    res.status(200).json(claimed);
  } catch (err) {
    next(err);
  }
}

export function deleteItem(req, res, next) {
  try {
    itemService.deleteItem(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}