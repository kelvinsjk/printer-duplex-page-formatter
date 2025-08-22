export function generate(numbers: number[]): [string, string, boolean] {
  const front = numbers.filter((_,i)=> i % 2 === 0)
  const back = numbers.filter((_,i)=> i % 2 === 1).toReversed();
  return [front.join(), back.join(), front.length === back.length];
}