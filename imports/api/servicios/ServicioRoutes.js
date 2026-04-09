import { WebApp } from 'meteor/webapp';
import bodyParser from 'body-parser';
import { ServicioService } from './ServicioService';

const jsonParser = bodyParser.json();

const sendJson = (res, status, data) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch((err) => {
    const status = err.error === 'no-encontrado' ? 404 : err.error === 'validacion' ? 400 : 500;
    sendJson(res, status, { error: err.reason || err.message || 'Error interno' });
  });
};

// GET /api/servicios
WebApp.connectHandlers.use('/api/servicios', (req, res, next) => {
  if (req.method !== 'GET' || req.url !== '/') return next();
  asyncHandler(async (req, res) => {
    const servicios = await ServicioService.obtenerActivos();
    sendJson(res, 200, servicios);
  })(req, res, next);
});

// GET /api/servicios/:id
WebApp.connectHandlers.use('/api/servicios', (req, res, next) => {
  if (req.method !== 'GET') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  asyncHandler(async (req, res) => {
    const servicio = await ServicioService.obtenerPorId(match[1]);
    sendJson(res, 200, servicio);
  })(req, res, next);
});

// POST /api/servicios
WebApp.connectHandlers.use('/api/servicios', (req, res, next) => {
  if (req.method !== 'POST' || req.url !== '/') return next();
  jsonParser(req, res, () => {
    asyncHandler(async (req, res) => {
      const servicio = await ServicioService.crear(req.body);
      sendJson(res, 201, servicio);
    })(req, res, next);
  });
});

// PUT /api/servicios/:id
WebApp.connectHandlers.use('/api/servicios', (req, res, next) => {
  if (req.method !== 'PUT') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  jsonParser(req, res, () => {
    asyncHandler(async (req, res) => {
      const servicio = await ServicioService.actualizar(match[1], req.body);
      sendJson(res, 200, servicio);
    })(req, res, next);
  });
});

// DELETE /api/servicios/:id
WebApp.connectHandlers.use('/api/servicios', (req, res, next) => {
  if (req.method !== 'DELETE') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  asyncHandler(async (req, res) => {
    const result = await ServicioService.eliminar(match[1]);
    sendJson(res, 200, result);
  })(req, res, next);
});
