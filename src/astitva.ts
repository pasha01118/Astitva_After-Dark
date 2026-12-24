export interface RenderParams {
  prompt: string; negativePrompt: string; style: string; frame: string; batchSize: number; seed: number | null; guidance: number; removeBackground: boolean
}
export interface ImageRecord extends RenderParams {
  id: string; jobId: string | null; url: string; seed: number; engine: string; saved: boolean; example: boolean; createdAt: string; width: number; height: number
}
export interface Preferences {engine:string;autoSave:boolean;space:string}
export interface Service {id:string;name:string;description:string;role:string;steps:string[];file:string}
export interface StudioInfo {
  styles: {name:string;cover:string;cue:string}[]; frames:{name:string;width:number;height:number}[];
  engines:{id:string;name:string;note:string;external?:boolean}[]; services:Service[];
  defaults: RenderParams; maxPrompt:number; maxBatch:number; preferences:Preferences; devices:{kind:string;id:string;activeAt:string}[]
}
export interface Job {id:string;status:string;images:ImageRecord[];notice?:string;error?:string}
export type Generation = Partial<RenderParams> & {prompt:string;engine?:string;referenceId?:string;referenceImage?:string}

/** Portable browser client. Each origin keeps its own anonymous workspace. */
export class Astitva {
  private base:string
  private scope:string
  constructor(origin = window.location.origin) {
    this.base = origin.trim().replace(/\/+$/, '').replace(/\/api$/, '')
    const storageKey = `astitva:v1:${this.base}`
    const uuid = () => crypto.randomUUID()
    try {
      this.scope = localStorage.getItem(storageKey) || uuid()
      localStorage.setItem(storageKey,this.scope)
    } catch {this.scope = uuid()}
  }
  async request<T>(path:string, method='GET', body?:unknown):Promise<T> {
    const response = await fetch(`${this.base}/api/${path}`, {
      method, cache:'no-store', headers:{'Authorization':`Bearer ${this.scope}`,...(body ? {'Content-Type':'application/json'} : {})},
      body:body ? JSON.stringify(body) : undefined
    })
    const result = await response.json().catch(()=>null)
    if(!response.ok || !result) throw new Error(result?.error || (response.status===413 ? 'Image too large. Use a smaller file.' : 'The studio API is unavailable. Please try again.'))
    return result
  }
  async studio(){
    const info = await this.request<StudioInfo>('studio')
    info.styles.forEach(s => s.cover = new URL(s.cover,this.base).href)
    return info
  }
  preferences(prefs:Partial<Preferences>){return this.request<Preferences>('studio','PUT',prefs)}
  health(){return this.request<{database:boolean;storage:boolean}>('health')}
  probe(provider:'flux'|'kontext'='flux'){return this.request<{reachable:boolean}>('health?provider='+provider)}
  enhance(prompt:string,style:string){return this.request<{prompt:string}>('prompt','POST',{prompt,style})}
  private resolve(records:ImageRecord[]) {return records.map(i=>({...i,url:new URL(i.url,this.base).href}))}
  async images(saved = false){
    const images:ImageRecord[] = []
    let page=0
    do {
      const r = await this.request<{images:ImageRecord[];more:boolean}>(`images?page=${page}&saved=${saved?1:0}`)
      images.push(...this.resolve(r.images));page++
      if(!r.more) break
    } while(page < 100)
    return images
  }
  save(id:string,saved = true){return this.request<{saved:boolean}>('images','PUT',{id,saved})}
  remove(id:string){return this.request<{ok:boolean}>('images','DELETE',{id})}
  job(id:string){return this.request<Job>('generate?id='+encodeURIComponent(id))}
  cancel(id:string){return this.request<{ok:boolean}>('generate','DELETE',{id})}
  async generate(params:Generation, progress?:(job:Job)=>void){
    let job = await this.request<Job>('generate','POST',params)
    while(job.status==='queued' || job.status==='running') {
      progress?.(job)
      await new Promise(r=>setTimeout(r,2500))
      job = await this.job(job.id)
    }
    if(job.status!=='completed') throw new Error(job.error || 'Generation stopped.')
    return {...job, images:this.resolve(job.images)}
  }
  device(id:string){return this.request<{kind:string}>('devices?id='+encodeURIComponent(id))}
  link(id:string){return this.request<{ok:boolean}>('devices','PUT',{id})}
  unlink(id:string){return this.request<{ok:boolean}>('devices','DELETE',{id})}
}
