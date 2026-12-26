/* Lets a page ask the opening loader to wait for something, and find out when the loader has lifted. */
const holds = [];
export const holdFor = promise => { holds.push(promise.catch(() => {})); };
export const settled = () => Promise.all(holds);

let lift;
export const lifted = new Promise(r => { lift = r; });
export const liftLoader = () => lift();
