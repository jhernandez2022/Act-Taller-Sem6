import { ServerResponse } from 'http';

// Helper centralizado para responder JSON
export const sendJSON = (res: ServerResponse, statusCode: number, data: any): void => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
};

// Helper para validar si un string viene vacío
export const esStringVacio = (texto: string | undefined | null): boolean => {
  return !texto || texto.trim() === '';
};