export const money = (value: number) => "₹" + value.toLocaleString("en-IN");
export function day(offset = 0, base = new Date()) {
  const d = new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate() + offset,
  );
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export const pretty = (date: string) =>
  date
    ? new Date(date + "T12:00:00").toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    : "Choose date";
export const run = (n: number) => Array.from({ length: n }, (_, i) => i);
export function stay(
  arrival: string,
  departure: string,
  guests: number,
  capacity: number,
  rate: number,
  today = day(),
) {
  const nights = (Date.parse(departure) - Date.parse(arrival)) / 86400000;
  const valid = [arrival, departure].every(
    (d) =>
      /^\d{4}-\d\d-\d\d$/.test(d) &&
      Number.isFinite(Date.parse(d)) &&
      new Date(d).toISOString().startsWith(d),
  );
  const error =
    !valid || arrival < today || nights < 1 || nights > 30
      ? "Choose a future stay of 1 to 30 nights."
      : !Number.isInteger(guests) || guests < 1 || guests > capacity
        ? "This room sleeps up to " +
          capacity +
          ". Change guests or choose a larger room."
        : "";
  return {
    error,
    nights: error ? 0 : nights,
    total: error ? 0 : nights * rate + 600,
  };
}
export const rent = (monthly: number, deposit: number) => ({
  monthly,
  due: monthly + deposit,
});
export const salon = (rate: number, minutes: number, extra: boolean) => ({
  price: rate + (extra ? 500 : 0),
  duration: minutes + (extra ? 15 : 0),
});
export const quote = (rate: number, size: number, extras: number[]) =>
  rate + size + extras.reduce((x, y) => x + y, 0);
export const fits = (
  home: { area: string; price: number; beds: number },
  area: string,
  budget: number,
  beds: number,
) =>
  (!area || area === home.area) &&
  home.price <= budget &&
  (!beds || beds === home.beds);
