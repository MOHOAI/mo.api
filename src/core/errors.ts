export class MoAIError extends Error {
  readonly code: string;
  readonly cause?: unknown;

  constructor(code: string, message: string, options?: { readonly cause?: unknown }) {
    super(message);
    this.name = "MoAIError";
    this.code = code;
    this.cause = options?.cause;
  }
}

export class ValidationError extends MoAIError {
  constructor(message: string) {
    super("INVALID_INPUT", message);
    this.name = "ValidationError";
  }
}

export class RuntimeUnavailableError extends MoAIError {
  constructor(runtime: string, message?: string) {
    super("RUNTIME_UNAVAILABLE", message ?? `Runtime \"${runtime}\" is not available.`);
    this.name = "RuntimeUnavailableError";
  }
}

export class ModelNotFoundError extends MoAIError {
  constructor(model: string) {
    super("MODEL_NOT_FOUND", `Model \"${model}\" was not found in the configured runtimes or catalog.`);
    this.name = "ModelNotFoundError";
  }
}

export class AdapterError extends MoAIError {
  constructor(message: string, options?: { readonly cause?: unknown }) {
    super("ADAPTER_ERROR", message, options);
    this.name = "AdapterError";
  }
}
