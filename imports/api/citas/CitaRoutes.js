import { WebApp } from 'meteor/webapp';
import bodyParser from 'body-parser';
import { CitaService } from './CitaService';

const jsonParser = bodyParser.json();

const sendJson = (res, status, data) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch((err) => {
    const statusMap = { 'no-encontrado': 404, validacion: 400, duplicado: 409, conflicto: 409 };
    const status = statusMap[err.error] || 500;
    sendJson(res, status, { error: err.reason || err.message || 'Error interno' });
  });
};

WebApp.connectHandlers.use('/api/citas', (req, res, next) => {
  if (req.method !== 'GET' || req.url !== '/') return next();
  asyncHandler(async (req, res) => {
    const citas = await CitaService.obtenerTodas();
    sendJson(res, 200, citas);
  })(req, res, next);
});

WebApp.connectHandlers.use('/api/citas', (req, res, next) => {
  if (req.method !== 'GET') return next();
  const matchId = req.url.match(/^\/([^/]+)$/);
  if (!matchId) return next();
  asyncHandler(async (req, res) => {
    const cita = await CitaService.obtenerPorId(matchId[1]);
    sendJson(res, 200, cita);
  })(req, res, next);
});

WebApp.connectHandlers.use('/api/citas', (req, res, next) => {
  if (req.method !== 'POST' || req.url !== '/') return next();
  jsonParser(req, res, () => {
    asyncHandler(async (req, res) => {
      const cita = await CitaService.crear(req.body);
      sendJson(res, 201, cita);
    })(req, res, next);
  });
});

WebApp.connectHandlers.use('/api/citas', (req, res, next) => {
  if (req.method !== 'PUT') return next();
  const matchEstado = req.url.match(/^\/([^/]+)\/estado$/);
  if (!matchEstado) return next();
  jsonParser(req, res, () => {
    asyncHandler(async (req, res) => {
      const cita = await CitaService.cambiarEstado(matchEstado[1], req.body.estado);
      sendJson(res, 200, cita);
    })(req, res, next);
  });
});

WebApp.connectHandlers.use('/api/citas', (req, res, next) => {
  if (req.method !== 'PUT') return next();
  const matchCancelar = req.url.match(/^\/([^/]+)\/cancelar$/);
  if (!matchCancelar) return next();
  asyncHandler(async (req, res) => {
    const cita = await CitaService.cancelar(matchCancelar[1]);
    sendJson(res, 200, cita);
  })(req, res, next);
});

WebApp.connectHandlers.use('/api/citas', (req, res, next) => {
  if (req.method !== 'PUT') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  jsonParser(req, res, () => {
    asyncHandler(async (req, res) => {
      const cita = await CitaService.actualizar(match[1], req.body);
      sendJson(res, 200, cita);
    })(req, res, next);
  });
});

WebApp.connectHandlers.use('/api/citas', (req, res, next) => {
  if (req.method !== 'DELETE') return next();
  const match = req.url.match(/^\/([^/]+)$/);
  if (!match) return next();
  asyncHandler(async (req, res) => {
    const result = await CitaService.eliminar(match[1]);
    sendJson(res, 200, result);
  })(req, res, next);
});
