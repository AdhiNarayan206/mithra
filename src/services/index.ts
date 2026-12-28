/**
 * Service layer boundary.
 * UI components import services from here (or directly from the matching *.service file)
 * and never import from `src/data/mock`. See README → "Connecting the backend".
 */
export { chatService } from "./chat.service";
export type { ChatService, ChatStreamOptions } from "./chat.service";
export { homeService } from "./home.service";
export type { HomeService } from "./home.service";
export { wellbeingService } from "./wellbeing.service";
export type { WellbeingService } from "./wellbeing.service";
export { resourcesService, RESOURCE_CATEGORIES, RESOURCE_KINDS } from "./resources.service";
export type { ResourceService, ResourceFilterOption } from "./resources.service";
export { supportService } from "./support.service";
export type { SupportService } from "./support.service";
export type * from "./types";
