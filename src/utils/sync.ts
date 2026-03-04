// =============================================================================
// Sync Stub — Chrome Extension (no server/MCP)
// =============================================================================
// All sync functions are no-ops. The toolbar is used without an `endpoint`
// prop, so these paths are never reached. They exist only to satisfy imports.

import type { Annotation } from "../types";
import type { Session } from "../types";

export async function createSession(_endpoint: string, _url: string): Promise<Session> {
  throw new Error("No server configured");
}

export async function getSession(_endpoint: string, _sessionId: string): Promise<Session & { annotations: Annotation[] }> {
  throw new Error("No server configured");
}

export async function syncAnnotation(
  _endpoint: string,
  _sessionId: string,
  _annotation: Annotation
): Promise<Annotation> {
  throw new Error("No server configured");
}

export async function updateAnnotation(
  _endpoint: string,
  _annotationId: string,
  _updates: Partial<Annotation>
): Promise<Annotation> {
  throw new Error("No server configured");
}

export async function deleteAnnotation(
  _endpoint: string,
  _annotationId: string
): Promise<void> {
  throw new Error("No server configured");
}

export async function requestAction(
  _endpoint: string,
  _sessionId: string,
  _action: string
): Promise<void> {
  throw new Error("No server configured");
}
