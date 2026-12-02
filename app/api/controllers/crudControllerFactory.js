export function createCrudController({
  resourceName,
  listFn,
  createFn,
  updateFn,
  deleteFn,
  requiredFields = [],
  buildFilters,
  beforeCreate,
  beforeDelete,
}) {
  return {
    async list(req, res, next) {
      try {
        const filters = buildFilters ? buildFilters(req.query || {}) : undefined;
        const items = await listFn(filters);
        return res.status(200).json({ success: true, data: items });
      } catch (err) {
        next(err);
      }
    },

    async create(req, res, next) {
      try {
        const body = req.body || {};
        for (const field of requiredFields) {
          const val = body[field];
          if (val === undefined || val === null || String(val).trim() === "") {
            return res.status(400).json({
              success: false,
              message: `Field "${field}" is required for ${resourceName}.`,
            });
          }
        }
        if (beforeCreate) {
          const errMsg = beforeCreate(body, req);
          if (errMsg) {
            return res.status(400).json({ success: false, message: errMsg });
          }
        }
        const created = await createFn(body);
        return res.status(201).json({ success: true, data: created });
      } catch (err) {
        next(err);
      }
    },

    async update(req, res, next) {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
          return res.status(400).json({ success: false, message: `Invalid ${resourceName} ID.` });
        }
        const updated = await updateFn(id, req.body || {});
        if (!updated) {
          return res.status(404).json({ success: false, message: `${resourceName} not found.` });
        }
        return res.status(200).json({ success: true, data: updated });
      } catch (err) {
        next(err);
      }
    },

    async remove(req, res, next) {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
          return res.status(400).json({ success: false, message: `Invalid ${resourceName} ID.` });
        }
        if (beforeDelete) {
          const errMsg = beforeDelete(id, req);
          if (errMsg) {
            return res.status(400).json({ success: false, message: errMsg });
          }
        }
        const ok = await deleteFn(id);
        if (!ok) {
          return res.status(404).json({ success: false, message: `${resourceName} not found.` });
        }
        return res.status(200).json({ success: true, message: `${resourceName} deleted.` });
      } catch (err) {
        next(err);
      }
    },
  };
}
