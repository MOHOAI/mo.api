import { AdapterError, ValidationError } from "./errors.js";
import type { GenerateOptions } from "../models/types.js";

export function requiredString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ValidationError(`${field} must be a non-empty string.`);
  }
  return value.trim();
}

export function boundedNumber(value: number | undefined, field: string, min: number, max: number): number | undefined {
  if (value === undefined) return undefined;
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new ValidationError(`${field} must be a finite number between ${min} and ${max}.`);
  }
  return value;
}

export function validateGenerateOptions(options: GenerateOptions): void {
  requiredString(options.model, "model");
  if (!options.messages?.length && !options.prompt?.trim()) {
    throw new ValidationError("Either prompt or at least one message is required.");
  }
  boundedNumber(options.temperature, "temperature", 0, 2);
  boundedNumber(options.topP, "topP", 0, 1);
  if (options.maxTokens !== undefined && (!Number.isInteger(options.maxTokens) || options.maxTokens <= 0)) {
    throw new ValidationError("maxTokens must be a positive integer.");
  }
}

export function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

export async function parseJsonResponse(response: Response): Promise<unknown> {
  const text = await response.text();
  let body: unknown;
  try {
    body = text ? JSON.parse(text) : undefined;
  } catch {
    body = text;
  }
  if (!response.ok) {
    const detail = typeof body === "string" ? body : JSON.stringify(body);
    throw new AdapterError(`HTTP ${response.status}: ${detail}`);
  }
  return body;
}
