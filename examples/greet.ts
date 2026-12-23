// Works with the Blood interpreter and as a standalone macOS executable.
function greet(name: string): string {
  return `こんにちは、${name}！`
}

console.log(greet(process.argv[2] ?? 'Pulse'))
