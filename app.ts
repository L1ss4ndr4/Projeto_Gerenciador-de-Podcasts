import { IncomingMessage, ServerResponse } from 'http';

export const app = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  res.writeHead(200, {
    'Content-Type': 'application/json'
  });

  res.end(
    JSON.stringify({
      message: 'API Podcast Manager funcionando'
    })
  );
};
