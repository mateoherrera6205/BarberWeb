import { WebApp } from 'meteor/webapp';
import bodyParser from 'body-parser';
import { BarberoService } from './BarberoService';

const jsonParser = bodyParser.json();

const sendJson = (res, status, data) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch((err) => {
    const status = err.error === 'no-encontrado' ? 404 : err.error === 'validacion' ? 400 : err.error === 'duplicado' ? 409 : 500;
    sendJson(res, status, { error: err.reason || err.message || 'Error interno' });
  });
};

WebApp.connectHandlers.use('/api/barberos', (req, res, next) => {
  if (req.method !== 'GET' || req.url !== '/') return next();
  asyncHandler(async (req, res) => {
    const barberos = await BarberoService.obtenerActivos();
    sendJson(res, 200, barberos);
  })(req, res, next);
});

WebApp.connectHandlers.use('/api/barberos', (req, res, next) => {
  if (req.method !== 'GET') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  asyncHandler(async (req, res) => {
    const barbero = await BarberoService.obtenerPorId(match[1]);
    sendJson(res, 200, barbero);
  })(req, res, next);
});

WebApp.connectHandlers.use('/api/barberos', (req, res, next) => {
  if (req.method !== 'POST' || req.url !== '/') return next();
  jsonParser(req, res, () => {
    asyncHandler(async (req, res) => {
      const barbero = await BarberoService.crear(req.body);
      sendJson(res, 201, barbero);
    })(req, res, next);
  });
});

WebApp.connectHandlers.use('/api/barberos', (req, res, next) => {
  if (req.method !== 'PUT') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  jsonParser(req, res, () => {
    asyncHandler(async (req, res) => {
      const barbero = await BarberoService.actualizar(match[1], req.body);
      sendJson(res, 200, barbero);
    })(req, res, next);
  });
});

WebApp.connectHandlers.use('/api/barberos', (req, res, next) => {
  if (req.method !== 'DELETE') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  asyncHandler(async (req, res) => {
    const result = await BarberoService.eliminar(match[1]);
    sendJson(res, 200, result);
  })(req, res, next);
});
