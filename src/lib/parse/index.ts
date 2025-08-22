export function parse(text: string): number[] {
  const arr = text.replaceAll(/\s/g,"").split(",");
  return textToNumbers(arr);
}

function textToNumbers(arr: string[]): number[] {
  const result: number[] = [];
  for (const text of arr){
    if (text.includes('-')){
      const startEndArray = text.split('-');
      if (startEndArray.length !== 2) throw new Error(`Invalid number (more than one '-'): ${text}`);
      const [start, end] = startEndArray.map((x)=> parseNumber(x));
      if (start > end) throw new Error(`Invalid number (start > end): ${text}`);
      for (let i = start; i <= end; i++){
        result.push(i);
      }
    } else {
      const num = parseNumber(text);
      result.push(num);
    }
  }
  return result;
}

function parseNumber(text: string): number {
  if (text.length===0) throw new Error(`Invalid number (empty string): ${text}`);
  const num = Number(text);
  if (Number.isNaN(num)) throw new Error(`Invalid number: ${text}`);
  return num;
}