import moment from "moment";

export function dateFormat(
  date: string | Date | null | undefined,
  reverse: boolean = false
): string {
  return date
    ? moment(date).format(reverse ? "YYYY-MM-DD" : "DD-MM-YYYY")
    : "-";
}

export function timeFormat(date) {
  return date ? moment(date).format("HH:mm:ss") : "";
}

export function numberFormat(value: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function locationFormat(location): string {
  if (location) {
    const match = location.match(
      /loc:(\w);row:(\d+);col:(\d+);stack:(\d+);deep:(\d+)/
    );

    if (match) {
      const [, loc, row, col, stack, deep] = match;
      return `Bank ${loc} (x: ${row}; y: ${col}; z: ${stack}; deep: ${deep})`;
    }

    return location;
  }

  return "";
}
