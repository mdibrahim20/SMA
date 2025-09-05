import fs from 'fs'
import path from 'path'

export async function readJsonFile<T = unknown>(...segments: string[]): Promise<T> {
  const filePath = path.join(process.cwd(), ...segments)
  const content = await fs.promises.readFile(filePath, 'utf-8')
  return JSON.parse(content) as T
}