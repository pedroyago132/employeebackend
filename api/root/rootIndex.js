import swaggerUi from 'swagger-ui-express';
import fetch from 'node-fetch';

const setupSwagger = async (app) => {
  const response = await fetch('https://deltaminingminers.vercel.app/swagger.json');
  const swaggerDocument = await response.json();
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};

export default setupSwagger;