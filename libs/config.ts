/** Address of the NestJS backend, override it with NEXT_PUBLIC_API_URL in .env.local **/
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3007";

export const propertySquare = [0, 25, 50, 75, 100, 125, 150, 200, 300, 500];

/** From this rank a property gets the TOP badge **/
export const topPropertyRank = 2;
