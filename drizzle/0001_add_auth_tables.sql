-- Migration for Better Auth tables
-- This migration creates all necessary tables for Better Auth

CREATE TABLE IF NOT EXISTS "user" (
  "id" text PRIMARY KEY,
  "name" text,
  "email" text UNIQUE,
  "emailVerified" boolean,
  "image" text,
  "createdAt" timestamp,
  "updatedAt" timestamp
);

CREATE TABLE IF NOT EXISTS "account" (
  "id" text PRIMARY KEY,
  "userId" text NOT NULL,
  "type" text NOT NULL,
  "provider" text NOT NULL,
  "providerAccountId" text NOT NULL,
  "refreshToken" text,
  "accessToken" text,
  "expiresAt" timestamp,
  "token_type" text,
  "scope" text,
  "id_token" text,
  "session_state" text
);

CREATE TABLE IF NOT EXISTS "session" (
  "id" text PRIMARY KEY,
  "userId" text NOT NULL,
  "expiresAt" timestamp NOT NULL,
  "token" text NOT NULL UNIQUE,
  "createdAt" timestamp,
  "updatedAt" timestamp
);

CREATE TABLE IF NOT EXISTS "verification" (
  "id" text PRIMARY KEY,
  "identifier" text NOT NULL,
  "value" text NOT NULL,
  "expiresAt" timestamp NOT NULL,
  "createdAt" timestamp,
  "updatedAt" timestamp
);

CREATE TABLE IF NOT EXISTS "passkey" (
  "id" text PRIMARY KEY,
  "userId" text NOT NULL,
  "name" text,
  "publicKey" text NOT NULL,
  "counter" integer NOT NULL,
  "deviceType" text,
  "backedUp" boolean,
  "transports" text,
  "createdAt" timestamp
);
