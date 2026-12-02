import { connection } from "next/server";
import { ensureDatabaseSchema } from "../config/db.js";
import { getExpressApp } from "../expressApp.js";
import { runExpressHandler } from "../utils/expressNextAdapter.js";

async function dispatchToExpress(request) {
  await connection();
  await ensureDatabaseSchema();
  const expressApp = getExpressApp();
  return runExpressHandler(expressApp, request);
}

export async function GET(request) {
  return dispatchToExpress(request);
}

export async function POST(request) {
  return dispatchToExpress(request);
}

export async function PUT(request) {
  return dispatchToExpress(request);
}

export async function PATCH(request) {
  return dispatchToExpress(request);
}

export async function DELETE(request) {
  return dispatchToExpress(request);
}
