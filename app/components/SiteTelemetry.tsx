"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { usePathname } from "next/navigation";
import { isEtsaPilotPath } from "../lib/etsa/pilot-path";

function suppressPilotEvent<T extends {url:string}>(event:T):T|null{
  return isEtsaPilotPath(event.url)?null:event;
}

export function SiteTelemetry(){
  if(isEtsaPilotPath(usePathname()))return null;
  return <><Analytics beforeSend={suppressPilotEvent}/><SpeedInsights beforeSend={suppressPilotEvent}/></>;
}
