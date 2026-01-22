import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import globalErrorHandler from './app/middlewares/globalErrorHandlers';
import notFoundHandler from './app/middlewares/notFound';
import router from './app/routes';
const app: Application = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1', async (req, res) => {
  res.json('hi');
});

app.get('/', (req: Request, res: Response) => {
  res.send('Hello world!');
});
app.use('/api/v1/order-service', router);
app.use(globalErrorHandler);
app.use(notFoundHandler);

export default app;
