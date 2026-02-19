
export type CacheEntry<T>={
createdAt:number;
val:T;
}

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout|undefined = undefined;
  #interval:number;
  constructor(num:number){
	this.#interval=num;
	this.#startReapLoop();
}
add<T>(key:string,val:T){
	if (key!= null && val!=null )
	this.#cache.set(key,{createdAt:Date.now(), 
			     val:val});
}
get<T>(key:string): T | undefined{
	const entry = this.#cache.get(key);
        if (! entry )
		return undefined;
	return entry.val as T;
}

#reap(){
for (const [key, value] of this.#cache){
	if(value.createdAt < (Date.now() - this.#interval) ){
		this.#cache.delete(key);
		}
	}
}
#startReapLoop(){
this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
}
stopReapLoop() {
  if (this.#reapIntervalId) {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}

}
