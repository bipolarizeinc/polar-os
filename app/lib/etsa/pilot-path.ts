/** One narrow route family excluded from app telemetry. */
export function isEtsaPilotPath(pathOrUrl:string){
  try{
    const {pathname}=new URL(pathOrUrl,"https://www.polarpaw.online");
    return pathname==="/etsa/pilot"||pathname.startsWith("/etsa/pilot/");
  }catch{return false;}
}
