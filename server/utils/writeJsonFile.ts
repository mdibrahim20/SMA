import fs from 'fs/promises'
import path from 'path'

export async function writeJsonFile(data: unknown, ...segments: string[]) {
  const filePath = path.join(process.cwd(), ...segments)
  const json = JSON.stringify(data, null, 2)
  await fs.writeFile(filePath, json, 'utf-8')
}
