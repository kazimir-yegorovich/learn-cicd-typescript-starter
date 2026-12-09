import { IncomingHttpHeaders } from "http";

export function getAPIKey(headers: IncomingHttpHeaders): string | number {
  const authHeader = headers["authorization"];
  if (!authHeader) {
    return 1;
  }

  const splitAuth = authHeader.split(" ");
  if (splitAuth.length < 2 || splitAuth[0] !== "ApiKey") {
    return 1;
  }

  return splitAuth[1];
}
