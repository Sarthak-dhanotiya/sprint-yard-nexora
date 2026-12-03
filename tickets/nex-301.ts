// [NEX-301] Implement Streaming Server-Sent Events (SSE) for Multi-Agent Output
// Acceptance Criteria:
// - Browser EventSource connects and receives structured data frames.
// - Client disconnection immediately terminates upstream LLM generator.

import { Request, Response } from 'express';

export function setupAgentStream(req: Request, res: Response) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendEvent = (event: string, data: any) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };

  req.on('close', () => {
    // TODO: Cleanup background generation
  });
}
