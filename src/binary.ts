// 二进制底纹的字符源。用 32 位整数哈希逐位取 0/1，而不是 (row*31 + col*17 + row*col) % 3
// 这类线性公式：线性式在 mod 3 下会让 row % 3 === 1 的整行恒为 0，铺出来是一条条纯 0 的带子。
export const binaryChars = (length: number): string =>
  Array.from({ length }, (_, i) => {
    let x = Math.imul(i + 1, 0x9e3779b1)
    x = Math.imul(x ^ (x >>> 15), 0x2545f491)
    return (x ^ (x >>> 13)) & 1 ? '1' : '0'
  }).join('')
