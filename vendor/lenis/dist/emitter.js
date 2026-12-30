export class Emitter {
    events = Object.create(null);
    emit(event, ...args) {
        const callbacks = [
            ...this.events[event] || []
        ];
        for (const callback of callbacks){
            if (this.events[event]?.includes(callback)) {
                callback(...args);
            }
        }
    }
    on(event, cb) {
        if (this.events[event]) {
            this.events[event].push(cb);
        } else {
            this.events[event] = [
                cb
            ];
        }
        return ()=>{
            this.events[event] = this.events[event]?.filter((i)=>cb !== i);
        };
    }
    off(event, callback) {
        this.events[event] = this.events[event]?.filter((i)=>callback !== i);
    }
    destroy() {
        this.events = Object.create(null);
    }
}
