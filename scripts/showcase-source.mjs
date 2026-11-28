import path from 'node:path'
export function imageSourcePath(source) {
 const prefix='src/assets/showcase/2027/'
 return source.startsWith(prefix)&&process.env.TRI_SHOWCASE_ORIGINALS
  ? path.join(process.env.TRI_SHOWCASE_ORIGINALS,path.basename(source)) : source
}
