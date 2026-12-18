const stringFields = [
  "title",
  "advertiser",
  "image",
  "targetUrl",
  "placement",
  "status",
  "adType",
  "creativeFormat",
  "description",
  "currency",
  "ctaText",
];

const own = (object, key) =>
  Object.prototype.hasOwnProperty.call(object, key);

export class AdInputError extends Error {}

function invalid(message) {
  throw new AdInputError(message);
}

// Validate campaign dates

function parseDate(value, isEndDate) {
  if (typeof value !== "string") {
    invalid("Invalid campaign date");
  }

  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);

  const date = new Date(
    dateOnly
      ? `${value}T00:00:00.000Z`
      : value
  );

  if (
    !Number.isFinite(date.getTime()) ||
    (
      dateOnly &&
      date.toISOString().slice(0, 10) !== value
    )
  ) {
    invalid("Invalid campaign date");
  }

  if (dateOnly && isEndDate) {
    date.setUTCHours(23, 59, 59, 999);
  }

  return date;
}

// Validate allowed advertisement fields

export function adFields(body) {
  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body)
  ) {
    invalid("Invalid request body");
  }

  const fields = {};

  // String fields

  for (const key of stringFields) {
    if (!own(body, key)) continue;

    if (typeof body[key] !== "string") {
      invalid(`Invalid ${key}`);
    }

    fields[key] = body[key].trim();
  }

  // Campaign dates

  for (const key of ["startDate", "endDate"]) {
    if (own(body, key)) {
      fields[key] = parseDate(
        body[key],
        key === "endDate"
      );
    }
  }

  // Target countries

  if (own(body, "countries")) {
    if (
      !Array.isArray(body.countries) ||
      !body.countries.length ||
      body.countries.some(
        (country) => typeof country !== "string"
      )
    ) {
      invalid("Choose at least one target country");
    }

    const countries = [
      ...new Set(
        body.countries.map((country) =>
          country.trim().toUpperCase()
        )
      ),
    ];

    if (
      countries.some(
        (country) =>
          country !== "ALL" &&
          !/^[A-Z]{2}$/.test(country)
      )
    ) {
      invalid("Invalid country code");
    }

    fields.countries = countries.includes("ALL")
      ? ["ALL"]
      : countries;
  }

  // Campaign priority

  if (own(body, "priority")) {
    const value = body.priority;

    if (
      !["number", "string"].includes(typeof value) ||
      !Number.isInteger(Number(value)) ||
      Number(value) < 1 ||
      Number(value) > 100
    ) {
      invalid("Priority must be between 1 and 100");
    }

    fields.priority = Number(value);
  }

  // Product prices

  for (const key of ["price", "originalPrice"]) {
    if (!own(body, key)) continue;

    const value = body[key];

    if (value === null || value === "") {
      fields[key] = null;
      continue;
    }

    if (
      !["number", "string"].includes(typeof value) ||
      (
        typeof value === "string" &&
        !value.trim()
      ) ||
      !Number.isFinite(Number(value)) ||
      Number(value) < 0 ||
      Number(value) > 1000000000
    ) {
      invalid(`Invalid ${key}`);
    }

    fields[key] = Number(value);
  }

  return fields;
}

// Return validation error messages

export function adErrorMessage(error) {
  if (error instanceof AdInputError) {
    return error.message;
  }

  if (error.name === "ValidationError") {
    return Object.values(error.errors)
      .map((item) => item.message)
      .join("; ");
  }

  if (
    ["CastError", "SyntaxError"].includes(error.name)
  ) {
    return "Invalid advertisement data";
  }

  return null;
}