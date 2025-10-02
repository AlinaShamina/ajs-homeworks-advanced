export default function orderByProps(obj, order) {
  const result = [];

  for (const key of order) {
    if (key in obj) {
      result.push({ key, value: obj[key] });
    }
  }

  const rest = Object.keys(obj)
    .filter((key) => !order.includes(key))
    .sort()
    .map((key) => ({ key, value: obj[key] }));

  return [...result, ...rest];
}
